/* ============================================================
   Tema natalizio 2026 — Progetto Siliceo
   Attiva il tema solo dentro la finestra di date, aggiunge il
   banner di auguri e una neve leggera. Nessuna dipendenza.

   Finestra: 08/12/2026 00:00 → 07/01/2027 00:00 (ora italiana)
   Rimozione fisica: tools/natale.py --remove
   ============================================================ */
(function () {
    'use strict';

    var INIZIO = new Date('2026-12-08T00:00:00+01:00');
    var FINE = new Date('2027-01-07T00:00:00+01:00');
    var ora = new Date();
    // Override per l'anteprima: ?natale=1 forza, ?natale=0 disattiva.
    var forza = null;
    try {
        forza = new URLSearchParams(window.location.search).get('natale');
    } catch (e) { forza = null; }
    if (forza === '0') return;
    var dentroFinestra = ora >= INIZIO && ora < FINE;
    if (!dentroFinestra && forza !== '1') return;

    var html = document.documentElement;
    html.classList.add('natale');

    /* ---------- banner di auguri ---------- */
    var CHIAVE = 'natale-banner-2026';
    var chiuso = false;
    try {
        chiuso = window.localStorage.getItem(CHIAVE) === '1';
    } catch (e) {
        chiuso = false;
    }

    if (!chiuso) {
        var banner = document.createElement('div');
        banner.className = 'natale-banner';
        banner.setAttribute('role', 'status');
        banner.setAttribute('aria-live', 'polite');

        banner.innerHTML =
            '<svg viewBox="0 0 26 30" fill="none" aria-hidden="true">' +
            '<path d="M13 4l5.5 8H16l5 7h-3.5l5 7H3.5l5-7H5l5-7H7.5L13 4z" fill="currentColor" opacity=".9"/>' +
            '<rect x="11.5" y="25" width="3" height="4" fill="currentColor" opacity=".7"/>' +
            '<path d="M13 0l1 2 2.2.3-1.6 1.5.4 2.2L13 4.9 11 6l.4-2.2L9.8 2.3 12 2z" fill="currentColor"/>' +
            '</svg>' +
            '<div class="natale-banner-testo">' +
            '<span class="natale-banner-titolo">Buone Feste dal Progetto Siliceo</span>' +
            '<span class="natale-banner-altre">Buon Natale · Hanukkah sameach · Kwanzaa · Buon Solstizio</span>' +
            '</div>' +
            '<button class="natale-banner-chiudi" type="button" aria-label="Chiudi il messaggio di auguri">×</button>';

        var bottone = banner.querySelector('.natale-banner-chiudi');
        bottone.addEventListener('click', function () {
            banner.remove();
            try {
                window.localStorage.setItem(CHIAVE, '1');
            } catch (e) { /* modalità privata: il banner resta solo per questa visita */ }
        });

        document.body.appendChild(banner);
    }

    /* ---------- neve leggera ---------- */
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    var canvas = document.createElement('canvas');
    canvas.id = 'natale-neve';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var fiocchi = [];
    var rafId = null;
    var attivo = true;

    function creaFiocchi() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        var n = Math.min(60, Math.max(24, Math.round(w / 24)));
        fiocchi = [];
        for (var i = 0; i < n; i++) {
            fiocchi.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: 0.8 + Math.random() * 1.7,
                vy: 0.25 + Math.random() * 0.6,
                drift: 0.15 + Math.random() * 0.35,
                fase: Math.random() * Math.PI * 2,
                alpha: 0.35 + Math.random() * 0.45
            });
        }
    }

    function ridimensiona() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        creaFiocchi();
    }

    function disegna(t) {
        if (!attivo) return;
        var w = window.innerWidth;
        var h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#ece7df';
        for (var i = 0; i < fiocchi.length; i++) {
            var f = fiocchi[i];
            f.y += f.vy;
            f.x += Math.sin(t / 2400 + f.fase) * f.drift;
            if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
            if (f.x < -4) f.x = w + 4;
            if (f.x > w + 4) f.x = -4;
            ctx.globalAlpha = f.alpha;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        rafId = window.requestAnimationFrame(disegna);
    }

    function avvia() {
        if (rafId !== null) return;
        attivo = true;
        rafId = window.requestAnimationFrame(disegna);
    }

    function ferma() {
        attivo = false;
        if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    ridimensiona();
    avvia();

    window.addEventListener('resize', function () {
        ridimensiona();
    });

    document.addEventListener('visibilitychange', function () {
        if (document.hidden) { ferma(); } else { avvia(); }
    });
})();
