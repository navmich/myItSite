---
layout: article
lang: en
translation_key: jvm-gc-churn
section: articles
category: technical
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

![JFR Thread Allocation Statistics](/assets/img/jvm-gc-churn/jmc-alloc.png)

| Mode | Allocated (JFR) | Live Set After GC | Avg Pause |
| :--- | :--- | :--- | :--- |
| `CHURN` | 8,002.33 MiB | ~12 MiB | 1.39 ms |
| `REUSE` | 0.06 MiB | ~12 MiB | 0.00 ms |

Full source code is available in the [reservanto-lab repository](https://github.com/...).