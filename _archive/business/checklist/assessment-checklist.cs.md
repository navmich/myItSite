# Checklist analýzy firemních systémů a možností jejich propojení

**Verze metodiky / schema_version: 1.0**

Interní pracovní šablona konzultanta · přibližně 60–120 minut.

- ID analýzy (`assessment_id`): [...]
- Jazyk (`document_language`): `cs`
- Datum schůzky (`meeting_date`): [YYYY-MM-DD / null]
- Konzultant (`consultant`): [...]
- Stav schůzky (`meeting_state`): `in_progress` / `closed`

Každá skupina níže je povinný klíč v `answers`; číslo nadpisu uložte jako celé `question_number`. ID ani čísla neměňte. Platí společné [JSON Schema](assessment-checklist.schema.json).

`answered` = odpověď poskytnuta; `not_applicable` = netýká se zadání (uveďte důvod); `unknown` = účastník neví; `not_asked` = dosud neprobráno. `value` serializujte pouze pro `answered`; zástupné texty neexportujte. `[]` znamená výslovně potvrzené „žádné“ a u prázdné odpovědi vyžaduje `notes`. `null` u povoleného dílčího pole znamená neznámou informaci.

Číselné údaje (`amount`): `status: known | unknown | not_applicable`; u známých hodnot buď `value`, nebo oba `lower` a `upper`, dále `basis: measured | estimated | reported`, jednotka `unit` a období `period`. Peníze místo jednotky používají `currency` (ISO 4217) a `billing_period`. Neznámá či nepoužitelná hodnota nemá žádné číselné pole; nepoužitelná vyžaduje `notes`. Nula se zapisuje jen jako výslovně známá hodnota. Termíny jsou YYYY-MM-DD. Povinná/volitelná dílčí pole a jednotky určuje schéma; `?` níže označuje volitelné pole.

# 1. Kontext firmy

### 01. BC-01 — Firma a účastníci

Kterou firmu posuzujeme a kdo za daný proces poskytuje informace?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `company_name; interviewees[] {name, role, contact?}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 02. BC-02 — Činnost firmy a provozní souvislosti

Čím se firma zabývá a jaké provozní souvislosti jsou pro zadání důležité?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `business_activity; operational_context`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 03. BC-03 — Posuzovaná oblast a odpovědná osoba

Kterou oblast nebo proces posuzujeme a kdo za něj odpovídá?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `assessed_area; process_owner`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 04. BC-04 — Důvod a cíle

Proč analýzu potřebujete a jakých obchodních či provozních výsledků chcete dosáhnout?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `reason_for_assessment; business_objectives[]`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 05. BC-05 — Rozsah a výluky

Co patří do analýzy a co je výslovně mimo její rozsah?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `scope; exclusions[]`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

# 2. Současný pracovní postup

### 06. WF-01 — Začátek a dokončení procesu

Co každý relevantní proces spouští a co znamená jeho úspěšné dokončení?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, name, trigger, completion}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 07. WF-02 — Jednotlivé kroky procesu

Projděme kroky popořadě: co se děje, kdo to provádí a v jakých systémech?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, workflow_id, position, action, performed_by, system_ids[], systems_unknown}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 08. WF-03 — Ruční a opakovaná práce

Kde se zadává či přepisuje ručně nebo se stejná práce opakuje?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, workflow_id, step_id, description, kind}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 09. WF-04 — Předávání a výjimky

Kde se práce předává dál a jak se řeší běžné výjimky?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, workflow_id, step_id, kind, description, current_handling, responsible_party}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

# 3. Systémy a data

### 10. SD-01 — Přehled systémů

Které aplikace, nástroje a tabulky proces podporují?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, name, purpose, owner_or_supplier}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 11. SD-02 — Původ, správa a přenos dat

Kde důležité údaje vznikají, kde se spravují a jak se přenášejí?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `data_domains[] {id, name, origin_system_id, maintained_in_system_id, business_owner}; transfers[] {id, from_system_id, to_system_id, method, description}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 12. SD-03 — Omezení a dostupné podklady

Jaká jsou známá přístupová, smluvní či dodavatelská omezení a jaká dokumentace nebo exporty jsou dostupné?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `access_restrictions[]; contractual_restrictions[]; supplier_dependencies[]; available_evidence_refs[]`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

