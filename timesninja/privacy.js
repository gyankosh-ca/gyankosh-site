// Renders /privacy-policy.md. Supports headings, paragraphs, lists, bold, italics and links.
(function () {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(((?:https?:|mailto:|\/)[^)\s]*)\)/g, '<a href="$2">$1</a>');
  function render(md) {
    const out = []; let para = []; let list = null;
    const flushPara = () => { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } };
    const flushList = () => { if (list) { out.push('<' + list.tag + '>' + list.items.map((i) => '<li>' + inline(i) + '</li>').join('') + '</' + list.tag + '>'); list = null; } };
    md.replace(/\r\n?/g, '\n').split('\n').forEach((line) => {
      let m;
      if (!line.trim()) { flushPara(); flushList(); }
      else if ((m = line.match(/^(#{1,3})\s+(.*)$/))) { flushPara(); flushList(); out.push('<h' + m[1].length + '>' + inline(m[2]) + '</h' + m[1].length + '>'); }
      else if ((m = line.match(/^\s*([-*]|\d+\.)\s+(.*)$/))) {
        flushPara(); const tag = /\d/.test(m[1]) ? 'ol' : 'ul';
        if (!list || list.tag !== tag) { flushList(); list = { tag, items: [] }; }
        list.items.push(m[2]);
      }
      else if (list && /^\s+/.test(line)) { list.items[list.items.length - 1] += ' ' + line.trim(); }
      else { flushList(); para.push(line.trim()); }
    });
    flushPara(); flushList();
    return out.join('\n');
  }
  const el = document.getElementById('policy');
  fetch('/privacy-policy.md', { credentials: 'omit' })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then((md) => { el.innerHTML = render(md); })
    .catch(() => {});
})();
