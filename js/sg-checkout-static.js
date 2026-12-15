/* The Sacred Guide: static render of the old platform CheckoutWidget (course-checkout step).
   The platform filled this widget at runtime from its store API, which no longer exists, so the
   widget showed only an empty box. This shows the same fields the live checkout showed, with the
   six products the widget offered (titles and prices from the store export). It takes no payment:
   "Complete Order" is inert until a payment method is chosen (see REBUILD_NOTES.md). */
(function () {
  var PRODUCTS = [{"id": 12, "title": "The Sacred Guide Experience: Tier 1", "price": 350}, {"id": 13, "title": "The Sacred Guide Experience: Tier 2", "price": 550}, {"id": 14, "title": "The Sacred Guide Experience: Tier 3", "price": 750}, {"id": 15, "title": "The Sacred Guide Experience: Tier 1 (Pay in Full 10% OFF)", "price": 1890}, {"id": 16, "title": "The Sacred Guide Experience: Tier 2 (Pay in Full 10% OFF)", "price": 2970}, {"id": 17, "title": "The Sacred Guide Experience: Tier 3 (Pay in Full 10% OFF)", "price": 4050}];
  function money(n) { return '$' + Number(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function run() {
    var w = document.getElementById('checkout-widget-content-1568403564693');
    if (!w) return;   // runs twice (after load and at 1.5 s) in case the platform script re-hides the steps
    var q = function (s) { return w.querySelector(s); }, qa = function (s) { return Array.prototype.slice.call(w.querySelectorAll(s)); };
    var hide = function (el) { if (el) { el.classList.add('none'); el.style.display = 'none'; } };
    var show = function (el) { if (el) { el.classList.remove('none'); el.classList.remove('none-soft'); el.style.display = ''; } };
    hide(q('.cart-loader')); hide(q('[data-step="empty"]')); hide(q('[data-step="complete"]'));
    ['[data-step="info"]', '[data-step="address"]', '[data-step="billing"]', '[data-step="billing"] .payment-mehtods-wrapper', '[data-payment="stripe"]', '.checkout-summary', 'a[data-role="continue"]'].forEach(function (s) { show(q(s)); });
    // first-time buyer view: no login / account controls
    hide(q('[data-role="member-login"]')); hide(q('[data-role="password"]')); hide(q('[data-role="no-methods"]'));
    hide(q('[data-payment="no-payment"]'));
    qa('.product-discount-wrapper, .shipping-discount-wrapper, .cod-fee-wrapper, .coupon-code-wrapper, .shipping-wrapper').forEach(hide);
    var title = q('.address-title'); if (title) title.textContent = title.getAttribute('data-billing-label') || 'Address Information';
    qa('select[name="shippingCountry"], select[name="billingCountry"]').forEach(function (s) { if (!s.options.length) { var o = document.createElement('option'); o.textContent = 'United States'; o.value = 'US'; s.appendChild(o); } });
    var st = q('[data-payment="stripe"] input'); if (st) st.checked = true;
    if (!document.getElementById('sg-checkout-css')) { var css = document.createElement('style'); css.id = 'sg-checkout-css';
      css.textContent = '#checkout-widget-content-1568403564693 .sg-card-field{display:flex;justify-content:space-between;align-items:center;box-sizing:border-box;height:44px;margin:10px 0 4px;padding:0 12px;background:#fff;border:1px solid rgba(120,120,120,.3);color:#aab7c4;font:15px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}';
      document.head.appendChild(css); }
    var card = q('.stripe-card-element');
    if (card && !card.children.length) card.innerHTML = '<div class="sg-card-field"><span>Card number</span><span class="sg-card-right">MM / YY&nbsp;&nbsp;&nbsp;CVC</span></div>';
    // product picker (pickProducts, one product at a time)
    var table = q('.cart-table');
    if (table && !table.querySelector('.sg-product-row')) {
      table.innerHTML = PRODUCTS.map(function (p, i) {
        return '<label class="sg-product-row tick-wrapper col20 f-left"><input type="radio" name="sg-product" value="' + p.id + '"' + (i === 0 ? ' checked' : '') + '><span class="description">' + p.title + '</span><span class="qty">1</span><span class="row-total">' + money(p.price) + '</span></label>';
      }).join('');
      var set = function () {
        var sel = table.querySelector('input:checked'); var p = PRODUCTS.filter(function (x) { return String(x.id) === sel.value; })[0];
        qa('.subtotal-value, .grand-total').forEach(function (el) { el.textContent = money(p.price); });
        var sh = q('.shipping-wrapper'); if (sh) sh.style.display = 'none';
      };
      table.addEventListener('change', set); set();
    }
    // the platform put the Complete Order button in the summary (completeButtonsInSummary)
    var nav = q('[data-role="navigation"]'), target = q('[data-role="summary-nav-target"]');
    if (nav && target && !target.children.length) target.appendChild(nav);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 50); }); else setTimeout(run, 50);
  setTimeout(run, 1500); setTimeout(run, 4000);
})();
