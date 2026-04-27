const quotes = [
  { text: '社發所的教學，不只是課堂裡的知識，而是把社會現場帶進來。', from: '教師口述史摘句範例' },
  { text: 'RCA 案不只是污染事件，也是一段關於工傷、組織與制度改革的歷史。', from: 'RCA 與工傷協會口述史摘句範例' },
  { text: '展覽不是把歷史固定下來，而是讓不同世代重新進入這些問題。', from: '展覽策劃文字範例' }
];
const q = document.querySelector('[data-random-quote]');
if (q) {
  const item = quotes[Math.floor(Math.random() * quotes.length)];
  q.querySelector('.quote').textContent = '「' + item.text + '」';
  q.querySelector('.quote-from').textContent = '——' + item.from;
}
