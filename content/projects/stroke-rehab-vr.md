---
title: Stroke Rehab VR
slug: stroke-rehab-vr
date: 2025-09-20
category: VR/Medical
techStack: [Unity, Oculus SDK, Firebase]
color: "#ef4444"
githubUrl: ""
demoUrl: ""
featured: true
---

## The problem

Stroke recovery requires repetitive motor exercises that are tedious enough that patient dropout rates from home therapy programs exceed 60%. Physiotherapists can't be present for every session, and there's no feedback loop — patients don't know if they're performing movements correctly, so they either over-exert or give up. This project was built for Hackfest 2025 with the goal of making rehab engaging enough that patients actually complete sessions.

## My approach

We built a VR game on Meta Quest 2 where each mini-game was co-designed to target a specific motor deficit common in stroke patients (grip strength, shoulder abduction, wrist rotation). The Oculus SDK's hand-tracking API provided joint-level positional data which we used both for game interaction and to compute movement quality scores synced to Firebase — so a supervising physiotherapist could review session data remotely.

## Technical highlights

- **Hand tracking without controllers**: Using `OVRHand` and `OVRSkeleton` APIs, I mapped 24 hand joints to detect grip formation, pinch strength, and wrist flexion angle. The challenge was that the Quest 2's hand tracking loses confidence under bright overhead lighting; I implemented a confidence-gating system that pauses scoring and flashes a soft visual indicator rather than registering garbage inputs.
- **Movement quality scoring**: Rather than binary success/fail, we computed a "movement quality score" per repetition — a weighted combination of angular velocity (too fast = compensation pattern), range of motion reached, and trajectory smoothness (measured as jerk, the third derivative of position). This was the detail that impressed the judging panel the most.
- **Firebase real-time sync**: Session data (reps, quality scores, timestamps) was structured as a flat document per session and written in batches at session end to avoid mid-game latency spikes. A simple web dashboard (plain HTML + Firebase JS SDK) let a "doctor" account view patient history.

## Results

**1st Place, Hackfest 2025.** The judges specifically cited the movement quality metric and the remote monitoring dashboard as differentiators over other health-tech submissions. Built and polished in 36 hours. The confidence-gating for hand tracking was solved at ~3 AM after two hours of debugging phantom inputs in a brightly lit hackathon hall — arguably the most satisfying bug fix of my undergraduate experience.

## Reflection

The biggest gap is clinical validation — our movement quality metric is engineering intuition, not evidence-based physiotherapy science. A proper version of this would be built with a physiotherapist collaborator defining what "good" wrist flexion actually looks like biomechanically. I'd also swap Firebase's real-time database for Firestore with proper security rules — we shipped with permissive rules for the demo which would be unacceptable with real patient data.