Volitelně hlouběji: kdo může dodat export nebo umožnit konzultaci s dodavatelem? Detailní možnosti API ověřte později samostatně.

# 4. Problémy a rizika

### 13. PR-01 — Hlášené problémy a náhradní postupy

Co se nedaří, jak často, s jakými praktickými dopady a jak se problém obchází?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, description, workflow_ids[], frequency, practical_impact, workaround}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 14. PR-02 — Závislost na lidech a dodavatelích

Závisí proces na konkrétním člověku nebo dodavateli? Co nastane, když nejsou dostupní?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, party, dependency, consequence_if_unavailable}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 15. PR-03 — Očekávané změny a budoucí rizika

Jaké známé změny mohou způsobit, že současný postup přestane stačit?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, expected_change, expected_timing, affected_workflow_ids[], consequence_if_unchanged}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

# 5. Provozní údaje

### 16. OM-01 — Objem a četnost

Kolik případů procesem prochází a za jaké období?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, workflow_id, name, definition, amount, evidence_refs[]} — volume / frequency`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 17. OM-02 — Čas, čekání a opravy

Kolik ručního času práce zabírá? Lze rozumně změřit nebo odhadnout čekání, chyby či opravy?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, workflow_id, name, definition, amount, evidence_refs[]} — manual time / waiting / errors / rework`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

Upřesněte počet zapojených lidí, zda je čas na osobu či součet, a vztah k jednomu případu nebo období. Nevyžadujte neměřené a nerozumně odhadnutelné údaje; odlište aktivní práci od čekání.

### 18. OM-03 — Současné náklady a hodnota práce

Jaké relevantní softwarové, provozní a personální náklady znáte nebo je dokážete rozumně odhadnout?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, name, kind, amount, evidence_refs[]} — software / operations / staff_hourly / manual_work_value / other`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 19. OM-04 — Očekávané změny objemu práce

Očekáváte změnu objemu práce? Jaké odhady či intervaly jsou k dispozici?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, workflow_id, name, definition, amount, evidence_refs[]} — expected growth / volume`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

# 6. Požadavky a omezení

### 20. RC-01 — Požadavky a kritéria úspěchu

Co je povinné, co je pouze přání a podle čeho poznáte úspěch?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, description, priority, success_criterion, acceptance_owner, baseline_metric_ids[]}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 21. RC-02 — Rozpočet a provozní omezení

Co musí zůstat zachováno a jaká platí rozpočtová, časová, změnová, datová či provozní omezení?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `retained_system_ids[]; retained_process_elements[]; budget; timing; acceptable_change; data_handling; operational_constraints`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 22. RC-03 — Kapacity pro realizaci a údržbu

Kdo může pomoci s realizací a následnou údržbou a jaké má kapacity?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `implementation_owner; implementation_capacity; maintenance_owner; maintenance_capacity; supplier_involvement`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

# 7. Uzavření schůzky

### 23. MC-01 — Potvrzení společného porozumění

Potvrďte s účastníkem proces, problémy, cíle, omezení, rozsah a očekávaný výstup.

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `workflow_confirmed; problems_confirmed; objectives_confirmed; constraints_captured; scope_and_deliverable_confirmed; confirmed_with`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 24. MC-02 — Podklady a přístupy

