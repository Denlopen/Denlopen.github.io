---
layout: ../../layouts/CaseStudy.astro
slug: fraud-detection
---

## The problem

The dataset holds 284,807 card transactions, and only **0.17%** of them are fraud. A model that simply says "legitimate" every time scores 99.83% accuracy while catching nothing. So we dropped accuracy as the headline metric and judged every model on **recall**, **precision** and **AUC-PR** (area under the precision-recall curve): how much fraud it finds, and how many of its alerts are real.

This was a group project for TTTC2453 Machine Learning at UKM. I led the three-person team.

## What we did

1. **Audited and cleaned the data.** We checked for missing values and duplicates, studied the class balance and outliers, and log-transformed the transaction amount.
2. **Engineered features.** We added cyclical time-of-day features and a log amount.
3. **Handled the imbalance.** We compared SMOTE (synthetic oversampling) against class weighting and chose **class weighting**, because it focused the model on fraud without inventing synthetic transactions.
4. **Built three models in increasing complexity.** A class-weighted Logistic Regression baseline, an XGBoost model tuned with a 5-fold cross-validated random search, and a Keras neural network (MLP) with early stopping.
5. **Compared them on a held-out test set** of 56,746 transactions (95 of them fraud), with AUC-PR as the primary metric.

## Results

| Model | Precision (fraud) | Recall (fraud) | AUC-PR | False alarms |
| --- | --- | --- | --- | --- |
| Logistic regression | 0.056 | 0.874 | 0.681 | 1,404 |
| **XGBoost (tuned)** | **0.758** | **0.789** | **0.809** | **24** |
| Neural network (MLP) | 0.066 | 0.863 | 0.661 | 1,158 |

XGBoost caught 75 of the 95 frauds while raising only 24 false alarms. The other two models caught 82 and 83, but more than 90% of their alerts were genuine customers. In a bank, every one of those alerts is a declined card or a call to the fraud team.

The strongest predictors across models were the PCA-derived features V14, V12 and V10.

## What I took from it

- **Choose the metric before the model.** On imbalanced data, accuracy hides failure; AUC-PR and a look at the confusion matrix tell the real story.
- **A higher recall can be the worse model.** Catching 8 more frauds is not worth 1,380 more false alarms unless someone has the capacity to review them.
- **Next step:** tune the decision threshold to the cost of a missed fraud versus a false alarm, rather than using the default 0.50.
