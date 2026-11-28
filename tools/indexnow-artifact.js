'use strict';
// Offline evidence for URL discovery. A target is not proof of deployment or
// provider acceptance. A one-time legacy seed additionally needs the local
// guarded-deployment anchor and the verified old full-sitemap sender.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const hash = s => typeof s === 'string' && /^[a-f0-9]{64}$/.test(s);
const commit = s => typeof s === 'string' && /^[a-f0-9]{40}$/.test(s);
const canonical = 'https://evidencepress.org/';
const demand = (truth,message) => { if (!truth) throw Error('IndexNow: ' + message); };
const protocol = Object.freeze({
  'tools/indexnow-submit.js':'3513005b76190f556dc142a7a13f14960259d524',
  'tools/deploy.sh':'8c69ce1be4dc1175446708459f071f91d620d162',
  'tools/build-artifact.js':'70586c72c18e961414b039b02d3b14942bfbe44c',
  'site.config.json':'afda9d7f86fe9725f9ea1fddd9a75c1945f90795'
});
function bytes(file, limit, privateOnly=false) {
  let fd;
  try {
    demand(typeof file === 'string' && path.isAbsolute(file) && fs.realpathSync(file) === file, 'expected a real absolute path');
    fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
    const s = fs.fstatSync(fd);
    demand(s.isFile() && s.size<=limit && (!privateOnly || (s.uid===process.getuid() && !(s.mode&0o077))), 'unsafe evidence file');
    const raw=fs.readFileSync(fd);
    demand(raw.length===s.size, 'incomplete evidence file');
    return raw;
  } catch { throw Error('IndexNow: required evidence is missing, unreadable or unsafe'); }
  finally { if(fd!==undefined) fs.closeSync(fd); }
}
function git(root, ...args) {
  try { return execFileSync('git',['--no-replace-objects','-C',root,...args],{encoding:'utf8',stdio:['ignore','pipe','ignore'],
    env:{PATH:process.env.PATH,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null'}}).trim(); }
  catch { throw Error('IndexNow: unable to verify the deployed legacy sender from Git'); }
}
function targetAt(file, expectedFileHash) {
  const raw=bytes(file,64*1024*1024,true);
  if(expectedFileHash) demand(sha(raw)===expectedFileHash,'build receipt differs from the guarded deployment anchor');
  const {receiptSha256,...r}=JSON.parse(raw);
  demand(r.schemaVersion===1 && ['local-composite-build','local-composite-merge-promotion'].includes(r.kind) &&
    hash(receiptSha256) && sha(JSON.stringify(r))===receiptSha256 && commit(r.input?.head) &&
    sha(JSON.stringify(r.input))===r.inputSha256, 'invalid build receipt');
  if(r.kind==='local-composite-merge-promotion') demand(commit(r.reviewed?.head) &&
    r.reviewed.head!==r.input.head && hash(r.reviewed.fileSha256) && hash(r.reviewed.receiptSha256),'unbound merge promotion');
  const dist=r.output?.dist;
  demand(hash(dist?.sha256) && Array.isArray(dist.files) && sha(JSON.stringify(dist.files))===dist.sha256, 'invalid frozen site inventory');
  const dir=path.join(path.dirname(file),'sha256-'+dist.sha256);
  demand(fs.realpathSync(dir)===dir && fs.lstatSync(dir).isDirectory(),'frozen site directory is missing or redirected');
  const entries=new Map();
  for(const part of dist.files) {
    const rel=part?.path;
    demand(typeof rel==='string' && !rel.includes('\\') && !rel.includes('\0') && rel.split('/').every(p=>p && p!=='.' && p!=='..') &&
      !entries.has(rel), 'invalid or duplicate path in the frozen site inventory');
    demand(part.type==='directory' ? !('sha256' in part) : hash(part.sha256) && Number.isSafeInteger(part.bytes) && part.bytes>=0, 'invalid entry in the frozen site inventory');
    entries.set(rel,part);
  }
  const readCovered = (rel,limit) => {
    const item=entries.get(rel);
    demand(hash(item?.sha256),'required public file is absent from the frozen inventory');
    const raw=bytes(path.join(dir,rel),limit);
    demand(raw.length===item.bytes && sha(raw)===item.sha256,'required public file differs from its frozen inventory');
    return raw;
  };
  readCovered('api/build.json',2*1024*1024);
  const snapshot=require('./indexnow-delta').snapshot(dir,dist.files);
  return {target:{snapshot,artifactSha256:dist.sha256,sourceCommit:r.input.head,buildSha256:entries.get('api/build.json').sha256,
    sitemapSha256:entries.get('sitemap.xml').sha256},receiptSha256,readCovered};
}
function loadTarget(file) { return targetAt(file).target; }
function legacySeed(root,file) {
  const a=require('./active-release-baseline').selection(root);
  demand(a && commit(a.sourceCommit) && hash(a.receiptSha256),'no independent canonical deployment anchor; legacy seeding is unavailable');
  const raw=bytes(file,128*1024,true), d=JSON.parse(raw);
  demand(d.schemaVersion===1 && path.dirname(file)===path.dirname(a.receiptPath) && /^deployment-[0-9]+\.json$/.test(path.basename(file)) &&
    d.sourceCommit===a.sourceCommit && d.buildReceipt?.path===a.receiptPath && d.buildReceipt.sha256===a.receiptSha256 &&
    d.publication?.status==='canonical-readback-passed' && d.publication.canonical===canonical &&
    d.discovery?.provider==='IndexNow' && d.discovery.status==='accepted' && d.discovery.retryCommand===null,
    'legacy deployment does not confirm canonical readback and accepted submission for the anchored build');
  // In the former sender exit 0 could also mean "no key". Pin its chain of
  // custody and check the real configured authority and frozen key before
  // interpreting the legacy deployment status as a full-sitemap acceptance.
  for(const [rel,oid] of Object.entries(protocol)) {
    demand(git(root,'rev-parse',a.sourceCommit+':'+rel)===oid,'unrecognized legacy deployment or submission code');
  }
  const config=JSON.parse(git(root,'show',a.sourceCommit+':site.config.json'));
  demand(config.baseUrl?.replace(/\/$/,'')===canonical.slice(0,-1) && /^[A-Za-z0-9-]{8,128}$/.test(config.indexNowKey || ''),
    'legacy configuration does not prove an enabled canonical sender');
  const current=targetAt(a.receiptPath,a.receiptSha256);
  demand(current.target.sourceCommit===a.sourceCommit && current.receiptSha256===d.buildReceiptSha256 &&
    current.target.artifactSha256===d.artifactSha256,'legacy deployment and verified frozen build do not match');
  demand(current.readCovered(config.indexNowKey+'.txt',1024).toString('utf8').trim()===config.indexNowKey,'frozen site ownership proof differs');
  return {snapshot:current.target.snapshot,evidence:{deploymentReceiptSha256:sha(raw),artifactSha256:d.artifactSha256,sourceCommit:a.sourceCommit}};
}
module.exports={loadTarget,legacySeed};
