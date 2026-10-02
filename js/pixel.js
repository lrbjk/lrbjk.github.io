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
    const project = event.target.closest('[data-project-open]');
    if (project) document.getElementById(project.dataset.projectOpen)?.showModal();
    const filter = event.target.closest('[data-project-filter]');
    if (filter) {
      const portfolio = filter.closest('.portfolio');
      portfolio.querySelectorAll('[data-project-filter]').forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
      portfolio.querySelectorAll('[data-project-category]').forEach(card => { card.hidden = filter.dataset.projectFilter !== '全部' && card.dataset.projectCategory !== filter.dataset.projectFilter; });
    }
    if (event.target.matches('.portfolio-dialog')) {
      const rect = event.target.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.target.close();
    }
    const activity = event.target.closest('[data-activity-detail]');
    if (activity) activity.closest('.activity-year-panel').querySelector('.activity-detail').textContent = activity.dataset.activityDetail;
    if (event.target.closest('.backtop')) window.scrollTo({ top: 0, behavior: 'smooth' });
    if (event.target.closest('.turn-comment')) document.querySelector('.comments-intro')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.addEventListener('DOMContentLoaded', sync);
  document.addEventListener('change', event => {
    if (!event.target.matches('.activity-year-select')) return;
    event.target.closest('.blog-activity').querySelectorAll('.activity-year-panel').forEach(panel => { panel.hidden = panel.dataset.year !== event.target.value; });
  });
  $(document).on('pjax:complete', sync);
})();
