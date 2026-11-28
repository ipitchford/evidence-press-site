'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {validate,waitFor,treeEquivalent,required} = require('./check-deploy-ci');
const commit='a'.repeat(40);
const good=()=>[{check_runs:required.map((name,i)=>({id:i+1,name,head_sha:commit,app:{slug:'github-actions'},status:'completed',conclusion:'success',html_url:'https://github.com/ipitchford/evidence-press-site/actions/runs/1'}))}];
assert.equal(validate(good(),commit).length,4);
for (const mutate of [r=>r[0].check_runs.pop(),r=>r[0].check_runs[0].status='queued',r=>r[0].check_runs[0].conclusion='failure',r=>r[0].check_runs[0].head_sha='b'.repeat(40),r=>r[0].check_runs[0].app.slug='other',r=>r[0].check_runs[0].html_url='https://example.org/',r=>r[0].check_runs.push({...r[0].check_runs[0],id:100,status:'queued'})]) { const r=good();mutate(r);assert.throws(()=>validate(r,commit)); }
assert.throws(()=>validate([],commit));
const paged=good();paged.push({check_runs:paged[0].check_runs.splice(2)});validate(paged,commit);
const pend=r=>{r[0].check_runs[0].status='in_progress';return r;};
assert.equal((()=>{try{validate(pend(good()),commit)}catch(e){return e.pending}})(),true);
assert.equal((()=>{const r=good();r[0].check_runs[0].conclusion='failure';try{validate(r,commit)}catch(e){return e.pending}})(),undefined);
let n=0; assert.equal(waitFor(commit,()=>++n<3?pend(good()):good(),{pollSeconds:0,sleep:()=>{},log:()=>{}}).length,4); assert.equal(n,3);
n=0; assert.throws(()=>waitFor(commit,()=>{n++;const r=good();r[0].check_runs[0].conclusion='failure';return r;},{pollSeconds:0,sleep:()=>{},log:()=>{}}),/failed/); assert.equal(n,1);
assert.throws(()=>waitFor(commit,()=>pend(good()),{waitSeconds:0,pollSeconds:1,sleep:()=>{},log:()=>{}}),/incomplete/);
const script=fs.readFileSync(require('node:path').join(__dirname,'deploy.sh'),'utf8');
assert(script.indexOf('node tools/check-deploy-ci.js') < script.indexOf('node tools/build-artifact.js prepare'));
const merge='c'.repeat(40), tree='d'.repeat(40);
const goodFor=sha=>{const r=good();r[0].check_runs.forEach(c=>c.head_sha=sha);return r;};
const eq=(o={})=>treeEquivalent(merge,{tree,treeOf:()=>tree,prHeads:()=>[commit],checksFor:goodFor,...o});
assert.equal(eq().head,commit);
assert.equal(eq({treeOf:()=>'e'.repeat(40)}),null); // tree differs: no admission
assert.equal(eq({prHeads:()=>[]}),null); // no merged PR
assert.equal(eq({prHeads:()=>[merge]}),null); // self-reference
assert.equal(eq({checksFor:sha=>{const r=goodFor(sha);r[0].check_runs[0].conclusion='failure';return r;}}),null);
assert.equal(eq({checksFor:sha=>{const r=goodFor(sha);r[0].check_runs[1].status='queued';return r;}}),null);
assert.throws(()=>eq({tree:'bad'}));
const skipped=()=>{const r=goodFor(merge); r[0].check_runs.forEach(c=>c.conclusion='skipped'); return r;};
let polls=0, proofs=0;
assert.equal(waitFor(merge,()=>{polls++;return skipped();},{pollSeconds:0,sleep:()=>{},log:()=>{},
  equivalent:()=>eq({prHeads:()=>++proofs===1?[]:[commit]})}).length,4);
assert.deepEqual([polls,proofs],[2,2]);
for(const proof of [()=>eq({prHeads:()=>[]}),()=>eq({treeOf:()=>'e'.repeat(40)}),
  ()=>eq({checksFor:sha=>{const r=goodFor(sha);r[0].check_runs[1].conclusion='skipped';return r;}}),
  ()=>eq({checksFor:()=>[{check_runs:[]}]})]){
  assert.throws(()=>waitFor(merge,skipped,{waitSeconds:0,pollSeconds:1,equivalent:proof}),/skipped/);
}
for(const status of ['in_progress','skipped']){
  const failed=goodFor(merge);
  if(status==='skipped') failed[0].check_runs[0].conclusion=status; else failed[0].check_runs[0].status=status;
  failed[0].check_runs[2].conclusion='failure'; let offered=0;
  assert.throws(()=>waitFor(merge,()=>failed,{equivalent:()=>{offered++;return eq();}}),/Required CI failed/);
  assert.equal(offered,0);
}
console.log('Deployment CI gate: positive, hostile, delayed-association, wait and ordering checks passed');
