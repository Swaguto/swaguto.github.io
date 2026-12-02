---
title: A stable softmax in NumPy
description: Why subtracting the largest logit keeps the probabilities intact and avoids overflow.
sample: true
author: Portfolio demo
---

Softmax converts a vector of logits into probabilities. Each probability is the exponential of one logit divided by the sum of all the exponentials. The direct implementation can overflow. In double precision, even one logit of 1,000 is enough to produce an infinity when exponentiated.

The fix is to subtract the largest logit before the exponentiation.

## Why the shift works

For finite logits <var>x<sub>i</sub></var> and any finite constant <var>c</var>, the same factor <var>e</var><sup>−<var>c</var></sup> appears in the numerator and denominator and cancels.

<math display="block">
  <mfrac>
    <msup><mi>e</mi><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mi>c</mi></mrow></msup>
    <mrow><msub><mo>∑</mo><mi>j</mi></msub><msup><mi>e</mi><mrow><msub><mi>x</mi><mi>j</mi></msub><mo>−</mo><mi>c</mi></mrow></msup></mrow>
  </mfrac>
  <mo>=</mo>
  <mfrac>
    <msup><mi>e</mi><msub><mi>x</mi><mi>i</mi></msub></msup>
    <mrow><msub><mo>∑</mo><mi>j</mi></msub><msup><mi>e</mi><msub><mi>x</mi><mi>j</mi></msub></msup></mrow>
  </mfrac>
</math>

Choosing <var>c</var> as the largest logit makes every shifted logit nonpositive. The largest exponential is exactly one, so the denominator stays at least one. Very small terms may underflow to zero, which is usually fine when their probabilities are below floating-point precision.

## Implement it along the last axis

```python
import numpy as np


def softmax(logits):
    """Return probabilities for finite logits along the last axis."""
    logits = np.asarray(logits, dtype=np.float64)
    shifted = logits - logits.max(axis=-1, keepdims=True)
    weights = np.exp(shifted)
    return weights / weights.sum(axis=-1, keepdims=True)


np.testing.assert_allclose(
    softmax([1000, 1001]),
    softmax([0, 1]),
)
```

The last assertion checks the property the implementation relies on. Adding the same constant to the logits leaves their probabilities unchanged. For a loss that needs log probabilities, compute log-softmax directly to avoid taking the logarithm of a rounded zero.
