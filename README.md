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

Produkční build pro kontrolu canonical a `hreflang`:

```sh
docker compose run --rm --no-deps -e JEKYLL_ENV=production jekyll jekyll build --config _config.yaml
```

Produkční URL musí začínat `https://michalnavratil.com`. Lokální `jekyll serve` záměrně používá adresu vývojového serveru; nejedná se o nastavení pro publikaci.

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
| Oblasti a podslužby | `_services/en/`, `_services/cs/`; vazba přes `parent` |
| Články | `_articles/en/`, `_articles/cs/` |
| Vstupní stránky přehledů článků | `articles/index.html`, `cs/articles/index.html` |
| Typ článku a kontextové odkazy | `article_type` a `related_services` ve front matter; popisky ve slovnících |
| Sitemap a pravidla pro roboty | `sitemap.xml`, `robots.txt` |
| Kategorie článků a jejich pořadí | `_data/article_categories.yml`; popisky v jazykových slovnících |
| Kontakt | `_contact/en/index.md`, `_contact/cs/index.md` |
| O mně | `_about/en/index.md`, `_about/cs/index.md` |
| Výchozí hodnoty, rozsahy a měny kalkulačky | `_data/economics.yml` |
| Komponent a přepočet kalkulačky | `_includes/economics-calculator.html`, `assets/js/economics-calculator.js` |
| Sdílené HTML | `_layouts/`, `_includes/` |
| Vzhled včetně kódu a tabulek | `assets/css/site.css` |
| Nepublikovaný archiv | `_archive/` |

## Přidání článku

Vytvořím `_articles/en/nazev-clanku.md` s front matter:

```yaml
---
lang: en
translation_key: nazev-clanku
category: technical
article_type: laboratory_experiment
related_services:
  - service: backend-diagnostics
    assessment: performance-assessment
title: "Article title"
subtitle: "Optional short subtitle"
description: "Short description for search engines."
date: 2026-12-14
permalink: /articles/nazev-clanku.html
published: true
---
```

Pod něj píšu Markdown. Layout `article` a sekce navigace se dědí z konfigurace. Seznam se aktualizuje automaticky z kolekce a řadí se od nejnovějšího data. Existující URL článků neměním. Ukázky kódu ohraničuji trojitými backticky a uvedu jazyk (`java`, `sql`, `bash` apod.). Výsledky, verze a omezení experimentu uvádím podle skutečných podkladů.

Povinná metadata jsou `lang`, `translation_key`, `category`, `title`, `description`, `date`, `permalink` a pro zveřejnění `published: true`. `subtitle`, `article_type` a `related_services` jsou volitelné. Případné `reading_minutes` zadávám jen jako spolehlivě určené kladné celé číslo; délka čtení se neodhaduje automaticky.

Článek je výchozím nastavením neveřejný. Zveřejním ho přes `published: true`; `published: false` zabrání vytvoření jeho HTML i zařazení do přehledů a jazykových odkazů. Nastavení platí pro každý jazykový soubor samostatně.

### Typ a struktura článku

`article_type` rozlišuje `laboratory_experiment`, `technical_analysis`, `production_case_study` a `business_insight`. Je nezávislý na kategorii; sdílené popisky jsou v `article_types` obou slovníků. Označení se ukáže na detailu i v přehledu. Produkční případovou studii použiji pouze pro skutečnou doloženou práci s odpovídajícím souhlasem; laboratorní experiment není klientská reference.

U laboratorního článku popíšu otázku či hypotézu, metodiku, prostředí a verze, reprodukovatelný postup, skutečné výsledky a podklady, interpretaci, praktické důsledky a omezení. Běžný Markdown podporuje všechny tyto části; nové články se automaticky nevytvářejí. Oba současné koncepty `jvm-gc-churn` zůstávají nepublikované a před vydáním vyžadují doplnění a ověření screenshotu i odkazu na zdrojový kód.

`related_services` odkazuje přes `service` na `translation_key` služby ve stejném jazyce. Volitelné `assessment` je ID z jejího pole `assessments`, například `performance-assessment` nebo `data-consistency-assessment`. Bez něj vede odkaz na celou oblast či samostatnou službu. Neexistující, vypnuté nebo nepřeložené cíle se nevykreslí; při kontrole před vydáním ověřím, že zamýšlený odkaz skutečně vznikl.

