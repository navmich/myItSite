---
lang: en
translation_key: backend-diagnostics
audience: For CTOs, technical leads and engineering teams
title: Backend Diagnostics
subtitle: Identify performance bottlenecks, data consistency issues and reliability risks through focused, evidence-based technical assessments.
description: Targeted Performance Assessment and Data Consistency Assessment for backend systems. Independent paid diagnostics with evidence, recommendations and explicit limitations.
summary: Performance, correctness and reliability of backend systems.
permalink: /services/backend-diagnostics/
published: true
order: 10
icon: backend-diagnostics
availability_note: Available separately or as a combined assessment.
enquiry_subject: Backend diagnostics – combined or individual assessment enquiry
assessments:
  - id: performance-assessment
    title: Performance Assessment
    summary: Slow applications, high latency, database bottlenecks and resource utilisation.
    enquiry_subject: Performance Assessment enquiry
  - id: data-consistency-assessment
    title: Data Consistency Assessment
    summary: Inconsistent data, duplicate events, transaction failures and unreliable processing.
    enquiry_subject: Data Consistency Assessment enquiry
---

{% include service-list.html assessments=page.assessments heading='h2' %}

{{ page.availability_note }} Each assessment is a standalone paid service with a written report.

{% assign performance_assessment = page.assessments | first %}
<h2 class="assessment-section" id="{{ performance_assessment.id }}">{{ performance_assessment.title }}</h2>

### Typical problems

- Slow API responses or increasing tail latency; possible causes include queries, locks, connection pools or application code.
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

### Typical problems

- Duplicate business operations or events, potentially involving retries, transaction boundaries or missing idempotency.
- Inconsistent business records.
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

The technical areas can overlap; the assessment follows the outcome you need, rather than a rigid technology boundary.

## How the assessment works

1. Define the problem, impact and scope; agree on evidence, access, written deliverables and price.
2. Review available metrics, logs, traces and diagnostic data, together with relevant code, configuration and architecture.
3. Form hypotheses and investigate them against the evidence, using controlled, reproducible experiments where feasible and agreed.
4. Document findings, risks, missing evidence and unresolved hypotheses.
5. Recommend next steps, remediation options and ways to verify the result.

**Read-only diagnostics are preferred.** Production interventions, load tests and configuration changes are not automatic parts of the service and require a separate agreement.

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

The assessment covers only the agreed problems, components or risks. It is not a comprehensive architecture or security audit, certification or unlimited production incident management.

The evidence may not establish the cause of every incident; problem resolution or a specific performance improvement cannot be guaranteed. Implementation is agreed separately. You can act on the recommendations yourself or use another supplier.
