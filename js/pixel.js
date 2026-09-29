(() => {
  const sync = () => {
    const article = !!document.querySelector('.article-container');
    document.body.classList.toggle('page-article', article);
    document.querySelectorAll('.main-container, .main-right, .main-right-wrapper').forEach(el => el.classList.toggle('is-article', article));
    document.querySelectorAll('.header-menu a, .main-left--menu a').forEach(link => {
      const active = link.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '');
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('.post-card-cover img').forEach(img => {
      const fallback = () => { img.hidden = true; img.parentElement.classList.add('cover-fallback'); };
      img.addEventListener('error', fallback, { once: true });
      if (img.complete && !img.naturalWidth) fallback();
    });
  };
  document.addEventListener('click', event => {
    const activity = event.target.closest('[data-activity-detail]');
    if (activity) activity.closest('.blog-activity').querySelector('.activity-detail').textContent = activity.dataset.activityDetail;
    if (event.target.closest('.backtop')) window.scrollTo({ top: 0, behavior: 'smooth' });
    if (event.target.closest('.turn-comment')) document.querySelector('.comments-intro')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.addEventListener('DOMContentLoaded', sync);
  $(document).on('pjax:complete', sync);
})();
