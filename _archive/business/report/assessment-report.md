# Business Systems & Integration Assessment Report

**Methodology / schema_version: 1.0**

- Assessment ID: [...]
- Client: [...]
- Report date: [YYYY-MM-DD]
- Consultant: [...]

<!-- Data contract: assessment-report.schema.json. Root: schema_version=1.0; assessment_id must equal the checklist; document_language=en; report_date; consultant; eight required sections; evidence[]. Client is current_state.business_context_and_scope.company_name. Replace placeholders, not field identifiers. Technical comments do not belong in the delivered rendered report. -->

<!-- Amounts use status known / unknown / not_applicable. Known: one value OR lower+upper, currency+billing_period for money or unit+period for quantities, and basis measured / estimated / reported. Unknown/inapplicable: no numeric fields; inapplicable requires notes. Preserve negative net benefits. Use ISO 4217 currencies and YYYY-MM-DD dates. All unmarked schema fields are required; optional fields are identified below. Verify references, unique IDs, range order, comparable periods/currencies and arithmetic independently. -->

# 1. Executive Summary

## 1.1 Assessment Objective

<!-- executive_summary.assessment_objective -->

[Why the assessment was conducted and which decision it supports.]

## 1.2 Key Findings

<!-- executive_summary.key_findings[] {finding_id, summary} -->

- [Finding ID — concise business conclusion; repeat only the most important items.]

## 1.3 Recommended Direction

<!-- executive_summary.recommended_direction {summary, expected_benefit, indicative_investment} -->

**Direction:** [...]  
**Expected benefit:** [...]  
**Indicative investment:** [amount/range, currency and period, or explicitly unknown].

# 2. Current State

## 2.1 Business Context & Scope

<!-- current_state.business_context_and_scope {company_name, business_activity, operational_context, assessed_area, business_objectives[], scope, exclusions[]} -->

**Business and operating context:** [...]  
**Assessed area and objectives:** [...]  
**Scope:** [...]  
**Exclusions:** [...]

## 2.2 Current Workflow

<!-- current_state.workflows[] {id, name, trigger, completion, steps[], manual_tasks[], handovers_and_exceptions[], diagram_evidence_ref?} -->

### [Workflow ID — name]

**Trigger:** [...]  
**Successful completion:** [...]  
**Diagram:** [optional evidence reference].

<!-- steps[] {id, workflow_id, position, action, performed_by, system_ids[], systems_unknown}; manual_tasks[] {id, workflow_id, step_id, description, kind}; handovers_and_exceptions[] {id, workflow_id, step_id, kind, description, current_handling, responsible_party} -->

| Step ID / order | Action | Performed by | Systems / unknown |
| --- | --- | --- | --- |
| [...] | [...] | [...] | [...] |

**Manual/repeated tasks:** [task ID, step, kind and description; repeat].  
**Handovers/exceptions:** [ID, step, kind, current handling and responsible party; repeat].

## 2.3 Existing Systems & Integrations

<!-- current_state.systems[] {id, name, purpose, owner_or_supplier}; data_domains[] {id, name, origin_system_id, maintained_in_system_id, business_owner}; transfers[] {id, from_system_id, to_system_id, method, description} -->

| System ID | Name | Purpose | Owner / supplier |
| --- | --- | --- | --- |
| [...] | [...] | [...] | [...] |

**Important data:** [domain ID, name, origin, authoritative maintenance system and business owner; repeat].  
**Transfers:** [transfer ID, source, destination, manual/import-export/integration/other/unknown method and description; repeat].

## 2.4 Operational Baseline

<!-- current_state.baseline_summary; baseline_metrics[] {id, workflow_id, name, definition, amount, evidence_refs[]}; baseline_costs[] {id, name, kind, amount, evidence_refs[]} -->

[Summarise the quality and coverage of the available data. State missing information explicitly.]

| Metric ID / workflow | Definition, including population | Value / range / unknown | Unit / period | Basis / evidence |
| --- | --- | --- | --- | --- |
| [...] | [...] | [...] | [...] | [...] |

**Existing costs:** [cost ID, name, kind, amount/range/unknown, currency, billing period, basis and evidence; repeat].

# 3. Findings & Risks

## 3.1 Current Problems

<!-- findings_and_risks.findings[] {id, classification, title, description, business_impact, workflow_ids[], step_ids[], references, verification_note} -->

### [Finding ID — title]

