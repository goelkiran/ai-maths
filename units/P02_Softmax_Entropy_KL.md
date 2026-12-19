# Unit P2: Softmax, entropy, cross-entropy and KL divergence

**You need first:** expected values from [Unit P1](P01_Probability_Basics.md) and the softmax gradient from [Unit 8](U08_Gradients_Backprop.md).
**After this unit you can:** turn scores into probabilities, measure how uncertain a prediction is, compute the loss that language models are trained with, and compare two distributions.
**Time:** about 2½ hours with the practice. Do it any time after Unit 8, and before [Unit 15](U15_Transformer_Maths.md).

## 1. Why this exists

A language model doesn't say "the next word is *mat*". It gives every word in its vocabulary a probability. That raises three questions:

- How do raw scores become probabilities? With the **softmax**.
- How unsure is the model? That is its **entropy**.
- How wrong was it, as one number that can be minimised? That is the **cross-entropy**, and the part you can actually improve is the **KL divergence**.

All three rest on one idea: the **surprise** of an event.

## 2. The idea: turning the temperature

![Bar charts of the same three scores after softmax at temperatures 0.5, 1 and 2](../figures/P02.svg)

*The same scores (2, 1, 0) turned into probabilities at three temperatures. Cold sharpens the choice, warm evens it out. The entropy measures how undecided the result is.*

## 3. The maths

### 3.1 Softmax

For scores (*logits*) $`z_1,\dots,z_n`$ and a temperature $`T>0`$:

```math
\boxed{p_i=\frac{e^{z_i/T}}{\sum_je^{z_j/T}}}
```

The exponential makes everything positive, and the division makes the sum 1. Four facts:

- **Only differences count.** Add $`c`$ to every score: top and bottom are both multiplied by $`e^{c/T}`$, which cancels.
- **Ratios are exponential:** $`\dfrac{p_i}{p_j}=e^{(z_i-z_j)/T}`$.
- **Limits:** for $`T\to0`$ the highest score gets everything ("argmax"). For $`T\to\infty`$ all get $`\tfrac1n`$.
- **Two classes give the sigmoid:** $`p_1=\dfrac1{1+e^{-(z_1-z_2)}}`$ for $`T=1`$.

### 3.2 Surprise

How surprised are you when something with probability $`p`$ happens? We want a certain event to give 0, rarer events to give more, and the surprises of independent events to **add up**. Probabilities of independent events multiply, so we need a function that turns products into sums. That is the logarithm:

```math
\text{surprise}=-\ln p
```

With $`\ln`$ the unit is the *nat*, with $`\log_2`$ it is the *bit*. One bit is the surprise of a fair coin toss. (1 nat ≈ 1.443 bits.)

### 3.3 Entropy: the average surprise

```math
H(\mathbf{p})=-\sum_ip_i\ln p_i
```

(Use $`0\ln0=0`$.) It is 0 if one outcome is certain, and largest, $`\ln n`$, if all $`n`$ outcomes are equally likely (problem 8).

In bits, entropy has a concrete meaning: it is the smallest average number of yes/no questions you need to find out what happened. No lossless compression can do better on average.

### 3.4 Cross-entropy: surprise with the wrong expectations

Events follow $`\mathbf{p}`$, but you expect $`\mathbf{q}`$. Your average surprise is

```math
H(\mathbf{p},\mathbf{q})=-\sum_ip_i\ln q_i
```

**In training,** $`\mathbf{p}`$ is the truth and $`\mathbf{q}`$ is the model. If the right answer is class $`c`$, then $`\mathbf{p}`$ is 1 at $`c`$ and 0 elsewhere, and only one term is left:

```math
\boxed{L=-\ln q_c}
```

The loss is the model's surprise at the truth. Averaged over all examples, minimising it is the same as **maximising the likelihood**: the product of the probabilities that the model gave to what really happened.

### 3.5 KL divergence: the avoidable part

