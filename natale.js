/* ============================================================
   Tema natalizio 2026 — Progetto Siliceo (v3)
   Attiva il tema solo dentro la finestra di date, costruisce la
   scena (abeti con neve, trenino, regali, stella di Natale,
   soldatini, fantasmino), il banner con musica e la neve.

   Finestra: 08/12/2026 00:00 → 07/01/2027 00:00 (ora italiana)
   Override anteprima: ?natale=1 (forza) / ?natale=0 (disattiva)
   Rimozione fisica: tools/natale.py --remove
   ============================================================ */
(function () {
    'use strict';

    var INIZIO = new Date('2026-12-08T00:00:00+01:00');
    var FINE = new Date('2027-01-07T00:00:00+01:00');
    var ora = new Date();
    var forza = null;
    try {
        forza = new URLSearchParams(window.location.search).get('natale');
    } catch (e) { forza = null; }
    if (forza === '0') return;
    var paginaNatale = /natale\.html$/.test(window.location.pathname);
    var dentroFinestra = ora >= INIZIO && ora < FINE;
    if (!dentroFinestra && forza !== '1' && !paginaNatale) return;

    var html = document.documentElement;
    html.classList.add('natale');

    /* ---------- disegni (SVG inline, nessun file esterno) ---------- */
    var ABETE = [
        '<svg viewBox="0 0 120 170" aria-hidden="true">',
        '<rect x="54" y="150" width="12" height="16" rx="2" fill="#5b3a1e"/>',
        '<path d="M60 8L98 62H22Z" fill="#1b3a2c"/>',
        '<path d="M60 44L110 110H10Z" fill="#1e4232"/>',
        '<path d="M60 82L118 156H2Z" fill="#17362a"/>',
        '<path d="M60 8L70 24L62 24L74 44L66 44L82 62H38L54 44L46 44L58 24L50 24Z" fill="#f2e8d8" opacity=".92"/>',
        '<path d="M60 44L72 62L63 62L78 82L68 82L88 110H32L52 82L42 82L57 62L48 62Z" fill="#f2e8d8" opacity=".55"/>',
        '<path d="M60 82L74 102L64 102L82 126L70 126L94 156H26L50 126L38 126L56 102L46 102Z" fill="#f2e8d8" opacity=".38"/>',
        '<circle cx="42" cy="92" r="3" fill="#e8c47a"/><circle cx="78" cy="74" r="3" fill="#a33a1a"/>',
        '<circle cx="56" cy="120" r="3" fill="#f0d9a8"/><circle cx="86" cy="132" r="3" fill="#a33a1a"/>',
        '</svg>'
    ].join('');

    var TRENO = [
        '<svg viewBox="0 0 250 64" aria-hidden="true">',
        '<g>',
        '<rect x="8" y="22" width="54" height="26" rx="4" fill="#a33a1a"/>',
        '<rect x="16" y="10" width="26" height="18" rx="3" fill="#8f2f14"/>',
        '<rect x="16" y="10" width="26" height="4" fill="#e8c47a"/>',
        '<rect x="48" y="8" width="7" height="16" rx="2" fill="#2b2b2b"/>',
        '<circle cx="51" cy="6" r="3" fill="#e8c47a"/>',
        '<rect x="62" y="26" width="40" height="22" rx="3" fill="#1e4232"/>',
        '<rect x="67" y="30" width="30" height="13" rx="2" fill="#e8c47a" opacity=".65"/>',
        '<rect x="110" y="26" width="40" height="22" rx="3" fill="#1b3a2c"/>',
        '<rect x="115" y="30" width="30" height="13" rx="2" fill="#a33a1a" opacity=".8"/>',
        '<circle cx="22" cy="50" r="6" fill="#141414"/><circle cx="22" cy="50" r="2.4" fill="#8a8a8a"/>',
        '<circle cx="52" cy="50" r="6" fill="#141414"/><circle cx="52" cy="50" r="2.4" fill="#8a8a8a"/>',
        '<circle cx="76" cy="50" r="6" fill="#141414"/><circle cx="76" cy="50" r="2.4" fill="#8a8a8a"/>',
        '<circle cx="96" cy="50" r="6" fill="#141414"/><circle cx="96" cy="50" r="2.4" fill="#8a8a8a"/>',
        '<circle cx="124" cy="50" r="6" fill="#141414"/><circle cx="124" cy="50" r="2.4" fill="#8a8a8a"/>',
        '<circle cx="144" cy="50" r="6" fill="#141414"/><circle cx="144" cy="50" r="2.4" fill="#8a8a8a"/>',
        '<circle cx="49" cy="4" r="3.2" fill="#f2e8d8" opacity=".55"/>',
        '<circle cx="44" cy="-1" r="4.2" fill="#f2e8d8" opacity=".38"/>',
        '<circle cx="54" cy="-5" r="5" fill="#f2e8d8" opacity=".22"/>',
        '</g></svg>'
    ].join('');

    var REGALI = [
        '<svg viewBox="0 0 130 96" aria-hidden="true">',
        '<rect x="6" y="46" width="44" height="44" rx="3" fill="#a33a1a"/>',
        '<rect x="6" y="46" width="44" height="8" fill="#7f2b12"/>',
        '<rect x="24" y="46" width="8" height="44" fill="#e8c47a"/>',
        '<rect x="52" y="30" width="50" height="60" rx="3" fill="#1e4232"/>',
        '<rect x="52" y="30" width="50" height="9" fill="#16301f"/>',
        '<rect x="73" y="30" width="9" height="60" fill="#e8c47a"/>',
        '<path d="M73 30c-8-10-10-18 0-18s8 8 0 18zM82 30c8-10 10-18 0-18s-8 8 0 18z" fill="#e8c47a"/>',
        '<rect x="104" y="58" width="22" height="32" rx="2" fill="#8f2f14"/>',
        '<rect x="102" y="52" width="26" height="8" rx="2" fill="#e8c47a"/>',
        '<rect x="112" y="52" width="6" height="38" fill="#a33a1a"/>',
        '</svg>'
    ].join('');

    var STELLA_NATALE = [
        '<svg viewBox="0 0 100 100" aria-hidden="true">',
        '<g fill="#a33a1a">',
        '<path d="M50 50L8 22Q28 34 50 50Z"/>',
        '<path d="M50 50L92 22Q72 34 50 50Z"/>',
        '<path d="M50 50L8 70Q28 61 50 50Z"/>',
        '<path d="M50 50L92 70Q72 61 50 50Z"/>',
        '<path d="M50 50L36 6Q43 30 50 50Z"/>',
        '<path d="M50 50L64 6Q57 30 50 50Z"/>',
        '<path d="M50 50L22 40Q36 46 50 50Z"/>',
        '<path d="M50 50L78 40Q64 46 50 50Z"/>',
        '</g>',
        '<circle cx="50" cy="50" r="9" fill="#e8c47a"/>',
        '<circle cx="47" cy="47" r="2" fill="#f0d9a8"/><circle cx="54" cy="49" r="2" fill="#f0d9a8"/>',
        '<circle cx="50" cy="54" r="2" fill="#f0d9a8"/>',
        '</svg>'
    ].join('');

    var SOLDATINO = [
        '<svg viewBox="0 0 46 110" aria-hidden="true">',
        '<rect x="16" y="2" width="14" height="24" rx="2" fill="#141414"/>',
        '<rect x="13" y="24" width="20" height="5" rx="2" fill="#e8c47a"/>',
        '<circle cx="23" cy="35" r="9" fill="#e8c9a8"/>',
        '<rect x="19" y="42" width="8" height="6" fill="#e8c9a8"/>',
        '<rect x="11" y="47" width="24" height="30" rx="3" fill="#a33a1a"/>',
        '<rect x="11" y="47" width="24" height="5" fill="#e8c47a"/>',
        '<circle cx="23" cy="59" r="2" fill="#e8c47a"/><circle cx="23" cy="67" r="2" fill="#e8c47a"/>',
        '<rect x="13" y="77" width="9" height="24" fill="#1e4232"/>',
        '<rect x="24" y="77" width="9" height="24" fill="#1e4232"/>',
        '<rect x="11" y="101" width="13" height="7" rx="2" fill="#141414"/>',
        '<rect x="22" y="101" width="13" height="7" rx="2" fill="#141414"/>',
        '</svg>'
    ].join('');

    var FANTASMA = [
        '<svg viewBox="0 0 70 96" aria-hidden="true">',
        '<path d="M35 4C18 4 10 20 10 38v40c0 6 8 8 12 3 3-4 7-4 10 0 3 5 9 5 12 0 3-4 7-4 10 0 4 5 12 3 12-3V38C66 20 52 4 35 4z" fill="#e8e4da" opacity=".9"/>',
        '<circle cx="26" cy="36" r="3.4" fill="#141414"/><circle cx="44" cy="36" r="3.4" fill="#141414"/>',
        '<path d="M29 52q6 4 12 0" stroke="#141414" stroke-width="2" fill="none" stroke-linecap="round"/>',
        '<path d="M10 70c-6 4-10 4-14 0M66 70c6 4 10 4 14 0" stroke="#b9b3a8" stroke-width="3" fill="none" stroke-linecap="round"/>',
        '</svg>'
    ].join('');

    var scena = document.createElement('div');
    scena.className = 'natale-scena';
    scena.setAttribute('aria-hidden', 'true');
    scena.innerHTML =
        '<div class="ns-paesaggio"></div>' +
        '<div class="ns-abete ns-abete-sx">' + ABETE + '</div>' +
        '<div class="ns-abete ns-abete-dx">' + ABETE + '</div>' +
        '<div class="ns-abete ns-abete-mini">' + ABETE + '</div>' +
        '<div class="ns-stella-natale">' + STELLA_NATALE + '</div>' +
        '<div class="ns-regali">' + REGALI + '</div>' +
        '<div class="ns-soldatino ns-soldatino-sx">' + SOLDATINO + '</div>' +
        '<div class="ns-soldatino ns-soldatino-dx">' + SOLDATINO + '</div>' +
        '<div class="ns-fantasma">' + FANTASMA + '</div>' +
        '<div class="ns-treno">' + TRENO + '</div>';
    document.body.appendChild(scena);

    /* ---------- banner di auguri + musica ---------- */
    var CHIAVE = 'natale-banner-2026';
    var chiuso = false;
    try {
        chiuso = window.localStorage.getItem(CHIAVE) === '1';
    } catch (e) {
        chiuso = false;
    }

    var audioCtx = null;
    var musicaOn = false;
    var timerMusica = null;

    function nota(ctx, freq, start, dur, vol) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(vol, start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, start + Math.max(0.08, dur * 0.95));
        o.connect(g);
        g.connect(ctx.destination);
        o.start(start);
        o.stop(start + dur + 0.03);
    }

    /* Jingle Bells — otto ottavi a nota, 158 BPM. */
    var NOTE = [
        [329.63, 1], [329.63, 1], [329.63, 2],
        [329.63, 1], [329.63, 1], [329.63, 2],
        [329.63, 1], [392.00, 1], [261.63, 1.5], [293.66, 0.5], [329.63, 2],
        [349.23, 1], [349.23, 1], [349.23, 1.5], [349.23, 0.5],
        [349.23, 1], [329.63, 1], [329.63, 1], [329.63, 1],
        [329.63, 1], [293.66, 1], [293.66, 1], [329.63, 1],
        [293.66, 1.5], [392.00, 1.5],
        [329.63, 1], [329.63, 1], [329.63, 2],
        [329.63, 1], [329.63, 1], [329.63, 2],
        [329.63, 1], [392.00, 1], [261.63, 1.5], [293.66, 0.5], [329.63, 2],
        [349.23, 1], [349.23, 1], [349.23, 1.5], [349.23, 0.5],
        [349.23, 1], [329.63, 1], [329.63, 1], [329.63, 1],
        [392.00, 1], [392.00, 1], [349.23, 1], [293.66, 1],
        [261.63, 3]
    ];
    var OTTAVO = 0.19;

    function suonaFrase(ctx, t0) {
        var t = t0;
        for (var i = 0; i < NOTE.length; i++) {
            var dur = NOTE[i][1] * OTTAVO;
            nota(ctx, NOTE[i][0], t, dur, 0.075);
            /* una seconda voce, un'ottava sopra e più piano: timbro di campanella */
            nota(ctx, NOTE[i][0] * 2, t, dur * 0.7, 0.018);
            t += dur;
        }
        return t;
    }

    function loopMusica() {
        if (!musicaOn || !audioCtx) return;
        var fine = suonaFrase(audioCtx, audioCtx.currentTime + 0.06);
        var attesa = Math.max(0.5, fine - audioCtx.currentTime) * 1000 + 1100;
        timerMusica = window.setTimeout(loopMusica, attesa);
    }

    function toggleMusica(bottone) {
        try {
            if (!audioCtx) {
                var AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                audioCtx = new AC();
            }
            if (audioCtx.state === 'suspended') audioCtx.resume();
            musicaOn = !musicaOn;
            if (musicaOn) {
                loopMusica();
            } else if (timerMusica) {
                window.clearTimeout(timerMusica);
                timerMusica = null;
            }
            bottone.setAttribute('aria-pressed', musicaOn ? 'true' : 'false');
            bottone.classList.toggle('on', musicaOn);
            bottone.setAttribute('aria-label', musicaOn ? 'Ferma la musica natalizia' : 'Accendi la musica natalizia');
        } catch (e) { /* audio non disponibile: il tema resta visivo */ }
    }

    if (!chiuso && !/natale\.html$/.test(window.location.pathname)) {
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
            '<a class="natale-banner-link" href="natale.html">Natale 2026 →</a>' +
            '<button class="natale-banner-musica" type="button" aria-pressed="false" aria-label="Accendi la musica natalizia">' +
            '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M9 18V6l10-2v12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
            '<circle cx="6.5" cy="18" r="3" fill="currentColor"/><circle cx="16.5" cy="16" r="3" fill="currentColor"/>' +
            '</svg></button>' +
            '<button class="natale-banner-chiudi" type="button" aria-label="Chiudi il messaggio di auguri">×</button>';

        banner.querySelector('.natale-banner-chiudi').addEventListener('click', function () {
            banner.remove();
            if (musicaOn) {
                musicaOn = false;
            }
            if (timerMusica) {
                window.clearTimeout(timerMusica);
                timerMusica = null;
            }
            try {
                window.localStorage.setItem(CHIAVE, '1');
            } catch (e) { /* modalità privata */ }
        });

        var bottoneMusica = banner.querySelector('.natale-banner-musica');
        bottoneMusica.addEventListener('click', function () {
            toggleMusica(bottoneMusica);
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

    var ctx2d = canvas.getContext('2d');
    if (!ctx2d) { canvas.remove(); return; }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var fiocchi = [];
    var rafId = null;
    var attivo = true;

    function creaFiocchi() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        var n = Math.min(70, Math.max(28, Math.round(w / 22)));
        fiocchi = [];
        for (var i = 0; i < n; i++) {
            fiocchi.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: 0.8 + Math.random() * 1.9,
                vy: 0.25 + Math.random() * 0.65,
                drift: 0.15 + Math.random() * 0.4,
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
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        creaFiocchi();
    }

    function disegna(t) {
        if (!attivo) return;
        var w = window.innerWidth;
        var h = window.innerHeight;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#ece7df';
        for (var i = 0; i < fiocchi.length; i++) {
            var f = fiocchi[i];
            f.y += f.vy;
            f.x += Math.sin(t / 2400 + f.fase) * f.drift;
            if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
            if (f.x < -4) f.x = w + 4;
            if (f.x > w + 4) f.x = -4;
            ctx2d.globalAlpha = f.alpha;
            ctx2d.beginPath();
            ctx2d.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.globalAlpha = 1;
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
