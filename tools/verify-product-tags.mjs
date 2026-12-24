import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const read = file => readFileSync(new URL('../' + file, import.meta.url));
const json = file => JSON.parse(read(file));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {
  maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
});

export function verifyTag(repo, pin) {
  assert.match(pin.tag, /^v\d+\.\d+\.\d+$/);
  const ref = 'refs/tags/' + pin.tag;
  let commit;
  try {
    commit = git(repo, 'rev-parse', '--verify', ref + '^{commit}').toString().trim();
  } catch {
    throw Error('Missing local tag or checkout for ' + pin.repository + ' ' + pin.tag);
  }
  assert.equal(commit, pin.commit, 'Tag commit mismatch for ' + pin.repository);
  assert.equal(git(repo, 'rev-parse', commit + '^{tree}').toString().trim(), pin.tree, 'Tag tree mismatch');
}

export function compareProductBytes(app, standalone) {
  const source = json('release/source.json');
  const q = json('release/qualification.json');
  const book = json(q.sourceInventory);
  const alignment = json(q.standaloneSourceInventory);
  const mirror = source.standaloneImportSource;
  assert.equal(mirror.commit, source.receizSource.commit);
  assert.equal(mirror.tree, source.receizSource.tree);
  assert.equal(alignment.upstreamCommit, mirror.commit);
  assert.equal(alignment.release,source.compatibleProductVersion);
  assert.equal(alignment.allowDistributionLabels,false);
  for (const [repo, pin] of [[app, source.receizSource], [standalone, source.productHistory]]) {
    assert.equal(git(repo, 'rev-parse', pin.commit + '^{tree}').toString().trim(), pin.tree, 'Pinned source tree mismatch');
  }
  const atApp = path => git(app, 'show', source.receizSource.commit + ':' + path);
  const atVerifier = path => git(standalone, 'show', source.productHistory.commit + ':' + path);
  assert.deepEqual(atVerifier('source-alignment.json'), read(q.standaloneSourceInventory));
  assert.deepEqual(atVerifier('releases/evidence/v131.0.0-offline-runtime.json'), read(q.standaloneBrowserReport));
  assert.deepEqual(atVerifier('releases/evidence/v131.0.0-npm.json'), read(q.packagePublication));
  const paths = git(app, 'ls-tree', '-r', '--name-only', '-z', source.receizSource.commit, '--', 'docs/releases')
    .toString().split('\0').filter(name => /^docs\/releases\/v131\.0\.0[./-]/.test(name)).sort();
  assert.deepEqual(paths, book.files.map(f => f.source));
  for (const f of book.files) {
    const bytes = read(f.path);
    assert.deepEqual(atApp(f.source), bytes, f.source);
    assert.deepEqual(atVerifier(f.source), bytes, f.source);
    assert.deepEqual(atVerifier(f.source.replace(/^docs\//,'')), bytes, f.source);
    assert.deepEqual(atVerifier('source-inputs/v131.0.0/' + f.source), bytes, f.source);
  }
  for (const file of alignment.files) {
    const upstream = atApp(file.source);
    assert.equal(digest(upstream), file.sourceSha256);
    assert.deepEqual(atVerifier('source-inputs/v131.0.0/' + file.source), upstream);
    for (const destination of file.destinations) {
      const copy = atVerifier(destination);
      assert.equal(digest(copy), file.sha256, destination);
      assert.deepEqual(copy, upstream, destination);
    }
  }
  for (const asset of alignment.assets) {
    const bytes = atApp(asset.source);
    assert.equal(digest(bytes), asset.sha256);
    assert.deepEqual(atVerifier(asset.destination), bytes);
    assert.deepEqual(atVerifier('source-inputs/v131.0.0/' + asset.source), bytes);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [app, standalone] = process.argv.slice(2);
  assert(app && standalone, 'Supply Receiz and offline verifier checkout paths');
  const source = json('release/source.json');
  verifyTag(app, source.receizSource);
  verifyTag(standalone, source.productHistory);
  compareProductBytes(app, standalone);
  console.log('Verified both local v131.0.0 tags, trees, source records, applications and browser receipt.');
}
