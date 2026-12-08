'use strict';
const bright = '#ffd782', aqua = '#88ded3', dim = '#bccbda';
const colors = [bright, aqua, dim];
const description = 'One unlabelled rooted order has three possible birth orders. Only one gives a chain through the post and the first two births. The fraction is one third.';
function label(x,y,word,size,color,anchor='middle') {
  return '<text class="og-hide" x="'+x+'" y="'+y+'" fill="'+color+'" text-anchor="'+anchor+'" font-family="Georgia,serif" font-size="'+size+'">'+word+'</text>';
}
function diagram(x,y,nums,connected) {
  const vertices=[[x,y+210,'P'],[x-43,y+125,nums[0]],[x+52,y+125,nums[1]],[x-73,y+44,nums[2]]];
  const edges=[[0,1],[0,2],[1,3]];
  let out='<g>';
  for (const [a,b] of edges) {
    const [u,v]=vertices[a], [p,q,number]=vertices[b];
    out+='<path d="M'+u+' '+v+' L'+p+' '+q+'" stroke="'+(number===3?dim:bright)+'" stroke-width="'+(number===3?2:5)+'" fill="none"/>';
  }
  for(const [u,v,n] of vertices) {
    const col=n===3?dim:n==='P'?aqua:bright;
    out+='<circle cx="'+u+'" cy="'+v+'" r="18" fill="#15272e" stroke="'+col+'" stroke-width="'+(n===3?1.5:3)+'"/>'+label(u,v+7,n,21,col);
  }
  out+=label(x-8,y+272,connected?'Chain':'Branch',23,connected?bright:dim);
  return out+'</g>';
}
function sequence(x=0,y=15){return diagram(x+145,y,[1,3,2],true)+diagram(x+405,y,[1,2,3],false)+diagram(x+665,y,[2,1,3],false);}
function draw(){return sequence(18,33)+'<path stroke="#718487" d="M820 50V344"/>'+label(862,110,'FIRST TWO BIRTHS',19,aqua,'start')+label(862,206,'1 in 3',78,bright,'start')+label(862,269,'forms a chain',29,'#f4f3e7','start')+label(862,309,'after the post.',29,'#f4f3e7','start');}
const thumbnailHero=()=>'<svg viewBox="27 0 755 308" style="width:100%;height:220px">'+sequence()+'</svg><div class="eq">Chain fraction <span class="hl">1/3</span></div>';
module.exports={draw,colors,description,thumbnailHero};
