---
title: Selsoft HR Dashboard
slug: selsoft-hr-dashboard
date: 2026-07-01
category: Full-Stack
techStack: [Next.js 14, NestJS, Prisma, PostgreSQL, Redis]
color: "#8b5cf6"
githubUrl: ""
demoUrl: ""
featured: true
---

## The problem

Selsoft's existing HR tooling was a patchwork of spreadsheets and a legacy PHP admin panel — employee records were duplicated across three systems, payroll calculations were done manually in Excel, and there was no audit trail for role changes or salary adjustments. My internship brief was to build a production-grade replacement that the HR team could actually migrate to within the internship period (March–July 2026).

## My approach

I built a full-stack application with a NestJS API backend (chosen for its TypeScript-native DI system and strong module boundaries), a Prisma ORM layer over PostgreSQL, and a Next.js 14 App Router frontend. The architecture was intentionally designed so the API could be consumed by mobile clients later without reworking anything. Redis was added in week 3 after profiling showed payroll aggregate queries hitting 2–4s on realistic data volumes.

## Technical highlights

- **RBAC with Prisma**: Role-based access control was implemented at the data-access layer, not just the route layer. Each Prisma query is wrapped in a service method that reads the calling user's role from the JWT claims and applies field-level exclusions (e.g., finance staff can't read raw salary data, only ranges). This prevents privilege escalation even if a route guard is misconfigured.
- **Redis caching for payroll aggregates**: Payroll summary queries (total headcount by department, monthly salary burn by cost center) were the slowest operations — 3.8s on 500-employee test data. I added a Redis cache with a 5-minute TTL and cache invalidation tied to Prisma middleware hooks that fire on any `upsert`/`delete` affecting the payroll table. Cached response time: 12ms.
- **Optimistic UI with Server Actions**: The Next.js 14 frontend uses Server Actions for form submissions with optimistic updates via `useOptimistic` — editing an employee record feels instant, with a subtle loading indicator only shown if the server response takes >300ms. This was the UX detail the HR manager specifically commented on during the final review.

## Results

Delivered a working production system within the 5-month internship. The HR manager signed off on migrating 200 employee records into the new system before my internship ended. The Redis caching reduced payroll report generation from 3.8s to under 15ms. Received a full-time return offer for after graduation, alongside the stipend of ₹10,000/month throughout the internship period.

## Reflection

The biggest technical debt I left behind is the lack of an event sourcing pattern for the audit trail — I implemented a simple `AuditLog` table with before/after JSON snapshots, but it doesn't scale well for high-frequency operations and querying audit history is slow. A proper CQRS event log would be the right architecture. I'd also have pushed harder to introduce end-to-end tests earlier — I wrote them in the final three weeks, which meant several regressions during feature development that unit tests wouldn't have caught.
