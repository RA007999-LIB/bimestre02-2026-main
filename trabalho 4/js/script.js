document.addEventListener('DOMContentLoaded', () => {
  const accordionEl = document.getElementById('consolesAccordion');
  const btnExpandAll = document.getElementById('btnExpandAll');
  const btnCollapseAll = document.getElementById('btnCollapseAll');

  document.querySelectorAll('[data-open-accordion]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('data-open-accordion');
      const targetCollapse = document.getElementById(targetId);
      if (!targetCollapse) return;

      e.preventDefault();
      if (accordionEl) {
        accordionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      setTimeout(() => {
        const instance = window.bootstrap.Collapse.getOrCreateInstance(targetCollapse, { toggle: false });
        instance.show();
      }, 180);
    });
  });

  if (btnExpandAll && accordionEl) {
    btnExpandAll.addEventListener('click', () => {
      accordionEl.querySelectorAll('.accordion-collapse').forEach((el) => {
        if (!el.classList.contains('show')) {
          el.classList.add('show');
          const trigger = document.querySelector(`[data-bs-target="#${el.id}"]`);
          if (trigger) {
            trigger.classList.remove('collapsed');
            trigger.setAttribute('aria-expanded', 'true');
          }
        }
      });
    });
  }

  if (btnCollapseAll && accordionEl) {
    btnCollapseAll.addEventListener('click', () => {
      accordionEl.querySelectorAll('.accordion-collapse').forEach((el) => {
        const instance = window.bootstrap.Collapse.getOrCreateInstance(el, { toggle: false });
        instance.hide();
      });
    });
  }
});