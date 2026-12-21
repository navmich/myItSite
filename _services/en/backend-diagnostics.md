---
lang: en
translation_key: backend-diagnostics
title: Backend Diagnostics
subtitle: Evidence-based investigation of backend performance, data correctness and reliability.
description: Targeted Performance Assessment and Data Consistency Assessment for backend systems. Independent paid diagnostics with evidence, recommendations and explicit limitations.
summary: Performance, correctness and reliability of backend systems.
permalink: /services/backend-diagnostics/
published: true
order: 10
icon: backend-diagnostics
availability_note: Available separately or as a combined assessment, depending on the problem.
enquiry_subject: Backend diagnostics – combined or individual assessment enquiry
assessments:
  - id: performance-assessment
    title: Performance Assessment
    summary: Latency, throughput, JVM behaviour, database bottlenecks and resource utilisation.
    enquiry_subject: Performance Assessment enquiry
  - id: data-consistency-assessment
    title: Data Consistency Assessment
    summary: Transactions, concurrency, idempotency, event processing, retries and replay.
    enquiry_subject: Data Consistency Assessment enquiry
---

Backend problems are often difficult because the visible symptom is not where the problem originates. A slow API may involve database queries, locking, a connection pool or application code. A duplicated business operation may involve retry behaviour, transaction boundaries or missing idempotency.

I investigate **one or several agreed problems, components or risks**. The aim is to move from symptoms and assumptions to evidence, defensible findings and practical next steps. Performance Assessment and Data Consistency Assessment are **independent paid services with written outputs**. They can be commissioned separately or combined; Backend Diagnostics is the service area, not an additional assessment.

## Who this is for

Engineering teams, technical leads, CTOs and software companies with a concrete backend concern or a defined risk to investigate. The relevant technical areas below are possible subjects of an individually agreed assessment, rather than a claim of extensive production experience in every discipline.

{% assign performance_assessment = page.assessments | first %}
<h2 class="assessment-section" id="{{ performance_assessment.id }}">{{ performance_assessment.title }}</h2>

Assess a specific performance problem or risk and identify what the available evidence supports.

### Typical problems

- Unexpectedly high response times or increasing tail latency.
- Database bottlenecks, locking or contention.
- High resource utilisation or degradation under load.
- Unexplained throughput limitations.

### Possible assessment scope

- Java / Spring backend applications and relevant request paths.
- Application latency, including p95 / p99, and throughput.
- JVM behaviour, threading and concurrency.
- Memory allocation and garbage collection.
- Database query performance, SQL, query plans and ORM access patterns.
- Database locking, contention and connection-pool behaviour.
- Resource utilisation and performance bottlenecks.
- Performance-related metrics, logs, traces and other observability.

{% include service-cta.html subject=performance_assessment.enquiry_subject context=performance_assessment.title %}

{% assign consistency_assessment = page.assessments | last %}
<h2 class="assessment-section" id="{{ consistency_assessment.id }}">{{ consistency_assessment.title }}</h2>

Assess a specific concern about data correctness or the reliability of its processing.

### Typical problems

- Duplicate event processing or inconsistent business records.
- Missing or incorrectly processed events.
- Race conditions or incorrect transaction boundaries.
- Unreliable retry, failure recovery or replay behaviour.

### Possible assessment scope

- Transactions, concurrency, data integrity and consistency.
- PostgreSQL transaction behaviour and application transaction boundaries.
- Idempotency and duplicate or missing events.
- Kafka and event-driven processing.
- Transactional outbox and inbox patterns.
- Retries and failure handling.
- Replay and dead-letter processing.
- Consistency-related metrics, logs, traces and other observability.

{% include service-cta.html subject=consistency_assessment.enquiry_subject context=consistency_assessment.title %}

The technical areas can overlap. The distinction follows the outcome you need, rather than the technology involved. When both performance and correctness are relevant, we can agree on a **combined assessment** with a shared scope and written output.

## How the assessment works

1. Define the symptoms, business or technical impact, questions and boundaries.
2. Agree on the required evidence, access, written deliverables and price before work starts.
3. Review available metrics, logs, traces and diagnostic data, together with relevant code, configuration and architecture.
4. Form hypotheses and test them against the evidence. Use controlled, reproducible experiments where feasible and agreed.
5. Document findings and risks, prioritise recommendations and propose remediation and verification options.

**Read-only diagnostics are preferred.** Production interventions, load tests and configuration changes are not automatic parts of the service and require a separate agreement. If evidence is insufficient, the report identifies the gap and the next information needed.

## What you receive

A written technical report appropriate to the agreed scope:

- Documented findings and supporting evidence.
- Identified risks and their technical impact.
- Prioritised recommendations, taking impact, effort and risk into account.
- Proposed next steps and remediation options.
- Explicit limitations, missing evidence and unverified hypotheses.

Confirmed findings, hypotheses and recommendations are clearly separated. A root cause is stated only where the evidence establishes it.

{% include sample-report.html %}

## Scope and limitations

This is a targeted assessment, not a comprehensive architecture audit, security audit or certification. It does not include unlimited production incident management or an automatic commitment to implement fixes.

The available evidence may not establish the cause of every incident. I do not guarantee problem resolution or a particular performance improvement. Scope, required inputs, written outputs and price are agreed in advance.

You can implement the recommendations yourself, use another supplier or request separately scoped implementation. A well-defined implementation requirement can also be discussed directly, without a compulsory paid assessment first.