Homepage má pořadí hero → oblasti služeb → profesní principy → vybrané technické články → O mně → kontakt. Článková sekce zobrazuje nejvýše tři nejnovější publikované technické články, upřednostní překlad a při jeho absenci označí jazyk originálu. Bez technických článků se celá sekce skryje; samotný businessový článek ji nezapne. Přehledy Articles i RSS nadále obsahují všechny publikované články. Aktuálně jsou oba jazykové koncepty vypnuté.

### RSS pro čtečky

Společný feed je na `/feed.xml` ve formátu Atom 1.0. Odkaz je na všech přehledech článků a v HTML metadatech pro automatické nalezení čtečkou. Obsahuje **všechny publikované jazykové verze ze všech kategorií**, bez limitu počtu položek, od nejnovějších. Překlady jsou samostatné položky s vlastním jazykem a stabilním ID podle veřejné URL; čtenář tak dostane i nově publikovaný překlad.

Každá položka obsahuje název, popis, kategorii, datum, odkaz a celý vykreslený text včetně kódu a tabulek. Relativní odkazy a obrázky se vyhodnocují vůči URL článku přes `xml:base`. Při úpravě vydaného článku mohu doplnit `last_modified_at` v ISO 8601, aby čtečka poznala datum aktualizace; `date` ponechávám jako datum publikace a neměním permalink. Bez článků je feed platný a prázdný. Koncepty s `published: false` ani archiv se do něj nedostanou.

Feed vzniká nativním Liquidem při běžném buildu; nepotřebuje plugin ani ruční aktualizaci seznamu. Zveřejnění či vypnutí článku se projeví po dalším buildu a nasazení. U již doručeného článku nelze zaručit smazání z cache čtečky.

### Screenshoty a obrázky

Soubory ukládám do `assets/img/nazev-clanku/`, například `assets/img/nazev-clanku/gc-log.png`. Používám krátké názvy bez mezer a diakritiky, rozumnou velikost a popisný alternativní text:

```liquid
![GC log – průběh pauz]({{ '/assets/img/nazev-clanku/gc-log.png' | relative_url }})
```

Překlady mohou sdílet stejné obrázky. Obrázky rozepsaného článku se z veřejného `assets/` publikují i tehdy, když samotný článek není publikovaný; neveřejné podklady proto držím v `_archive/` a přesunu je až při zveřejnění. Před publikací zkontroluji citlivá data na screenshotech. Fotografii `michal_photo.jpg` a ikonu `flavicon_MN.png` ponechávám na původních cestách.

### Překlad článku

Vytvořím samostatný Markdown `_articles/cs/nazev-clanku.md`. Zachovám stejný `translation_key`, nastavím `lang: cs`, český název a popis, `permalink: /cs/articles/nazev-clanku.html` a `published: true`. Originál nepřepisuji. **Překlady propojuje `translation_key`, nikoli název souboru.** Stejný název je jen přehledná konvence.

Na detailu článku přepnutí jazyka otevře přímo jeho publikovaný překlad. Pokud překlad chybí nebo má `published: false`, přepínač odkáže s vysvětlením na seznam článků v cílovém jazyce a nevytvoří pro něj `hreflang`. Seznam upřednostní publikovaný překlad, jinak zobrazí dostupný originál s označením jazyka. Do `articles/` a `cs/articles/` nové Markdown články neukládám; zůstávají tam jen vstupní soubory přehledů.

### Kategorie a přehledy

- `category: business` – **Podnikání a technologie** / **Business & Technology**. Praktické články pro majitele a vedení firem; nejsou povinné ukázky kódu ani benchmarky.
- `category: technical` – **Technika a vývoj softwaru** / **Engineering & Technical Research**. Technické analýzy a experimenty s důrazem na důkazy a reprodukovatelnost. Je to také výchozí kategorie pro starší články bez tohoto pole.

Nový obchodní článek publikuji stejným postupem jako technický, jen zvolím `business` a odpovídající jazyk a styl. Překlady stejného článku musí mít **stejnou kategorii i `translation_key`**. Datum se řadí podle vybrané jazykové varianty; překlady se v jednom přehledu neopakují.

