#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {diff,leafPath,snapshot} = require('./indexnow-delta');
const hash = b => crypto.createHash('sha256').update(b).digest('hex');
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'indexnow-delta-')));
const dist = path.join(root,'artifact');
fs.mkdirSync(dist);
const host = 'https://evidencepress.org';
const home = host+'/', paper = host+'/releases/paper/', atlas = host+'/science-explored/courses/nptel:103106120/';
const video = host+'/science-explored/resources/-AB_Cd/';
const put = (name,bytes) => { const file=path.join(dist,name); fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,bytes); };
const xml = (rows,date='2026-11-28') => '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  rows.map(url=>'<url><loc>'+url+'</loc><lastmod>'+date+'</lastmod></url>').join('\n')+'\n</urlset>\n';
const sitemap = (rows,date) => put('sitemap.xml',xml(rows,date));
const now = () => snapshot(dist);
const entries = (...names) => names.map(rel=>{const b=fs.readFileSync(path.join(dist,rel));return {path:rel,sha256:hash(b),bytes:b.length,executable:false};});
try {
  assert.equal(leafPath(home),'index.html');
  for(const url of [home,paper,atlas,video]) put(leafPath(url),'page: '+url+'\n');
  sitemap([paper,video,home]);
  const base=now(); assert.deepEqual(Object.keys(base),[home,paper,video].sort());
  assert.equal(base[video],hash('page: '+video+'\n')); assert.deepEqual(diff(base,base),[]);
  assert.deepEqual(diff({},base),Object.keys(base));
  sitemap([home,paper,video],'2030-02-21'); put('opaque.dat','not a sitemap route');
  assert.deepEqual(diff(base,now()),[]);
  sitemap([paper,home,atlas]);put(leafPath(paper),'substantive change with unchanged lastmod');
  const changed=now();assert.deepEqual(diff(base,changed),[paper,atlas,video].sort());
  assert.deepEqual(diff(changed,{}),Object.keys(changed).sort());
  for(const url of [host,host+'/article',host+'/../etc/',host+'//elsewhere/',host+'/x%2fy/',host+'/x/./y/',
    host+'/%2e%2e/',host+'/safe/?x',host+'/safe/#x',host+'/.hidden/',host+'/\\x/',host+':443/',host+'/x/\n',
    'http://evidencepress.org/','https://user@evidencepress.org/','https://evidencepress.org.example/','https://other.org/']) {
    assert.throws(()=>leafPath(url)); assert.throws(()=>diff({[url]:hash('old')},{}));
  }
  assert.throws(()=>diff({[home]:false},base)); assert.throws(()=>diff(Object.create({x:1}),base));
  for(const invalid of [xml([]),xml([home,home]),xml([host+'/missing/']),xml([home]).replace('</url>',''),
    xml([home]).replace('<loc>','<location>'),xml([home]).replace('</urlset>','<broken/></urlset>'),
    xml([home]).replace('<urlset ','<!DOCTYPE x><urlset '),xml([home]).replace('</urlset>','')]) {
    put('sitemap.xml',invalid); assert.throws(now);
  }
  sitemap([paper]);
  const leaf=leafPath(paper),copy=fs.readFileSync(path.join(dist,leaf)),alias='releases/paper.html';
  const sealed=entries('sitemap.xml',leaf); assert.deepEqual(snapshot(dist,sealed),now());
  assert.throws(()=>snapshot(dist,[...sealed,sealed[0]]));assert.throws(()=>snapshot(dist,sealed.slice(1)));
  assert.throws(()=>snapshot(dist,sealed.map(row=>({...row,bytes:row.bytes+1}))));
  const beforeMap=fs.readFileSync(path.join(dist,'sitemap.xml'));
  sitemap([paper],'2027-01-01');assert.throws(()=>snapshot(dist,sealed));put('sitemap.xml',beforeMap);
  put(leaf,'bad');assert.throws(()=>snapshot(dist,sealed));put(leaf,copy);
  put(alias,'different bytes');assert.throws(now,/ambiguous/);
  put(alias,copy);assert.throws(()=>snapshot(dist,sealed));const aliasSealed=entries('sitemap.xml',leaf,alias);
  assert.deepEqual(snapshot(dist,aliasSealed),now()); fs.unlinkSync(path.join(dist,alias));assert.throws(()=>snapshot(dist,aliasSealed));
  put('_redirects','/old /new 302'); assert.throws(now);fs.unlinkSync(path.join(dist,'_redirects'));
  const foreign=path.join(root,'outside');
  fs.writeFileSync(foreign,copy); fs.symlinkSync(foreign,path.join(dist,alias)); assert.throws(now);
  fs.unlinkSync(path.join(dist,alias));
  for(const rel of ['sitemap.xml',leaf,'releases/paper']) {
    const abs=path.join(dist,rel),saved=path.join(root,'saved');
    fs.renameSync(abs,saved);fs.symlinkSync(saved,abs);assert.throws(now);fs.unlinkSync(abs);fs.renameSync(saved,abs);
  }
  const linked=path.join(root,'alias-root');fs.symlinkSync(dist,linked);assert.throws(()=>snapshot(linked));
  console.log('indexnow-delta: content changes, additions, removals, deterministic ordering, sealed inputs, legacy dual route, scope and unsafe path/format fixtures passed');
} finally {fs.rmSync(root,{recursive:true,force:true});}
