// X/Twitter App 去广告 for Loon
// 删掉时间线里带 promoted 标记的条目
let body = $response.body;
try {
  let obj = JSON.parse(body);
  let removed = 0;
  function isAd(node) {
    if (!node || typeof node !== 'object') return false;
    const id = node.entryId || node.entry_id || '';
    if (typeof id === 'string' && /(^|-)promoted(-|$)/i.test(id)) return true;
    const c = node.content || node;
    if (c && (c.promotedMetadata || c.promoted_metadata)) return true;
    if (node.itemContent && (node.itemContent.promotedMetadata || node.itemContent.promoted_metadata)) return true;
    return false;
  }
  function walk(node) {
    if (Array.isArray(node)) {
      for (let i = node.length - 1; i >= 0; i--) {
        if (isAd(node[i])) { node.splice(i, 1); removed++; }
        else walk(node[i]);
      }
    } else if (node && typeof node === 'object') {
      for (const k in node) walk(node[k]);
    }
  }
  walk(obj);
  if (removed > 0) console.log('X去广告: 移除 ' + removed + ' 条推广');
  body = JSON.stringify(obj);
} catch (e) {}
$done({ body });
