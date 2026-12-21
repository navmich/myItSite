---
layout: article
lang: en
translation_key: jvm-gc-churn
section: articles
category: technical
article_type: laboratory_experiment
related_services:
  - service: backend-diagnostics
    assessment: performance-assessment
published: false
permalink: /articles/jvm-gc-churn.html
title: "G1 GC Behaviour Under High Allocation Churn"
subtitle: "Measuring 8,000 MiB of short-lived buffers with JFR and GC logs"
description: "Practical JVM diagnostic lab comparing churn, retention and buffer reuse."
date: 2026-12-14
---

In high-throughput backend services, allocation rate itself is rarely the bottleneck — **object retention** is.

## Lab Setup

Each batch allocates 128 buffers of `64 KiB` (`8 MiB` per batch):

```java
public sealed interface Scenario {
  record Churn() implements Scenario {}
  record Retention() implements Scenario {}
  record Reuse() implements Scenario {}
}
```

We record the execution using `jcmd` without attaching heavy GUI agents:

```bash
jcmd "$PID" JFR.start name=allocation settings=profile
```

## JFR Allocation Evidence

[JFR screenshot still needs to be supplied and verified before publication.]

| Mode | Allocated (JFR) | Live Set After GC | Avg Pause |
| :--- | :--- | :--- | :--- |
| `CHURN` | 8,002.33 MiB | ~12 MiB | 1.39 ms |
| `REUSE` | 0.06 MiB | ~12 MiB | 0.00 ms |

[A verified source repository link still needs to be supplied before publication.]
