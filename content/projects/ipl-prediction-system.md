---
title: IPL Prediction System
slug: ipl-prediction-system
date: 2025-05-30
category: Data Science
techStack: [Python, ML, data viz]
color: "#ec4899"
githubUrl: ""
demoUrl: ""
featured: false
---

## The problem

IPL match prediction is a well-trodden Kaggle topic, but most public notebooks treat it as a naive classification problem — predict win/loss from team names and toss results — which captures none of the actual game dynamics. I wanted to build a system that used ball-by-ball data to produce in-game win probability estimates, updating after every over, and to understand *which features actually matter* rather than just maximising accuracy with a black-box model.

## My approach

I sourced 10+ years of ball-by-ball IPL data from Cricsheet (CSV format, ~650,000 delivery records). After cleaning and feature engineering, I trained three models — Logistic Regression, XGBoost, and a Random Forest — and built an ensemble that weights them by out-of-fold calibration error. A Streamlit dashboard visualises win probability curves across overs alongside feature importance breakdowns.

## Technical highlights

- **Feature engineering over raw stats**: Raw features like "runs scored so far" are poor predictors without context. I derived features like `required_run_rate_vs_current_run_rate`, `wickets_remaining_weighted_by_batting_position` (top-order wickets count more than tail-enders), and `venue_average_last_5_innings` — rolling statistics that encode recent form rather than historical averages. These three features alone explained ~60% of the model's predictive power per SHAP analysis.
- **Calibration over raw accuracy**: Early XGBoost models achieved 81% accuracy but were badly miscalibrated — confidently predicting 90%+ win probability in situations that were genuinely 60/40. I used Platt scaling post-training to calibrate probabilities, which reduced Brier score from 0.19 to 0.14 without changing accuracy.
- **Ensemble weighting**: Rather than simple averaging, I weighted the three models by their isotonic regression calibration curves on a held-out calibration set. XGBoost dominated (weight ~0.65), with Logistic Regression contributing most on low-data match scenarios (early overs, fewer deliveries to fit from).

## Results

Ensemble model achieved **78% accuracy** and a Brier score of 0.14 on a 2024-season holdout set (the model had never seen 2024 data during training). The `required_run_rate_ratio` feature was the single most predictive signal across all three models. The Streamlit dashboard was demonstrated to our Data Science elective class and prompted a discussion about calibration vs. accuracy that the lecturer hadn't planned for — which I'll count as a win.

## Reflection

The model doesn't account for player-specific form at all — a team's batting lineup is treated identically whether Virat Kohli is on strike or a tail-ender. Incorporating player-level embeddings (trained on career delivery-level data) is the obvious next step and would likely push accuracy past 83%. I'd also rethink the Streamlit dashboard for production — it's fine for demos but has no state management, so sharing a "match in progress" URL doesn't preserve context. A proper Next.js frontend with URL-encoded match state would be a better showcase artifact.
