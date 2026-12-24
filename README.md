# Informačný web GoCharli

Otvorte [index.html](index.html) v prehliadači. GitHub Pages zverejňuje obsah koreňového priečinka vetvy `main`. Web nepotrebuje zostavenie ani prístup k serveru aplikácie.

- Texty a otázky sú v súbore `index.html`.
- Paleta je na začiatku `style.css` v bloku `:root`. Hlavnú farbu tlačidiel a nadpisu určuje `--brand`. Logo a fotografia majú vlastné farby priamo v obrázkoch.
- `demo.js` simuluje odpoveď rodiča. Neukladá ani neodosiela údaje.
- Logo je súčasťou vizuálnej identity GoCharli. Úvodná fotografia je vytvorená pomocou Imagegen. Lokálne písmo Manrope je z balíka @fontsource-variable/manrope pod licenciou [SIL OFL](Manrope-LICENSE.txt).

## Jazyky

Parameter `?lang=sk`, `en`, `cs`, `de`, `es` alebo `pl` má prednosť pred uloženou voľbou a jazykmi prehliadača. Ručný výber sa uloží v prehliadači pod kľúčom `gocharli.language`. Ak žiadny jazyk nezodpovedá ponuke, stránka ostane po slovensky.

Slovenské texty sú v `index.html`, výsledky ukážky v `language.js`. Pri úprave textov doplňte aj zodpovedajúce kľúče v `translations.js`. Značka `{n}` v potvrdení predstavuje počet minút.