Hlavní přehledy zůstávají `/articles/` a `/cs/articles/`. Samostatné kategorie mají URL `/articles/business/`, `/articles/technical/` a stejné cesty s prefixem `/cs`. Jakmile existuje alespoň jeden publikovaný článek, přepínač zobrazí všechny kategorie s počty. Neprázdné kategorie jsou běžné odkazy, prázdné jen tlumené neklikatelné popisky s nulou. Bez článků je celý přepínač skrytý.

Prázdné obsahové sekce kategorií se nevytvářejí. Koncepty ani překlady navíc nezvyšují počty: sdílený include `article-count.html` počítá publikované skupiny podle `translation_key`, stejně jako přehled vybírá jednu variantu z každé skupiny. Současný fallback umožňuje zobrazit článek v jiném jazyce s označením, takže i jediný publikovaný český článek zpřístupní svou kategorii v anglickém přehledu. Prázdné kategoriové stránky Jekyll vytvoří, ale mají `noindex`, žádné `hreflang`, odkaz zpět a případně navigaci dostupných kategorií. Je to záměrné řešení bez generátorů a pluginů.

Další kategorii přidám takto: doplním `id` a `order` do `_data/article_categories.yml`, do obou slovníků přidám `article_categories.<id>` s `title`, `short` a `description` a zkopíruji malý vstupní soubor existující kategorie pro každý jazyk. Změním `article_category`, `translation_key`, metadata a `permalink`, potom novou kategorii přiřadím článkům. Sdílené šablony se nemění.

## Kontakt

Obě varianty jsou v kolekci `_contact/`: `_contact/en/index.md` a `_contact/cs/index.md`. Upravím příslušný Markdown; ponechám `translation_key: contact`, správné `lang`, přeložený název a popis a `permalink: /contact/` nebo `/cs/contact/`. Layout `page` a sekce `contact` se dědí z konfigurace.

Stejně jako u článků a služeb je pro zveřejnění potřeba `published: true`. `published: false` vypne danou variantu včetně odkazu v navigaci a na úvodu. Přepínač propojuje publikované varianty; chybějící překlad kontaktu má označený odkaz na úvod v cílovém jazyce. Adresu nastavuji pouze přes `email` v `_config.yaml`. Sdílená tlačítka mají text „Drop me a message“ / „Napište mi“ a používají `mailto:` s předmětem podle služby; adresa se na stránkách nevypisuje. V HTML atributu `href` zůstává čitelná, takže jde o skrytí viditelného textu, nikoli ochranu před všemi scrapery. Výchozí předmět je v jazykovém slovníku; služba nebo kontakt ho může přepsat přes `enquiry_subject`.

## O mně a profesní principy

Stránky `/about/` a `/cs/about/` vznikají z `_about/en/index.md` a `_about/cs/index.md`. Mají `translation_key: about`, vlastní jazyk, metadata, permalink a `published: true`; layout i sekce se dědí. Podrobný technologický přehled upravuji zde, na úvodu zůstává krátké představení. Obecné procesní a ekonomické sekce na homepage nejsou; metodiku a principy popisuji v textech konkrétních služeb. Odkaz na technickou kategorii se zobrazí jen při dostupném obsahu, jinak vede na hlavní přehled článků.

Texty tří pilířů jsou pod `principles` ve slovnících, SVG v `_includes/principle-icon.html`. Ikony jsou dekorativní pro čtečky; význam sdělují přilehlé nadpisy a text.

## Ekonomická kalkulačka

Je pouze na `/services/software-integration/#economics-calculator` a českém ekvivalentu `/cs/services/software-integration/#economics-calculator`, spolu se šesti ilustračními scénáři pod `#business-scenarios`. Původní kotvy na úvodu (`/#economics-calculator`, `/cs/#economics-calculator`) zůstávají jako krátký odkaz uvnitř karty Firemní systémy. Staré kotvy `#economics-calculator`, `#calculator-title`, `#business-scenarios` a `#scenarios-title` na stránce Business Systems vedou přes odkazy na nové umístění; kalkulačka ani scénáře se tam neduplikují. Analýza firemních systémů odkazuje přímo na kalkulačku v příslušném jazyce. Používá jeden společný include a samostatný vanilla JavaScript, který se načítá jen na stránkách s `economics_calculator: true`. Žádný vstup se neodesílá ani neukládá.

