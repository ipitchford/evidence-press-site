'use strict';
// The parent Paper 10 worked example, replayed by paper10_example in check_novelty.py.
// Reference: finite-sample-affine-diversification. One branching diagram and a contrast.
const gold='#ffcf78', mint='#75edda', ivory='#fff8e8', muted='#cee1e8';
const colors=[gold,mint,ivory];
const description='One biased coin. Stop on heads, otherwise toss twice. The fixed-time score pays 1 on H, 25/16 on TH and 25/34 on TT. With heads probability 4/5 its stopped mean is 367/340, above the validity ceiling of 1.';
const txt=(x,y,s,n,c=ivory,anchor='start',font='Georgia,serif')=>`<text class="og-hide" x="${x}" y="${y}" fill="${c}" font-size="${n}" font-family="${font}" text-anchor="${anchor}">${s}</text>`;
function coin(x,y,h){
 const c=h==='H'?gold:mint;
 let marks='';
 for(let i=0;i<32;i++)marks+=`<path d="M0 -33v3" transform="rotate(${i*11.25})" stroke="${c}" stroke-width="1.5"/>`;
 return `<g transform="translate(${x} ${y})"><circle cy="5" r="37" fill="#091820"/><circle r="36" fill="#152832" stroke="${c}" stroke-width="3"/>${marks}<circle r="26" fill="${c}" fill-opacity=".13" stroke="${c}"/></g>${txt(x,y+11,h,33,c,'middle')}`;
}
function tree(){
 return '<g fill="none" stroke-width="3"><path stroke="'+gold+'" d="M69 185 C155 185 160 83 236 83 H524 M236 277 C324 277 334 197 412 197 H524"/><path stroke="'+mint+'" d="M69 185 C155 185 160 277 236 277 C320 277 332 317 412 317 H524"/></g><circle cx="69" cy="185" r="8" fill="'+ivory+'"/>'+coin(236,83,'H')+coin(236,277,'T')+coin(412,197,'H')+coin(412,317,'T')+txt(555,96,'1',40,gold)+txt(555,210,'25/16',40,gold)+txt(555,330,'25/34',40,mint);
}
function draw(){
 return tree()+'<path d="M704 42v316" stroke="'+muted+'" opacity=".34"/>'+txt(754,76,'STOP ON HEADS',23,mint,'start','Arial,sans-serif')+txt(754,124,'Otherwise toss again.',34)+txt(754,177,'Heads probability 4/5',24,muted)+txt(754,260,'367/340 &gt; 1',56,gold)+txt(754,312,'Mean score at the stop',28)+txt(754,348,'exceeds the validity limit.',28);
}
const thumbnailHero=()=>'<div class="eq-label">A TWO-TOSS STOPPING RULE</div><svg viewBox="28 30 655 335" style="width:100%;height:218px">'+tree()+'</svg><div class="eq">Stopped mean <span class="hl">367/340 &gt; 1</span></div>';
module.exports={draw,colors,description,thumbnailHero};
