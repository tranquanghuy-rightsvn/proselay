(function () {
	'use strict';

	/* Before/after slider */
	document.querySelectorAll('[data-cmp]').forEach(function (box) {
		var range = box.querySelector('input');
		function set() { box.style.setProperty('--x', range.value + '%'); }
		range.addEventListener('input', set);
		set(); // browsers may restore an earlier value on reload
	});

	/* Pro price and checkout links */
	var form = document.querySelector('[data-plan]');
	if (!form) return;
	var PRICES = { annual: { 1: 59, 5: 129, 25: 249 }, lifetime: { 1: 149, 5: 299, 25: 599 } };
	var buy = form.querySelector('[data-buy]'), trial = form.querySelector('[data-trial]');
	var base = buy.href.split('licenses/')[0];

	function choice() {
		var data = new FormData(form);
		return { sites: +data.get('sites'), cycle: data.get('cycle') };
	}
	function render() {
		var c = choice(), sites = c.sites === 1 ? '1 site' : c.sites + ' sites';
		form.querySelector('[data-price]').textContent = '$' + PRICES[c.cycle][c.sites];
		form.querySelector('[data-term]').textContent = (c.cycle === 'annual' ? 'per year for ' : 'once for ') + sites;
		buy.href = base + 'licenses/' + c.sites + '/?billing_cycle=' + c.cycle;
		trial.href = buy.href + '&trial=free';
	}
	form.addEventListener('change', render);
	form.addEventListener('submit', function (e) { e.preventDefault(); });
	render();

	/* The checkout opens over the page. Its script loads on the first click only; without it, the link still works. */
	var loading = null;
	function load() {
		if (!loading) {
			loading = new Promise(function (resolve, reject) {
				var s = document.createElement('script');
				s.src = 'https://checkout.freemius.com/js/v1/';
				s.onload = resolve;
				s.onerror = reject;
				document.head.appendChild(s);
			}).then(function () {
				return new window.FS.Checkout({ product_id: 49961, plan_id: 88449, public_key: 'pk_18eb7bbb01e3c118918634c25eb98', image: 'https://ps.w.org/proselay-ai-article-designer/assets/icon-256x256.png' });
			});
		}
		return loading;
	}
	[buy, trial].forEach(function (link) {
		link.addEventListener('click', function (e) {
			if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
			e.preventDefault();
			var c = choice(), options = { licenses: c.sites, billing_cycle: c.cycle };
			if (link === trial) options.trial = 'free';
			load().then(function (checkout) { checkout.open(options); }).catch(function () { location.href = link.href; });
		});
	});
})();
