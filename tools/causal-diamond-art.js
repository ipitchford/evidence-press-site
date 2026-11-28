'use strict';
exports.description = 'The same wave area of 6.502 lies between flat areas 6.283 and 7.011. The flat diamonds match elapsed time and optical clock respectively. Points lie on one linear area scale.';
exports.draw = (wave, flat) => {
  const x = v => 110 + (v - 6.2) * 1160;
  const marks = [[6.283, 'Flat · wristwatch', flat, 232], [6.502, 'Wave edge', wave, 165], [7.011, 'Flat · optical clock', flat, 232]];
  return '<g font-family="Georgia,serif" fill="#fff3e1"><text x="82" y="68" font-size="40">One edge, two flat comparisons</text></g>' +
    '<path d="M85 278H1120" stroke="#ced5cd" stroke-width="2"/>' +
    marks.map(([v,label,col,y]) => '<g fill="'+col+'" text-anchor="middle"><path d="M'+x(v)+' '+(y+10)+'V278" stroke="'+col+'" stroke-width="2"/><circle cx="'+x(v)+'" cy="278" r="9"/><text font-family="sans-serif" x="'+x(v)+'" y="'+(y-32)+'" font-size="26">'+label+'</text><text font-family="Georgia,serif" x="'+x(v)+'" y="'+y+'" font-size="29">'+v.toFixed(3)+'</text></g>').join('') +
    '<text x="82" y="354" fill="#eaece8" font-family="sans-serif" font-size="23">Edge area  ·  constant vacuum wave  ·  cap fraction 0.1</text>';
};
