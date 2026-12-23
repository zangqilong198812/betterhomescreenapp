const $ = selector => document.querySelector(selector);
let token, before, generation = 0;
const statusLine = $('[role=status]');
const list = $('#items');
async function api(path, data) {
  const res = await fetch('/admin/feedback' + path, {
    method: data ? 'PATCH' : 'GET',
    headers: {Authorization:'Bearer ' + token, 'Content-Type':'application/json'},
    body: JSON.stringify(data), cache:'no-store'
  });
  if (!res.ok) throw Error(({401:'密钥无效',429:'请稍后重试'})[res.status] || '操作失败，请重试');
  return res.json();
}
function el(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
function card(item) {
  const row = el('article','');
  const meta = el('div','');
  const date = new Date(item.created_at.replace(' ','T') + 'Z').toLocaleString();
  const toggle = el('button', item.done ? '重新打开' : '标为已处理');
  toggle.onclick = async () => {
    toggle.disabled = true;
    try {
      await api('',{seq:item.seq,done:!item.done});
      item.done = !item.done;
      if ($('select').value === 'all') row.replaceWith(card(item));
      else row.remove();
      if (!list.children.length) load();
    } catch (error) { statusLine.textContent = error.message; toggle.disabled = false; }
  };
  meta.append(el('small', '#' + item.seq + ' · ' + date + (item.done ? ' · 已处理' : ' · 待处理')),toggle);
  row.append(meta,el('p',item.message),el('small',item.email || '未留邮箱'));
  return row;
}
async function load(append = false) {
  const current = ++generation;
  statusLine.textContent = '正在加载…';
  $('#more').disabled = true;
  try {
    const page = await api('?status=' + $('select').value + (append ? '&before=' + before : ''));
    if (current !== generation) return;
    $('form').hidden = true;
    $('input').value = '';
    $('section').hidden = $('#out').hidden = false;
    if ($('#tabs').hidden) {
      $('#tabs').hidden=false;
      $('h2').textContent='反馈收件箱';
      switchTab();
    }
    if (!append) list.replaceChildren();
    page.items.forEach(item => list.append(card(item)));
    before = page.items.at(-1)?.seq;
    $('#more').hidden = !page.more;
    statusLine.textContent = list.children.length ? '' : '暂无反馈';
  } catch (error) {
    if (current === generation) statusLine.textContent = error.message;
  } finally { $('#more').disabled = false; }
}
$('form').onsubmit = event => {
  event.preventDefault();
  token = $('input').value.trim();
  load();
};
$('#out').onclick = () => location.reload();
$('#refresh').onclick = $('select').onchange = () => load();
$('#more').onclick = () => load(true);
const frame = $('#studio');
function switchTab() {
  if ($('#tabs').hidden) return;
  const active = location.hash === '#wallpapers';
  document.body.classList.toggle('editing',active);
  $('#papers').classList.toggle('is-active',active);
  $('#inbox').classList.toggle('is-active',!active);
  frame.hidden = !active;
  if (active && !frame.src) frame.src = '/admin/wallpapers/index.html';
  if (!active && frame.src) frame.contentWindow.postMessage('pause',location.origin);
}
$('#papers').onclick = () => location.hash='wallpapers';
$('#inbox').onclick = () => location.hash='feedback';
window.onhashchange = switchTab;
window.addEventListener('message',event=>{
  if(event.origin===location.origin && event.source===frame.contentWindow && event.data==='studio-ready')
    frame.contentWindow.postMessage({token},location.origin);
});
