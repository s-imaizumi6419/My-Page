// スマホ用メニューの開閉
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  // 作品ページのカテゴリ絞り込み
  const filters = document.querySelectorAll('.filters button');
  filters.forEach(b => b.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const cat = b.dataset.filter;
    document.querySelectorAll('[data-category]').forEach(card => {
      card.hidden = !(cat === 'all' || card.dataset.category === cat);
    });
  }));

  // フッターの年を自動更新
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
