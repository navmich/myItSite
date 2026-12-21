---
layout: article
lang: cs
translation_key: jvm-gc-churn
section: articles
category: technical
article_type: laboratory_experiment
related_services:
  - service: backend-diagnostics
    assessment: performance-assessment
published: false
permalink: /cs/articles/jvm-gc-churn.html
title: "Chování G1 GC při intenzivní alokaci krátkodobých objektů"
subtitle: "Měření 8 000 MiB krátkodobých bufferů pomocí JFR a GC logů"
description: "Praktický diagnostický experiment s JVM porovnávající intenzivní alokaci, zadržování objektů a opakované využití bufferů."
date: 2026-12-14
---

V backendových službách s vysokou propustností bývá samotná rychlost alokace úzkým hrdlem jen zřídka — problémem je **zadržování objektů v paměti**.

## Nastavení experimentu

V každé dávce se alokuje 128 bufferů o velikosti `64 KiB` (`8 MiB` na dávku):

```java
public sealed interface Scenario {
  record Churn() implements Scenario {}
  record Retention() implements Scenario {}
  record Reuse() implements Scenario {}
}
```

Průběh zaznamenáme pomocí `jcmd` bez připojování náročných grafických diagnostických nástrojů:

```bash
jcmd "$PID" JFR.start name=allocation settings=profile
```

## Údaje o alokaci z JFR

[Screenshot z JFR je potřeba doplnit a ověřit před zveřejněním.]

| Režim | Alokováno (JFR) | Živé objekty po GC | Průměrná pauza |
| :--- | :--- | :--- | :--- |
| `CHURN` | 8,002.33 MiB | ~12 MiB | 1.39 ms |
| `REUSE` | 0.06 MiB | ~12 MiB | 0.00 ms |

[Ověřený odkaz na zdrojový repozitář je potřeba doplnit před zveřejněním.]