```math
D_{\mathrm{KL}}(\mathbf{p}\,\Vert \,\mathbf{q})=\sum_ip_i\ln\frac{p_i}{q_i}=H(\mathbf{p},\mathbf{q})-H(\mathbf{p})
```

In words: total surprise = unavoidable surprise (the world is random) + extra surprise (your model is wrong). $`H(\mathbf{p})`$ doesn't depend on the model. So minimising the cross-entropy *is* minimising the KL divergence.

**It is never negative.** Use $`\ln x\le x-1`$, where equality holds only at $`x=1`$ (the curve $`\ln x`$ lies below its tangent at 1):

```math
-D_{\mathrm{KL}}(\mathbf{p}\,\Vert \,\mathbf{q})=\sum_ip_i\ln\frac{q_i}{p_i}\le\sum_ip_i\left(\frac{q_i}{p_i}-1\right)=\sum_iq_i-\sum_ip_i\le0
```

(The sums run over outcomes with $`p_i>0`$.) So $`D_{\mathrm{KL}}\ge0`$, with equality exactly when $`\mathbf{q}=\mathbf{p}`$. $`\blacksquare`$

**It is not a distance.** $`D_{\mathrm{KL}}(\mathbf{p}\Vert \mathbf{q})\neq D_{\mathrm{KL}}(\mathbf{q}\Vert \mathbf{p})`$ in general (problem 4). If the model gives probability 0 to something that happens, the divergence is infinite: never say never.

### 3.6 The gradient

With softmax and cross-entropy together ([Unit 8](U08_Gradients_Backprop.md), problem 7), for $`T=1`$:

```math
\frac{\partial L}{\partial\mathbf{z}}=\mathbf{q}-\mathbf{p}
```

Prediction minus truth. The logarithm of the loss undoes the exponential of the softmax, so the gradient stays large as long as the model is badly wrong.

### 3.7 Perplexity

Language models are often judged by $`\text{perplexity}=e^{\text{average cross-entropy}}`$. A perplexity of 20 means: on average the model is as unsure as if it had to choose among 20 equally likely words.

### 3.8 Computing it safely

$`e^{1000}`$ overflows in every floating-point format. Subtract the largest score first. By 3.1 that changes nothing:

```math
\ln\sum_je^{z_j}=m+\ln\sum_je^{z_j-m},\qquad m=\max_jz_j
```

This is the *log-sum-exp trick*. It is the reason why libraries want the raw scores for the loss, and not your probabilities.

## 4. Worked example

A model has a vocabulary of four words and gives the scores $`\mathbf{z}=(3,1,0,0)`$. Find the probabilities, the entropy, and the loss if the right word is (a) the first and (b) the second.

**Step 1: exponentials.** $`e^3=20.086`$, $`e^1=2.718`$, $`e^0=1`$, $`1`$. The sum is $`24.804`$.

**Step 2: divide.**

```math
\mathbf{q}\approx(0.810,\;0.110,\;0.040,\;0.040)
```

**Step 3: entropy.** The surprises $`-\ln q_i`$ are $`0.211,\;2.211,\;3.211,\;3.211`$. Their weighted average is

```math
H(\mathbf{q})\approx0.171+0.242+0.129+0.129=0.672\text{ nats}
```

The maximum would be $`\ln4=1.386`$, so the model is fairly sure.

**Step 4: the loss.** (a) $`-\ln0.810=\mathbf{0.211}`$. (b) $`-\ln0.110=\mathbf{2.211}`$.

*Notice:* the two differ by exactly 2, the difference between the scores.

**Step 5: the gradient in case (b).** $`\mathbf{q}-\mathbf{p}=(0.810,\;-0.890,\;0.040,\;0.040)`$. It adds up to 0 ✓. A step against it raises the second score and lowers the others.

### The same thing in Python

