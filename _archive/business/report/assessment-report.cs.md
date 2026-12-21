# Zpráva z analýzy firemních systémů a možností jejich propojení

**Metodika / schema_version: 1.0**

- ID analýzy: [...]
- Klient: [...]
- Datum zprávy: [YYYY-MM-DD]
- Konzultant: [...]

<!-- Datový kontrakt: assessment-report.schema.json. Kořen: schema_version=1.0; assessment_id je shodné s checklistem; document_language=cs; report_date; consultant; osm povinných částí; evidence[]. Klient je current_state.business_context_and_scope.company_name. Nahraďte zástupné texty, ne identifikátory polí. Technické komentáře nejsou součástí předávané vykreslené zprávy. -->

<!-- Částky mají status known / unknown / not_applicable. Známé: buď value, NEBO lower+upper, u peněz currency+billing_period, u veličin unit+period, dále basis measured / estimated / reported. Neznámé/nepoužitelné: bez číselných polí; nepoužitelné vyžadují notes. Zachovejte záporné čisté přínosy. Měny ISO 4217, data YYYY-MM-DD. Neoznačená pole schématu jsou povinná; volitelná jsou uvedena níže. Samostatně ověřte odkazy, jedinečnost ID, pořadí intervalů, srovnatelnost období/měn a výpočty. -->

# 1. Manažerské shrnutí

## 1.1 Cíl analýzy

<!-- executive_summary.assessment_objective -->

[Proč byla analýza provedena a jakému rozhodnutí slouží.]

## 1.2 Hlavní zjištění

<!-- executive_summary.key_findings[] {finding_id, summary} -->

- [ID zjištění — stručný závěr pro firmu; opakujte jen nejdůležitější položky.]

## 1.3 Doporučený směr

<!-- executive_summary.recommended_direction {summary, expected_benefit, indicative_investment} -->

**Směr:** [...]  
**Očekávaný přínos:** [...]  
**Orientační investice:** [částka/interval, měna a období, nebo výslovně neznámé].

# 2. Současný stav

## 2.1 Kontext firmy a rozsah

<!-- current_state.business_context_and_scope {company_name, business_activity, operational_context, assessed_area, business_objectives[], scope, exclusions[]} -->

**Činnost firmy a provozní souvislosti:** [...]  
**Posuzovaná oblast a cíle:** [...]  
**Rozsah:** [...]  
**Výluky:** [...]

## 2.2 Současný pracovní postup

<!-- current_state.workflows[] {id, name, trigger, completion, steps[], manual_tasks[], handovers_and_exceptions[], diagram_evidence_ref?} -->

### [ID procesu — název]

**Spouštěcí událost:** [...]  
**Úspěšné dokončení:** [...]  
**Schéma procesu:** [volitelný odkaz na podklad].

<!-- steps[] {id, workflow_id, position, action, performed_by, system_ids[], systems_unknown}; manual_tasks[] {id, workflow_id, step_id, description, kind}; handovers_and_exceptions[] {id, workflow_id, step_id, kind, description, current_handling, responsible_party} -->

| ID kroku / pořadí | Činnost | Provádí | Systémy / neznámé |
| --- | --- | --- | --- |
| [...] | [...] | [...] | [...] |

**Ruční/opakované úkoly:** [ID úkolu, krok, druh a popis; opakujte].  
**Předávání/výjimky:** [ID, krok, druh, současné řešení a odpovědná osoba; opakujte].

## 2.3 Stávající systémy a propojení

<!-- current_state.systems[] {id, name, purpose, owner_or_supplier}; data_domains[] {id, name, origin_system_id, maintained_in_system_id, business_owner}; transfers[] {id, from_system_id, to_system_id, method, description} -->

| ID systému | Název | Účel | Vlastník / dodavatel |
| --- | --- | --- | --- |
| [...] | [...] | [...] | [...] |

**Důležitá data:** [ID oblasti dat, název, původ, rozhodující místo správy a odpovědná osoba; opakujte].  
**Přenosy:** [ID přenosu, zdroj, cíl, způsob manual/import_export/integration/other/unknown a popis; opakujte].

## 2.4 Výchozí provozní údaje

<!-- current_state.baseline_summary; baseline_metrics[] {id, workflow_id, name, definition, amount, evidence_refs[]}; baseline_costs[] {id, name, kind, amount, evidence_refs[]} -->

[Shrňte kvalitu a pokrytí dostupných údajů. Chybějící informace uveďte výslovně.]

| ID údaje / proces | Definice včetně zapojených osob | Hodnota / interval / neznámé | Jednotka / období | Původ / podklady |
| --- | --- | --- | --- | --- |
| [...] | [...] | [...] | [...] | [...] |

**Stávající náklady:** [ID nákladu, název, druh, částka/interval/neznámé, měna, období, původ a podklady; opakujte].

# 3. Zjištění a rizika

## 3.1 Současné problémy

<!-- findings_and_risks.findings[] {id, classification, title, description, business_impact, workflow_ids[], step_ids[], references, verification_note} -->

### [ID zjištění — název]

