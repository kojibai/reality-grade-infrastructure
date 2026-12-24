import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { inventory, verifyRelease } from '../tools/verify-release.mjs';
import { verifyTag } from '../tools/verify-product-tags.mjs';

const read = name => readFileSync(new URL('../' + name, import.meta.url));
const json = name => JSON.parse(read(name));
const sha = value => createHash('sha256').update(value).digest('hex');
const source = json('release/source.json');
const q = json('release/qualification.json');
const alignment = json(q.standaloneSourceInventory);

test('the previous owner signature still verifies all 1489 covered files and the archive includes the proof', async () => {
  const index = json(q.historical15Inventory);
  const root = new URL('../release/history/v1.5.0/', import.meta.url).pathname;
  assert.equal(index.sourceCommit, 'c108137ea805e802ea14486b60b4c7b77752dd7c');
  assert.equal(index.sourceCommit, source.previousDisclosure.commit);
  assert.equal(index.archiveRoot, 'release/history/v1.5.0');
  const proof = await verifyRelease(root);
  assert.equal(proof.release, 'v1.5.0');
  assert.equal(proof.files, 1489);
  assert.equal(proof.candidateCommit,'5f32b88488483eb9cddd146258eb2cf221e2033c');
  assert.equal(index.files.length, 1490);
  const signature = read(index.archiveRoot + '/release/attestation.json');
  const expected = [...await inventory(root), {
    path: 'release/attestation.json', bytes: signature.length, sha256: sha(signature),
  }].sort((a,b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  assert.deepEqual(index.files, expected);
});

test('the same 13 exact records bind both product trees and the four public browser applications', () => {
  const b = json(q.sourceInventory);
  assert.equal(q.disclosureVersion, '1.6.0');
  assert.equal(source.disclosureVersion, json('package.json').version);
  assert.equal(q.compatibleProductVersion, '130.2.0');
  assert.equal(source.receizSource.tag, 'v130.2.0');
  assert.equal(q.receizSourceCommit, source.receizSource.commit);
  assert.equal(b.sourceCommit, source.receizSource.commit);
  assert.equal(b.sourceTree, source.receizSource.tree);
  assert.equal(b.tag, source.receizSource.tag);
  assert.equal(source.productHistory.tree, 'c5e96bc36b2fa645f0d925730d440b5e3fccdcfd');
  assert.equal(alignment.upstreamCommit, 'c7736fe3ca74f70b13f12c4ad02592e6a5048b93');
  assert.equal(alignment.upstreamCommit, source.standaloneImportSource.commit);
  assert.equal(q.standaloneImportCommit, alignment.upstreamCommit);
  assert.equal(source.standaloneImportSource.commit, b.sourceCommit);
  assert.equal(source.standaloneImportSource.tree, b.sourceTree);
  assert.equal(alignment.allowDistributionLabels, false);
  assert.equal(alignment.files.length, 4);
  assert.equal(alignment.assets.length, 5);
  assert.equal(q.standaloneSourceCommit, source.productHistory.commit);
  assert.equal(source.productHistory.tag,source.receizSource.tag);
  assert.equal(alignment.registry.digest,read('release/laws/v127.0.0-constitution-registry.digest').toString().trim());
  assert.equal(alignment.release, '130.2.0');
  assert.equal(new Set(b.files.map(f => f.source)).size, 13);
  assert.equal(b.sourceBookSha256, sha(b.files.map(f => f.source + '\0' + f.sha256 + '\n').join('')));
  assert.equal(b.sourceBookSha256, alignment.sourceBookSha256);
  assert.deepEqual(b.files.map(({source,bytes,sha256}) => ({source,bytes,sha256})),
    alignment.releaseRecords.map(({source,bytes,sha256}) => ({source,bytes,sha256})));
  for (const file of ['public/offline-verifier.html','public/offline-record-seal.html','public/offline-sports-card-verifier.html','public/offline-settlement.html']) {
    const entry = alignment.files.find(f => f.source === file);
    assert.deepEqual(entry.adjustments, []);
    assert.equal(entry.sourceSha256, entry.sha256);
  }
});

test('browser results refer to the mirrored verifier and preserve the negative and cold reopen cases', () => {
  const evidence = json(q.standaloneBrowserReport);
  assert.equal(evidence.verifierSha256, alignment.files.find(f => f.source === 'public/offline-verifier.html').sha256);
  assert.equal(evidence.sourceCommit, source.standaloneImportSource.commit);
  assert.deepEqual(evidence.runs.map(run => run.engine), ['chromium','webkit']);
  for (const run of evidence.runs) {
    assert.equal(run.sourceCommit, evidence.sourceCommit);
    assert.equal(run.verifierSha256, evidence.verifierSha256);
    assert.deepEqual(run.checks.map(c => c.verified), [true,false,true,true,true]);
    assert.deepEqual(run.checks.at(-1), run.checks[0]);
    for (const row of run.checks) assert.equal(row.httpRequests,0);
  }
});

test('published package integrity, SDK checks and locked dependencies agree', () => {
  const pub = json(q.packagePublication);
  assert.deepEqual(read(q.packagePublication),read('release/receiz/v130.2.0/v130.2.0-package-publication-evidence.json'));
  const candidates = json('release/receiz/v130.2.0/v130.2.0-package-candidates.json').artifacts;
  assert.deepEqual(pub.packages.map(p => p.name).sort(),['@receiz/ai-skills','@receiz/mcp-server','@receiz/sdk']);
  for (const p of pub.packages) {
    const original = candidates.find(item => item.name === p.name);
    assert.equal(p.version, source.compatibleProductVersion);
    assert.equal(p.version, original.version);
    assert.equal(p.sha256, original.sha256);
    assert.equal(p.integrity, original.integrity);
    assert.equal(p.archiveBytes, original.bytes);
    assert.equal(p.candidateBytesMatch,true);
    if (p.name !== '@receiz/mcp-server') {
      const dep = json('package-lock.json').packages['node_modules/'+p.name];
      assert.equal(dep.integrity,p.integrity);
      assert.equal(dep.version,p.version);
    }
  }
  const report = json(q.sdkConsumerReport);
  assert.equal(report.summary.passed,15);
  for (const field of ['failed','networkCalls','dbCalls']) assert.equal(report.summary[field],0);
});

test('tag checks reject missing, substituted and mismatched trees', t => {
  const dir = mkdtempSync(join(tmpdir(),'disclosure-ref-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const git = (...args) => execFileSync('git',args,{cwd:dir,encoding:'utf8'}).trim();
  git('init','-q');
  git('-c','user.name=Fixture','-c','user.email=test@example.invalid','commit','--allow-empty','--no-gpg-sign','-qm','test');
  const pin = { tag:'v130.2.0', repository:'fixture', commit:git('rev-parse','HEAD'), tree:git('rev-parse','HEAD^{tree}') };
  assert.throws(()=>verifyTag(dir,pin),/Missing local tag/);
  git('-c','tag.gpgsign=false','tag',pin.tag);
  verifyTag(dir,pin);
  assert.throws(()=>verifyTag(dir,{...pin,commit:'0'.repeat(40)}),/commit mismatch/);
  assert.throws(()=>verifyTag(dir,{...pin,tree:'0'.repeat(40)}),/tree mismatch/);
});
