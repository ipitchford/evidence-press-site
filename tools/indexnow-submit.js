#!/usr/bin/env node
'use strict';
// Discovery runs after production readback. Never use the mutable checkout's dist
// as proof of what is live, nor treat a timeout as an acknowledgement.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const ORIGIN = 'https://evidencepress.org';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function canonicalDigest(route, limit, fetcher) {
  const response = await fetcher(ORIGIN + route, {redirect:'error', cache:'no-store', signal:AbortSignal.timeout(30000)});
  if (response.status !== 200 || !response.body) throw Error('Cannot verify the live ' + route);
  const hash=crypto.createHash('sha256'); let count=0;
  for await (const chunk of response.body) {
    count+=chunk.length;
    if(count>limit) throw Error('Live response too large: '+route);
    hash.update(chunk);
  }
  return hash.digest('hex');
}
async function verifyLive(target, fetcher=fetch) {
  const [build,sitemap]=await Promise.all([canonicalDigest('/api/build.json',65536,fetcher),canonicalDigest('/sitemap.xml',32<<20,fetcher)]);
  if(build!==target.buildSha256 || sitemap!==target.sitemapSha256) throw Error('The artifact does not match the canonical live build and sitemap. No discovery submission.');
}
async function post(urls,key,fetcher=fetch) {
  if (!/^[A-Za-z0-9-]{8,128}$/.test(key) || typeof key!=='string') throw Error('Missing or invalid IndexNow key');
  if(!Array.isArray(urls) || !urls.length || urls.length>10000 || urls.some(u=>typeof u!=='string'||!u.startsWith(ORIGIN+'/') || new URL(u).origin!==ORIGIN))
    throw Error('Invalid IndexNow batch');
  const response=await fetcher(ENDPOINT,{method:'POST',redirect:'error',signal:AbortSignal.timeout(30000),
    headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify({host:'evidencepress.org',key,keyLocation:ORIGIN+'/'+key+'.txt',urlList:urls})});
  if(response.status!==200 && response.status!==202) throw Error('IndexNow refused the batch (HTTP '+response.status+')');
  return response.status;
}
async function deliver(box,target,{check,send,log=()=>{}}) {
  if(box.current().pristine) throw Error('No acknowledged discovery baseline. Seed from a verified prior full submission or restore the private discovery state; no bulk fallback.');
  await check(target); // inside the exclusive writer lock, before any POST or plan
  let count=0;
  async function drain() {
    for(let batch;(batch=box.next());) {
      const status=await send(batch.urls);
      box.accept(batch,status);
      count+=batch.urls.length;
      log('IndexNow: '+batch.urls.length+' URLs accepted (HTTP '+status+').');
    }
  }
  if (box.current().pendingId) await drain(); // retries contain URLs, never obsolete page bodies
  box.plan(target.snapshot);
  await drain();
  return count?'accepted':'unchanged';
}
async function main(args) {
  const seed=args.length===2 && args[0]==='--seed-accepted';
  if(!seed && !(args.length===0 || (args.length===2 && args[0]==='--receipt'))) throw Error('Usage: indexnow-submit.js [--receipt BUILD_RECEIPT | --seed-accepted LEGACY_DEPLOYMENT_RECEIPT]');
  const root=path.resolve(__dirname,'..');
  const {withOutbox}=require('./indexnow-state'),{diff}=require('./indexnow-delta');
  const {loadTarget,legacySeed}=require('./indexnow-artifact');
  if(seed) {
    const previous=legacySeed(root,path.resolve(args[1]));
    await withOutbox(box=>box.seedAccepted(previous.snapshot,previous.evidence),{diff});
    console.log('Discovery baseline seeded from the prior accepted full submission. No URLs submitted.');
    return;
  }
  const receipt=args[1] || require('./active-release-baseline').selection(root)?.receiptPath;
  if(!receipt) throw Error('No verified production receipt available; retry with --receipt and the exact published build receipt.');
  const config=JSON.parse(fs.readFileSync(path.join(root,'site.config.json'),'utf8'));
  if(String(config.baseUrl).replace(/\/$/,'')!==ORIGIN) throw Error('Not the canonical Evidence Press configuration');
  const target=loadTarget(path.resolve(receipt));
  const result=await withOutbox(box=>deliver(box,target,{check:verifyLive,send:urls=>post(urls,config.indexNowKey),
    log:msg=>console.error(msg)}),{diff});
  console.log(result);
}
if(require.main===module) main(process.argv.slice(2)).catch(e=>{console.error('IndexNow: '+e.message);process.exitCode=1;});
module.exports={deliver,post,verifyLive};
