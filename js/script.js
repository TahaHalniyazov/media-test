document.addEventListener('DOMContentLoaded', () => {
  const footerColumns = document.querySelectorAll('.footer-column[data-accordion]');

  footerColumns.forEach((col) => {
    const btn = col.querySelector('[data-accordion-toggle]');
    const body = col.querySelector('[data-accordion-body]');
    if (!btn || !body) return;

    btn.addEventListener('click', () => {

      if (window.innerWidth > 768) return;

      const isOpen = col.classList.contains('is-open');

      if (isOpen) {

        body.style.maxHeight = body.scrollHeight + 'px'; 

        void body.offsetHeight;
        body.style.maxHeight = '0px';
        col.classList.remove('is-open');
      } else {
  
        body.style.maxHeight = body.scrollHeight + 'px';
        col.classList.add('is-open');
      }
    });

 
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        body.style.maxHeight = '';
        col.classList.remove('is-open');
      }
    });
  });
});



document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.header__burger');
  const header = document.querySelector('.header');

  if (burger && header) {
    burger.addEventListener('click', () => {
      header.classList.toggle('header--menu-open');
    });
  }
});

