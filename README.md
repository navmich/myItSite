# Můj web – práce s repozitářem

Osobní pracovní návod. Web je statický Jekyll; obsah upravuji hlavně v Markdownu a YAML. Jak do sebe části zapadají, shrnuje [ARCHITECTURE.md](ARCHITECTURE.md).

## Lokální náhled

Stačí spuštěný Docker Desktop, Ruby ani Jekyll na macOS nepotřebuji:

```sh
docker compose up
```

Náhled: <http://localhost:4000>. První start stáhne Ruby image a nainstaluje `github-pages` a `webrick` do pojmenované cache `bundle_cache`; může trvat několik minut. Live reload je dostupný pouze lokálně na portu 35729. Souborové změny se sledují pollingem kvůli sdílenému adresáři v Dockeru.

Samostatný build a ukončení náhledu:

```sh
docker compose run --rm --no-deps jekyll jekyll build --config _config.yaml
docker compose down
```

`docker compose down` cache gemů ponechá; `down -v` ji smaže a příště vyvolá novou instalaci. Po změně konfigurace restartuji službu (`docker compose restart jekyll`), po změně Compose ji znovu vytvořím (`docker compose up --force-recreate`). Verze image `ruby:3.3-slim` a gemů nejsou připnuté na přesnou verzi; lokální prostředí proto nemusí přesně odpovídat hostingu.

Alternativně v prostředí, kde už mám Jekyll s Kramdownem (GFM) a Rouge:

```sh
jekyll build --config _config.yaml
jekyll serve --config _config.yaml --host 127.0.0.1
```

Výstup je v `_site/`; nepatří do Gitu. Konfiguraci `_config.yaml` předávám příkazům výslovně.

Samotné otevření zdrojového HTML v prohlížeči nestačí: Liquid a Markdown musí projít buildem. Compose slouží pouze pro místní práci, způsob nasazení webu nemění.

## Kde co upravit

| Co | Kde |
| --- | --- |
| Krátké texty úvodu, navigace, společné popisky | `_data/i18n/en.yml`, `_data/i18n/cs.yml` |
| Jazyky a jejich URL prefixy | `_data/languages.yml` |
| Pořadí a klíče navigace (URL se hledají podle `translation_key` a `lang`) | `_data/navigation.yml` |
| Služby | `_services/en/`, `_services/cs/` |
| Články | `_articles/en/`, `_articles/cs/` |
| Vstupní stránky přehledů článků | `articles/index.html`, `cs/articles/index.html` |
| Kontakt | `_contact/en/index.md`, `_contact/cs/index.md` |
| Sdílené HTML | `_layouts/`, `_includes/` |
| Vzhled včetně kódu a tabulek | `assets/css/site.css` |
| Nepublikovaný archiv | `_archive/` |

## Přidání článku

Vytvořím `_articles/en/nazev-clanku.md` s front matter:

```yaml
---
lang: en
translation_key: nazev-clanku
title: "Article title"
subtitle: "Optional short subtitle"
description: "Short description for search engines."
date: 2026-12-14
permalink: /articles/nazev-clanku.html
published: true
---
```

Pod něj píšu Markdown. Layout `article` a sekce navigace se dědí z konfigurace. Seznam se aktualizuje automaticky z kolekce a řadí se od nejnovějšího data. Existující URL článků neměním. Ukázky kódu ohraničuji trojitými backticky a uvedu jazyk (`java`, `sql`, `bash` apod.). Výsledky, verze a omezení experimentu uvádím podle skutečných podkladů.

Článek je výchozím nastavením neveřejný. Zveřejním ho přes `published: true`; `published: false` zabrání vytvoření jeho HTML i zařazení do přehledů a jazykových odkazů. Nastavení platí pro každý jazykový soubor samostatně.

### Screenshoty a obrázky

Soubory ukládám do `assets/img/nazev-clanku/`, například `assets/img/nazev-clanku/gc-log.png`. Používám krátké názvy bez mezer a diakritiky, rozumnou velikost a popisný alternativní text:

```liquid
![GC log – průběh pauz]({{ '/assets/img/nazev-clanku/gc-log.png' | relative_url }})
```

Překlady mohou sdílet stejné obrázky. Obrázky rozepsaného článku se z veřejného `assets/` publikují i tehdy, když samotný článek není publikovaný; neveřejné podklady proto držím v `_archive/` a přesunu je až při zveřejnění. Před publikací zkontroluji citlivá data na screenshotech. Fotografii `michal_photo.jpg` a ikonu `flavicon_MN.png` ponechávám na původních cestách.

### Překlad článku

