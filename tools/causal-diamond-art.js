'use strict';
// Keep the approved illustration as the artwork master. Namespace its gradient
// because the house frame supplies a separate background with the same id.
const fs = require('fs');
const path = require('path');
const source = fs.readFileSync(path.join(__dirname, 'artwork', 'causal-diamond-edge.svg'), 'utf8');
exports.description = source.match(/<desc>([^<]+)<\/desc>/)[1];
exports.draw = () => source.slice(source.indexOf('<defs>'), source.lastIndexOf('</svg>'))
  .replaceAll('id="bg"', 'id="diamond-edge-bg"').replaceAll('url(#bg)', 'url(#diamond-edge-bg)');