- **Stav:** [potvrzené / hlášené / předpoklad; v datech confirmed / reported / assumption].
- **Situace a dopad na firmu:** [...]
- **Dotčené procesy / kroky:** [...]
- **Podklady a otázky checklistu:** [ID podkladů / ID otázek].
- **Způsob ověření nebo chybějící kontrola:** [...]

[Opakujte pro každé zjištění. Potvrzené zjištění potřebuje nezávisle posouzené podklady; samotné sdělení v rozhovoru není nezávislé potvrzení.]

## 3.2 Budoucí rizika a omezení

<!-- findings_and_risks.risks[] {id, description, consequence, likelihood, impact, dependencies[], references} -->

- [ID rizika — popis, důsledek zachování stavu, pravděpodobnost/závažnost (low/medium/high/unknown), závislosti a odkazy na podklady a otázky; opakujte].

# 4. Cílový stav

## 4.1 Požadavky firmy

<!-- target_outcomes.requirements[] {id, description, priority, success_criterion, acceptance_owner, baseline_metric_ids[]} -->

| ID požadavku | Požadavek | Povinný / přání | Kritérium úspěchu / schvaluje | Výchozí podklady |
| --- | --- | --- | --- | --- |
| [...] | [...] | [...] | [...] | [...] |

## 4.2 Omezení

<!-- target_outcomes.constraints {retained_system_ids[], retained_process_elements[], budget, timing, acceptable_change, data_handling, operational_constraints}; internal_capacity {implementation_owner, implementation_capacity, maintenance_owner, maintenance_capacity, supplier_involvement} -->

**Zachované systémy a postupy:** [...]  
**Rozpočet, čas a přijatelný rozsah změn:** [...]  
**Přístupová, smluvní, datová a provozní omezení:** [...]  
**Odpovědnosti a kapacity pro realizaci a údržbu; zapojení dodavatelů:** [...]

## 4.3 Kritéria úspěchu

<!-- target_outcomes.success_criteria[] {id, requirement_id, criterion, baseline_metric_refs[], acceptance_owner} -->

- [ID kritéria — požadavek, ověřitelný výsledek, výchozí podklady a schvalující osoba; opakujte].

# 5. Možnosti zlepšení

## 5.1 Zachování současného stavu

<!-- improvement_options.business_as_usual; id=OPT-BAU; approach=business_as_usual -->

**OPT-BAU — Zachování současného stavu**

[Tuto referenční variantu ponechte vždy. Popište důsledky, náklady a rizika pokračování současným způsobem. Investici ani průběžné náklady automaticky nepovažujte za nulové.]

<!-- improvement_options.business_as_usual uses $defs.option: id, title, approach, overview, proposed_workflow {summary, workflow_refs[], changes[] {position, description, responsibility}}, products[] {name, role, kind, licence_note, price, source_url, verified_on}, finding_ids_addressed[], expected_benefits[], advantages[], trade_offs[], one_time_cost, recurring_cost, implementation_duration, expected_manual_work_reduction, remaining_risks[], dependencies[], references {checklist_question_ids[], evidence_ids[]} -->

**Přehled řešení:** [...]  
**Navržený postup:** [shrnutí; odkazy na současné procesy; seřazené hlavní změny a odpovědnosti].  
**Produkty / technologie:** [pokud relevantní: název, role, druh, licence, cena/interval/neznámé, měna/období, URL zdroje a datum ověření; opakujte nebo výslovně žádné].  
**Řešené problémy:** [ID zjištění].  
**Očekávané přínosy:** [...]  
**Výhody:** [...]  
**Kompromisy / omezení:** [...]  
**Orientační jednorázové náklady:** [...]  
**Orientační průběžné náklady:** [...]  
**Doba realizace:** [...]  
**Očekávané omezení ruční práce:** [...]  
**Zbývající rizika / závislosti:** [...]  
**Zdroje:** [ID otázek / ID podkladů].

## 5.2 Alternativní řešení

<!-- improvement_options.alternatives[]; excluded_approaches[] {approach, reason} -->

[Uveďte pouze vhodné varianty, obvykle nejvýše tři. Zvažte změnu postupu/stávající nástroje či hotový produkt, propojení/hybridní automatizaci a vývoj na míru. U každého nepoužitého přístupu stručně vysvětlete vyloučení.]

### [ID varianty — název]

<!-- approach: process_or_existing_tools | integration_or_hybrid | custom_development -->

<!-- improvement_options.alternatives[] uses $defs.option: id, title, approach, overview, proposed_workflow {summary, workflow_refs[], changes[] {position, description, responsibility}}, products[] {name, role, kind, licence_note, price, source_url, verified_on}, finding_ids_addressed[], expected_benefits[], advantages[], trade_offs[], one_time_cost, recurring_cost, implementation_duration, expected_manual_work_reduction, remaining_risks[], dependencies[], references {checklist_question_ids[], evidence_ids[]} -->

