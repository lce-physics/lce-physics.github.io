/* =============================================================
   Menu commun et pages d’aperçu.
   Pour ajouter une page : ajoute une ligne dans SITE ci-dessous.
   Le menu, la page d’accueil et les aperçus se mettent à jour seuls.
   ready:true  = page terminée ; ready:false = badge « bientôt »
   ============================================================= */
(() => {
const SITE = {
  physique: {
    title: 'Physique', href: 'physique/index.html',
    items: [
      {t: 'Onde stationnaire par réflexion', p: 'physique/onde-stationnaire.html', ready: true},
      {t: 'Ondes stationnaires longitudinales', p: 'physique/ondes-longitudinales.html', ready: true},
      {t: 'Conversions d’unités', p: 'physique/conversions.html', ready: true},
      {t: 'Transformer des formules', p: 'physique/formules.html', ready: true}
    ]
  },
  maths: {
    title: 'Mathématiques', href: 'maths/index.html',
    classes: [
      {c: '7G/7C', items: [
        {t: 'Nombres relatifs', p: 'maths/7/nombres-relatifs.html', ready: true},
        {t: 'Fractions', p: 'maths/7/fractions.html', ready: false}]},
      {c: '6G/6C', items: [
        {t: 'Calcul littéral', p: 'maths/6/calcul-litteral.html', ready: false},
        {t: 'Équations', p: 'maths/6/equations.html', ready: false}]},
      {c: '5G/5C', items: [
        {t: 'Identités remarquables', p: 'maths/5/identites-remarquables.html', ready: false},
        {t: 'Puissances', p: 'maths/5/puissances.html', ready: true}]}
    ]
  }
};

const root = new URL('..', document.currentScript.src);
const url = p => new URL(p, root).href;
const norm = h => { h = h.split('#')[0].split('?')[0]; return h.endsWith('/') ? h + 'index.html' : h; };
const here = norm(location.href);
const isCur = p => norm(url(p)) === here;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const cur = p => isCur(p) ? ' aria-current="page"' : '';
const sec = p => here.startsWith(url(p.split('/')[0] + '/')) ? (isCur(p) ? ' aria-current="page"' : ' aria-current="true"') : '';
const soon = it => it.ready ? '' : '<span class="sn-soon">bientôt</span>';
const mathsAll = SITE.maths.classes.flatMap(k => k.items.map(it => ({...it, c: k.c})));

/* ---------- Menu ---------- */
const nav = document.createElement('nav');
nav.className = 'sn'; nav.setAttribute('aria-label', 'Navigation principale');
nav.innerHTML = `
<div class="sn-bar">
  <a class="sn-brand" href="${url('index.html')}"${cur('index.html')}><span class="sn-logo" aria-hidden="true">x²</span><span class="sn-name">Maths &amp; Physique</span></a>
  <div class="sn-top">
    <a href="${url(SITE.physique.href)}"${sec(SITE.physique.href)}>Physique</a>
    <a href="${url(SITE.maths.href)}"${sec(SITE.maths.href)}>Mathématiques</a>
  </div>
</div>`;
document.body.prepend(nav);

/* ---------- Aperçus (pages créées pour le site) ---------- */
const card = it => `<a class="pg-item" href="${url(it.p)}"><span>${esc(it.t)}</span>${it.ready ? '<span class="pg-go" aria-hidden="true">→</span>' : soon(it)}</a>`;
const mathsRows = () => SITE.maths.classes.map(k => `<div class="pg-row"><span class="pg-cl">${k.c}</span><div class="pg-items">${k.items.map(card).join('')}</div></div>`).join('');
const R = {
  home: () => `
    <section class="pg-card"><h2><a href="${url(SITE.physique.href)}">Physique</a></h2>
      <div class="pg-items">${SITE.physique.items.map(card).join('')}</div></section>
    <section class="pg-card"><h2><a href="${url(SITE.maths.href)}">Mathématiques</a></h2>${mathsRows()}</section>`,
  physique: () => `<section class="pg-card"><div class="pg-items">${SITE.physique.items.map(card).join('')}</div></section>`,
  maths: () => `<section class="pg-card">${mathsRows()}</section>`,
  crumb: () => {
    const it = mathsAll.find(i => isCur(i.p));
    return `<a href="${url(SITE.maths.href)}">Mathématiques</a><span aria-hidden="true">›</span>${it ? esc(it.c) : ''}`;
  },
  pager: () => {
    const i = mathsAll.findIndex(x => isCur(x.p)); if (i < 0) return '';
    const p = mathsAll[i - 1], n = mathsAll[i + 1];
    return (p ? `<a href="${url(p.p)}">← ${esc(p.t)} <small>${p.c}</small></a>` : '<span></span>') +
           (n ? `<a href="${url(n.p)}">${esc(n.t)} <small>${n.c}</small> →</a>` : '<span></span>');
  }
};
document.querySelectorAll('[data-site]').forEach(el => { const f = R[el.dataset.site]; if (f) el.innerHTML = f(); });
})();
