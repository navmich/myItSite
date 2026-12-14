# Jak web funguje

Jekyll při buildu spojí Markdown/HTML obsah, YAML data a Liquid šablony do statických souborů v `_site/`. Prohlížeč dostane hotové HTML a CSS; web nemá backend, databázi ani JavaScript.

- **Konfigurace:** `_config.yaml` nastavuje doménu, Markdown (Kramdown/GFM), Rouge, kolekce článků, služeb a kontaktu a vyloučené soubory. `CNAME` zachovává vlastní doménu. Nasazovací workflow v repozitáři je vypnuté; nastavení GitHub Pages je mimo zdrojové soubory.
- **Prezentace:** `_layouts/default.html` tvoří HTML dokument, hlavičku, navigaci a patičku přes `_includes/`. Ostatní layouty do něj vkládají úvod, běžnou stránku, službu nebo články. Všechen vzhled je v `assets/css/site.css`.
- **Obsah:** články, služby a kontakt jsou Markdown v kolekcích `_articles/`, `_services/` a `_contact/`, vždy rozdělené do `en/` a `cs/`. Přehledy článků a služeb vznikají automaticky z metadat. `articles/` a `cs/articles/` obsahují jen vstupní stránky přehledů. Veřejné URL určuje `permalink`, nikoli umístění zdrojového souboru. Navigace hledá publikované cíle podle `translation_key` a `lang`.
- **Jazyky:** `_data/languages.yml` registruje jazyky a URL prefixy, `_data/i18n/` obsahuje společné texty. Angličtina nemá prefix, čeština má `/cs/`. Dlouhé překlady jsou samostatné dokumenty se shodným `translation_key` a odlišným `lang`. Přepínač a `hreflang` hledají skutečné ekvivalenty při buildu; chybějící překlad má označený odkaz na příslušný přehled.
- **Publikace:** všechny tři kolekce jsou výchozím nastavením neveřejné a aktivují se přes `published: true` pro každý jazykový soubor zvlášť. `published: false` brání generování HTML i odkazů na danou variantu při běžném buildu. `_archive/`, osobní dokumentace, Compose a soubory IDE jsou vyloučené. `/audit/` je pouze kompatibilní vysvětlující stránka.
- **Lokální prostředí:** `docker-compose.yaml` spouští Jekyll v Ruby kontejneru, sdílí zdrojový adresář a uchovává gemy v pojmenovaném volume. Přípravu závislostí používá jak náhled, tak samostatný build; Ruby na macOS není potřeba. Live reload je pouze vývojová pomůcka.

Praktické postupy pro obsah, obrázky a náhled jsou v [README.md](README.md).