Rozsahy, kroky a výchozí hodnoty jsou v `_data/economics.yml`. Společné jsou počty, hodiny a procenta; `locales.en` má EUR a `locales.cs` CZK. Jde o nezávislé modelové předpoklady, nikoli kurzové přepočty. Texty patří do `calculator` ve slovnících.

Výpočet násobí počet zaměstnanců, jejich měsíční ruční práci a hodinový náklad. Očekávané procento omezení určuje uvolněnou kapacitu a její hrubou hodnotu. Po odečtení měsíčního provozu vznikne čistý měsíční přínos. Roční přínos je jeho dvanáctinásobek; první rok navíc odečte počáteční investici. Návratnost je investice / čistý měsíční přínos pouze při kladném přínosu, jinak se zobrazí vysvětlení.

Bez JavaScriptu zůstává výpočet výchozích předpokladů v Liquid a čitelné výsledky; ovládací prvky jsou skryté. Formátování statického příkladu zajišťuje `format-economic-value.html`, interaktivní varianta používá `Intl.NumberFormat`. Při změně vzorců ověřím shodu obou variant. Číselné vstupy respektují rozsah i krok; během neplatného zadání zůstávají poslední platné výsledky, po dokončení se hodnota upraví do povoleného rozsahu a kroku. Reset obnoví výchozí předpoklady.

Před dokončením změny ověřím v obou jazycích výchozí hodnoty, vlastní vstupy, nulovou práci, nulové omezení, nulovou investici, provozní náklady vyšší než přínos, roční přepočty, návratnost, reset, klávesnici a režim bez JavaScriptu. Uvolněnou kapacitu nikdy nepopisuji jako automatickou úsporu mezd.

## Hierarchie služeb

- **Backend Diagnostics / Diagnostika backendu:** `/services/backend-diagnostics/` a český ekvivalent. Dva samostatně poptatelné assessmenty používají kotvy `#performance-assessment` a `#data-consistency-assessment`; lze je objednat i společně.
- **Business Systems / Firemní systémy:** `/services/business-systems/`. Pod tuto oblast patří analýza na zachované `/services/integration-assessment/` a realizace integrací na zachované `/services/software-integration/`.
- **Custom Software Development / Vývoj softwaru na míru:** zachované `/services/custom-software/`, samostatně dostupná hlavní oblast.

Všechny cesty mají český ekvivalent s `/cs`. Oblasti Backend Diagnostics a Business Systems nejsou další samostatně účtované assessmenty. Analýza je nezávislá placená služba s písemným výstupem; u jasného realizačního zadání není povinná. Rozsah a cenu realizace i údržby domlouvám samostatně.

## Přidání nebo vypnutí služby

Zkopíruji strukturu existující služby do `_services/en/slug.md` a `_services/cs/slug.md`. Obě varianty mají stejný `translation_key`, vlastní `lang`, `title`, `description`, `summary` a `permalink` (`/services/slug/` a `/cs/services/slug/`). Dále nastavím:

- `published: true` pro veřejnou nabídku; bez něj je služba výchozím nastavením nezveřejněná.
- `order` pro pořadí v přehledech.
- `parent: business-systems` pro podslužbu; hlavní oblasti `parent` nemají.
- `audience` pro cílovou skupinu hlavní oblasti; zobrazí se pod názvem na kartě i v úvodu jejího detailu.
- `icon` pro hlavní oblast (`backend-diagnostics`, `business-systems`, `custom-software`); tvary jsou ve společném SVG include.
- Volitelné `examples` a `availability_note` pro krátké doplnění karty.
- `enquiry_subject` pro předmět e-mailu a volitelně `cta` pro text tlačítka.

Layout `service` i sekce navigace se dědí z konfigurace. Úvod i přehled služeb čtou stejná metadata: zobrazí hlavní oblasti podle `order` a jejich publikované podslužby podle `parent`. Samostatné backend assessmenty jsou pole `assessments` v zastřešující stránce (`id`, `title`, `summary`, `enquiry_subject`); úvodní přehled i detailní sekce používají stejná ID a předměty. Další seznamy ručně neupravuji. Novou nabídku zveřejňuji až po vlastním věcném schválení.

