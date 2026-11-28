'use strict';
const { execFileSync } = require('child_process');
const oid = /^[0-9a-f]{40}$/;

// A no-FF GitHub merge with exactly the reviewed tree introduces no new
// public bytes. Stamp that tree with its reviewed PR commit. Operational
// receipts and deploy admission still name the actual production checkout.
function renderSource(root, env = process.env, {allowSourceArchive = false} = {}) {
  function git(...args) {
    return execFileSync('git', args, { cwd: root, env: { ...env, GIT_NO_REPLACE_OBJECTS: '1' },
      stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' }).trim();
  }
  let head;
  try { head = git('rev-parse', 'HEAD'); }
  catch (error) {
    // Offline previews from source archives retain the previous null stamp.
    // Guarded deployment first requires a clean, real repository in snapshot.
    if (allowSourceArchive && !require('fs').existsSync(require('path').join(root,'.git'))) {
      return {head:null, content:null, short:null, date:null};
    }
    throw error;
  }
  function commit(id) {
    const headers = git('cat-file', 'commit', id).split('\n\n', 1)[0].split('\n');
    return { tree: headers[0].replace(/^tree /, ''), parents: headers.filter(h => h.startsWith('parent ')).map(h => h.slice(7)) };
  }
  const merge = commit(head);
  let content = head;
  if (merge.parents.length === 2 && merge.parents.every(id => oid.test(id))) {
    // Use the actual commit headers, not the synthetic topology in shallow
    // clones. A missing second parent cannot establish equivalent output.
    let second;
    try { second = commit(merge.parents[1]); }
    catch (error) {
      throw new Error('Cannot establish the merged render identity; fetch the second parent before building: ' + merge.parents[1], {cause:error});
    }
    if (oid.test(merge.tree) && second.tree === merge.tree && second.parents.length <= 1) content = merge.parents[1];
  }
  return { head, content, short: git('rev-parse', '--short', content), date: git('show', '-s', '--format=%cI', content) };
}
module.exports = { renderSource };
