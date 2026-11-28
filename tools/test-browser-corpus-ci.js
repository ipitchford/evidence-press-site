#!/usr/bin/env node
'use strict';
// Small provider-shaped fixtures only; no GitHub traffic or browser launch.
const assert=require('node:assert/strict'), {execFileSync}=require('node:child_process');
const sha=b=>require('node:crypto').createHash('sha256').update(b).digest('hex');
const {prior,zipReceipt}=require('./browser-corpus-ci');
const repo='ipitchford/evidence-press-site',base='a'.repeat(40),tree='b'.repeat(40),head='c'.repeat(40),runtimeId=sha('runtime');
const now=Date.parse('2026-11-28T12:00:00Z');
const wrap=(raw,mode='valid')=>execFileSync('python3',['-I','-c',[
  'import sys,zipfile,io,stat','b=io.BytesIO(); z=zipfile.ZipFile(b,"w",zipfile.ZIP_DEFLATED)',
  'i=zipfile.ZipInfo("../escape" if sys.argv[1]=="traversal" else "browser-receipt.json")',
  'if sys.argv[1]=="symlink": i.external_attr=(stat.S_IFLNK | 0o777)<<16',
  'z.writestr(i,sys.stdin.buffer.read())','if sys.argv[1]=="extra": z.writestr("extra","untrusted")',
  'z.close();sys.stdout.buffer.write(b.getvalue())'].join('\n'),mode],{input:raw});
const baseline={version:1,repo,workflow:'.github/workflows/ci.yml',runId:'100',attempt:'2',
  event:'pull_request',sourceHead:head,checkout:'d'.repeat(40),tree,runtime:runtimeId,snapshot:{fixture:'complete browser evidence'}};
const serialized=JSON.stringify(baseline)+'\n',archive=wrap(serialized);
function fixture(kind='pull_request'){
  const branch=kind==='push'?'main':'feature', tested=kind==='push'?base:head;
  const p={merge_commit_sha:base,merged_at:'2026-11-24T10:00:00Z',base:{ref:'main',repo:{full_name:repo}},
    head:{sha:head,ref:'feature',repo:{full_name:repo}}};
  const r={id:100,run_attempt:2,event:kind,head_sha:tested,head_branch:branch,repository:{full_name:repo},head_repository:{full_name:repo},
    path:baseline.workflow,status:'completed',conclusion:'success',updated_at:'2026-11-28T10:00:00Z'};
  const j={id:101,name:'Accessibility (axe via pa11y-ci)',html_url:'https://github.com/'+repo+'/actions/runs/100/job/101',status:'completed',conclusion:'success',
    head_sha:tested,steps:['Run pa11y-ci with the axe runner','Audit every release at desktop and mobile widths','Browser corpus receipt '+sha(serialized)]
      .map(name=>({name,status:'completed',conclusion:'success'}))};
  const art={id:333,name:'ep-browser-100-2',expired:false,expires_at:'2026-12-05T10:00:00Z',workflow_run:{id:100,head_sha:tested},
    digest:'sha256:'+sha(archive),size_in_bytes:archive.length};
  const f={p,r,j,art,archive,duplicate:false,downloads:0};
  if(kind==='push'){
    const raw=JSON.stringify({...baseline,event:kind,sourceHead:base,checkout:base});
    f.archive=wrap(raw);art.digest='sha256:'+sha(f.archive);art.size_in_bytes=f.archive.length;
    j.steps[2].name='Browser corpus receipt '+sha(raw);
  }
  f.query=s=>{
    if(s==='commits/'+base+'/pulls?per_page=20')return kind==='push'?[]:[f.p];
    if(s.startsWith('actions/workflows/ci.yml/runs?'))return {workflow_runs:s.includes('head_sha='+tested+'&event='+kind+'&')?[f.r]:[]};
    if(s==='actions/runs/100/attempts/2/jobs?per_page=100')return {jobs:[f.j]};
    if(s==='actions/runs/100/artifacts?name=ep-browser-100-2&per_page=10')return {artifacts:f.duplicate?[f.art,f.art]:[f.art]};
    throw Error('unexpected provider lookup: '+s);
  };
  f.check=()=>prior({base,tree,runtimeId,now,query:f.query,treeOf:()=>f.otherTree??tree,download:id=>{assert.equal(id,333);f.downloads++;return f.archive;}});
  return f;
}
for(const kind of ['push','pull_request']){const f=fixture(kind);assert.deepEqual(f.check(),baseline.snapshot);assert.equal(f.downloads,1);}
for(const change of [f=>f.otherTree=base,f=>f.p.head.repo.full_name='fork/site',f=>f.p.merge_commit_sha=head,f=>f.p.base.ref='other',
  f=>f.r.head_repository.full_name='fork/site',f=>f.r.repository.full_name='fork/site',f=>f.r.path='other.yml',f=>f.r.conclusion='failure',
  f=>f.r.updated_at='2026-10-01T00:00:00Z',f=>f.r.head_branch='main',f=>f.j.conclusion='skipped',f=>f.j.head_sha=base,
  f=>f.j.steps[0].conclusion='skipped',f=>f.j.steps[1].conclusion='failure',f=>f.j.steps[2].name='Unsigned receipt',
  f=>f.art.expired=true,f=>f.art.expires_at='2026-11-27T00:00:00Z',f=>f.art.workflow_run.id=99,f=>f.art.workflow_run.head_sha=base,
  f=>f.art.size_in_bytes=1<<28,f=>f.duplicate=true]){
  const f=fixture();change(f);assert.equal(f.check(),null);assert.equal(f.downloads,0,'ineligible proof downloaded a ZIP');
}
for(const change of [f=>f.art.digest='sha256:'+sha('other'),f=>f.j.steps[2].name='Browser corpus receipt '+sha('not reviewed'),
  f=>f.art.size_in_bytes++,f=>f.archive=Buffer.from('not a zip')]){
  const f=fixture();change(f);assert.throws(f.check);
}
for(const change of [{attempt:'1'},{repo:'fork/site'},{runtime:sha('other Chrome')},{tree:head},{event:'push'},{sourceHead:base},{runId:'101'},{workflow:'.github/workflows/other.yml'}]){
  const f=fixture(),raw=JSON.stringify({...baseline,...change});f.archive=wrap(raw);f.art.digest='sha256:'+sha(f.archive);
  f.art.size_in_bytes=f.archive.length;f.j.steps[2].name='Browser corpus receipt '+sha(raw);assert.throws(f.check,/incompatible/);
}
for(const mode of ['extra','traversal','symlink']){
  const bytes=wrap(serialized,mode);assert.throws(()=>zipReceipt(bytes,'sha256:'+sha(bytes)));
}
console.log('hosted browser receipts: exact main or merged same-repository PR, runtime/tree binding, job-specific digest, stale, fork, missing and hostile archive fixtures passed');