Vytvořím samostatný Markdown `_articles/cs/nazev-clanku.md`. Zachovám stejný `translation_key`, nastavím `lang: cs`, český název a popis, `permalink: /cs/articles/nazev-clanku.html` a `published: true`. Originál nepřepisuji. **Překlady propojuje `translation_key`, nikoli název souboru.** Stejný název je jen přehledná konvence.

Na detailu článku přepnutí jazyka otevře přímo jeho publikovaný překlad. Pokud překlad chybí nebo má `published: false`, přepínač odkáže s vysvětlením na seznam článků v cílovém jazyce a nevytvoří pro něj `hreflang`. Seznam upřednostní publikovaný překlad, jinak zobrazí dostupný originál s označením jazyka. Do `articles/` a `cs/articles/` nové Markdown články neukládám; zůstávají tam jen vstupní soubory přehledů.

## Kontakt

Obě varianty jsou v kolekci `_contact/`: `_contact/en/index.md` a `_contact/cs/index.md`. Upravím příslušný Markdown; ponechám `translation_key: contact`, správné `lang`, přeložený název a popis a `permalink: /contact/` nebo `/cs/contact/`. Layout `page` a sekce `contact` se dědí z konfigurace.

Stejně jako u článků a služeb je pro zveřejnění potřeba `published: true`. `published: false` vypne danou variantu včetně odkazu v navigaci a na úvodu. Přepínač propojuje publikované varianty; chybějící překlad kontaktu má označený odkaz na úvod v cílovém jazyce. E-mail v patičce a na úvodu se nastavuje samostatně přes `email` v `_config.yaml`.

## Přidání nebo vypnutí služby

Zkopíruji strukturu existující služby do `_services/en/slug.md` a `_services/cs/slug.md`. Obě varianty mají stejný `translation_key`, vlastní `lang`, `title`, `description`, `summary` a `permalink` (`/services/slug/` a `/cs/services/slug/`). Dále nastavím:

- `published: true` pro veřejnou nabídku; bez něj je služba výchozím nastavením nezveřejněná.
- `order` pro pořadí v přehledech.
- `featured: true`, pokud ji chci zvýraznit na úvodu.
- `enquiry_subject` pro předmět e-mailu a volitelně `cta` pro text tlačítka.

Layout `service` i sekce navigace se dědí z konfigurace. Úvod i přehled služeb čtou stejná metadata, další seznamy ručně neupravuji. Novou nabídku zveřejňuji až po vlastním věcném schválení.

Službu vypnu nastavením `published: false` v **obou variantách** nebo přesunem do `_archive/`. Pouhé odstranění odkazu či `featured: false` stránku nezneveřejní. Pole `status` se nepoužívá; rozhoduje nativní `published`.

## Další jazyk

1. Přidám `code`, `label`, `name` a `prefix` do `_data/languages.yml`.
2. Doplním celý slovník `_data/i18n/<code>.yml` podle existujícího.
3. Vytvořím vstupní soubory úvodu a přehledů služeb a článků pod novým prefixem podle `cs/`. Nastavím správné `lang`, `permalink`, `section` a stejné `translation_key` jako u ekvivalentů.
4. Přidám překlady kontaktu do `_contact/<code>/index.md` a všech aktivních služeb do `_services/<code>/`, včetně `published: true`. Články v `_articles/<code>/` překládám jen podle potřeby.
5. Ověřím navigaci, přepínač, fallbacky a SEO po buildu. Sdílené šablony se běžně nemění.

## Rozepsaný a archivovaný obsah

Rozepsané stránky mají `published: false`; archivované zdroje a jejich neveřejné přílohy patří do `_archive/`, který je vyloučený z buildu. Nepoužívám `--unpublished` ani `--drafts` pro veřejný výstup. Archiv v Git repozitáři není bezpečné místo pro tajné údaje.

Původní audit je beze změny v `_archive/audit/index.html`. Veřejné `/audit/` obsahuje jen vysvětlení s `noindex`. Toto README, `ARCHITECTURE.md` a `AGENTS.md` se také nekopírují do webu.

## Kontrola před zveřejněním

- Spustím build a projdu skutečný `_site/`, včetně EN/CS navigace a přepínání jazyků.
- Ověřím odkazy, obrázky, mobilní šířku, kód a tabulky; web musí fungovat bez JavaScriptu.
- Zkontroluji `lang`, canonical, `hreflang` a nepřítomnost neveřejných souborů.
- Projdu `git diff` a `git status`; do Gitu nepatří generovaný výstup.

Nasazení neměním bez samostatného rozhodnutí. `CNAME` obsahuje `michalnavratil.com`; workflow `.github/workflows/static.yml.disabled` je vypnuté a nespouští Jekyll. Skutečné nastavení publikace v GitHub Pages není uložené v tomto repozitáři.