- **Classification:** [confirmed / reported / assumption].
- **Situation and business impact:** [...]
- **Affected workflows / steps:** [...]
- **Evidence and checklist questions:** [evidence IDs / question IDs].
- **Verification or outstanding check:** [...]

[Repeat per finding. A confirmed finding needs supporting independently reviewed evidence; an interview alone is not independent confirmation.]

## 3.2 Future Risks & Limitations

<!-- findings_and_risks.risks[] {id, description, consequence, likelihood, impact, dependencies[], references} -->

- [Risk ID — description, consequence if unchanged, likelihood/impact (low/medium/high/unknown), dependencies, evidence and question references; repeat].

# 4. Target Outcomes

## 4.1 Business Requirements

<!-- target_outcomes.requirements[] {id, description, priority, success_criterion, acceptance_owner, baseline_metric_ids[]} -->

| Requirement ID | Requirement | Mandatory / preference | Success criterion / acceptance owner | Baseline references |
| --- | --- | --- | --- | --- |
| [...] | [...] | [...] | [...] | [...] |

## 4.2 Constraints

<!-- target_outcomes.constraints {retained_system_ids[], retained_process_elements[], budget, timing, acceptable_change, data_handling, operational_constraints}; internal_capacity {implementation_owner, implementation_capacity, maintenance_owner, maintenance_capacity, supplier_involvement} -->

**Retained systems and processes:** [...]  
**Budget, timing and acceptable change:** [...]  
**Access, contract, data and operating constraints:** [...]  
**Implementation and maintenance owners/capacity; supplier involvement:** [...]

## 4.3 Success Criteria

<!-- target_outcomes.success_criteria[] {id, requirement_id, criterion, baseline_metric_refs[], acceptance_owner} -->

- [Criterion ID — requirement, verifiable outcome, baseline reference and acceptance owner; repeat].

# 5. Improvement Options

## 5.1 Business as Usual

<!-- improvement_options.business_as_usual; id=OPT-BAU; approach=business_as_usual -->

**OPT-BAU — Business as Usual**

[Always retain this reference option. Describe the consequences, costs and risks of continuing the current approach. Do not silently assume its investment or recurring cost is zero.]

<!-- improvement_options.business_as_usual uses $defs.option: id, title, approach, overview, proposed_workflow {summary, workflow_refs[], changes[] {position, description, responsibility}}, products[] {name, role, kind, licence_note, price, source_url, verified_on}, finding_ids_addressed[], expected_benefits[], advantages[], trade_offs[], one_time_cost, recurring_cost, implementation_duration, expected_manual_work_reduction, remaining_risks[], dependencies[], references {checklist_question_ids[], evidence_ids[]} -->

**Overview:** [...]  
**Proposed workflow:** [summary; referenced current workflows; ordered high-level changes and responsibility].  
**Products / technologies:** [if relevant: name, role, kind, licence note, price/range/unknown, currency/billing period, source URL and verification date; repeat or explicitly none].  
**Problems addressed:** [finding IDs].  
**Expected benefits:** [...]  
**Advantages:** [...]  
**Trade-offs / limitations:** [...]  
**Indicative one-time cost:** [...]  
**Indicative recurring cost:** [...]  
**Implementation duration:** [...]  
**Expected manual work reduction:** [...]  
**Remaining risks / dependencies:** [...]  
**Sources:** [question IDs / evidence IDs].

## 5.2 Alternative Solutions

<!-- improvement_options.alternatives[]; excluded_approaches[] {approach, reason} -->

[Include only suitable options, normally up to three. Consider process/existing tools or an off-the-shelf product, integration/hybrid automation and custom development. For each unused approach, briefly record why it was excluded.]

### [Option ID — title]

<!-- approach: process_or_existing_tools | integration_or_hybrid | custom_development -->

<!-- improvement_options.alternatives[] uses $defs.option: id, title, approach, overview, proposed_workflow {summary, workflow_refs[], changes[] {position, description, responsibility}}, products[] {name, role, kind, licence_note, price, source_url, verified_on}, finding_ids_addressed[], expected_benefits[], advantages[], trade_offs[], one_time_cost, recurring_cost, implementation_duration, expected_manual_work_reduction, remaining_risks[], dependencies[], references {checklist_question_ids[], evidence_ids[]} -->

