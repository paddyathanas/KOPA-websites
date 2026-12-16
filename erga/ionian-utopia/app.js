/* Ionian Utopia Boutique — static preview of the OpenCart shop (same theme, same data, same prices). */
{
const X = {
  el: { home: 'Αρχική', loading: 'Φόρτωση…', cart_title: 'Καλάθι', remove: 'Αφαίρεση', items_total: 'Προϊόντα', shipping: 'Μεταφορικά', vat: 'ΦΠΑ 24% (περιλαμβάνεται)', vat_no: 'Χωρίς ΦΠΑ (εκτός ΕΕ)', total: 'Σύνολο', country: 'Χώρα αποστολής', payment: 'Τρόπος πληρωμής', cod: 'Αντικαταβολή (μόνο Ελλάδα)', bank: 'Τραπεζική κατάθεση', place: 'Ολοκλήρωση παραγγελίας', preview_order: 'Στην προεπισκόπηση η παραγγελία δεν καταχωρείται. Στο κανονικό e-shop ο πελάτης συμπληρώνει τα στοιχεία του εδώ.', free_ship: 'Δωρεάν', results: 'Αποτελέσματα για «%s»', no_results: 'Δεν βρέθηκαν προϊόντα. Δοκιμάστε άλλη λέξη ή κωδικό (π.χ. K.5714).', wishlist_empty: 'Δεν έχετε αγαπημένα ακόμα.', added_wish: 'Προστέθηκε στα αγαπημένα', removed_wish: 'Αφαιρέθηκε από τα αγαπημένα', choose_colour: 'Επιλέξτε χρώμα / σχέδιο', pref: 'Προτίμηση χρώματος / σχεδίου (προαιρετικό)', load_more: 'Περισσότερα προϊόντα', showing: '%s από %s', no_photo: 'Η φωτογραφία έρχεται σύντομα', newsletter_preview: 'Στην προεπισκόπηση δεν αποθηκεύεται το e-mail.', contact_t: 'Γράψτε μας για οποιαδήποτε απορία: παραγγελίες, αποστολές, κωδικούς προϊόντων.', sort_def: 'Προτεινόμενα', sort_pa: 'Τιμή (χαμηλή > υψηλή)', sort_pd: 'Τιμή (υψηλή > χαμηλή)', sort_na: 'Όνομα (Α - Ω)', photos: 'σε %s από %s προϊόντα', estimated: 'Υπολογισμός για', weight: 'Βάρος δέματος', email: 'Διεύθυνση e-mail', password: 'Κωδικός πρόσβασης', forgot: 'Ξεχάσατε τον κωδικό σας;', returning: 'Συνδεθείτε στον λογαριασμό σας', firstname: 'Όνομα', lastname: 'Επώνυμο', phone: 'Τηλέφωνο', agree: 'Έχω διαβάσει και αποδέχομαι την πολιτική απορρήτου', register_title: 'Δημιουργία λογαριασμού', orders: 'Ιστορικό παραγγελιών', no_orders: 'Δεν έχετε κάνει ακόμα παραγγελίες.', acct_edit: 'Στοιχεία λογαριασμού', acct_addr: 'Διευθύνσεις', acct_pw: 'Αλλαγή κωδικού', acct_note: 'Προεπισκόπηση: ο λογαριασμός αποθηκεύεται μόνο σε αυτόν τον browser. Στο κανονικό e-shop η σύνδεση και η εγγραφή γίνονται στη βάση του καταστήματος.', err_login: 'Συμπληρώστε e-mail και κωδικό (τουλάχιστον 4 χαρακτήρες).', err_reg: 'Συμπληρώστε όλα τα πεδία και αποδεχτείτε την πολιτική απορρήτου.', done_reg: 'Ο λογαριασμός σας δημιουργήθηκε.' },
  en: { home: 'Home', loading: 'Loading…', cart_title: 'Bag', remove: 'Remove', items_total: 'Items', shipping: 'Shipping', vat: 'VAT 24% (included)', vat_no: 'No VAT (outside the EU)', total: 'Total', country: 'Ship to', payment: 'Payment method', cod: 'Cash on delivery (Greece only)', bank: 'Bank transfer', place: 'Place order', preview_order: 'In the preview no order is placed. In the real shop the customer fills in their details here.', free_ship: 'Free', results: 'Results for “%s”', no_results: 'No products found. Try another word or a code (e.g. K.5714).', wishlist_empty: 'Your wishlist is empty.', added_wish: 'Added to your wishlist', removed_wish: 'Removed from your wishlist', choose_colour: 'Please choose a colour / design', pref: 'Preferred colour / design (optional)', load_more: 'More products', showing: '%s of %s', no_photo: 'Photo coming soon', newsletter_preview: 'The e-mail is not stored in the preview.', contact_t: 'Write to us about anything: orders, shipping, product codes.', sort_def: 'Recommended', sort_pa: 'Price (low > high)', sort_pd: 'Price (high > low)', sort_na: 'Name (A - Z)', photos: 'on %s of %s products', estimated: 'Estimate for', weight: 'Parcel weight', email: 'E-mail address', password: 'Password', forgot: 'Forgotten your password?', returning: 'Sign in to your account', firstname: 'First name', lastname: 'Last name', phone: 'Telephone', agree: 'I have read and accept the privacy policy', register_title: 'Create an account', orders: 'Order history', no_orders: 'You have not placed any orders yet.', acct_edit: 'Account details', acct_addr: 'Addresses', acct_pw: 'Change password', acct_note: 'Preview: the account is stored only in this browser. In the real shop sign-in and registration use the shop database.', err_login: 'Please enter your e-mail and password (at least 4 characters).', err_reg: 'Please fill in every field and accept the privacy policy.', done_reg: 'Your account has been created.' }
};
const EU = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE'];
const EUROPE = ['AL','AD','BA','CH','GB','IS','LI','MC','ME','MK','NO','RS','SM','UA','MD'];
const COUNTRIES = [['GR','Ελλάδα','Greece'],['CY','Κύπρος','Cyprus'],['DE','Γερμανία','Germany'],['IT','Ιταλία','Italy'],['FR','Γαλλία','France'],['NL','Ολλανδία','Netherlands'],['BE','Βέλγιο','Belgium'],['AT','Αυστρία','Austria'],['ES','Ισπανία','Spain'],['BG','Βουλγαρία','Bulgaria'],['SE','Σουηδία','Sweden'],['GB','Ηνωμένο Βασίλειο','United Kingdom'],['CH','Ελβετία','Switzerland'],['NO','Νορβηγία','Norway'],['US','ΗΠΑ','United States'],['CA','Καναδάς','Canada'],['AU','Αυστραλία','Australia'],['AE','ΗΑΕ','United Arab Emirates']];
const RATES = { GR: [[0.5,3.9],[2,5.9],[5,8.9],[30,14.9]], CY: [[0.5,9.9],[2,14.9],[5,24.9],[30,39.9]], EU: [[0.5,12.9],[2,19.9],[5,29.9],[30,49.9]], WORLD: [[0.5,19.9],[2,29.9],[5,49.9],[30,79.9]] };
const FREE_GR = 40, PER_PAGE = 24;

let D, L = 'el', byKey = {}, byId = {}, top = [], kids = {};
const S = { cart: [], wish: [], country: 'GR', sort: 'def', shown: {}, q: '', user: null };
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = k => (D.theme.t[L] && D.theme.t[L][k] !== undefined ? D.theme.t[L][k] : X[L][k] ?? k);
const fmt = (s, ...a) => { let i = 0; return String(s).replace(/%s/g, () => a[i++]); };
const money = v => v.toFixed(2).replace('.', ',') + '€';
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
/* Photos live in a few JSON packs (an artifact holds max 512 files): img() leaves a blank src + data-ps, hydrate() fills it. */
const img = (s, k = 'th') => BLANK + '" data-ps="' + k + ':' + s;
const PACKS = {};
const pack = n => PACKS[n] || (PACKS[n] = fetch('packs/' + n + '.json').then(r => r.json()).catch(() => { delete PACKS[n]; return {}; }));
function hydrate(root) {
  (root.querySelectorAll ? root : document).querySelectorAll('img[data-ps]').forEach(el => {
    const [k, s] = el.dataset.ps.split(':'), ix = D.packs[s];
    el.removeAttribute('data-ps');
    if (!ix) return;
    const want = k === 'im' ? ix[1] : ix[0];
    if (k === 'im') pack(ix[0]).then(m => { if (m[s] && el.src === BLANK) el.src = m[s]; });
    pack(want).then(m => { if (m[s]) el.src = m[s]; });
  });
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && hydrate(n.matches && n.matches('img[data-ps]') ? n.parentNode : n)))).observe(document.documentElement, { childList: true, subtree: true });
const store = { get(k, d) { try { const v = localStorage.getItem('iu-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('iu-' + k, JSON.stringify(v)); } catch (e) {} } };
const title = p => p.name[L].replace(new RegExp('\\s+' + p.model.replace('.', '\\.') + '$'), '');
const catName = k => byKey[k] ? byKey[k].name[L] : '';
const inCat = k => D.products.filter(p => p.cats.includes(k)).sort((a, b) => a.so - b.so || a.model.localeCompare(b.model));
const sorted = list => { const l = list.slice(); if (S.sort === 'pa') l.sort((a, b) => a.price - b.price); if (S.sort === 'pd') l.sort((a, b) => b.price - a.price); if (S.sort === 'na') l.sort((a, b) => title(a).localeCompare(title(b), L)); return l; };
const mainCat = p => p.cats.find(c => c !== 'dora' && byKey[c] && byKey[c].parent != 0) || p.cats.find(c => c !== 'dora') || p.cats[0];
const page = id => D.pages.find(x => x.id === id);

function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('is-on'), 2600); }
function save() { store.set('cart', S.cart); store.set('wish', S.wish); }

/* ---------------- header / footer ---------------- */
const ic = (n, c = '') => `<svg class="iu-i${c ? ' ' + c : ''}" aria-hidden="true"><use href="icons.svg#i-${n}"/></svg>`;
const navBtns = `<button type="button" class="iu-carousel__btn iu-carousel__btn--prev" data-prev aria-label="Previous">${ic('chevron-left', 'iu-i--sm')}</button><button type="button" class="iu-carousel__btn iu-carousel__btn--next" data-next aria-label="Next">${ic('chevron-right', 'iu-i--sm')}</button>`;
function header() {
  const th = D.theme, cur = location.hash.slice(1);
  const msgs = th.announcements[L].split('\n').filter(Boolean);
  const menu = top.map(c => {
    const ch = kids[c.id] || [];
    const active = cur === 'c-' + c.key || (cur.startsWith('c-' + c.key + '-'));
    const count = (k) => D.products.filter(p => p.cats.includes(k)).length;
    const cards = ch.filter(k => k.image).slice(0, 3).map(k => ['c-' + k.key, k.name[L], k.image]);
    const used = cards.map(x => x[2]);
    const inChild = p => ch.some(k => p.cats.includes(k.key));
    const pool = D.products.filter(p => p.cats.includes(c.key) && p.img[0] && !p.img[0].endsWith('.n'));
    const recent = pool.filter(p => !inChild(p)).concat(pool.filter(inChild));
    const num = m => parseInt(String(m).replace(/\D+/g, ''), 10) || 0;
    const newest = cards.length < 2 ? recent.find(p => !used.includes(p.img[0])) : null;
    if (newest) used.push(newest.img[0]);
    if (cards.length < 3) { let pic = c.image && !used.includes(c.image) && !newest ? c.image : (recent.find(p => !used.includes(p.img[0]) && (!newest || Math.abs(num(p.model) - num(newest.model)) >= 100)) || {}).img?.[0]; if (pic) { used.push(pic); cards.push(['c-' + c.key, fmt(t('all_in'), c.name[L]), pic]); } }
    const extra = [];
    if (newest) { const kind = t('kind_' + (newest.model.match(/^[A-Z]+/) || [''])[0]) || newest.name[L].replace(newest.model, '').trim().toLocaleLowerCase(L); const label = fmt(t(kind.endsWith('α') ? 'new_piece_pl' : 'new_piece'), kind); cards.push(['p-' + newest.id, label, newest.img[0]]); extra.push(`<li class="is-new"><a href="#p-${newest.id}"><span>${esc(label)}</span>${ic('arrow-right')}</a></li>`); }
    return `<li class="iu-nav__item${ch.length ? ' has-mega' : ''}${active ? ' is-active' : ''}"><a href="#c-${c.key}" class="iu-nav__link">${esc(c.name[L])}${ch.length ? ic('chevron-down') : ''}</a>${ch.length ? `<div class="iu-mega"><div class="iu-mega__inner">
      <div class="iu-mega__intro"><p class="iu-label">#${esc(c.name[L])}</p><p class="iu-mega__title">${esc(c.name[L])}</p><p class="iu-mega__count">${esc(fmt(t('mega_count'), count(c.key)))}</p><a href="#c-${c.key}" class="iu-btn iu-btn--dark">${esc(fmt(t('all_in'), c.name[L]))}${ic('arrow-right')}</a></div>
      <ul class="iu-mega__list">${ch.map(k => `<li><a href="#c-${k.key}"><span>${esc(k.name[L])}</span><small>${count(k.key)}</small>${ic('arrow-right')}</a></li>`).join('')}${extra.join('')}</ul>
      <div class="iu-mega__cards">${cards.map(([href, name, pic]) => `<a href="#${href}" class="iu-mega__card"><span class="iu-mega__pic"><img src="${img(pic)}" alt="" loading="lazy"></span><span class="iu-mega__cap">${esc(name)}</span></a>`).join('')}</div>
    </div></div>` : ''}</li>`;
  }).join('');
  const count = S.cart.reduce((a, i) => a + i.qty, 0);
  const contacts = `<a href="mailto:${esc(th.email)}" class="iu-topbar__contact iu-topbar__email" title="${esc(th.email)}">${ic('mail')}<span>${esc(th.email)}</span></a><a href="#contact" class="iu-topbar__contact">${esc(t('contact'))}</a>`;
  $('#top').innerHTML = `
  <div class="iu-topbar">
    <div class="iu-topbar__side iu-topbar__left"><a href="#home" class="iu-topbar__logo" aria-label="Ionian Utopia Boutique"><img src="logo-horizontal-ink.svg" alt="Ionian Utopia Boutique" width="230" height="49"></a>${contacts}</div>
    <div class="iu-topbar__ticker" aria-live="polite">${msgs.map((m, i) => `<span class="iu-topbar__msg${i ? '' : ' is-active'}">${esc(m)}</span>`).join('')}</div>
    <div class="iu-topbar__side iu-topbar__right">${contacts}<a href="#account">${ic('user')}<span>${esc(S.user ? t('account') : t('login'))}</span></a><span class="iu-lang"><a href="#${cur}" data-lang="el" class="${L === 'el' ? 'is-active' : ''}">EL</a><span>/</span><a href="#${cur}" data-lang="en" class="${L === 'en' ? 'is-active' : ''}">EN</a></span></div>
  </div>
  <header class="iu-header" id="iu-header"><div class="iu-header__inner">
    <button type="button" class="iu-icon-btn iu-burger" data-open="drawer" aria-label="${esc(t('menu'))}">${ic('menu')}</button>
    <a href="#home" class="iu-logo" aria-label="Ionian Utopia Boutique"><img src="logo-horizontal-deep.svg" alt="Ionian Utopia Boutique" width="230" height="49"></a><a href="#home" class="iu-logo-mark" aria-label="Ionian Utopia Boutique" tabindex="-1"><img src="mark.svg" alt="" width="40" height="40"></a>
    <nav class="iu-nav"><ul class="iu-nav__list"><li class="iu-nav__item${cur === '' || cur === 'home' ? ' is-active' : ''}"><a href="#home" class="iu-nav__link">${esc(X[L].home)}</a></li>${menu}</ul></nav>
    <div class="iu-actions">
      <button type="button" class="iu-icon-btn" id="iu-search-toggle" aria-label="${esc(t('search'))}">${ic('search')}</button>
      <a href="#wishlist" class="iu-icon-btn" aria-label="${esc(t('wishlist'))}">${ic('heart')}<span class="iu-badge">${S.wish.length}</span></a>
      <button type="button" class="iu-icon-btn" data-open="minicart" aria-label="${esc(t('cart'))}">${ic('cart')}<span class="iu-badge">${count}</span></button>
    </div></div>
    <div class="iu-search" id="iu-search" hidden><form class="iu-search__form" id="search-form" role="search">${ic('search')}<input type="search" name="q" value="${esc(S.q)}" placeholder="${esc(t('search_ph'))}" aria-label="${esc(t('search'))}" autocomplete="off"><button type="submit" class="iu-btn iu-btn--dark">${esc(t('search'))}</button></form></div>
  </header>`;
  $('#drawer').innerHTML = `<div class="iu-drawer__head"><button type="button" class="iu-icon-btn" data-close aria-label="${esc(t('close'))}">${ic('close')}</button></div>
  <div class="iu-drawer__body"><form class="iu-drawer__search" id="search-form-2"><input type="search" name="q" placeholder="${esc(t('search_ph'))}" aria-label="${esc(t('search'))}"><button type="submit" aria-label="${esc(t('search'))}">${ic('search', 'iu-i--sm')}</button></form>
  <ul class="iu-drawer__menu"><li><a href="#home">${esc(X[L].home)}</a></li>${top.map(c => { const ch = kids[c.id] || []; return `<li>${ch.length ? `<button type="button" class="iu-drawer__toggle" data-toggle="dm-${c.id}" aria-expanded="false">${esc(c.name[L])}${ic('plus')}</button><ul class="iu-drawer__sub" id="dm-${c.id}" hidden>${ch.map(k => `<li><a href="#c-${k.key}">${esc(k.name[L])}</a></li>`).join('')}<li><a href="#c-${c.key}">${esc(fmt(t('all_in'), c.name[L]))}</a></li></ul>` : `<a href="#c-${c.key}">${esc(c.name[L])}</a>`}</li>`; }).join('')}</ul>
  <ul class="iu-drawer__links"><li><a href="#account">${esc(S.user ? t('account') : t('login'))}</a></li><li><a href="#wishlist">${esc(t('wishlist'))}</a></li><li><a href="#contact">${esc(t('contact'))}</a></li>${D.pages.map(p => `<li><a href="#page-${p.key}">${esc(p.title[L])}</a></li>`).join('')}</ul>
  <div class="iu-drawer__lang"><span class="iu-lang"><a href="#${cur}" data-lang="el" class="${L === 'el' ? 'is-active' : ''}">EL</a><span>/</span><a href="#${cur}" data-lang="en" class="${L === 'en' ? 'is-active' : ''}">EN</a></span></div></div>`;
}

function footer() {
  const th = D.theme, pg = k => '#page-' + page(th.info[k]).key;
  $('#bottom').innerHTML = `
  <section class="iu-services"><a href="${pg('shipping')}" class="iu-service">${ic('truck')}<strong>${esc(t('benefit_ship'))}</strong><span>${esc(fmt(t('benefit_ship_t'), money(FREE_GR)))}</span></a><a href="${pg('shipping')}" class="iu-service">${ic('globe')}<strong>${esc(t('benefit_world'))}</strong><span>${esc(t('benefit_world_t'))}</span></a><a href="${pg('payment')}" class="iu-service">${ic('card')}<strong>${esc(t('benefit_pay'))}</strong><span>${esc(t('benefit_pay_t'))}</span></a><a href="${pg('returns')}" class="iu-service">${ic('gift')}<strong>${esc(t('benefit_gift'))}</strong><span>${esc(t('benefit_gift_t'))}</span></a></section>
  <footer class="iu-footer"><div class="iu-footer__main">
    <div class="iu-footer__contact"><a href="mailto:${esc(th.email)}"><span class="iu-circle iu-circle--gold">${ic('mail')}</span>${esc(t('write_us'))}</a><a href="#contact"><span class="iu-circle iu-circle--gold">${ic('chat')}</span>${esc(t('contact'))}</a></div>
    <button type="button" class="iu-totop-link" data-top><span>${ic('arrow-up', 'iu-i--sm')}</span><span>${esc(t('back_top'))}</span></button>
    <div class="iu-footer__cols">
      <div><h3>${esc(t('f_shop'))}</h3><ul>${top.map(c => `<li><a href="#c-${c.key}">${esc(c.name[L])}</a></li>`).join('')}</ul></div>
      <div><h3>${esc(t('f_help'))}</h3><ul>${D.pages.map(p => `<li><a href="#page-${p.key}">${esc(p.title[L])}</a></li>`).join('')}<li><a href="#contact">${esc(t('contact'))}</a></li></ul></div>
      <div><h3>${esc(t('f_account'))}</h3><ul><li><a href="#account">${esc(S.user ? t('account') : t('login'))}</a></li><li><a href="#wishlist">${esc(t('wishlist'))}</a></li><li><a href="#cart">${esc(t('cart'))}</a></li><li><a href="#checkout">${esc(t('checkout'))}</a></li></ul></div>
    </div></div>
    <section class="iu-footer__news">${th.images.news ? `<img src="${img(th.images.news)}" alt="" loading="lazy">` : ''}<p class="iu-label">${esc(t('newsletter_label'))}</p><h2>${esc(t('newsletter'))}</h2><p>${esc(t('newsletter_t'))}</p>
    <form class="iu-newsletter__form" id="nl-form" novalidate><input type="email" name="email" placeholder="${esc(t('newsletter_ph'))}" aria-label="${esc(t('newsletter_ph'))}" required><label class="iu-newsletter__gdpr"><input type="checkbox" name="agree"><span>${t('newsletter_gdpr').replace('%s', '#page-' + D.pages[D.pages.length - 1].key)}</span></label><button type="submit" class="iu-btn">${esc(t('newsletter_btn'))}</button><p class="iu-newsletter__msg" role="status"></p></form></section>
  </footer>
  <div class="iu-footer__bottom"><p>© ${new Date().getFullYear()} Ionian Utopia Boutique. ${esc(t('rights'))}</p><p class="iu-footer__legal">${esc(th.legal[L])}</p><p class="kopa-credit">${L === 'en' ? 'Website design &amp; development by' : 'Σχεδιασμός &amp; κατασκευή ιστοσελίδας από την'} <a href="https://kopa-websites.com/" target="_blank" rel="noopener">KOPA Web Design</a></p></div>`;
}

/* ---------------- building blocks ---------------- */
function card(p) {
  const has = p.img.length, wish = S.wish.includes(p.id);
  return `<article class="iu-card"><div class="iu-card__media"><a href="#p-${p.id}" class="iu-card__img${p.img.length > 1 ? ' has-alt' : ''}" tabindex="-1">${has ? `<img src="${img(p.img[0])}" alt="${esc(p.name[L])}" loading="lazy" width="600" height="600">${p.img[1] ? `<img src="${img(p.img[1])}" alt="" loading="lazy" class="iu-card__alt">` : ''}` : `<span class="iu-ph"><img src="mark.svg" alt=""></span>`}</a>
  <div class="iu-card__badges"><span class="iu-tag iu-tag--new">${esc(t('new'))}</span></div>
  <div class="iu-card__actions"><button type="button" class="iu-circle${wish ? ' is-on' : ''}" data-wish="${p.id}" aria-label="${esc(t('wishlist'))}">${ic('heart')}</button>${p.colours.length ? `<a href="#p-${p.id}" class="iu-circle" aria-label="${esc(t('add_cart'))}">${ic('cart')}</a>` : `<button type="button" class="iu-circle" data-add="${p.id}" aria-label="${esc(t('add_cart'))}">${ic('cart')}</button>`}</div></div>
  <div class="iu-card__body"><h3 class="iu-card__title"><a href="#p-${p.id}">${esc(title(p))}</a></h3><p class="iu-card__code">${esc(t('code'))} ${esc(p.model)}</p><p class="iu-card__price"><span>${money(p.price)}</span></p></div></article>`;
}
const carousel = list => `<div class="iu-carousel" data-iu-carousel><div class="iu-carousel__track">${list.map(p => `<div class="iu-carousel__slide">${card(p)}</div>`).join('')}</div>${navBtns}</div>`;
const crumbs = list => { const all = [['#home', t('home')]].concat(list); const back = all.length > 1 ? all[all.length - 2][0] : '#home'; return `<div class="iu-pagehead"><a href="${back}" class="iu-back" aria-label="${esc(t('back'))}">${ic('arrow-left')}</a><nav aria-label="breadcrumb"><ol class="iu-breadcrumb">${all.map(([h, n]) => `<li><a href="${h}">${esc(n)}</a></li>`).join('')}</ol></nav></div>`; };
const withPhotosFirst = list => list.filter(p => p.img.length).concat(list.filter(p => !p.img.length));
const tabbed = (id, list) => `<div class="iu-tabs" role="tablist">${list.map((c, i) => `<button type="button" role="tab" class="iu-tab${i ? '' : ' is-active'}" data-tab="${id}-${c.key}" aria-selected="${!i}">${esc(c.name[L])}</button>`).join('')}</div>`;
// the shop's own choice for the home page (every picture different) when the export has it
const picked = (group, key, fallback) => { const ids = D.theme.pick && D.theme.pick[group] && (key ? D.theme.pick[group][key] : D.theme.pick[group]); return ids && ids.length ? ids.map(id => byId[id]).filter(Boolean) : fallback(); };
const panels = (id, list) => list.map((c, i) => `<div class="iu-tabpanel${i ? '' : ' is-active'}" id="${id}-${c.key}" data-group="${id}" role="tabpanel">${carousel(picked(id === 'new' ? 'tabs' : 'lucky', c.key, () => withPhotosFirst(inCat(c.key)).slice(0, 12)))}</div>`).join('');

/* ---------------- views ---------------- */
function home() {
  const h = D.theme.home, hero = D.theme.hero[L], story = D.theme.story[L], im = D.theme.images;
  const P = D.theme.pick || {};
  const tabs = top.filter(c => h.tabs.includes(c.key) && (!P.tabs || P.tabs[c.key]));
  const tiles = P.tiles && P.tiles.length ? P.tiles.map(x => Object.assign({}, byKey[x.cat], { image: x.stem })).filter(c => c.key) : top.filter(c => h.tiles.includes(c.key));
  const lucky = byKey[h.lucky], gifts = byKey[h.gifts];
  const luckyTabs = lucky ? (kids[lucky.id] || []).filter(c => inCat(c.key).length && (!P.lucky || P.lucky[c.key])) : [];
  const teaser = P.teaser && P.teaser.length ? P.teaser.map(x => Object.assign({}, byKey[x.cat], { image: x.stem })).filter(c => c.key) : top.filter(c => c.image);
  const marquee = t('marquee').split('|');
  const heroHref = lucky ? '#c-' + lucky.key : '#c-' + top[0].key;
  return `<div class="iu-home">
  <section class="iu-hero"><a href="${heroHref}" class="iu-hero__pic iu-hero__pic--first" aria-hidden="true" tabindex="-1">${im.hero ? `<img src="${img(im.hero, 'im')}" alt="">` : ''}</a><a href="${heroHref}" class="iu-hero__pic iu-hero__pic--second" aria-hidden="true" tabindex="-1">${im.hero2 ? `<img src="${img(im.hero2, 'im')}" alt="">` : ''}</a>
  <div class="iu-hero__text"><h1>${esc(hero.title)}</h1>${hero.text ? `<p>${esc(hero.text)}</p>` : ''}<a href="${heroHref}" class="iu-btn iu-btn--light">${esc(hero.button)}</a></div></section>
  <section class="iu-section iu-container"><div class="iu-section__head"><h2 class="iu-display">${esc(t('new_in'))}</h2>${tabbed('new', tabs)}</div>${panels('new', tabs)}</section>
  <div class="iu-marquee" aria-hidden="true"><div class="iu-marquee__track">${marquee.concat(marquee).map(w => `<span>${esc(w)}</span>`).join('')}</div></div><div class="iu-divider"></div>
  <section class="iu-teaser"><div class="iu-teaser__pic">${teaser.map((c, i) => `<img src="${img(c.image, 'im')}" alt="" data-teaser="${i}" class="${i ? '' : 'is-active'}" loading="lazy">`).join('')}</div><div class="iu-teaser__list"><h2 class="iu-display">${esc(t('collections_label'))}</h2><ul>${teaser.map((c, i) => `<li><a href="#c-${c.key}" data-teaser-link="${i}"${i ? '' : ' class="is-active"'}>${esc(c.name[L])}</a></li>`).join('')}</ul></div></section>
  ${luckyTabs.length ? `<section class="iu-section iu-container"><div class="iu-section__head"><p class="iu-label">${esc(t('trending_label'))}</p><h2 class="iu-display">${esc(t('trending'))}</h2>${tabbed('lt', luckyTabs)}</div>${panels('lt', luckyTabs)}</section>` : ''}
  <section class="iu-tiles">${tiles.map(c => `<a href="#c-${c.key}" class="iu-tile">${c.image ? `<img src="${img(c.image, 'im')}" alt="" loading="lazy">` : ''}<span class="iu-tile__label">${esc(c.name[L])}</span></a>`).join('')}</section>
  <div class="iu-marquee" aria-hidden="true"><div class="iu-marquee__track">${'<span>IONIAN UTOPIA BOUTIQUE</span>'.repeat(12)}</div></div><div class="iu-divider"></div>
  ${gifts ? `<section class="iu-section iu-container"><div class="iu-section__head"><a href="#c-${gifts.key}" class="iu-link">${esc(t('view_all'))}</a><h2 class="iu-display">${esc(t('suggest'))}</h2></div>${carousel(picked('gifts', null, () => withPhotosFirst(inCat(gifts.key)).slice(0, 12)))}</section>` : ''}
  <section class="iu-about">${im.story ? `<div class="iu-about__pic"><img src="${img(im.story, 'im')}" alt="" loading="lazy"></div>` : (P.story && P.story.length ? P.story : D.theme.story_tiles || []).length ? `<div class="iu-about__grid">${(P.story && P.story.length ? P.story : D.theme.story_tiles).map(x => { const c = byKey[x.cat]; return `<a href="#c-${x.cat}" class="iu-about__tile"><img src="${img(x.stem, 'im')}" alt="${esc(c ? c.name[L] : '')}" loading="lazy">${c ? `<span>${esc(c.name[L])}</span>` : ''}</a>`; }).join('')}</div>` : '<div class="iu-about__pic"><img src="logo-stacked-deep.svg" alt="" class="iu-about__logo" loading="lazy"></div>'}<div class="iu-about__text"><h2>${esc(story.title)}</h2>${story.text.split('\n').filter(x => x.trim()).map(x => `<p>${esc(x)}</p>`).join('')}<a href="#page-${page(D.theme.info.about).key}" class="iu-btn iu-btn--dark">${esc(t('more'))}</a></div></section></div>`;
}

function listing(headHtml, list, key, chips) {
  const n = S.shown[key] || PER_PAGE, all = sorted(list);
  return `<div class="iu-listing iu-container">${headHtml}
  ${all.length ? `<div class="iu-toolbar"><span class="iu-toolbar__count">${esc(fmt(t('products_count'), all.length))}</span><label class="iu-select"><span>${esc(t('sort_by'))}</span><select id="sort">${[['def', 'sort_def'], ['pa', 'sort_pa'], ['pd', 'sort_pd'], ['na', 'sort_na']].map(([v, k]) => `<option value="${v}"${S.sort === v ? ' selected' : ''}>${esc(t(k))}</option>`).join('')}</select></label></div>
  <div class="iu-listing__body"><aside class="iu-filters"><span class="iu-filters__title">${esc(t('filters'))}</span><button type="button" class="iu-circle iu-circle--gold iu-filters__btn" data-filters aria-expanded="true" aria-label="${esc(t('filters'))}">${ic('filter')}</button><div class="iu-filters__panel" id="filters-panel"><ul class="iu-filters__list">${(chips || top.map(c => ['#c-' + c.key, c.name[L], false])).map(([h, nm, on]) => `<li><a href="${h}"${on ? ' class="is-active"' : ''}>${esc(nm)}</a></li>`).join('')}</ul></div></aside>
  <div><div class="iu-grid">${all.slice(0, n).map(card).join('')}</div>
  ${all.length > n ? `<div class="iu-more"><button type="button" class="iu-btn iu-btn--ghost" data-more="${key}">${esc(t('load_more'))} · ${esc(fmt(t('showing'), Math.min(n, all.length), all.length))}</button></div>` : ''}</div></div>` : `<div class="iu-empty">${ic('heart')}<p>${esc(key === 'wish' ? t('wishlist_empty') : t('no_results'))}</p><a href="#home" class="iu-btn iu-btn--dark">${esc(t('continue'))}</a></div>`}</div>`;
}

function category(key) {
  const c = byKey[key]; if (!c) return home();
  const parent = c.parent != 0 ? byId[c.parent] : null;
  const base = parent || c, ch = kids[base.id] || [];
  const chips = ch.length ? [['#c-' + base.key, t('all'), base === c]].concat(ch.map(k => ['#c-' + k.key, k.name[L], k === c])) : top.map(k => ['#c-' + k.key, k.name[L], k === c]);
  const head = crumbs((parent ? [['#c-' + parent.key, parent.name[L]]] : []).concat([['#c-' + c.key, c.name[L]]])) + `<div class="iu-listing__head"><h1>${esc(c.name[L])}</h1><div class="iu-listing__intro"><p>${esc(c.intro[L])}</p></div></div>`;
  return listing(head, withPhotosFirst(inCat(key)), key, chips);
}

function product(id) {
  const p = byId[id]; if (!p) return home();
  const mc = byKey[mainCat(p)], par = mc && mc.parent != 0 ? byId[mc.parent] : null;
  const related = withPhotosFirst(inCat(mainCat(p)).filter(x => x.id !== p.id)).slice(0, 12);
  const ship = page(D.theme.info.shipping), ret = page(D.theme.info.returns), wish = S.wish.includes(p.id);
  const back = mc ? '#c-' + mc.key : '#home';
  return `<div class="iu-product iu-container">${crumbs((par ? [['#c-' + par.key, par.name[L]]] : []).concat(mc ? [['#c-' + mc.key, mc.name[L]]] : []).concat([['#p-' + p.id, p.name[L]]]))}
  <div class="iu-product__grid"><div class="iu-gallery${p.img.length < 2 ? ' is-single' : ''}">${p.img.length ? p.img.map((s, i) => `<a class="iu-gallery__item" data-index="${i}"><img src="${img(s, 'im')}" alt="${esc(p.name[L])}"></a>`).join('') : `<div class="iu-gallery__item"><span class="iu-ph"><img src="mark.svg" alt=""></span></div>`}</div>
  <div class="iu-buy"><a href="${back}" class="iu-buy__back">${ic('chevron-left')}${esc(t('back_shop'))}</a>
  <div class="iu-buy__top"><p class="iu-buy__code">${esc(t('code_full'))} ${esc(p.model)}</p><button type="button" class="iu-buy__wish${wish ? ' is-on' : ''}" data-wish="${p.id}" aria-label="${esc(t('wishlist'))}">${ic('heart')}</button></div>
  ${mc ? `<span class="iu-tag">${esc(mc.name[L])}</span>` : ''}<h1 class="iu-buy__title">${esc(p.name[L])}</h1>
  <div class="iu-buy__price"><span>${money(p.price)}</span></div><p class="iu-buy__vat">${esc(t('vat_incl'))}</p>
  <p class="iu-buy__info">${ic('box')}${esc(fmt(t('free_info'), money(FREE_GR)))}</p>
  <form id="buy" data-id="${p.id}">
  ${p.colours.length ? `<fieldset class="iu-opt required"><legend>${esc((p.opt && p.opt[L]) || (L === 'el' ? 'Χρώμα' : 'Colour'))}</legend><div class="iu-swatches" id="swatches">${p.colours.map((c, i) => `<input type="radio" name="colour" value="${i}" id="sw-${i}" class="iu-swatch-input"${c.img != null ? ` data-img="${c.img}"` : p.img.length === p.colours.length ? ` data-img="${i}"` : ''}><label for="sw-${i}" class="iu-swatch">${esc(c[L])}</label>`).join('')}</div><p class="iu-note" id="colour-err" hidden style="color:var(--iu-danger)">${esc(t('choose_colour'))}</p></fieldset>` : ''}
  ${p.pref ? `<div class="iu-form-row"><label for="pref">${esc(t('pref'))}</label><input type="text" id="pref" name="pref" maxlength="80"></div>` : ''}
  <div class="iu-buy__row"><button type="submit" class="iu-btn iu-btn--dark iu-btn--grow">${esc(t('add_cart'))}</button><button type="button" class="iu-buy__square${wish ? ' is-on' : ''}" data-wish="${p.id}" aria-label="${esc(t('wishlist'))}">${ic('heart')}</button></div></form>
  <p class="iu-buy__gift">${ic('gift')}${esc(t('gift_short'))}</p>
  <div class="iu-acc"><details open><summary>${esc(t('info'))}</summary><div class="iu-acc__body">${p.desc[L]}</div></details>
  <details><summary>${esc(t('shipping_title'))}</summary><div class="iu-acc__body"><p>${esc(fmt(t('shipping_text'), money(FREE_GR)))}</p><p><a href="#page-${ship.key}">${esc(t('shipping_more'))}</a> · <a href="#page-${ret.key}">${esc(t('returns_more'))}</a></p></div></details>
  <details><summary>${esc(t('care_title'))}</summary><div class="iu-acc__body"><p>${esc(t('care_text'))}</p></div></details></div></div></div>
  <section class="iu-giftwrap"><div class="iu-giftwrap__pic"><img src="logo-stacked-deep.svg" alt="" loading="lazy"></div><div><h2>${esc(t('gift_title'))}</h2><h3>${esc(t('gift_kicker'))}</h3><p>${esc(t('gift_text'))}</p></div></section>
  ${related.length ? `<section class="iu-section"><div class="iu-section__head"><h2 class="iu-display">${esc(t('suggest'))}</h2></div>${carousel(related)}</section>` : ''}</div>`;
}

function infoPage(key) {
  const p = D.pages.find(x => x.key === key); if (!p) return home();
  return `<div class="iu-page iu-container">${crumbs([['#page-' + p.key, p.title[L]]])}<article class="iu-prose"><h1>${esc(p.title[L])}</h1>${p.html[L]}</article></div>`;
}

function contact() {
  return `<div class="iu-page iu-container">${crumbs([['#contact', t('contact')]])}<h1 class="iu-page__title">${esc(t('contact'))}</h1><div class="iu-contact"><aside class="iu-contact__info"><h2>Ionian Utopia Boutique</h2><p>${ic('mail', 'iu-i--sm')} ${esc(D.theme.email)}</p><p>${esc(t('contact_t'))}</p><p class="iu-note">${esc(D.theme.legal[L])}</p></aside>
  <form class="iu-form" id="contact-form"><h2>${L === 'el' ? 'Φόρμα επικοινωνίας' : 'Contact form'}</h2><div class="iu-form-row"><label for="cn">${L === 'el' ? 'Ονοματεπώνυμο' : 'Your name'}</label><input id="cn" type="text"></div><div class="iu-form-row"><label for="ce">E-mail</label><input id="ce" type="email"></div><div class="iu-form-row"><label for="cm">${L === 'el' ? 'Μήνυμα' : 'Message'}</label><textarea id="cm" rows="5"></textarea></div><button type="submit" class="iu-btn iu-btn--dark">${L === 'el' ? 'Αποστολή' : 'Send'}</button><p class="iu-note" id="contact-msg"></p></form></div></div>`;
}

/* ---------------- account (sign in / register; preview keeps it in this browser) ---------------- */
function account(mode) {
  const head = (title) => `<div class="iu-page iu-container">${crumbs([['#account', t('account')]])}<header class="iu-auth__head"><p class="iu-label">${esc(t('auth_label'))}</p><h1 class="iu-display">${esc(title)}</h1>${S.user ? `<p class="iu-auth__hello">${esc(fmt(t('auth_hello'), S.user.name))}</p>` : ''}</header>`;
  const perks = (all) => `<ul class="iu-auth__perks"><li>${ic('box')}<span>${esc(t('auth_perk_orders'))}</span></li><li>${ic('heart')}<span>${esc(t('auth_perk_wish'))}</span></li><li>${ic('truck')}<span>${esc(t('auth_perk_fast'))}</span></li>${all ? `<li>${ic('gift')}<span>${esc(t('auth_perk_news'))}</span></li>` : ''}</ul>`;
  const pass = (id, ac) => `<div class="iu-pass"><input type="password" id="${id}" name="password" class="form-control" autocomplete="${ac}" required><button type="button" class="iu-pass__toggle" data-pass>${esc(t('auth_show'))}</button></div>`;
  const note = `<p class="iu-note" style="text-align:center;max-width:720px;margin:0 auto 60px">${esc(X[L].acct_note)}</p>`;
  if (S.user) {
    const tile = (href, icon, label) => `<a href="${href}" class="iu-acct__tile">${ic(icon)}<span>${esc(label)}</span></a>`;
    return head(L === 'el' ? 'Ο λογαριασμός μου' : 'My account') + `<div class="iu-acct">${tile('#account-orders', 'box', X[L].orders)}${tile('#wishlist', 'heart', t('wishlist'))}${tile('#account', 'user', X[L].acct_edit)}${tile('#account', 'truck', X[L].acct_addr)}${tile('#account', 'lock', X[L].acct_pw)}${tile('#cart', 'cart', t('cart'))}${tile('#contact', 'mail', t('contact'))}<a href="#account" class="iu-acct__tile iu-acct__tile--out" data-logout>${ic('arrow-right')}<span>${esc(t('auth_logout'))}</span></a></div>${mode === 'orders' ? `<p class="iu-alert iu-alert--ok">${esc(X[L].no_orders)}</p>` : ''}${note}</div>`;
  }
  if (mode === 'register') {
    return head(X[L].register_title) + `<div class="iu-auth"><section class="iu-auth__box"><form id="reg-form" novalidate>
      <div class="iu-field-row"><div class="iu-field required"><label for="rf">${esc(X[L].firstname)}</label><input id="rf" name="first" class="form-control" autocomplete="given-name"></div><div class="iu-field required"><label for="rl">${esc(X[L].lastname)}</label><input id="rl" name="last" class="form-control" autocomplete="family-name"></div></div>
      <div class="iu-field required"><label for="re">${esc(X[L].email)}</label><input id="re" name="email" type="email" class="form-control" autocomplete="email"></div>
      <div class="iu-field required"><label for="rt">${esc(X[L].phone)}</label><input id="rt" name="tel" type="tel" class="form-control" autocomplete="tel"></div>
      <div class="iu-field required"><label for="rp">${esc(X[L].password)}</label>${pass('rp', 'new-password')}</div>
      <label class="iu-check"><input type="checkbox" name="news"> <span>${esc(t('auth_news_opt'))}</span></label>
      <label class="iu-check"><input type="checkbox" name="agree"> <span>${esc(X[L].agree)}</span></label>
      <p class="iu-alert iu-alert--err" id="reg-err" hidden></p>
      <button type="submit" class="iu-btn iu-btn--dark iu-btn--block">${esc(t('auth_create'))}</button></form></section>
      <section class="iu-auth__box iu-auth__box--new"><h2 class="iu-auth__title">${esc(t('auth_have'))}</h2><p class="iu-auth__sub">${esc(X[L].returning)}</p>${perks(false)}<a href="#account" class="iu-btn iu-btn--ghost iu-btn--block">${esc(t('auth_signin'))}</a><p class="iu-auth__guest">${esc(t('auth_guest'))}</p></section></div>${note}</div>`;
  }
  return head(t('auth_title')) + `<div class="iu-auth"><section class="iu-auth__box"><h2 class="iu-auth__title">${esc(t('auth_signin'))}</h2><p class="iu-auth__sub">${esc(X[L].returning)}</p><form id="login-form" novalidate>
      <div class="iu-field"><label for="le">${esc(X[L].email)}</label><input id="le" name="email" type="email" class="form-control" autocomplete="email"></div>
      <div class="iu-field"><label for="lp">${esc(X[L].password)}</label>${pass('lp', 'current-password')}<a href="#contact" class="iu-auth__forgot">${esc(X[L].forgot)}</a></div>
      <p class="iu-alert iu-alert--err" id="login-err" hidden></p>
      <button type="submit" class="iu-btn iu-btn--dark iu-btn--block">${esc(t('auth_signin'))}</button></form></section>
    <section class="iu-auth__box iu-auth__box--new"><h2 class="iu-auth__title">${esc(t('auth_new'))}</h2><p class="iu-auth__sub">${esc(t('auth_new_text'))}</p>${perks(true)}<a href="#register" class="iu-btn iu-btn--ghost iu-btn--block">${esc(t('auth_create'))}</a><p class="iu-auth__guest">${esc(t('auth_guest'))}</p></section></div>${note}</div>`;
}

function totals() {
  const items = S.cart.map(i => ({ ...i, p: byId[i.id] })).filter(i => i.p);
  const gross = items.reduce((a, i) => a + i.p.price * i.qty, 0);
  const weight = items.reduce((a, i) => a + i.qty * (i.p.cats.includes('vaseis-kosmimaton') ? 0.6 : 0.05), 0);
  const c = S.country, zone = c === 'GR' ? 'GR' : c === 'CY' ? 'CY' : (EU.includes(c) || EUROPE.includes(c)) ? 'EU' : 'WORLD';
  const vatIn = EU.includes(c);
  const goods = vatIn ? gross : gross / 1.24;
  let ship = (RATES[zone].find(r => weight <= r[0]) || RATES[zone][3])[1];
  if (zone === 'GR' && gross >= FREE_GR) ship = 0;
  return { items, gross, goods, ship, weight, vatIn, vat: vatIn ? gross - gross / 1.24 : 0, total: goods + ship, zone };
}

function cartRows(items, compact) {
  return items.map((i, n) => `<li class="${compact ? 'iu-minicart__item' : 'iu-cartrow'}"><a href="#p-${i.p.id}" class="iu-minicart__img" style="position:relative">${i.p.img.length ? `<img src="${img(i.p.img[i.colour == null ? 0 : i.p.colours[i.colour].img != null ? i.p.colours[i.colour].img : i.p.img.length === i.p.colours.length ? i.colour : 0])}" alt="">` : '<span class="iu-ph"><img src="mark.svg" alt=""></span>'}</a>
  <div class="iu-minicart__info"><a href="#p-${i.p.id}" class="iu-minicart__name">${esc(i.p.name[L])}</a>${i.colour != null ? `<small>${esc((i.p.opt && i.p.opt[L]) || (L === 'el' ? 'Χρώμα' : 'Colour'))}: ${esc(i.p.colours[i.colour][L])}</small>` : ''}${i.pref ? `<small>${esc(i.pref)}</small>` : ''}
  ${compact ? `<span class="iu-minicart__qty">${i.qty} × ${money(i.p.price)}<strong>${money(i.p.price * i.qty)}</strong></span>` : `<div style="display:flex;gap:16px;align-items:center;margin-top:10px"><div class="iu-qty iu-qty--sm"><button type="button" data-cq="${n}" data-d="-1">−</button><input value="${i.qty}" readonly aria-label="${esc(t('qty'))}"><button type="button" data-cq="${n}" data-d="1">+</button></div><strong>${money(i.p.price * i.qty)}</strong></div>`}</div>
  <button type="button" class="iu-minicart__remove" data-rm="${n}" aria-label="${esc(t('remove'))}">${ic('close', 'iu-i--sm')}</button></li>`).join('');
}

function minicart() {
  const T = totals(), count = S.cart.reduce((a, i) => a + i.qty, 0);
  const left = FREE_GR - T.gross;
  $('#minicart').innerHTML = `<div class="iu-minicart__head"><h2>${esc(t('cart_title'))} <small>(${count})</small></h2><button type="button" class="iu-icon-btn" data-close aria-label="${esc(t('close'))}">${ic('close')}</button></div>
  ${T.items.length ? `<div class="iu-minicart__ship"><p>${left <= 0 ? ic('truck', 'iu-i--sm') + ' ' + esc(t('free_ok')) : esc(fmt(t('free_left'), money(left)))}</p><div class="iu-progress"><span style="width:${Math.min(100, T.gross / FREE_GR * 100)}%"></span></div></div>
  <ul class="iu-minicart__list">${cartRows(T.items, true)}</ul><div class="iu-minicart__foot"><div class="iu-minicart__total"><span>${esc(t('subtotal'))}</span><strong>${money(T.gross)}</strong></div><a href="#checkout" class="iu-btn iu-btn--dark iu-btn--block">${esc(t('checkout'))}</a><a href="#cart" class="iu-btn iu-btn--ghost iu-btn--block">${esc(t('view_cart'))}</a></div>`
  : `<div class="iu-minicart__empty">${ic('cart')}<p>${esc(t('empty_cart'))}</p><button type="button" class="iu-btn iu-btn--dark" data-close>${esc(t('continue'))}</button></div>`}`;
}

function cartPage(checkout) {
  const T = totals();
  if (!T.items.length) return `<div class="iu-page iu-container">${crumbs([['#cart', t('cart_title')]])}<div class="iu-empty">${ic('cart')}<p>${esc(t('empty_cart'))}</p><a href="#home" class="iu-btn iu-btn--dark">${esc(t('continue'))}</a></div></div>`;
  return `<div class="iu-page iu-container">${crumbs([['#cart', t('cart_title')]].concat(checkout ? [['#checkout', t('checkout')]] : []))}<h1 class="iu-page__title">${esc(checkout ? t('checkout') : t('cart_title'))}</h1>
  <div class="iu-cartpage"><div><ul style="list-style:none;padding:0;margin:0">${cartRows(T.items, false)}</ul>
  ${checkout ? `<div style="margin-top:30px"><h2 style="font-size:26px">${esc(t('payment'))}</h2><ul class="iu-pay">${T.zone === 'GR' ? `<li>${ic('box')} ${esc(t('cod'))}</li>` : ''}<li>${ic('card')} ${esc(t('bank'))}</li></ul><p class="iu-note">${esc(t('preview_order'))}</p></div>` : ''}</div>
  <aside class="iu-summary"><h2>${esc(t('subtotal'))}</h2><div class="iu-form-row"><label for="country">${esc(t('country'))}</label><select id="country">${COUNTRIES.map(c => `<option value="${c[0]}"${c[0] === S.country ? ' selected' : ''}>${esc(L === 'el' ? c[1] : c[2])}</option>`).join('')}</select></div>
  <div class="iu-sumline"><span>${esc(t('items_total'))}</span><span>${money(T.goods)}</span></div>
  <div class="iu-sumline"><span>${esc(t('shipping'))} · ${T.weight.toFixed(2).replace('.', ',')} kg</span><span>${T.ship ? money(T.ship) : esc(t('free_ship'))}</span></div>
  <div class="iu-sumline"><span>${esc(T.vatIn ? t('vat') : t('vat_no'))}</span><span>${T.vatIn ? money(T.vat) : '—'}</span></div>
  <div class="iu-sumline is-total"><span>${esc(t('total'))}</span><span>${money(T.total)}</span></div>
  ${checkout ? `<button type="button" class="iu-btn iu-btn--dark iu-btn--block" style="margin-top:16px" data-place>${esc(t('place'))}</button>` : `<a href="#checkout" class="iu-btn iu-btn--dark iu-btn--block" style="margin-top:16px">${esc(t('checkout'))}</a>`}</aside></div></div>`;
}

/* ---------------- router ---------------- */
function render() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  let html;
  if (h.startsWith('c-')) html = category(h.slice(2));
  else if (h.startsWith('p-')) html = product(h.slice(2));
  else if (h.startsWith('page-')) html = infoPage(h.slice(5));
  else if (h === 'cart') html = cartPage(false);
  else if (h === 'checkout') html = cartPage(true);
  else if (h === 'contact') html = contact();
  else if (h === 'account') html = account('');
  else if (h === 'account-orders') html = account('orders');
  else if (h === 'register') html = S.user ? account('') : account('register');
  else if (h === 'wishlist') html = listing(crumbs([['#wishlist', t('wishlist')]]) + `<div class="iu-listing__head"><h1>${esc(t('wishlist'))}</h1></div>`, S.wish.map(id => byId[id]).filter(Boolean), 'wish');
  else if (h === 'search') { const q = S.q.trim().toLowerCase(); html = listing(crumbs([['#search', t('search')]]) + `<div class="iu-listing__head"><h1>${esc(fmt(X[L].results, S.q))}</h1></div>`, q ? withPhotosFirst(D.products.filter(p => (p.name.el + ' ' + p.name.en + ' ' + p.model).toLowerCase().includes(q))) : [], 'search'); }
  else html = home();
  header(); footer(); minicart();
  $('#app').innerHTML = html;
  document.documentElement.lang = L;
}
function rerender(keepScroll) { const y = scrollY; render(); if (keepScroll) scrollTo(0, y); }

function panel(id, open) {
  ['drawer', 'minicart'].forEach(p => { const el = $('#' + p); const on = open && p === id; el.classList.toggle('is-open', on); el.setAttribute('aria-hidden', String(!on)); });
  $('#backdrop').classList.toggle('is-open', !!open);
}

function addToCart(id, colour = null, pref = '', qty = 1) {
  const f = S.cart.find(i => i.id === id && i.colour === colour && i.pref === pref);
  if (f) f.qty += qty; else S.cart.push({ id, colour, pref, qty });
  save(); header(); minicart(); panel('minicart', true);
}

/* ---------------- events ---------------- */
document.addEventListener('click', e => {
  const pb = e.target.closest('[data-pass]');
  if (pb) { const i = pb.parentNode.querySelector('input'); const sh = i.type === 'password'; i.type = sh ? 'text' : 'password'; pb.textContent = t(sh ? 'auth_hide' : 'auth_show'); return; }
  if (e.target.closest('[data-logout]')) { e.preventDefault(); S.user = null; store.set('user', null); rerender(); return; }
  const a = e.target.closest('[data-lang],[data-open],[data-close],[data-add],[data-wish],[data-tab],[data-prev],[data-next],[data-step],[data-more],[data-rm],[data-cq],[data-toggle],[data-place],[data-filters],[data-top],#iu-search-toggle,#iu-totop');
  if (!a) return;
  const d = a.dataset;
  if (d.lang) { e.preventDefault(); L = d.lang; store.set('lang', L); rerender(true); }
  else if (d.open) panel(d.open, true);
  else if ('close' in d) panel(null, false);
  else if (d.add) addToCart(d.add);
  else if (d.wish) {
    const i = S.wish.indexOf(d.wish), on = i < 0;
    if (on) S.wish.push(d.wish); else S.wish.splice(i, 1);
    save(); toast(t(on ? 'added_wish' : 'removed_wish'));
    document.querySelectorAll(`[data-wish="${d.wish}"]`).forEach(b => { b.classList.toggle('is-on', on); b.classList.remove('is-pop'); if (on) { void b.offsetWidth; b.classList.add('is-pop'); setTimeout(() => b.classList.remove('is-pop'), 700); } });
    document.querySelectorAll('a[href="#wishlist"] .iu-badge').forEach(x => { x.textContent = S.wish.length; });
    if (location.hash === '#wishlist' && !on) rerender(true);
  }
  else if (d.tab) { a.parentNode.querySelectorAll('.iu-tab').forEach(b => { b.classList.toggle('is-active', b === a); b.setAttribute('aria-selected', String(b === a)); }); const pn = $('#' + d.tab); pn.parentNode.querySelectorAll(':scope > .iu-tabpanel').forEach(x => x.classList.toggle('is-active', x === pn)); }
  else if ('prev' in d || 'next' in d) { const tr = a.closest('[data-iu-carousel]').querySelector('.iu-carousel__track'); const sl = tr.querySelector('.iu-carousel__slide'); const step = sl ? sl.getBoundingClientRect().width + 14 : tr.clientWidth; const dir = 'next' in d ? 1 : -1; if (dir > 0 && tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4) tr.scrollTo({ left: 0, behavior: 'smooth' }); else if (dir < 0 && tr.scrollLeft <= 4) tr.scrollTo({ left: tr.scrollWidth, behavior: 'smooth' }); else tr.scrollBy({ left: dir * step * Math.max(1, Math.floor(tr.clientWidth / step) - 1), behavior: 'smooth' }); }
  else if ('filters' in d) { const fp = $('#filters-panel'); fp.hidden = !fp.hidden; a.setAttribute('aria-expanded', String(!fp.hidden)); }
  else if ('top' in d) scrollTo({ top: 0, behavior: 'smooth' });
  else if (d.step) { const q = $('#qty'); q.value = Math.max(1, (parseInt(q.value, 10) || 1) + +d.step); }
  else if (d.more) { S.shown[d.more] = (S.shown[d.more] || PER_PAGE) + PER_PAGE; rerender(true); }
  else if (d.rm !== undefined) { S.cart.splice(+d.rm, 1); save(); const h = location.hash; if (h === '#cart' || h === '#checkout') rerender(true); else { header(); minicart(); } }
  else if (d.cq !== undefined) { const it = S.cart[+d.cq]; it.qty = Math.max(1, it.qty + +d.d); save(); rerender(true); }
  else if (d.toggle) { const s = $('#' + d.toggle); s.hidden = !s.hidden; a.setAttribute('aria-expanded', String(!s.hidden)); }
  else if ('place' in d) toast(t('preview_order'));
  else if (a.id === 'iu-search-toggle') { const p = $('#iu-search'); p.hidden = !p.hidden; if (!p.hidden) p.querySelector('input').focus(); }
  else if (a.id === 'iu-totop') scrollTo({ top: 0, behavior: 'smooth' });
});
function showImg(i) {
  const el = document.querySelector(`.iu-gallery__item[data-index="${i}"]`); if (!el) return;
  const g = el.parentNode;
  if (g.scrollWidth > g.clientWidth + 4) g.scrollTo({ left: el.offsetLeft - g.offsetLeft, behavior: 'smooth' });
  else { const r = el.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight) scrollBy({ top: r.top - 110, behavior: 'smooth' }); }
  el.classList.remove('is-flash'); void el.offsetWidth; el.classList.add('is-flash');
}
document.addEventListener('mouseover', e => { const a = e.target.closest('[data-teaser-link]'); if (!a) return; document.querySelectorAll('[data-teaser-link]').forEach(x => x.classList.toggle('is-active', x === a)); document.querySelectorAll('[data-teaser]').forEach(x => x.classList.toggle('is-active', x.dataset.teaser === a.dataset.teaserLink)); });
document.addEventListener('change', e => {
  if (e.target.id === 'sort') { S.sort = e.target.value; rerender(true); }
  if (e.target.id === 'country') { S.country = e.target.value; rerender(true); }
  if (e.target.matches('.iu-swatch-input')) { $('#colour-err').hidden = true; if (e.target.dataset.img !== undefined) showImg(+e.target.dataset.img); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'buy') {
    const p = byId[f.dataset.id], sel = f.querySelector('.iu-swatch-input:checked');
    if (p.colours.length && !sel) { $('#colour-err').hidden = false; return; }
    addToCart(p.id, sel ? +sel.value : null, (f.querySelector('#pref') || {}).value || '', 1);
  } else if (f.id === 'search-form' || f.id === 'search-form-2') { S.q = f.q.value; S.shown.search = PER_PAGE; panel(null, false); if (location.hash === '#search') rerender(); else location.hash = 'search'; }
  else if (f.id === 'nl-form') { const m = f.querySelector('.iu-newsletter__msg'); const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value), agreed = f.agree.checked; m.className = 'iu-newsletter__msg ' + (ok && agreed ? 'is-ok' : 'is-err'); m.textContent = !ok ? t('newsletter_err') : !agreed ? t('newsletter_agree') : t('newsletter_ok') + ' ' + X[L].newsletter_preview; }
  else if (f.id === 'login-form') { const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value) && f.password.value.length >= 4; if (!ok) { const m = $('#login-err'); m.hidden = false; m.textContent = X[L].err_login; return; } const prev = store.get('user', null); S.user = { name: prev && prev.email === f.email.value ? prev.name : f.email.value.split('@')[0], email: f.email.value }; store.set('user', S.user); rerender(); scrollTo(0, 0); }
  else if (f.id === 'reg-form') { const ok = f.first.value.trim() && f.last.value.trim() && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value) && f.tel.value.trim() && f.password.value.length >= 4 && f.agree.checked; if (!ok) { const m = $('#reg-err'); m.hidden = false; m.textContent = X[L].err_reg; return; } S.user = { name: f.first.value.trim(), email: f.email.value }; store.set('user', S.user); toast(X[L].done_reg); location.hash = 'account'; }
  else if (f.id === 'contact-form') $('#contact-msg').textContent = X[L].newsletter_preview.replace('e-mail', L === 'el' ? 'μήνυμα' : 'message');
});
$('#backdrop').addEventListener('click', () => panel(null, false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') panel(null, false); });
/* smooth page changes: page transition where the browser has it, otherwise the content rises in */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('hashchange', () => {
  const go = () => { panel(null, false); render(); scrollTo(0, 0); };
  if (calm) return go();
  if (document.startViewTransition) { document.startViewTransition(go); return; }
  go(); const app = $('#app'); app.classList.remove('is-enter'); void app.offsetWidth; app.classList.add('is-enter');
});
addEventListener('scroll', () => { $('#iu-totop').classList.toggle('is-visible', scrollY > 900); const bar = $('.iu-topbar'); document.body.classList.toggle('iu-scrolled', scrollY > (bar ? bar.offsetHeight : 60)); }, { passive: true });
setInterval(() => { const m = document.querySelectorAll('.iu-topbar__msg'); if (m.length < 2) return; const i = [...m].findIndex(x => x.classList.contains('is-active')); m[i].classList.remove('is-active'); m[(i + 1) % m.length].classList.add('is-active'); }, 4500);

/* ---------------- boot ---------------- */
fetch('data.json').then(r => r.json()).then(data => {
  D = data;
  D.cats.forEach(c => { byKey[c.key] = c; byId[c.id] = c; });
  top = D.cats.filter(c => c.parent == 0).sort((a, b) => a.so - b.so);
  D.cats.filter(c => c.parent != 0).sort((a, b) => a.so - b.so).forEach(c => (kids[c.parent] = kids[c.parent] || []).push(c));
  D.products.forEach(p => { byId[p.id] = p; });
  L = store.get('lang', 'el') === 'en' ? 'en' : 'el';
  S.cart = store.get('cart', []).filter(i => byId[i.id]); S.wish = store.get('wish', []).filter(id => byId[id]); S.user = store.get('user', null);
  render();
}).catch(() => { $('#app').innerHTML = '<p style="padding:40px;text-align:center">Δεν φορτώθηκαν τα δεδομένα. Ανανεώστε τη σελίδα.</p>'; });
}
