(function () {
  // Mobile menu toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Product page: keep the chosen option (e.g. size) in sync with the Add to cart button
  var select = document.querySelector('[data-option-select]');
  var button = document.querySelector('.snipcart-add-item');
  if (select && button) {
    var sync = function () { button.setAttribute('data-item-custom1-value', select.value); };
    select.addEventListener('change', sync);
    sync();
  }
})();
