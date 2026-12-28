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

test('the previous owner signature still verifies all 6021 covered files and the archive includes the proof', async () => {
  const index = json(q.historical17Inventory);
  const root = new URL('../release/history/v1.7.0/', import.meta.url).pathname;
  assert.equal(index.sourceCommit, '142c3a31c615f5c843f35b82250a5d641a354d31');
  assert.equal(index.sourceCommit, source.previousDisclosure.commit);
  assert.equal(index.archiveRoot, 'release/history/v1.7.0');
  const proof = await verifyRelease(root);
  assert.equal(proof.release, 'v1.7.0');
  assert.equal(proof.files, 6021);
  assert.equal(proof.candidateCommit,'04f8854b34429da0ef0c370e3ab6e9b39580190c');
  assert.equal(index.files.length, 6022);
  const signature = read(index.archiveRoot + '/release/attestation.json');
  const expected = [...await inventory(root), {
    path: 'release/attestation.json', bytes: signature.length, sha256: sha(signature),
  }].sort((a,b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  assert.deepEqual(index.files, expected);
});

test('the same 13 exact records bind both product trees and the four public browser applications', () => {
  const b = json(q.sourceInventory);
  assert.equal(q.disclosureVersion, '1.8.0');
  assert.equal(source.disclosureVersion, json('package.json').version);
  assert.equal(q.compatibleProductVersion, '132.0.0');
  assert.equal(source.receizSource.tag, 'v132.0.0');
  assert.equal(q.receizSourceCommit, source.receizSource.commit);
  assert.equal(b.sourceCommit, source.receizSource.commit);
  assert.equal(b.sourceTree, source.receizSource.tree);
  assert.equal(b.tag, source.receizSource.tag);
  assert.equal(source.productHistory.tree, '534a44037c999e534b95412f40eed3df70ba6d17');
  assert.equal(alignment.upstreamCommit, '59b0732232814dad1054c98a5d51a97275f37d64');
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
  assert.equal(alignment.release, '132.0.0');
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
  const candidates = Object.entries(json(q.packageCandidates).packages).map(([name,p])=>({name,...p}));
  assert.equal(candidates.length, 3);
  const expected = new Map([
  [
    "@receiz/ai-skills",
    [
      "53ab74acb1138d6b3c13184ef5098809a4f081a63b51062811294ec8b17b657a",
      "sha512-2xGjJnAZJ1pRlqBXf8u+Fw6mLTLxIBqnbvFs1ZMD+Ip6cXnbnFtMo8QRr2atsakEOPZXmClyeOjVUcyFOu58Yw==",
      1478686
    ]
  ],
  [
    "@receiz/sdk",
    [
      "92daf7b27bb9600ac5b9e047ff4f51918d78ac33da73a64f19e0118fe2f07f34",
      "sha512-B1/axbdmLGaFTpaXYmwDcMKCFvcCRoAfghHHekRszYIbWmfhnk4m9lohkjU2CErt3RJz9PHGkzOCcg3Hg3/k3g==",
      2698159
    ]
  ],
  [
    "@receiz/mcp-server",
    [
      "ab18a325a4c9e84a9df7eaf79f7977eff146c84b5e8584f777054d463f5e5b3d",
      "sha512-kmAh6QB1lollrq0Tjnc+uQXxUIvOu1ZgG1lcADrFHDn+/InvfmeJJBc9+bM4Cejq7KuJ8pkWsWAN3wsjYOL1Vw==",
      956657
    ]
  ]
]);
  assert.deepEqual(read(q.packagePublication),read("release/receiz/v132.0.0/v132.0.0-package-publication-evidence.json"));
  assert.deepEqual(read(q.sdkConsumerReport),read("release/receiz/v132.0.0/v132.0.0-sdk-conformance-report.json"));
  assert.deepEqual(pub.packages.map(p => p.name).sort(),['@receiz/ai-skills','@receiz/mcp-server','@receiz/sdk']);
  for (const p of pub.packages) {
    const original = candidates.find(item => item.name === p.name);
    assert.equal(p.version, source.compatibleProductVersion);
    assert.equal(p.version, original.version);
    assert.deepEqual([p.sha256,p.integrity,p.archiveBytes],expected.get(p.name));
    assert.equal(p.fileCount,original.members);
    assert.equal(p.sha256,original.sha256);
    assert.equal(p.integrity,original.integrity);
    assert.equal(p.candidateBytesMatch,true);
    assert.equal(p.registryIntegrityMatchesCandidate,true);
    assert.equal(p.allExtractedFilesMatch,true);
    assert.equal(p.installedFilesMatch,true);
    assert.equal(p.downloadStatus,200);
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
  const pin = { tag:'v132.0.0', repository:'fixture', commit:git('rev-parse','HEAD'), tree:git('rev-parse','HEAD^{tree}') };
  assert.throws(()=>verifyTag(dir,pin),/Missing local tag/);
  git('-c','tag.gpgsign=false','tag',pin.tag);
  verifyTag(dir,pin);
  assert.throws(()=>verifyTag(dir,{...pin,commit:'0'.repeat(40)}),/commit mismatch/);
  assert.throws(()=>verifyTag(dir,{...pin,tree:'0'.repeat(40)}),/tree mismatch/);
});