Službu vypnu nastavením `published: false` v **obou variantách** nebo přesunem do `_archive/`. Pouhé odstranění odkazu stránku nezneveřejní. Pole `status` se nepoužívá; rozhoduje nativní `published`.

### Ukázková zpráva z analýzy

Dokud není skutečný report dodaný, nezobrazuje se žádná sekce ani odkaz. PDF pak uložím například do `assets/documents/assessment/sample-report-cs.pdf` a v příslušné službě nastavím:

```yaml
sample_report:
  published: true
  lang: cs
  file: /assets/documents/assessment/sample-report-cs.pdf
  title: "Ukázka zprávy z analýzy"
  description: "Stručný popis skutečně dodané ilustrační zprávy."
  # cover: /assets/documents/assessment/sample-report-cs.png
```

Anglická služba má vlastní metadata a anglický soubor. Include `sample-report.html` je za výstupy analýzy; zobrazí se jen při `published: true`, shodném jazyce a existujícím souboru. Titulní obrázek je volitelný a také se kontroluje jeho existence. Označení ilustračního vzoru je společné a přeložené.

Veřejné `assets/` se kopírují do buildu samostatně: vypnutí metadat skryje prezentaci, nikoli samotné PDF. Neveřejné nebo stažené reporty proto přesunu i se soubory do `_archive/`. Ukázka nesmí obsahovat zákaznická data ani předstírat skutečný zákaznický projekt.

## Další jazyk

1. Přidám `code`, `label`, `name` a `prefix` do `_data/languages.yml`.
2. Doplním celý slovník `_data/i18n/<code>.yml` podle existujícího.
3. Vytvořím vstupní soubory úvodu a přehledů služeb a článků včetně kategorií pod novým prefixem podle `cs/`. Nastavím správné `lang`, `permalink`, `section` a stejné `translation_key` jako u ekvivalentů.
4. Přidám překlady kontaktu do `_contact/<code>/index.md`, stránky O mně do `_about/<code>/index.md` a všech aktivních služeb do `_services/<code>/`, včetně `published: true`. Doplním také formátování a předpoklady kalkulačky v `_data/economics.yml`. Články v `_articles/<code>/` překládám jen podle potřeby.
5. Ověřím navigaci, přepínač, fallbacky a SEO po buildu. Sdílené šablony se běžně nemění.

## Rozepsaný a archivovaný obsah

Rozepsané stránky mají `published: false`; archivované zdroje a jejich neveřejné přílohy patří do `_archive/`, který je vyloučený z buildu. Nepoužívám `--unpublished` ani `--drafts` pro veřejný výstup. Archiv v Git repozitáři není bezpečné místo pro tajné údaje.

Původní auditní zdroj zůstává v `_archive/audit/index.html`. Veřejné `/audit/` automaticky přechází na `/services/backend-diagnostics/` pomocí HTML meta refresh; má `noindex`, canonical na cílovou stránku a běžný záložní odkaz. Jde o přesměrování ve statickém HTML, nikoli serverový HTTP 301. Ostatní existující veřejné cesty zůstaly zachované. Toto README, `ARCHITECTURE.md` a `AGENTS.md` se také nekopírují do webu.

## Kontrola před zveřejněním

- Spustím build a projdu skutečný `_site/`, včetně EN/CS navigace a přepínání jazyků.
- Ověřím odkazy, obrázky, mobilní šířku, kód a tabulky; web musí fungovat bez JavaScriptu.
- Zkontroluji `lang`, canonical, `hreflang`, `sitemap.xml`, `robots.txt` a nepřítomnost neveřejných souborů. Sitemap vzniká nativním Liquidem z publikovaných stránek a kolekcí; vynechává přesměrování, `noindex` a prázdné kategorie.
- Projdu `git diff` a `git status`; do Gitu nepatří generovaný výstup.

Nasazení neměním bez samostatného rozhodnutí. `CNAME` obsahuje `michalnavratil.com`; workflow `.github/workflows/static.yml.disabled` je vypnuté a nespouští Jekyll. Skutečné nastavení publikace v GitHub Pages není uložené v tomto repozitáři.
