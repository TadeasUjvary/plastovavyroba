# plastovavyroba.cz — redesign

Statický web pro firmu VTP Poláček (Miroslav Eger), Olomouc.
Výroba plastových bazénů, nádrží, žump, septiků, vodoměrných šachet a odlučovačů tuku z polypropylenu.

## Tech

- Plain HTML + CSS + Vanilla JS
- Google Fonts (Inter, Space Grotesk)
- Picsum.photos placeholdery (nahradit reálnými fotkami produktů)
- Deploy: Vercel

## Lokální spuštění

```bash
python3 -m http.server 8000
# nebo
npx serve .
```

Otevřít http://localhost:8000

## Struktura

- `index.html` — homepage
- `bazeny.html`, `nadrze.html`, `nadrze-valcove.html`, `nadrze-hranate.html`, `nadrze-osazeni.html`, `sachty.html`, `odlucovace.html`, `kontakt.html`
- `css/style.css` — všechny styly, design tokens v `:root`
- `js/main.js` — mobilní menu + lightbox galerií
- `vercel.json` — clean URLs + 301 redirecty ze starých `.aspx`

## Co vyměnit za reálná data

- Obrázky `https://picsum.photos/...` za vlastní fotky produktů
- Obsah hero CTA, pokud chcete jiné claimy
- Mapový iframe na `kontakt.html` — odkaz na `https://frame.mapy.cz/s/cugofocojo` je generický; vygenerujte si vlastní iframe na Mapy.cz pro přesnou adresu
