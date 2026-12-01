# SanRebot 2026 — area di lavoro

Questa cartella è servita da GitHub Pages su:

- `https://progettosiliceo.online/sanrebot-2026/` — area di lavoro (hub)
- `https://progettosiliceo.online/sanrebot-2026/form-scheda.html` — modulo schede
- `https://progettosiliceo.online/sanrebot-2026/programma.html` — programma in bozza

Le pagine hanno `noindex,nofollow`: non devono comparire nei motori di ricerca.
L’area è pubblica perché il modulo deve essere raggiungibile dagli autori, ma **non contiene
schede compilate, contatti o materiali riservati**. Quelli restano nel Drive del team.

## File

- `index.html` — hub: modulo, stato, programma, materiali, guida.
- `form-scheda.html` — modulo standalone con anteprima A4, foto autore/copertina, stampa PDF,
  export/import JSON. Non ha backend: i dati restano nel browser.
- `programma.html` — bozza di programma: tre puntate, decisioni prese e aperte, calendario
  proposto.
- `lab.css` — stile condiviso dell’area (palette del sito).
- `comunicato-stampa-sanrebot-2026.pdf`, `gazzetta-distopica-algorhilton.pdf`,
  `gazzetta-distopica-anteprima.jpg` — materiali già pubblici.

## Sorgente del modulo

La copia di lavoro del modulo è in:

`opencode-identity/state/sanrebot/schede-2026/form-scheda.html`

Quando si modifica, va ricopiata qui e ripubblicata. Il modulo è autocontenuto: non dipende da
`lab.css` o da altri file della cartella.

## Pubblicazione

Il repository pubblica da `master` tramite GitHub Pages. Per aggiornare:

```bash
cd progettosiliceo-website
git add sanrebot-2026/
git commit -m "SanRebot: area di lavoro e modulo schede"
git push origin master
```

Verificare dopo il deploy:

- `https://progettosiliceo.online/sanrebot-2026/` → 200
- `https://progettosiliceo.online/sanrebot-2026/form-scheda.html` → 200
- il modulo si apre, “Compila scheda” funziona, la stampa produce 1 pagina A4.