Jsou určeny potřebné podklady, odpovědné osoby a potřebná oprávnění?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `supporting_documents[] {description, owner, due_date, evidence_ref}; required_access[] {description, owner, permission_status}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

### 25. MC-03 — Otevřené otázky a nezbytné doplnění

Co zůstává nezodpovězené, kdo informace doplní a které doplnění je nezbytné?

- Stav (`status`): [not_asked / answered / unknown / not_applicable]
- Odpověď (`value`): [...]
- Pole: `value[] {id, question_ids[], description, owner, due_date, required_for_assessment, agreed_action}`
- Poznámky (`notes`): [...]
- Původ (`basis`, volitelný): [measured / estimated / reported]
- Podklady (`evidence_refs`, volitelné): [ID podkladů]

**Podmínka uzavření:** žádná z 25 skupin nesmí zůstat `not_asked`. `MC-01` musí být `answered` se všemi pěti potvrzeními `true`; jde o potvrzení sdíleného shrnutí včetně známých nejistot, nikoli o nezávislé ověření všech faktů. `MC-02` a `MC-03` musí být `answered`; pokud není žádné doplnění, použijte prázdné pole s vysvětlením. Neznámé zásadní informace zapište do doplnění včetně dopadu a dohody. Dokud podmínka neplatí, ponechte `in_progress`.

## Registr podkladů (`evidence[]`)

`id; title; kind (interview / document / export / observation / public_reference / other); location; recorded_on (YYYY-MM-DD / null); notes?`

[Opakujte pro každý podklad. Rozhovor je hlášený zdroj, nikoli automaticky ověřené zjištění. Neukládejte přístupové údaje.]

## Vazba checklistu na report

M = schůzka; R = samostatný průzkum; A = analýza/výpočty konzultanta. Rozsahy ID odkazují na otázky očíslované výše.

| Část reportu | Otázky / vstupy | Původ | Použití |
| --- | --- | --- | --- |
| 1.1 | BC-03–05, RC-01 | M + A | Dohodnutý účel a hranice analýzy. |
| 1.2 | PR-01–03, SD-03, OM-01–04 | M + R + A | Shrnutí ověřených podkladů a hlášených problémů s rozlišením jejich stavu. |
| 1.3 | BC-04–05, OM-01–04, RC-01–03 | M + R + A | Směr odvoďte z možností, nákladů a priorit firmy. |
| 2.1 | BC-01–05 | M + A | Kontext firmy a dohodnutý rozsah. |
| 2.2 | WF-01–04 | M + A | Syntéza postupu a samostatné ověření vybraných kroků. |
| 2.3 | SD-01–03, WF-02 | M + R + A | Přehled a odpovědnosti ze schůzky; možnosti API a exportů z následného průzkumu. |
| 2.4 | OM-01–04 | M + A | Výchozí stav včetně období, jednotek, významu pracovního času a kvality odhadů. |
| 3.1 | PR-01, WF-03–04, OM-02 | M + R + A | Před označením potvrzeného zjištění ověřte podklady. |
| 3.2 | PR-02–03, OM-04, SD-03 | M + R + A | Posuďte reálná budoucí rizika a závislosti. |
| 4.1 | BC-04, RC-01 | M + A | Oddělte povinné požadavky od přání. |
| 4.2 | BC-05, SD-03, RC-02–03 | M + A | Zachované systémy, rozpočet, čas, přístupy, data a dostupné kapacity. |
| 4.3 | RC-01, OM-01–04 | M + A | Domluvte ověřitelná kritéria; nevymýšlejte klientské cíle. |
| 5.1 | WF-01–04, SD-01–03, PR-01–03, OM-01–04 | M + A | Referenční možnost zachování současného stavu. |
| 5.2 | RC-01–03, SD-03, OM-01–04 | M + R + A | Samostatně prověřte produkty, licence, rozhraní a proveditelnost a odhadněte realizaci. |
| 6.1 | RC-01–03, OM-01–04 | M + R + A | Použijte stejná kritéria a odkazovaná data variant pro každý řádek. |
| 6.2 | OM-01–04, RC-02–03 | M + R + A | Počítejte za společné období; aktuální ceny zjistěte průzkumem, ne jako úkol pro rozhovor. |
| 7.1 | BC-04–05, RC-01–03 | M + R + A | Nezávislé doporučení může být i zachování stavu. |
| 7.2 | BC-04, RC-01–03, OM-01–04 | M + R + A | Vysvětlete poměr přínosu, nákladů, rizika a složitosti. |
| 7.3 | RC-01–03, SD-03 | M + R + A | Vysvětlete, proč ostatní proveditelné varianty nejsou preferované. |
| 7.4 | RC-02–03, MC-02–03 | M + A | Zohledněte odpovědnosti, kapacity, předpoklady a chybějící informace. |
| 7.5 | RC-01, OM-01–04, RC-03 | M + A | Určete postup, odpovědnou osobu, termín a výchozí podklady pro každé kritérium. |
| 8 | All unknown / N/A answers; MC-03 | M + R + A | Zapište chybějící informace, omezení průzkumu a analytické předpoklady. |

Před exportem ověřte jedinečnost ID, existenci odkazovaných entit, shodné `assessment_id`, pořadí intervalů `lower ≤ upper`, jednotky, měny a správnost výpočtů. Standardní JSON Schema tyto vazby a aritmetiku samo nezaručí. Nepřidávejte vlastní validační jazyk; v budoucí aplikaci jde o doplňující kontroly.
