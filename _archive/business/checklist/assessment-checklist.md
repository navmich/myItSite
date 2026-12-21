# Business Systems & Integration Assessment Checklist

**Methodology / schema_version: 1.0**

Internal consultant working template · approximately 60–120 minutes.

- Assessment ID (`assessment_id`): [...]
- Language (`document_language`): `en`
- Meeting date (`meeting_date`): [YYYY-MM-DD / null]
- Consultant (`consultant`): [...]
- Meeting state (`meeting_state`): `in_progress` / `closed`

Every group below is a required key in `answers`; store the heading number as integer `question_number`. Keep IDs and numbers unchanged. Use the shared [JSON Schema](assessment-checklist.schema.json).

`answered` = information provided; `not_applicable` = irrelevant (record why); `unknown` = interviewee does not know; `not_asked` = not addressed yet. Serialise `value` only for `answered`; never export placeholders. `[]` means explicitly confirmed none and needs `notes` when it is the entire answer. A permitted nested `null` means unknown.

Amounts: `status: known | unknown | not_applicable`; a known estimate has either `value` or both `lower` and `upper`, plus `basis: measured | estimated | reported`, `unit` and `period`. Money uses `currency` (ISO 4217) and `billing_period` instead of quantity units. Unknown or inapplicable estimates carry no numeric field; inapplicable needs `notes`. Zero is an explicitly known value only. Dates use YYYY-MM-DD. The schema defines required/optional nested fields and unit enums; `?` below means optional.

# 1. Business Context

### 01. BC-01 — Company and participants

Which company is being assessed, and who is speaking for the process?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `company_name; interviewees[] {name, role, contact?}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 02. BC-02 — Business and operating context

What does the business do, and what operating context matters here?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `business_activity; operational_context`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 03. BC-03 — Assessed area and owner

Which business area or process is being assessed, and who owns it?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `assessed_area; process_owner`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 04. BC-04 — Reason and objectives

Why is the assessment requested, and what business outcomes matter?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `reason_for_assessment; business_objectives[]`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 05. BC-05 — Scope and exclusions

What is included, and what is explicitly outside this assessment?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `scope; exclusions[]`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

# 2. Current Workflow

### 06. WF-01 — Trigger and completion

For each relevant workflow, what starts it and what means successful completion?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, name, trigger, completion}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 07. WF-02 — Chronological process steps

Walk through the steps in order: what happens, who does it and which systems are used?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, workflow_id, position, action, performed_by, system_ids[], systems_unknown}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 08. WF-03 — Manual and repeated work

Which steps require manual entry, copying or repeated work?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, workflow_id, step_id, description, kind}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 09. WF-04 — Handovers and exceptions

Where is work handed over, and how are common exceptions handled?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, workflow_id, step_id, kind, description, current_handling, responsible_party}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

# 3. Systems & Data

### 10. SD-01 — System inventory

Which applications, tools and spreadsheets support the workflow?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, name, purpose, owner_or_supplier}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 11. SD-02 — Data ownership and transfers

Where do important data originate, where are they maintained, and how are they transferred?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `data_domains[] {id, name, origin_system_id, maintained_in_system_id, business_owner}; transfers[] {id, from_system_id, to_system_id, method, description}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 12. SD-03 — Restrictions and available evidence

What access, contract or supplier restrictions are known, and which documentation or exports are available?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `access_restrictions[]; contractual_restrictions[]; supplier_dependencies[]; available_evidence_refs[]`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

Optional depth: who can supply an export or arrange supplier contact? Verify detailed API capabilities independently afterwards.

# 4. Problems & Risks

### 13. PR-01 — Reported problems and workarounds

What goes wrong, how often, with what practical effect, and how do people work around it?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, description, workflow_ids[], frequency, practical_impact, workaround}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 14. PR-02 — People and supplier dependencies

Does the process depend on a particular person or supplier? What happens if they are unavailable?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, party, dependency, consequence_if_unavailable}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 15. PR-03 — Expected changes and future exposure

What known changes may make the present process insufficient?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, expected_change, expected_timing, affected_workflow_ids[], consequence_if_unchanged}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

# 5. Operational Metrics

### 16. OM-01 — Volume and frequency

How many cases pass through the process, and over what period?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, workflow_id, name, definition, amount, evidence_refs[]} — volume / frequency`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 17. OM-02 — Time, waiting and rework

How much manual time is involved? Are waiting time, errors or rework reasonably measurable or estimable?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, workflow_id, name, definition, amount, evidence_refs[]} — manual time / waiting / errors / rework`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

Clarify the people involved, per-person versus combined time, and whether it is per case or per period. Separate active work from waiting. Do not demand unmeasured or unreasonable estimates.

### 18. OM-03 — Current costs and staff value

What relevant software, operating and staff costs are known or reasonably estimable?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, name, kind, amount, evidence_refs[]} — software / operations / staff_hourly / manual_work_value / other`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 19. OM-04 — Expected volume changes

Is volume expected to change, and what estimates or ranges are available?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, workflow_id, name, definition, amount, evidence_refs[]} — expected growth / volume`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

# 6. Requirements & Constraints

### 20. RC-01 — Requirements and success criteria

What is mandatory, what is a preference, and how would you recognise success?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, description, priority, success_criterion, acceptance_owner, baseline_metric_ids[]}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 21. RC-02 — Budget and operating constraints

