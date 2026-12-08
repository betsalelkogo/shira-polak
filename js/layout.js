(function () {
  var S = window.SITE;
  var script = document.currentScript;
  var part = script.dataset.part;
  var page = location.pathname.split('/').pop() || 'index.html';

  var nav = [
    { href: 'index.html', label: 'דף הבית' },
    { href: 'projects.html', label: 'פרויקטים', also: ['project.html'] },
    { href: 'about.html', label: 'אודות' },
    { href: 'contact.html', label: 'יצירת קשר' }
  ];

  var icons = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3z" fill="currentColor"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.5 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5zm0 17.2c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3a7.8 7.8 0 1 1 6.7 3.6zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.4 6.4 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1l-.5-.3z" fill="currentColor"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  };
  window.ICONS = icons;

  function isActive(item) {
    return item.href === page || (item.also || []).indexOf(page) !== -1;
  }

  function social(cls) {
    var out = '';
    if (S.instagram) out += '<a href="' + S.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + icons.instagram + '</a>';
    if (S.facebook) out += '<a href="' + S.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + icons.facebook + '</a>';
    return '<div class="' + cls + '">' + out + '</div>';
  }

  var logo =
    '<a href="index.html" class="logo" aria-label="' + S.name + ' – דף הבית">' +
      '<span class="logo__name">' + S.name + '</span>' +
      '<span class="logo__role">' + S.role + '</span>' +
    '</a>';

  var header =
    '<a class="skip-link" href="#main">דילוג לתוכן</a>' +
    '<header class="site-header" id="site-header">' +
      '<div class="container site-header__inner">' +
        logo +
        '<nav class="site-nav" id="site-nav" aria-label="ניווט ראשי">' +
          '<ul>' +
            nav.map(function (item) {
              return '<li><a href="' + item.href + '"' + (isActive(item) ? ' aria-current="page"' : '') + '>' + item.label + '</a></li>';
            }).join('') +
          '</ul>' +
          social('site-nav__social') +
        '</nav>' +
        '<button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="פתיחת תפריט">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</div>' +
    '</header>';

  var footer =
    '<footer class="site-footer">' +
      '<div class="container site-footer__inner">' +
        '<div class="site-footer__brand">' +
          logo +
          '<p>' + S.tagline + '<br>' + S.area + '</p>' +
        '</div>' +
        '<div class="site-footer__col">' +
          '<h3>ניווט</h3>' +
          '<ul>' + nav.map(function (item) { return '<li><a href="' + item.href + '">' + item.label + '</a></li>'; }).join('') + '</ul>' +
        '</div>' +
        '<div class="site-footer__col">' +
          '<h3>יצירת קשר</h3>' +
          '<ul>' +
            '<li><a href="tel:' + S.phone.replace(/[^\d+]/g, '') + '">' + S.phone + '</a></li>' +
            '<li><a href="mailto:' + S.email + '">' + S.email + '</a></li>' +
          '</ul>' +
          social('site-footer__social') +
        '</div>' +
      '</div>' +
      '<div class="container site-footer__bottom">' +
        '<span>© <span data-year></span> ' + S.name + ' – ' + S.role + '. כל הזכויות שמורות.</span>' +
        '<a href="accessibility.html">הצהרת נגישות</a>' +
      '</div>' +
    '</footer>' +
    '<a class="whatsapp-float" href="https://wa.me/' + S.whatsapp + '" target="_blank" rel="noopener" aria-label="שליחת הודעה בוואטסאפ">' + icons.whatsapp + '</a>';

  script.insertAdjacentHTML('beforebegin', part === 'header' ? header : footer);
})();
