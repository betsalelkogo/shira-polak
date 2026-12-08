(function () {
  var S = window.SITE;

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Reveal on scroll */
  var io = 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px' })
    : null;

  function observeReveals(root) {
    (root || document).querySelectorAll('.reveal:not(.is-visible)').forEach(function (el) {
      if (io) io.observe(el);
      else el.classList.add('is-visible');
    });
  }

  /* Header: solid background after scrolling */
  var header = document.getElementById('site-header');
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile navigation */
  var toggle = document.getElementById('nav-toggle');
  toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'סגירת תפריט' : 'פתיחת תפריט');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) toggle.click();
  });

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Contact details */
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    var tel = S.phone.replace(/[^\d+]/g, '');
    el.innerHTML =
      '<li><a href="tel:' + tel + '">' + ICONS.phone + '<span>' + esc(S.phone) + '</span></a></li>' +
      '<li><a href="mailto:' + esc(S.email) + '">' + ICONS.mail + '<span>' + esc(S.email) + '</span></a></li>' +
      '<li><a href="https://wa.me/' + S.whatsapp + '" target="_blank" rel="noopener">' + ICONS.whatsapp + '<span>דברו איתי בוואטסאפ</span></a></li>';
  });

  /* Project cards */
  function card(p) {
    return (
      '<a class="project-card reveal" href="project.html?p=' + encodeURIComponent(p.slug) + '">' +
        '<div class="project-card__media"><img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '" loading="lazy"></div>' +
        '<div class="project-card__body">' +
          '<span class="project-card__meta">' + esc(p.type) + ' · ' + esc(p.location) + '</span>' +
          '<h3 class="project-card__title">' + esc(p.title) + '</h3>' +
          '<span class="project-card__cta">לצפייה בפרויקט</span>' +
        '</div>' +
      '</a>'
    );
  }

  document.querySelectorAll('[data-projects-grid]').forEach(function (grid) {
    var limit = parseInt(grid.dataset.limit, 10) || S.projects.length;
    var filters = document.querySelector('[data-project-filters]');

    function render(type) {
      var list = S.projects.filter(function (p) { return !type || p.type === type; }).slice(0, limit);
      grid.innerHTML = list.map(card).join('');
      observeReveals(grid);
    }

    if (filters) {
      var types = S.projects.map(function (p) { return p.type; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
      filters.innerHTML = [''].concat(types).map(function (t) {
        return '<button type="button" class="chip' + (t ? '' : ' is-active') + '" data-type="' + esc(t) + '">' + (t ? esc(t) : 'הכול') + '</button>';
      }).join('');
      filters.addEventListener('click', function (e) {
        var btn = e.target.closest('.chip');
        if (!btn) return;
        filters.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('is-active', c === btn); });
        render(btn.dataset.type);
      });
    }
    render('');
  });

  /* Single project page */
  var projectRoot = document.querySelector('[data-project]');
  if (projectRoot) {
    var slug = new URLSearchParams(location.search).get('p');
    var idx = S.projects.findIndex(function (p) { return p.slug === slug; });
    if (idx === -1) idx = 0;
    var p = S.projects[idx];
    var next = S.projects[(idx + 1) % S.projects.length];
    var prev = S.projects[(idx - 1 + S.projects.length) % S.projects.length];

    document.title = p.title + ' | ' + S.name + ' – ' + S.role;
    document.querySelector('[data-project-hero]').style.backgroundImage = 'url("' + p.cover + '")';
    document.querySelector('[data-project-title]').textContent = p.title;
    document.querySelector('[data-project-meta]').innerHTML =
      [['סוג', p.type], ['מיקום', p.location], ['גודל', p.size], ['שנה', p.year]]
        .filter(function (m) { return m[1]; })
        .map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + esc(m[1]) + '</dd></div>'; })
        .join('');
    document.querySelector('[data-project-text]').innerHTML =
      p.description.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');

    var all = [p.cover].concat(p.images);
    var gallery = document.querySelector('[data-project-gallery]');
    gallery.innerHTML = all.map(function (src, i) {
      return '<button type="button" class="gallery__item reveal" data-index="' + i + '" aria-label="הגדלת תמונה ' + (i + 1) + '">' +
        '<img src="' + esc(src) + '" alt="' + esc(p.title) + ' – תמונה ' + (i + 1) + '" loading="lazy"></button>';
    }).join('');

    document.querySelector('[data-project-nav]').innerHTML =
      '<a href="project.html?p=' + prev.slug + '" class="project-nav__link"><span>לפרויקט הקודם</span><strong>' + esc(prev.title) + '</strong></a>' +
      '<a href="project.html?p=' + next.slug + '" class="project-nav__link project-nav__link--next"><span>לפרויקט הבא</span><strong>' + esc(next.title) + '</strong></a>';

    setupLightbox(gallery, all, p.title);
  }

  function setupLightbox(gallery, images, title) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'גלריית תמונות');
    box.hidden = true;
    box.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="סגירה">×</button>' +
      '<button type="button" class="lightbox__arrow lightbox__arrow--prev" aria-label="התמונה הקודמת">›</button>' +
      '<img alt="">' +
      '<button type="button" class="lightbox__arrow lightbox__arrow--next" aria-label="התמונה הבאה">‹</button>' +
      '<span class="lightbox__count"></span>';
    document.body.appendChild(box);

    var img = box.querySelector('img');
    var count = box.querySelector('.lightbox__count');
    var current = 0;
    var lastFocus;

    function show(i) {
      current = (i + images.length) % images.length;
      img.src = images[current];
      img.alt = title + ' – תמונה ' + (current + 1);
      count.textContent = (current + 1) + ' / ' + images.length;
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      box.querySelector('.lightbox__close').focus();
    }
    function close() {
      box.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }

    gallery.addEventListener('click', function (e) {
      var item = e.target.closest('.gallery__item');
      if (item) open(parseInt(item.dataset.index, 10));
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lightbox__close')) close();
      else if (e.target.classList.contains('lightbox__arrow--next')) show(current + 1);
      else if (e.target.classList.contains('lightbox__arrow--prev')) show(current - 1);
    });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(current + 1);
      if (e.key === 'ArrowRight') show(current - 1);
    });
  }

  /* Testimonials */
  var testimonials = document.querySelector('[data-testimonials]');
  if (testimonials) {
    if (!S.testimonials.length) {
      testimonials.closest('section').remove();
    } else {
      testimonials.innerHTML = S.testimonials.map(function (t) {
        return '<figure class="testimonial reveal"><blockquote>' + esc(t.text) + '</blockquote><figcaption>' + esc(t.name) + '</figcaption></figure>';
      }).join('');
    }
  }

  /* Contact forms */
  document.querySelectorAll('[data-contact-form]').forEach(function (form) {
    var status = form.querySelector('.form__status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = Object.fromEntries(new FormData(form));

      if (!S.formEndpoint) {
        var text = 'היי שירה, שמי ' + data.name + '.\n' +
          (data.project ? 'סוג הפרויקט: ' + data.project + '\n' : '') +
          (data.message ? data.message + '\n' : '') +
          'טלפון: ' + data.phone;
        window.open('https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        status.textContent = 'נפתח חלון וואטסאפ עם הפרטים שלך – נשאר רק ללחוץ על שליחה.';
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      status.textContent = 'שולח...';
      fetch(S.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          form.reset();
          status.textContent = 'תודה! הפרטים התקבלו ואחזור אלייך בהקדם.';
        })
        .catch(function () {
          status.textContent = 'משהו השתבש בשליחה. אפשר לנסות שוב או לפנות אליי בוואטסאפ.';
        })
        .finally(function () {
          btn.disabled = false;
        });
    });
  });

  observeReveals();
})();
