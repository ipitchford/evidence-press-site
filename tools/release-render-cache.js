'use strict';

// A build receipt is *not* a trust anchor for itself. The caller supplies the
// digest of its exact bytes from a separately trusted completed build/deploy.
// Never discover that digest from a candidate checkout or from the cache.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const os = require('node:os');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const hashOK = s => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s);
const commitOK = s => typeof s === 'string' && /^[0-9a-f]{40}$/.test(s);
const slugOK = s => typeof s === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(s) && s.length <= 240;
const MANIFEST = 'api/release-render-inputs.json';
const FILES = Object.freeze(['cite.bib','index.html','index.md','linkset.json','paper.json','ro-crate-metadata.json']);
const MIB = 1024 * 1024;
const plain = x => x !== null && typeof x === 'object' && !Array.isArray(x);

// Keep machine-specific eligibility private. Do not put toolchain hashes in
// public output: independent compatible builds should still emit equal bytes.
function runtimeToolchain() {
  return {platform:process.platform, arch:process.arch, osRelease:os.release(), versions:process.versions,
    tools:{node:{sha256:sha(fs.readFileSync(process.execPath))}}};
}
function sameRuntime(recorded) {
  if(!plain(recorded) || recorded.platform!==process.platform || recorded.arch!==process.arch ||
      recorded.osRelease!==os.release() || !plain(recorded.versions) ||
      Object.keys(recorded.versions).length!==Object.keys(process.versions).length ||
      !Object.entries(process.versions).every(([k,v])=>recorded.versions[k]===v)) return false;
  return recorded.tools?.node?.sha256===runtimeToolchain().tools.node.sha256;
}

function canonical(p) {
  if (typeof p !== 'string' || !path.isAbsolute(p) || fs.realpathSync(p) !== p) throw Error('not an absolute real path');
  return p;
}
function readRegular(p, limit, expectedBytes) {
  canonical(p);
  const fd = fs.openSync(p, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
  try {
    const s = fs.fstatSync(fd);
    if (!s.isFile() || s.size > limit || (expectedBytes !== undefined && s.size !== expectedBytes)) throw Error('unexpected file');
    const bytes=fs.readFileSync(fd);
    if(bytes.length!==s.size) throw Error('file changed while reading');
    return bytes;
  } finally { fs.closeSync(fd); }
}

function keysOf(obj) {
  if (!plain(obj)) throw Error('release key map is not an object');
  const entries = Object.entries(obj);
  if (entries.some(([slug,k]) => !slugOK(slug) || !hashOK(k))) throw Error('invalid release render key');
  return entries.sort(([a],[b]) => a<b?-1:a>b?1:0);
}

// This manifest is generated from the CURRENT renderer inputs on every build,
// warm or cold. Never copy it forward from a prior artifact.
function writeInputManifest(outDir, keysBySlug) {
  const contents = JSON.stringify({schemaVersion:1, releases:Object.fromEntries(keysOf(keysBySlug))},null,2)+'\n';
  const apiDir=path.join(canonical(outDir),'api');
  fs.mkdirSync(apiDir,{recursive:true}); canonical(apiDir);
  const target=path.join(apiDir,'release-render-inputs.json');
  // The site builds in a fresh output directory; existing files/symlinks are
  // an integration error. Never overwrite an unexpected destination.
  fs.writeFileSync(target, contents, {flag:'wx'});
}

function openBaseline({receiptPath, receiptSha256, sourceCommit} = {}) {
  if (!hashOK(receiptSha256) || !receiptPath) return null;
  try {
    const bytes=readRegular(receiptPath,64*MIB);
    if(sha(bytes)!==receiptSha256) return null;
    const {receiptSha256: innerHash,...payload}=JSON.parse(bytes);
    if(payload.schemaVersion!==1 || !hashOK(innerHash) ||
        sha(JSON.stringify(payload))!==innerHash) return null;
    // sourceCommit is the deployed operational revision from the protected
    // selector (not the PR content stamp, nor the next candidate's HEAD).
    if(sourceCommit!==undefined && (!commitOK(sourceCommit) || payload.input?.head!==sourceCommit)) return null;
    if(payload.kind==='local-composite-merge-promotion') {
      const reviewed=payload.reviewed;
      if(!commitOK(sourceCommit) || !plain(reviewed) || !commitOK(reviewed.head) ||
         reviewed.head===sourceCommit || !hashOK(reviewed.receiptSha256) || !hashOK(reviewed.fileSha256) ||
         new Set([innerHash,receiptSha256,reviewed.receiptSha256,reviewed.fileSha256]).size!==4 ||
         payload.inputSha256!==sha(JSON.stringify(payload.input))) return null;
    } else if(payload.kind!=='local-composite-build') return null;
    if(!sameRuntime(payload.input?.toolchain)) return null;
    const dist=payload.output.dist;
    if(!Array.isArray(dist.files) || !hashOK(dist.sha256) || sha(JSON.stringify(dist.files))!==dist.sha256) return null;
    const base=canonical(path.join(path.dirname(receiptPath),'sha256-'+dist.sha256));
    if(!fs.statSync(base).isDirectory()) return null;
    const index=new Map();
    for(const item of dist.files){
      if(!plain(item) || typeof item.path!=='string' || index.has(item.path)) return null;
      index.set(item.path,item);
    }
    // rel is never taken directly from the receipt. Callers select only fixed
    // filenames below sanitized slugs, or the single fixed manifest pathname.
    function checked(rel,limit) {
      const item=index.get(rel);
      if(!item || item.executable!==false || !hashOK(item.sha256) || !Number.isSafeInteger(item.bytes) ||
          item.bytes<0 || item.bytes>limit) throw Error('missing or unexpected artifact entry');
      const content=readRegular(path.join(base,rel),limit,item.bytes);
      if(sha(content)!==item.sha256) throw Error('baseline byte hash mismatch');
      return content;
    }
    const manifest=JSON.parse(checked(MANIFEST,4*MIB));
    if(manifest.schemaVersion!==1) return null;
    const keys=new Map(keysOf(manifest.releases));
    function readRelease({slug,inputKey,files=FILES}){
      if(!slugOK(slug) || !hashOK(inputKey) || keys.get(slug)!==inputKey || !Array.isArray(files) ||
        files.length!==FILES.length || !FILES.every(k=>files.includes(k))) return null;
      // Verify all bytes before exposing even one to the output tree.
      try { return Object.fromEntries(FILES.map(k=>[k,checked('releases/'+slug+'/'+k,32*MIB)])); }
      catch { return null; } // miss/corrupt source: render this release afresh
    }
    function restore({slug,inputKey,outDir,files=FILES}){
      const outputs=readRelease({slug,inputKey,files});
      if(!outputs) return false;
      const parent=path.join(canonical(outDir),'releases');
      fs.mkdirSync(parent,{recursive:true}); canonical(parent);
      // Fresh, exclusive destination only. An unexpected destination is not a
      // cache miss: don't let the normal renderer follow it as a fallback.
      const target=path.join(parent,slug);
      fs.mkdirSync(target); canonical(target);
      for(const [name,buf] of Object.entries(outputs)) fs.writeFileSync(path.join(target,name),buf,{flag:'wx'});
      return true;
    }
    return {readRelease,restore};
  } catch { return null; } // includes old/missing receipts, corrupt manifests, symlinks
}
module.exports={openBaseline,writeInputManifest,FILES,runtimeToolchain};