**Overview:** [...]  
**Proposed workflow:** [summary; referenced current workflows; ordered high-level changes and responsibility].  
**Products / technologies:** [if relevant: name, role, kind, licence note, price/range/unknown, currency/billing period, source URL and verification date; repeat or explicitly none].  
**Problems addressed:** [finding IDs].  
**Expected benefits:** [...]  
**Advantages:** [...]  
**Trade-offs / limitations:** [...]  
**Indicative one-time cost:** [...]  
**Indicative recurring cost:** [...]  
**Implementation duration:** [...]  
**Expected manual work reduction:** [...]  
**Remaining risks / dependencies:** [...]  
**Sources:** [question IDs / evidence IDs].

**Excluded approaches and reasons:** [...]

# 6. Options Comparison

## 6.1 Comparison Matrix

<!-- options_comparison.comparison_matrix[] {option_id, requirements_coverage[] {requirement_id, coverage, notes}, operational_complexity, maintenance_and_supplier_dependency, remaining_risk_summary}; investment, recurring cost, duration and reduction are read from the referenced option, not duplicated in JSON -->

| Option | Initial investment | Recurring cost | Duration | Manual work reduction | Requirements coverage | Operation / maintenance / supplier dependency | Remaining risks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Include OPT-BAU and each viable option] | [...] | [...] | [...] | [...] | [met / partial / not_met / unknown, with notes per requirement] | [...] | [...] |

## 6.2 Economic Considerations

<!-- options_comparison.comparison_period_months; comparison_currency; economic_considerations[] {option_id, total_cost, cash_savings, released_capacity, capacity_valuation, net_economic_benefit, payback, payback_basis, calculation_note} -->

**Common comparison period:** [... months, normally 12 or 24].  
**Comparison currency:** [ISO 4217].

For each option, including OPT-BAU:

- **Total cost over the common period:** [...]
- **Actual financial savings:** [amount/range/unknown; state the period].
- **Released employee capacity:** [quantity/range/unknown and unit/period].
- **Value assigned to released capacity:** [money/range/unknown and period].
- **Net economic benefit:** [signed amount/range/unknown and period].
- **Payback and basis:** [months/range/unknown/not applicable; released_capacity / cash_savings / mixed / not_calculated].
- **Calculation and assumptions:** [inputs, currency conversion if any, period conversion, capacity use and uncertainty].

[Released capacity is not automatically cash savings. Do not invent ROI or payback: use unknown if inputs are insufficient and not_applicable with an explanation if no positive net benefit supports payback.]

# 7. Recommendation & Next Steps

## 7.1 Recommended Option

<!-- recommendation_and_next_steps.recommended_option_id -->

[Existing option ID and title. OPT-BAU may be the independent recommendation.]

## 7.2 Rationale

<!-- recommendation_and_next_steps.rationale -->

[Why this is the most appropriate balance of business value, total cost, risk and complexity.]

## 7.3 Alternative Options

<!-- recommendation_and_next_steps.alternative_decisions[] {option_id, reason_not_recommended} -->

- [Other option ID — why it is not currently recommended; repeat].

## 7.4 Next Steps

<!-- recommendation_and_next_steps.next_steps[] {id, position, action, owner, priority, prerequisites[]} -->

| Step ID / order | High-level action | Owner | Priority | Prerequisites |
| --- | --- | --- | --- | --- |
| [...] | [...] | [...] | [high / medium / low] | [...] |

## 7.5 Outcome Verification

<!-- recommendation_and_next_steps.outcome_verification[] {criterion_id, method, baseline_metric_refs[], target, owner, timing} -->

- [Success criterion ID — method, baseline references, target, owner and timing; repeat].

# 8. Assumptions & Limitations

<!-- assumptions_and_limitations {assumptions[] {id, statement, impact_if_wrong, verification_action, references}, information_gaps[] {question_ids[], description, effect_on_conclusions, follow_up}, limitations[]}; evidence[] {id, title, kind, location, recorded_on, notes?} -->

**Assumptions:** [ID, statement, effect if incorrect, proposed verification, question/evidence references; repeat].

**Missing or unverified information:** [question IDs where applicable, gap, effect on conclusions, follow-up; repeat].

**Limitations:** [scope, estimate quality, unverified technical details and other limits].

**Evidence register:** [evidence ID, title, interview/document/export/observation/public_reference/other, location, date or unknown, optional notes; repeat].

This assessment supports a decision. Detailed implementation specifications, source code, database designs, API contracts and production configurations belong to a separately scoped design and implementation phase.
