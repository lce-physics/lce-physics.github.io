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
      {t: 'Ondes stationnaires longitudinales', p: 'physique/ondes-longitudinales.html', ready: true}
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
const soon = it => it.ready ? '' : '<span class="sn-soon">bientôt</span>';
const mathsAll = SITE.maths.classes.flatMap(k => k.items.map(it => ({...it, c: k.c})));

/* ---------- Menu ---------- */
const link = it => `<a href="${url(it.p)}"${cur(it.p)}${it.ready ? '' : ' title="bientôt"'}>${esc(it.t)}${it.ready ? '' : '<span class="sn-dot" aria-label="bientôt"></span>'}</a>`;
const nav = document.createElement('nav');
nav.className = 'sn'; nav.setAttribute('aria-label', 'Navigation principale');
nav.innerHTML = `
<div class="sn-bar">
  <a class="sn-brand" href="${url('index.html')}"${cur('index.html')}><span class="sn-logo" aria-hidden="true">x²</span>Maths &amp; Physique</a>
  <div class="sn-top">
    <a href="${url(SITE.physique.href)}"${cur(SITE.physique.href)}>Physique</a>
    <a href="${url(SITE.maths.href)}"${cur(SITE.maths.href)}>Mathématiques</a>
  </div>
  <button class="sn-btn" type="button" aria-expanded="false" aria-controls="sn-panel"><span class="sn-l">Toutes les pages</span><span class="sn-s">Menu</span><span class="sn-car" aria-hidden="true"></span></button>
</div>
<div class="sn-panel" id="sn-panel" hidden>
  <div class="sn-cols">
    <div class="sn-col"><a class="sn-h" href="${url('index.html')}"${cur('index.html')}>Accueil</a></div>
    <div class="sn-col"><a class="sn-h" href="${url(SITE.physique.href)}"${cur(SITE.physique.href)}>Physique</a>${SITE.physique.items.map(link).join('')}</div>
    <div class="sn-col sn-wide"><a class="sn-h" href="${url(SITE.maths.href)}"${cur(SITE.maths.href)}>Mathématiques</a>
      <div class="sn-classes">${SITE.maths.classes.map(k => `<div><span class="sn-cl">${k.c}</span>${k.items.map(link).join('')}</div>`).join('')}</div>
    </div>
  </div>
</div>`;
document.body.prepend(nav);
const btn = nav.querySelector('.sn-btn'), panel = nav.querySelector('.sn-panel');
const setOpen = o => { panel.hidden = !o; btn.setAttribute('aria-expanded', o); };
btn.addEventListener('click', e => { e.stopPropagation(); setOpen(panel.hidden); });
document.addEventListener('click', e => { if (!nav.contains(e.target)) setOpen(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { setOpen(false); btn.focus(); } });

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
