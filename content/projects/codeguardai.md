---
title: CodeGuardAI
slug: codeguardai
date: 2026-01-15
category: AI/Security
techStack: [Flask, FastAPI, OpenAI, Ollama]
color: "#3b82f6"
githubUrl: ""
demoUrl: ""
featured: true
---

## The problem

Modern codebases ship with security vulnerabilities that only surface after deployment — SQL injection, hardcoded secrets, insecure deserialization — because static linters don't understand context. I wanted a tool that could reason about *why* a code pattern is dangerous, not just flag it by pattern matching.

## My approach

I built a two-stage pipeline: a fast static pre-filter (AST traversal via `ast` + `bandit` rules) to reduce noise, then an LLM pass using OpenAI GPT-4o for semantic vulnerability analysis. To keep costs low during development I added Ollama as a local fallback running `codellama:13b`, switchable at runtime via an environment flag.

## Technical highlights

- **Concurrent scan architecture**: FastAPI's async request handling allowed me to run the static pre-filter and LLM call concurrently with `asyncio.gather`, cutting average scan time from ~4s to ~1.8s per file on medium-sized Python modules.
- **Context-window management**: Large files exceeded the LLM's context limit. I implemented a sliding-window chunker that preserves function boundaries — never splitting mid-function — and merges per-chunk results with deduplication by vulnerability fingerprint.
- **Prompt engineering for precision**: Early prompts produced vague outputs. I structured the system prompt with a strict JSON schema (CVE-style severity, line number, remediation snippet) and used few-shot examples from real CVE disclosures, reducing false positives by ~40% in manual testing.

## Results

Identified 12 real vulnerabilities (OWASP Top 10 categories) when run against an open-source Flask e-commerce project used as a benchmark. Ollama fallback kept the tool usable offline, which was critical for testing in restricted lab networks at KGISL. Presented the tool internally; the approach of combining static + semantic analysis got strong interest from the faculty security lab.

## Reflection

The chunking logic is still naive — it doesn't account for cross-file dataflow, so taint analysis across module boundaries is missed. Next step is integrating a call-graph builder (using `pycg`) so the LLM receives full call context, not just isolated function bodies. I'd also replace the custom Flask layer entirely and expose everything through the FastAPI app since Flask was only added early on before I understood FastAPI's async model.