```python
import numpy as np

def softmax(z, T=1.0):
    z = np.asarray(z, float) / T
    e = np.exp(z - z.max())                  # the safe version from 3.8
    return e / e.sum()

q = softmax([3, 1, 0, 0])
print("probabilities", q.round(3))
print("entropy", round(-(q * np.log(q)).sum(), 3), " maximum", round(np.log(4), 3))
print("losses", (-np.log(q[:2])).round(3))
print("gradient", (q - np.array([0, 1, 0, 0])).round(3))
for T in (0.5, 1, 2):
    print("T =", T, softmax([2, 1, 0], T).round(2))
print("huge scores", softmax([1000, 1001]).round(3))
```

## 5. Scenarios

### Physics: the Boltzmann distribution

Molecules at temperature $`T`$ are found in a state of energy $`E`$ with probability

```math
p_i=\frac{e^{-E_i/kT}}{\sum_je^{-E_j/kT}}
```

That is the softmax with scores $`-E_i`$, and the word "temperature" in AI was borrowed from here. Cold matter sits in its lowest state. Hot matter spreads over all of them.

*Example: why the air gets thinner.* A molecule of mass $`m`$ at height $`h`$ has the energy $`mgh`$. So the density falls like $`e^{-mgh/kT}`$. For nitrogen at 15 °C, $`\tfrac{kT}{mg}\approx8.7`$ km: at that height the density would be down to $`1/e\approx37\%`$. (The real atmosphere isn't equally warm everywhere, so the figures differ a little.)

**Entropy is the same word, too.** A gas spreads through a room because there are vastly more ways to be spread out than to sit in one corner. "Most likely" and "highest entropy" are the same thing.

### AI/ML: choosing the next word

A chatbot computes scores for perhaps 100 000 words, and then draws one at random from the softmax.

- **Low temperature** (0.2): nearly always the top word. Good for code and facts.
- **High temperature** (1.2): more variety and more nonsense. Good for brainstorming.
- **Top-$`k`$ and top-$`p`$:** first throw away the unlikely words, then renormalise. 100 000 words with a tiny probability each still add up to a real risk.

### AI/ML: a big model teaches a small one

In *distillation* a small model learns from the probabilities of a large one, not just from the right answers. If the teacher says "cat 0.90, lynx 0.09, car 0.01", it also says that a lynx looks more like a cat than a car does. The loss is the KL divergence between the two, usually at a raised temperature, so that the small probabilities become visible.

### Where this comes back

- **Where the softmax comes from** ([Unit 12](U12_Constrained_Optimisation.md)): it maximises average score plus entropy.
- **Attention** ([Unit 15](U15_Transformer_Maths.md)) uses a softmax in every head of every layer.
- **VAEs** add a KL term that keeps the codes close to a standard Gaussian (problem 10).
- **Fine-tuning with feedback** uses a KL penalty to stop the model from moving too far from the original.

## 6. Mistakes to avoid

1. Applying the softmax twice. Loss functions in libraries usually expect raw scores and do the softmax themselves.
2. Swapping the two arguments of the KL divergence or the cross-entropy. The truth comes first, and the model is inside the logarithm.
3. Calling the KL divergence a distance. It isn't symmetric.
4. Mixing bits and nats. Say which logarithm you use.
5. Reading softmax outputs as honest confidence. A network can say 0.99 and be wrong much more often than 1% of the time. That must be checked (*calibration*).
6. Dividing by $`T`$ after the softmax. The temperature divides the *scores*.
7. Expecting the loss to reach 0. If the truth itself is random, the best possible loss is its entropy.
8. Computing $`\ln(\text{softmax})`$ in two steps with large scores. Use the safe version of 3.8.

## 7. Formula card

| | |
|---|---|
| Softmax | $`p_i=e^{z_i/T}/\sum_je^{z_j/T}`$ |
| Ratio | $`p_i/p_j=e^{(z_i-z_j)/T}`$ |
| Surprise | $`-\ln p`$ |
| Entropy | $`H(\mathbf{p})=-\sum p_i\ln p_i`$, between 0 and $`\ln n`$ |
| Cross-entropy | $`H(\mathbf{p},\mathbf{q})=-\sum p_i\ln q_i`$; one right answer: $`-\ln q_c`$ |
| KL divergence | $`\sum p_i\ln(p_i/q_i)=H(\mathbf{p},\mathbf{q})-H(\mathbf{p})\ge0`$ |
| Gradient | $`\partial L/\partial\mathbf{z}=\mathbf{q}-\mathbf{p}`$ |
| Perplexity | $`e^{\text{average loss}}`$ |
| Safe computation | subtract $`\max z`$ first |
| Gaussian to $`N(0,1)`$ | $`\tfrac12(\mu^2+\sigma^2-1-\ln\sigma^2)`$ |

**Blank-page test.** Without looking, write: the softmax and what the temperature does; why surprise must be a logarithm; entropy, cross-entropy and how KL connects them; the proof that KL is never negative; the gradient of the loss; the trick against overflow.

## 8. Practice

Work on paper, then open the [solutions](P02_Softmax_Entropy_KL_Solutions.md).

### Easy
1. Find the softmax of $`(\ln1,\ln2,\ln5)`$ without a calculator. What changes if you add 10 to every score?
2. Find the entropy in **bits** of $`\left(\tfrac12,\tfrac14,\tfrac18,\tfrac18\right)`$ and of $`\left(\tfrac14,\tfrac14,\tfrac14,\tfrac14\right)`$. Find yes/no questions that reach the first value on average.
3. The right word gets a probability of 0.5, 0.1 or 0.01. Find the loss in each case. What does one more factor of 10 cost?

### Medium
4. Find the KL divergence in both directions for $`\mathbf{p}=(0.5,0.5)`$ and $`\mathbf{q}=(0.9,0.1)`$.
5. Show that the softmax of two scores is the sigmoid of their difference.
6. A language model gives the four words of a sentence the probabilities $`0.5,\;0.25,\;0.1,\;0.8`$. Find the average loss and the perplexity. Why can't you just average the probabilities?

### Challenge
7. **Two energy levels (physics).** A molecule has two states with an energy gap $`\Delta E`$. (a) Find the share in the upper state as a function of $`T`$. (b) Evaluate it for $`kT=\Delta E`$. (c) What are the limits for $`T\to0`$ and $`T\to\infty`$? Can more than half of the molecules be in the upper state this way?
8. Use $`D_{\mathrm{KL}}\ge0`$ with a suitable $`\mathbf{q}`$ to prove that $`H(\mathbf{p})\le\ln n`$, with equality only for the uniform distribution.
9. A program computes the softmax of $`(1000,1001)`$ by the formula in 3.1 and returns `nan`. Explain why, and find the right answer by hand.
10. **The VAE penalty (AI).** For $`\mathbf{q}=N(\mu,\sigma^2)`$ and the target $`N(0,1)`$, show that $`D_{\mathrm{KL}}=\tfrac12(\mu^2+\sigma^2-1-\ln\sigma^2)`$. Evaluate it for $`\mu=1`$, $`\sigma=0.5`$. For which $`\mu`$ and $`\sigma`$ is it 0?
11. **Label smoothing (AI).** Instead of $`(1,0,0)`$ you train towards $`(0.9,0.05,0.05)`$. (a) Which prediction minimises the cross-entropy, and what is the loss there? (b) What happens to the scores during training with the hard target $`(1,0,0)`$, and why is the smoothed target gentler?

## 9. Read more

- **MacKay, *Information Theory, Inference, and Learning Algorithms*:** entropy, coding and their use in learning. The most readable source.
- **Bishop, *Pattern Recognition and Machine Learning*:** the section on information theory, and softmax classifiers.
- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** chapter 6 for the probability behind this unit.
- **Hinton, Vinyals & Dean (2015), "Distilling the Knowledge in a Neural Network".**
