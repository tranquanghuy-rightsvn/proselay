// Builds the static site into dist/. Run: npm run build
import { readFileSync as read, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { marked } from 'marked';

export const SITE = {
	url: 'https://proselay.com',
	email: 'support@proselay.com',
	wporg: 'https://wordpress.org/plugins/proselay-ai-article-designer/',
	forum: 'https://wordpress.org/support/plugin/proselay-ai-article-designer/',
	checkout: 'https://checkout.freemius.com/product/49961/plan/88449/',
};

const src = (f) => read(new URL('src/' + f, import.meta.url), 'utf8');
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

rmSync('dist', { recursive: true, force: true });
cpSync('static', 'dist', { recursive: true });

const css = src('site.css');
const demoCss = src('demo.css');
const js = src('site.js');
const files = { css: `site.${hash(css)}.css`, demo: `demo.${hash(demoCss)}.css`, js: `site.${hash(js)}.js` };
writeFileSync('dist/' + files.css, css);
writeFileSync('dist/' + files.demo, demoCss);
writeFileSync('dist/' + files.js, js);

const fill = (html) => html
	.replaceAll('{{email}}', SITE.email)
	.replaceAll('{{wporg}}', SITE.wporg)
	.replaceAll('{{forum}}', SITE.forum)
	.replaceAll('{{checkout}}', SITE.checkout);

function page({ path, title, description, body, home = false, head = '', index = true }) {
	const url = SITE.url + path;
	const nav = (href, label) => `<a href="${href}"${path === href ? ' aria-current="page"' : ''}>${label}</a>`;
	const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${attr(title)}</title>
<meta name="description" content="${attr(description)}">
${index ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Proselay">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#eef0f3">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/icon.png">
<link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
${home ? `<link rel="stylesheet" href="/${files.demo}">\n` : ''}<link rel="stylesheet" href="/${files.css}">
${head}</head>
<body${home ? ' class="home"' : ''}>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
	<a class="logo" href="/"><img src="/icon.svg" alt="" width="32" height="32">Proselay</a>
	<nav aria-label="Main">${nav('/#pro', 'Pro')}${nav('/#pricing', 'Pricing')}${nav('/docs/', 'Docs')}</nav>
	<a class="btn small" href="{{wporg}}">Get it free</a>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
	<p class="logo"><img src="/icon.svg" alt="" width="28" height="28">Proselay</p>
	<nav aria-label="Footer">
		<a href="{{wporg}}">WordPress.org</a><a href="/docs/">Docs</a><a href="{{forum}}">Support forum</a><a href="mailto:{{email}}">{{email}}</a>
		<a href="/terms/">Terms</a><a href="/privacy/">Privacy</a><a href="/refund/">Refunds</a>
	</nav>
	<p class="fine">Payments are handled by Freemius, our reseller. Proselay is an independent plugin and is not affiliated with WordPress, Anthropic, OpenAI or Google.</p>
</div></footer>
<script src="/${files.js}" defer></script>
</body>
</html>
`;
	const out = path.endsWith('.html') ? 'dist' + path : 'dist' + path + 'index.html';
	mkdirSync(out.slice(0, out.lastIndexOf('/')), { recursive: true });
	writeFileSync(out, fill(html));
}

/* ---------- Home ---------- */

const homeTitle = 'Proselay: AI article designer for WordPress';
const homeDescription = 'A WordPress plugin that turns plain posts into designed articles, with the photos, videos, sliders and layouts you ask for. Free for unlimited posts, with your own AI key.';
const home = src('home.html');
// The questions on the page are also the structured data, so the two cannot drift apart.
const text = (s) => fill(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const faq = [...home.matchAll(/<summary>(.*?)<\/summary>\s*<div>(.*?)<\/div>/gs)].map((m) => ({
	'@type': 'Question', name: text(m[1]), acceptedAnswer: { '@type': 'Answer', text: text(m[2]) },
}));
const ld = [
	{
		'@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Proselay AI Article Designer', url: SITE.url + '/',
		applicationCategory: 'BusinessApplication', operatingSystem: 'WordPress 6.2 or later', description: homeDescription, image: SITE.url + '/img/og.png',
		offers: [
			{ '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD', url: SITE.wporg },
			{ '@type': 'Offer', name: 'Pro, 1 site, yearly', price: '59', priceCurrency: 'USD', url: SITE.url + '/#pricing' },
		],
	},
	{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq },
];
page({
	path: '/', home: true, title: homeTitle, description: homeDescription,
	head: ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>\n`).join(''),
	body: home.replace('{{before}}', () => src('demo-before.html')).replace('{{after}}', () => src('demo-after.html').replaceAll('viewbox=', 'viewBox=')),
});

/* ---------- Text pages (Markdown) ---------- */

const pages = [
	['docs', 'Proselay user guide', 'How to install Proselay, connect an AI provider, design and write posts, revise them with comments, and fix common problems.', true],
	['terms', 'Terms of service | Proselay', 'Terms for the Proselay AI Article Designer plugin and Proselay Pro.'],
	['privacy', 'Privacy policy | Proselay', 'What data the Proselay plugin and proselay.com process, why, and your rights.'],
	['refund', 'Refund policy | Proselay', 'Proselay Pro comes with a 14-day money-back guarantee. How to ask for a refund.'],
];
for (const [name, title, description, toc] of pages) {
	const heads = [];
	let html = marked.parse(src(`pages/${name}.md`)).replace(/<h2>(.*?)<\/h2>/g, (_, t) => {
		const id = t.replace(/<[^>]+>|&[^;]+;/g, '').toLowerCase().replace(/^[\da-z]{1,2}\. /, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
		heads.push([id, t]);
		return `<h2 id="${id}">${t}</h2>`;
	}).replaceAll('<table>', '<div class="scroll"><table>').replaceAll('</table>', '</table></div>');
	html = html.replaceAll(SITE.email, (m, i, s) => (s.slice(i - 7, i) === 'mailto:' || s.slice(i - 1, i + m.length + 1).endsWith('<') && s[i - 1] === '>') ? m : `<a href="mailto:${m}">${m}</a>`);
	const side = toc ? `<nav class="toc" aria-label="On this page"><ul>${heads.map(([id, t]) => `<li><a href="#${id}">${t.replace(/^[\da-z]{1,2}\. /, '')}</a></li>`).join('')}</ul></nav>` : '';
	page({ path: `/${name}/`, title, description, body: `<div class="wrap doc${toc ? ' has-toc' : ''}">${side}<article class="prose">${html}</article></div>` });
}

page({
	path: '/404.html', index: false, title: 'Page not found | Proselay', description: 'This page does not exist.',
	body: '<div class="wrap doc"><article class="prose"><h1>This page does not exist</h1><p>The address may be mistyped, or the page has moved. Try the <a href="/">home page</a> or the <a href="/docs/">user guide</a>.</p></article></div>',
});

writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...pages.map((p) => `/${p[0]}/`)].map((p) => `<url><loc>${SITE.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('Built dist/');
