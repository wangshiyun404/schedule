// The text index loads only after the first search. Every lecture is also a static page.
const search = document.querySelector('#search');
const input = document.querySelector('#query');
const statusLine = document.querySelector('#label');
const catalog = document.querySelector('#catalog');
const results = document.querySelector('#matches');
let data;
let revision = 0;
const normalize = s => s.normalize('NFKC').toLowerCase();
const fetchIndex = async () => {
  const response = await fetch('search-index.json');
  if (!response.ok) throw Error('index');
  return response.json();
};

async function update() {
  const seq = ++revision;
  const term = normalize(input.value.trim());
  results.replaceChildren();
  statusLine.textContent = '';
  catalog.hidden = Boolean(term);
  if (!term) return;
  let entries;
  try {
    data ??= fetchIndex();
    statusLine.textContent = '正在查找…';
    entries = await data;
  } catch {
    if (seq !== revision) return;
    data = undefined;
    statusLine.textContent = '搜索索引暂时没有加载成功，可以从下面的目录选一讲阅读。';
    catalog.hidden = false;
    return;
  }
  if (seq !== revision) return;
  const found = entries.filter(([k, page, title, text]) =>
    normalize(text).includes(term) || (page <= 1 && normalize(title).includes(term)));
  statusLine.textContent = found.length ? '找到 ' + found.length + ' 处结果，点击可直接读到对应页。' : '没有找到相关内容。试试换一个关键词或英文缩写。';
  let n = 0;
  function next() {
    const end = Math.min(n + 20, found.length);
    for (; n < end; n++) {
      const [k, page, title, text] = found[n];
      const a = document.createElement('a');
      a.className = 'hit';
      a.href = 'lecture-' + k + '.html' + (page ? '#p' + page : '');
      a.textContent = '第 ' + k + ' 讲 · ' + title + (page ? '　原页 ' + page : '　录像导读');
      const p = document.createElement('p');
      const normalized = text.normalize('NFKC');
      const i = normalized.toLowerCase().indexOf(term);
      if (i < 0) p.textContent = text.slice(0, 120);
      else {
        const mark = document.createElement('mark');
        mark.textContent = normalized.slice(i, i + term.length);
        p.append(i > 32 ? '…' : '', normalized.slice(Math.max(0, i - 32), i),
          mark, normalized.slice(i + term.length, i + term.length + 78),
          normalized.length > i + term.length + 78 ? '…' : '');
      }
      a.append(p);
      results.append(a);
    }
    if (n < found.length) {
      const more = document.createElement('button');
      more.className = 'more';
      more.textContent = '继续查看';
      more.onclick = () => { more.remove(); next(); };
      results.append(more);
    }
  }
  next();
}
input.addEventListener('input', update);
for (const b of search.querySelectorAll('.keywords button')) {
  b.onclick = () => { input.value = b.id === 'clear' ? '' : b.textContent; update(); };
}
search.hidden = false;
update();
