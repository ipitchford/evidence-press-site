'use strict';
/* Licence statements for a release. The text licence is CC0 unless meta.json
 * names another in textLicense, as two releases archived under CC BY 4.0 do.
 * licenseScope says which parts are under other terms. */
const TEXT_LICENSES={
  'CC0-1.0':{name:'CC0 1.0',url:'https://creativecommons.org/publicdomain/zero/1.0/'},
  'CC-BY-4.0':{name:'CC BY 4.0',url:'https://creativecommons.org/licenses/by/4.0/'}
};
const CC0=TEXT_LICENSES['CC0-1.0'].url;
function scope(p){if(p.licenseScope===undefined)return null;if(typeof p.licenseScope!=='string'||!p.licenseScope.trim()||Array.from(p.licenseScope).length>2000)throw new Error('licenseScope must be nonempty plain text of at most 2000 characters');return p.licenseScope;}
function textId(p){
  if(p.textLicense===undefined)return 'CC0-1.0';
  if(!Object.hasOwn(TEXT_LICENSES,p.textLicense))throw new Error(`textLicense must be one of ${Object.keys(TEXT_LICENSES).join(', ')}`);
  if(p.textLicense!=='CC0-1.0'&&!scope(p))throw new Error('textLicense needs a licenseScope that explains the terms');
  return p.textLicense;
}
/* paper.json: the published v1 schema fixes license at CC0-1.0, the terms of the
 * page and this record. Another licence for the release's own text and data goes
 * in textLicense, so programs written for v1 stay correct. */
function fields(p){
  const s=scope(p),text=textId(p),license='CC0-1.0',archiveLicense='LicenseRef-Component-Specific';
  if(!s)return {license};
  if(text!==license)return {license,textLicense:text,archiveLicense,licenseScope:s};
  return {license,licenseAppliesTo:'original prose, data and diagrams only',archiveLicense,licenseScope:s};
}
function jsonld(p){const s=scope(p);return s?{'@type':'CreativeWork',name:'Component-specific licences',description:s}:CC0;}
function html(p,escape){const s=scope(p),t=TEXT_LICENSES[textId(p)],link=`<a href="${t.url}" rel="noopener">${t.name}</a>`;return !s?link:textId(p)==='CC0-1.0'?`Component-specific licences<p class="license-scope">${escape(s)}</p>`:`${link} for text and data; other parts differ<p class="license-scope">${escape(s)}</p>`;}
function yaml(p){const s=scope(p),license=textId(p);return s?`license: ${license}\nlicenseAppliesTo: original prose, data and diagrams only\narchiveLicense: LicenseRef-Component-Specific\nlicenseScope: ${JSON.stringify(s)}`:`license: ${license}`;}
module.exports={TEXT_LICENSES,scope,textId,fields,jsonld,html,yaml};
