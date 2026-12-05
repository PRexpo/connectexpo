/* ConnectExpo - lightweight interactivity for static MVP */
(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  // Generic tab/filter buttons (data-filter + data-target-group)
  var filterButtons = document.querySelectorAll('[data-filter]');
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.getAttribute('data-group') || 'default';
      var filter = btn.getAttribute('data-filter');
      document.querySelectorAll('[data-filter][data-group="' + group + '"]').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
      applyFilter(group, filter);
    });
  });

  function applyFilter(group, filter) {
    var items = document.querySelectorAll('[data-filter-item][data-group="' + group + '"]');
    var visibleCount = 0;
    items.forEach(function (item) {
      var status = item.getAttribute('data-status');
      var show = (filter === 'all' || status === filter);
      item.classList.toggle('hidden', !show);
      if (show) visibleCount++;
    });
    var empty = document.querySelector('[data-empty-for="' + group + '"]');
    if (empty) empty.classList.toggle('hidden', visibleCount !== 0);
  }

  // Search filter for expo cards
  var searchInput = document.getElementById('expoSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.toLowerCase().trim();
      var items = document.querySelectorAll('[data-filter-item][data-group="expos"]');
      var activeBtn = document.querySelector('[data-filter][data-group="expos"].active');
      var statusFilter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
      var visibleCount = 0;
      items.forEach(function (item) {
        var status = item.getAttribute('data-status');
        var text = item.textContent.toLowerCase();
        var statusMatch = (statusFilter === 'all' || status === statusFilter);
        var textMatch = (!q || text.indexOf(q) !== -1);
        var show = statusMatch && textMatch;
        item.classList.toggle('hidden', !show);
        if (show) visibleCount++;
      });
      var empty = document.querySelector('[data-empty-for="expos"]');
      if (empty) empty.classList.toggle('hidden', visibleCount !== 0);
    });
  }

  // If URL has ?status=upcoming/today/past on expos page, activate that tab
  var params = new URLSearchParams(window.location.search);
  var statusParam = params.get('status');
  if (statusParam) {
    var targetBtn = document.querySelector('[data-filter][data-group="expos"][data-filter="' + statusParam + '"]');
    if (targetBtn) targetBtn.click();
  }

  // Expo detail: show selected expo based on ?expo=
  var expoKey = params.get('expo');
  if (expoKey) {
    var expoBlocks = document.querySelectorAll('[data-expo]');
    var found = false;
    expoBlocks.forEach(function (block) {
      var match = block.getAttribute('data-expo') === expoKey;
      block.classList.toggle('hidden', !match);
      if (match) found = true;
    });
    var expoFallback = document.getElementById('expoFallback');
    if (expoFallback) expoFallback.classList.toggle('hidden', found);
  }

  // Stall detail: show selected stall based on ?stall=
  var stallKey = params.get('stall');
  if (stallKey) {
    var stallBlocks = document.querySelectorAll('[data-stall]');
    var foundStall = false;
    stallBlocks.forEach(function (block) {
      var match = block.getAttribute('data-stall') === stallKey;
      block.classList.toggle('hidden', !match);
      if (match) foundStall = true;
    });
    var stallFallback = document.getElementById('stallFallback');
    if (stallFallback) stallFallback.classList.toggle('hidden', foundStall);
  }

  // Blog post detail: show selected post based on ?post=
  var postKey = params.get('post');
  if (postKey) {
    var postBlocks = document.querySelectorAll('[data-post]');
    var foundPost = false;
    postBlocks.forEach(function (block) {
      var match = block.getAttribute('data-post') === postKey;
      block.classList.toggle('hidden', !match);
      if (match) foundPost = true;
    });
    var postFallback = document.getElementById('postFallback');
    if (postFallback) postFallback.classList.toggle('hidden', foundPost);
  }

  // Add-stall form: compose a WhatsApp message (no backend needed for MVP)
  var stallForm = document.getElementById('stallForm');
  if (stallForm) {
    stallForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };
      var name = get('businessName');
      var person = get('contactPerson');
      var phone = get('phone');
      var whatsapp = get('whatsapp');
      var category = get('category');
      var products = get('products');
      var expo = get('expoName');
      var address = get('address');
      var message = get('message');

      var lines = [
        'Hello ConnectExpo, I want to list my stall.',
        '',
        'Business/Stall Name: ' + name,
        'Contact Person: ' + (person || '-'),
        'Phone: ' + phone,
        'WhatsApp: ' + (whatsapp || phone),
        'Category: ' + category,
        'Products/Services: ' + products,
        'Expo Name: ' + (expo || '-'),
        'Address: ' + (address || '-'),
        'Message: ' + (message || '-')
      ];

      var text = encodeURIComponent(lines.join('\n'));
      // Replace this number with your real ConnectExpo WhatsApp number before going live.
      var connectExpoNumber = '919999999999';
      var url = 'https://wa.me/' + connectExpoNumber + '?text=' + text;
      window.open(url, '_blank');

      var success = document.getElementById('formSuccess');
      if (success) {
        success.classList.remove('hidden');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      stallForm.reset();
    });
  }

  // Generic contact form (mailto fallback)
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('cName') || {}).value || '';
      var phone = (document.getElementById('cPhone') || {}).value || '';
      var msg = (document.getElementById('cMessage') || {}).value || '';
      var subject = encodeURIComponent('ConnectExpo Enquiry from ' + name.trim());
      var body = encodeURIComponent('Name: ' + name.trim() + '\nPhone: ' + phone.trim() + '\n\nMessage:\n' + msg.trim());
      window.location.href = 'mailto:hello@connectexpo.in?subject=' + subject + '&body=' + body;
      var success = document.getElementById('contactSuccess');
      if (success) success.classList.remove('hidden');
      contactForm.reset();
    });
  }
})();
