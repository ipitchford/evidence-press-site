#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), os=require('node:os'), path=require('node:path'), crypto=require('node:crypto');
const {withOutbox}=require('./indexnow-state'),{diff}=require('./indexnow-delta');
const {post,deliver,verifyLive}=require('./indexnow-submit');
const hostname='https://evidencepress.org',u=s=>hostname+'/'+s+'/',h=s=>crypto.createHash('sha256').update(s).digest('hex');
async function main() {
  const directory=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'ep-discovery-')));
  const opts={directory,batchSize:1,diff},store=fn=>withOutbox(fn,opts), key='123456789abcdef0';
  const old={[u('keep')]:h('k'),[u('gone')]:h('old')},current={[u('keep')]:h('k'),[u('new')]:h('n')};
  const target={snapshot:current,buildSha256:h('build'),sitemapSha256:h('site')};
  let posts=[], live=true, failNext=false;
  const fetcher=async (url,request)=>{
    assert.equal(request.redirect,'error');
    if(url===hostname+'/api/build.json')return new Response(live?'build':'out of date');
    if(url===hostname+'/sitemap.xml')return new Response('site');
    assert.equal(url,'https://api.indexnow.org/indexnow');assert.equal(request.method,'POST');
    const payload=JSON.parse(request.body);assert.equal(payload.host,'evidencepress.org');assert.equal(payload.keyLocation,hostname+'/'+key+'.txt');
    posts.push(payload.urlList);
    if(failNext && posts.length===2)throw Error('timeout');
    return new Response(null,{status:202});
  };
  const run=()=>store(box=>deliver(box,target,{check:t=>verifyLive(t,fetcher),send:us=>post(us,key,fetcher)}));
  try {
    await assert.rejects(run,/baseline/);assert.equal(posts.length,0);
    await store(b=>b.seedAccepted(old,{deploymentReceiptSha256:h('d'),artifactSha256:h('a'),sourceCommit:'a'.repeat(40)}));
    live=false;await assert.rejects(run,/does not match/);assert.equal(posts.length,0);assert.equal((await store(b=>b.current())).pendingId,null);
    live=true;failNext=true;await assert.rejects(run,/timeout/);
    assert.deepEqual(posts,[[u('gone')],[u('new')]]);assert.equal((await store(b=>b.current())).remainingCount,1);
    failNext=false;assert.equal(await run(),'accepted');
    assert.deepEqual(posts,[[u('gone')],[u('new')],[u('new')]]);
    assert.equal(await run(),'unchanged');assert.equal(posts.length,3);
    await assert.rejects(()=>post([u('x')],key,async()=>new Response(null,{status:429})),/HTTP 429/);
    await assert.rejects(()=>post(['https://elsewhere.invalid/'],key,fetcher),/Invalid/);
    console.log('IndexNow sender tests passed: stale/missing baseline, added and deleted URLs, timeout and partial retry, unchanged site, error statuses. No external requests.');
  } finally {fs.rmSync(directory,{recursive:true,force:true});}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
