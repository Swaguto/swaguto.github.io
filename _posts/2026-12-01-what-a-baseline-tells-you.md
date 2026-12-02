---
title: What a baseline tells you
description: How a simple comparison can reveal what your model has actually learned.
sample: true
author: Portfolio demo
---

Suppose a model flags defective parts on a production line. On a test set of 1,000 parts, it gets 98% accuracy. That sounds good until you count the defects. If only 20 parts are defective, a rule that accepts every part also gets 98%.

That rule makes the experiment easier to interpret. It shows how much of the headline number you get by exploiting the class balance alone.

## Give the baseline a job

Choose a comparison that tests a specific claim. If the claim is that images help detect defects, compare the image model with a rule that only knows the usual defect rate. If the claim is that a new image architecture helps, compare it with a smaller image model trained and evaluated on the same split.

Here is an illustrative test result with 20 defective parts and 980 good ones.

| Method | Accuracy | Defects caught | False alarms |
| --- | ---: | ---: | ---: |
| Accept every part | 98.0% | 0 of 20 | 0 |
| Image model | 97.7% | 15 of 20 | 18 |

The image model has lower accuracy and catches 75% of the defects. Whether that trade is worthwhile depends on what happens to flagged parts and how costly a missed defect is.

## Keep the comparison fair

- **Use the same test set.** Different test sets can turn a change in data into an apparent change in model quality.
- **Choose thresholds on validation data.** Report the held-out result once the decision rule is fixed.
- **Report raw counts with rates.** Catching 15 of 20 defects carries different uncertainty from catching 1,500 of 2,000.

A good baseline leaves you with a more specific conclusion. Here, the model finds three quarters of the known defects at the cost of sending 18 good parts for review. That is a result someone can make a decision with.
