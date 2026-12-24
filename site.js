/* Ashenford International — shared script for every page. */
(function () {
  // Email address is assembled here so it is harder for spam robots to collect.
  var EMAIL = 'info' + '@' + 'ashenfordinternational.com';
  document.querySelectorAll('.email-link').forEach(function (a) {
    a.textContent = EMAIL;
    a.href = 'mailto:' + EMAIL;
  });

  document.querySelectorAll('.yr').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Menu button on phones and tablets
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Contact form (contact.html). Messages are delivered by Web3Forms.
  var form = document.getElementById('contactForm');
  if (form) {
    // Links such as contact.html?topic=bid open the form with the subject already chosen.
    var topics = {
      bid: 'Bid invitation (construction)',
      remodel: 'Remodel or renovation',
      furnishings: 'Furnishing a property',
      hotel: 'Hotel management'
    };
    var want = new URLSearchParams(location.search).get('topic');
    if (want && topics[want]) document.getElementById('f-topic').value = topics[want];

    var statusEl = document.getElementById('formStatus');
    var send = document.getElementById('sendBtn');
    var say = function (msg, kind) { statusEl.textContent = msg; statusEl.className = kind; };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      send.disabled = true;
      var label = send.textContent;
      send.textContent = 'Sending…';
      var data = Object.fromEntries(new FormData(form).entries());
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json(); })
        .then(function (out) {
          if (out.success) { form.reset(); say('Message sent. We will reply by email or phone.', 'ok'); statusEl.focus(); }
          else { say('Your message was not sent. Please email ' + EMAIL + ' instead.', 'err'); }
        })
        .catch(function () { say('Your message was not sent because the connection failed. Please email ' + EMAIL + ' instead.', 'err'); })
        .finally(function () { send.disabled = false; send.textContent = label; });
    });
  }

  // Work-with-us page (careers.html): language switch and the Microsoft Forms questionnaire.
  var frame = document.getElementById('formFrame');
  if (frame) {
    // Share link from Microsoft Forms (Collect responses > Copy link)
    var FORM_URL = 'https://forms.cloud.microsoft/r/aYxyQHbQHU';
    frame.src = FORM_URL + (FORM_URL.indexOf('?') > -1 ? '&' : '?') + 'embed=true';
    document.getElementById('formLink').href = FORM_URL;

    var setLang = function (l) {
      document.body.dataset.lang = l;
      document.querySelectorAll('.lang button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.l === l ? 'true' : 'false');
      });
      try { localStorage.setItem('lang', l); } catch (e) {}
    };
    var start = 'en';
    try { start = localStorage.getItem('lang') || ((navigator.language || '').toLowerCase().indexOf('es') === 0 ? 'es' : 'en'); } catch (e) {}
    setLang(start);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.l); });
    });
  }
})();
