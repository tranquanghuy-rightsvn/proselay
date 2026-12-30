/* Google Tag Manager. In the EEA, the UK and Switzerland it loads only after the visitor accepts. */
(function () {
	var ASK = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH AX GP MQ GF RE YT MF GI JE GG IM'.split(' ');
	var KEY = 'proselay-analytics', bar, loaded = false;

	function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
	function save(value) { try { localStorage.setItem(KEY, value); } catch (e) { /* Private mode: ask again next time. */ } }

	function load() {
		if (loaded) return;
		loaded = true;
		window.dataLayer = window.dataLayer || [];
		window.gtag = function () { window.dataLayer.push(arguments); };
		window.gtag('js', new Date());
		var s = document.createElement('script');
		s.async = true;
		s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P2GKKMLX';
		document.head.appendChild(s);
	}

	function clearCookies() {
		document.cookie.split(';').forEach(function (c) {
			var name = c.split('=')[0].trim();
			if (!/^_ga/.test(name)) return;
			['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(function (d) {
				document.cookie = name + '=; path=/; max-age=0' + d;
			});
		});
	}

	function choose(value) {
		save(value);
		bar.remove();
		bar = null;
		if (value === 'yes') return load();
		// Stops the last hit Analytics would send while the page reloads.
		window['ga-disable-G-R130HCDHK4'] = true;
		clearCookies();
		// Analytics already running on this page stops with a reload.
		if (loaded) location.reload();
	}

	function ask() {
		if (bar) return;
		bar = document.createElement('section');
		bar.className = 'consent';
		bar.setAttribute('aria-label', 'Cookie choice');
		bar.innerHTML = '<p>May we use Google Analytics cookies to see how visitors use this site? <a href="/privacy/">Privacy policy</a></p><div><button type="button" class="btn small ghost" data-choice="no">Decline</button><button type="button" class="btn small ghost" data-choice="yes">Accept</button></div>';
		bar.addEventListener('click', function (e) {
			var value = e.target.getAttribute('data-choice');
			if (value) choose(value);
		});
		document.body.appendChild(bar);
	}

	function start(country) {
		// An unknown country is treated as one where we must ask.
		if (country && ASK.indexOf(country) < 0) return load();
		var link = document.querySelector('[data-cookie-settings]');
		link.hidden = false;
		link.addEventListener('click', ask);
		if (saved() === 'yes') return load();
		clearCookies();
		if (saved() !== 'no') ask();
	}

	fetch('/cdn-cgi/trace', { cache: 'no-store' })
		.then(function (r) { return r.ok ? r.text() : ''; })
		.then(function (t) { var m = /^loc=([A-Z]{2})$/m.exec(t); return m && m[1] !== 'XX' ? m[1] : ''; })
		.catch(function () { return ''; })
		.then(start);
})();