What must be retained, and what budget, timing, change, data-handling or operating limits apply?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `retained_system_ids[]; retained_process_elements[]; budget; timing; acceptable_change; data_handling; operational_constraints`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 22. RC-03 — Implementation and maintenance capacity

Who can support implementation and subsequent maintenance, and with what capacity?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `implementation_owner; implementation_capacity; maintenance_owner; maintenance_capacity; supplier_involvement`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

# 7. Meeting Closure

### 23. MC-01 — Confirm the shared understanding

Confirm the workflow, problems, objectives, constraints, scope and expected deliverable with the interviewee.

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `workflow_confirmed; problems_confirmed; objectives_confirmed; constraints_captured; scope_and_deliverable_confirmed; confirmed_with`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 24. MC-02 — Documents and access

Have the necessary documents, owners and required permissions been identified?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `supporting_documents[] {description, owner, due_date, evidence_ref}; required_access[] {description, owner, permission_status}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

### 25. MC-03 — Open questions and indispensable follow-up

What remains unanswered, who will provide it, and which follow-up is indispensable?

- Status (`status`): [not_asked / answered / unknown / not_applicable]
- Answer (`value`): [...]
- Fields: `value[] {id, question_ids[], description, owner, due_date, required_for_assessment, agreed_action}`
- Notes (`notes`): [...]
- Basis (`basis`, optional): [measured / estimated / reported]
- Evidence (`evidence_refs`, optional): [evidence IDs]

**Closure gate:** none of the 25 groups may remain `not_asked`. `MC-01` must be `answered` with all five confirmations `true`: this confirms the shared summary, including known uncertainty, not independent verification of every fact. `MC-02` and `MC-03` must be `answered`; if no follow-up exists, use an empty array with an explanation. Record indispensable unknowns with impact and agreed action. Otherwise keep `in_progress`.

## Evidence register (`evidence[]`)

`id; title; kind (interview / document / export / observation / public_reference / other); location; recorded_on (YYYY-MM-DD / null); notes?`

[Repeat per source. An interview is a reported source, not automatically a verified finding. Do not store credentials.]

## Checklist-to-report mapping

M = client meeting; R = independent research; A = consultant analysis/calculations. ID ranges refer to the numbered questions above.

| Report section | Questions / inputs | Origin | Use |
| --- | --- | --- | --- |
| 1.1 | BC-03–05, RC-01 | M + A | Agreed assessment purpose and boundaries. |
| 1.2 | PR-01–03, SD-03, OM-01–04 | M + R + A | Summarise verified evidence and reported issues; preserve their classification. |
| 1.3 | BC-04–05, OM-01–04, RC-01–03 | M + R + A | Derive the direction from options, costs and business priorities. |
| 2.1 | BC-01–05 | M + A | Client context and agreed scope. |
| 2.2 | WF-01–04 | M + A | Synthesize the process; verify selected steps independently. |
| 2.3 | SD-01–03, WF-02 | M + R + A | Inventory and ownership from the meeting; API/export capabilities from later research. |
| 2.4 | OM-01–04 | M + A | Baseline with periods, units, staff-time basis and estimate quality. |
| 3.1 | PR-01, WF-03–04, OM-02 | M + R + A | Verify evidence before labelling a finding confirmed. |
| 3.2 | PR-02–03, OM-04, SD-03 | M + R + A | Evaluate realistic future exposure and dependencies. |
| 4.1 | BC-04, RC-01 | M + A | Separate mandatory requirements from preferences. |
| 4.2 | BC-05, SD-03, RC-02–03 | M + A | Retained systems, budget, timing, access, data and available capacity. |
| 4.3 | RC-01, OM-01–04 | M + A | Agree verifiable criteria; do not invent client targets. |
| 5.1 | WF-01–04, SD-01–03, PR-01–03, OM-01–04 | M + A | Reference option for retaining the present situation. |
| 5.2 | RC-01–03, SD-03, OM-01–04 | M + R + A | Research products, licences, interfaces and feasibility; estimate implementation separately. |
| 6.1 | RC-01–03, OM-01–04 | M + R + A | Use the same criteria and referenced option data for every row. |
| 6.2 | OM-01–04, RC-02–03 | M + R + A | Calculate over one period; research current prices, do not request them as interview homework. |
| 7.1 | BC-04–05, RC-01–03 | M + R + A | Independent recommendation may be Business as Usual. |
| 7.2 | BC-04, RC-01–03, OM-01–04 | M + R + A | Explain the value/cost/risk/complexity balance. |
| 7.3 | RC-01–03, SD-03 | M + R + A | Explain why other viable options are not preferred. |
| 7.4 | RC-02–03, MC-02–03 | M + A | Respect owners, capacity, prerequisites and unresolved information. |
| 7.5 | RC-01, OM-01–04, RC-03 | M + A | Define the method, owner, timing and baseline for each criterion. |
| 8 | All unknown / N/A answers; MC-03 | M + R + A | Record missing information, research limitations and analytical assumptions. |

Before export, check unique entity IDs, reference existence, shared `assessment_id`, `lower ≤ upper`, compatible units/currencies and arithmetic. Standard JSON Schema does not guarantee these joins or calculations. Do not add a custom validation language; future applications need supplementary checks.