**Přehled řešení:** [...]  
**Navržený postup:** [shrnutí; odkazy na současné procesy; seřazené hlavní změny a odpovědnosti].  
**Produkty / technologie:** [pokud relevantní: název, role, druh, licence, cena/interval/neznámé, měna/období, URL zdroje a datum ověření; opakujte nebo výslovně žádné].  
**Řešené problémy:** [ID zjištění].  
**Očekávané přínosy:** [...]  
**Výhody:** [...]  
**Kompromisy / omezení:** [...]  
**Orientační jednorázové náklady:** [...]  
**Orientační průběžné náklady:** [...]  
**Doba realizace:** [...]  
**Očekávané omezení ruční práce:** [...]  
**Zbývající rizika / závislosti:** [...]  
**Zdroje:** [ID otázek / ID podkladů].

**Vyloučené přístupy a důvody:** [...]

# 6. Porovnání variant

## 6.1 Srovnávací matice

<!-- options_comparison.comparison_matrix[] {option_id, requirements_coverage[] {requirement_id, coverage, notes}, operational_complexity, maintenance_and_supplier_dependency, remaining_risk_summary}; investment, recurring cost, duration and reduction are read from the referenced option, not duplicated in JSON -->

| Varianta | Počáteční investice | Průběžné náklady | Doba realizace | Omezení ruční práce | Pokrytí požadavků | Provoz / údržba / závislost na dodavateli | Zbývající rizika |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [OPT-BAU a každá proveditelná varianta] | [...] | [...] | [...] | [...] | [met / partial / not_met / unknown, s poznámkou ke každému požadavku] | [...] | [...] |

## 6.2 Ekonomické posouzení

<!-- options_comparison.comparison_period_months; comparison_currency; economic_considerations[] {option_id, total_cost, cash_savings, released_capacity, capacity_valuation, net_economic_benefit, payback, payback_basis, calculation_note} -->

**Společné srovnávací období:** [... měsíců, obvykle 12 nebo 24].  
**Srovnávací měna:** [ISO 4217].

Pro každou variantu včetně OPT-BAU:

- **Celkové náklady za společné období:** [...]
- **Skutečné finanční úspory:** [částka/interval/neznámé; uveďte období].
- **Uvolněná kapacita zaměstnanců:** [hodnota/interval/neznámé a jednotka/období].
- **Hodnota přiřazená uvolněné kapacitě:** [peníze/interval/neznámé a období].
- **Čistý ekonomický přínos:** [částka se znaménkem/interval/neznámé a období].
- **Návratnost a základ výpočtu:** [měsíce/interval/neznámé/nepoužitelné; released_capacity / cash_savings / mixed / not_calculated].
- **Výpočet a předpoklady:** [vstupy, případný měnový přepočet, převod období, využití kapacity a nejistoty].

[Uvolněná kapacita není automaticky úspora peněz. Nevymýšlejte ROI ani návratnost: při chybějících vstupech použijte unknown, bez kladného čistého přínosu pro návratnost použijte not_applicable s vysvětlením.]

# 7. Doporučení a další kroky

## 7.1 Doporučená varianta

<!-- recommendation_and_next_steps.recommended_option_id -->

[ID a název existující varianty. Nezávislým doporučením může být i OPT-BAU.]

## 7.2 Odůvodnění

<!-- recommendation_and_next_steps.rationale -->

[Proč jde o nejvhodnější poměr přínosu pro firmu, celkových nákladů, rizika a složitosti.]

## 7.3 Ostatní varianty

<!-- recommendation_and_next_steps.alternative_decisions[] {option_id, reason_not_recommended} -->

- [ID jiné varianty — proč ji nyní nedoporučuji; opakujte].

## 7.4 Další kroky

<!-- recommendation_and_next_steps.next_steps[] {id, position, action, owner, priority, prerequisites[]} -->

| ID kroku / pořadí | Hlavní činnost | Odpovědná osoba | Priorita | Předpoklady |
| --- | --- | --- | --- | --- |
| [...] | [...] | [...] | [high / medium / low] | [...] |

## 7.5 Ověření výsledků

<!-- recommendation_and_next_steps.outcome_verification[] {criterion_id, method, baseline_metric_refs[], target, owner, timing} -->

- [ID kritéria úspěchu — postup, výchozí podklady, cíl, odpovědná osoba a čas ověření; opakujte].

# 8. Předpoklady a omezení

<!-- assumptions_and_limitations {assumptions[] {id, statement, impact_if_wrong, verification_action, references}, information_gaps[] {question_ids[], description, effect_on_conclusions, follow_up}, limitations[]}; evidence[] {id, title, kind, location, recorded_on, notes?} -->

**Předpoklady:** [ID, tvrzení, dopad případné chyby, navržené ověření a odkazy na otázky/podklady; opakujte].

**Chybějící nebo neověřené informace:** [případná ID otázek, co chybí, dopad na závěry a další postup; opakujte].

**Omezení:** [rozsah, kvalita odhadů, neověřené technické detaily a další omezení].

**Registr podkladů:** [ID, název, druh interview/document/export/observation/public_reference/other, umístění, datum nebo neznámé, volitelné poznámky; opakujte].

Analýza slouží jako podklad pro rozhodnutí. Podrobná realizační specifikace, zdrojový kód, návrhy databází, API kontrakty a produkční konfigurace patří do samostatně vymezené fáze návrhu a realizace.
