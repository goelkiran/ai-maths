# Unit 11: SGD, momentum, AdaGrad, RMSProp and Adam

**You need first:** [Unit 10](U10_Gradient_Descent_Convexity.md).
**After this unit you can:** say what problem each optimiser solves, do a step of any of them by hand, and explain what happens in Adam's first step.
**Time:** about 2 hours with the practice.

## 1. Why this exists

Plain gradient descent has three weaknesses:

1. **Each step is expensive.** The exact gradient needs every training example.
2. **It zigzags** across narrow valleys (Unit 10).
3. **It uses one learning rate for all weights,** though some need large steps and some need small ones.

Each method in this unit repairs one of these. Adam puts the repairs together, and that is why it is the usual default.

| Method | Repairs | How |
|---|---|---|
| SGD, mini-batch | cost | estimate the gradient from a few examples |
| Momentum | zigzag | remember the recent direction |
| AdaGrad | one rate for all | divide by the size of all past gradients |
| RMSProp | AdaGrad slowing to a stop | forget old gradients |
| Adam | all of these | momentum + RMSProp + a correction for the start |

## 2. The idea: a ball with memory

![Two paths in a narrow valley: gradient descent bounces between the walls, momentum settles and moves along the valley](../figures/U11.svg)

*Fourteen steps each on ½(x² + 20y²). Gradient descent (α = 0.092) bounces from wall to wall. Momentum (α = 0.05, β = 0.6) cancels the bouncing and gets closer. The contours are part of wider ellipses.*

Roll a heavy ball down the valley. Pushes to the left and right cancel out, because they keep changing sign. Pushes along the valley add up, because they always agree. That is momentum.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`\mathbf{w}`$ | "w" | the weights that are being trained | **w**eights |
| $`\theta`$ | "theta" | the same thing, for all parameters together | only habit |
| $`\mathbf{g}`$ | "g" | the gradient | **g**radient |
| $`\hat{\mathbf{g}}`$ | "g hat" | an estimate of the gradient from a few examples | the hat means "estimated" or "corrected" |
| $`N,\;B`$ | "N, B" | all examples; examples in one batch | **n**umber, **b**atch |
| $`\alpha`$ | "alpha" | the learning rate | as in [Unit 10](U10_Gradient_Descent_Convexity.md) |
| $`\mathbf{v}`$ | "v" | the velocity: the last move | **v**elocity |
| $`\beta`$ | "beta" | how much of the velocity survives a step | the letter after alpha |
| $`A`$ | "A" | memory of the *squared* gradients | **a**ccumulated |
| $`F`$ | "F" | memory of the gradients themselves | the **f**irst of the two averages (many books write $`m`$ and $`v`$) |
| $`\rho,\;\rho_f`$ | "rho, rho f" | how slowly a memory fades | only habit (PyTorch: $`\beta_2`$ and $`\beta_1`$) |
| $`\epsilon`$ | "epsilon" | a tiny number against dividing by 0 | the usual letter for something very small |

**Watch out:** $`A`$ is a list of numbers here, one for each weight, and not a matrix. $`\mathbf{g}^2`$ means: square every entry.

</details>

Write $`\mathbf{g}`$ for the gradient at the current point, as a column. Squares, roots and divisions below are done **entry by entry**, so each weight gets its own number.

### 3.1 Stochastic and mini-batch gradient descent

The loss is a sum over examples, $`L(\theta)=\sum_{n=1}^NL_n(\theta)`$. Instead of all $`N`$ gradients, use a random batch of $`B`$ and scale up:

```math
\hat{\mathbf{g}}=\frac NB\sum_{n\in\text{batch}}\nabla L_n
```

> **Say it:** Don't ask everybody. Ask a few at random and scale up the answer. Any single poll is off, but on average the polls are right.

- $`B=N`$: **batch** gradient descent. $`B=1`$: **stochastic** (SGD). In between: **mini-batch**.
- **It is unbiased:** averaged over all possible batches, $`\hat{\mathbf{g}}`$ equals the true gradient, because each example is equally likely to be chosen.
- **It is noisy:** larger batches have less noise. The variance falls roughly like $`1/B`$.

Because of the noise, SGD with a fixed $`\alpha`$ keeps jittering around the minimum. Letting $`\alpha`$ decay (Unit 10) calms it down.

If the loss is written as an *average* instead of a sum, drop the $`N`$.

### 3.2 Momentum

```math
\mathbf{v}\leftarrow\beta\mathbf{v}-\alpha\mathbf{g},\qquad\mathbf{w}\leftarrow\mathbf{w}+\mathbf{v}\qquad(\mathbf{v}=\mathbf{0}\text{ at first, }0\le\beta<1)
```

> **Say it:** Keep most of your last move, and add a push downhill. Pushes that agree build up speed. Pushes that keep changing sides cancel.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\beta\mathbf{v}`$ | what is left of the last move | the memory; $`\beta=0`$ means no memory at all |
| $`-\alpha\mathbf{g}`$ | a push downhill | this alone is plain gradient descent |
| $`\mathbf{w}+\mathbf{v}`$ | move by the velocity, not by the slope | a rolling ball doesn't turn on the spot |

</details>

<!-- live:momentum -->

Unroll it and you see the memory:

```math
\mathbf{v}_t=-\alpha\left(\mathbf{g}_t+\beta\mathbf{g}_{t-1}+\beta^2\mathbf{g}_{t-2}+\dots\right)
```

- **Gradient always the same:** the sum tends to $`\tfrac1{1-\beta}`$. With $`\beta=0.9`$ the steps become up to **10 times** longer.
- **Gradient changing sign every step:** the sum tends to $`\tfrac1{1+\beta}`$. With $`\beta=0.9`$ the steps shrink to about **half**.

That is the picture in two lines. $`\beta=0`$ gives plain gradient descent.

The same method is often written with the last move: $`\mathbf{x}_{k+1}=\mathbf{x}_k-\alpha\mathbf{g}_k+\beta(\mathbf{x}_k-\mathbf{x}_{k-1})`$. The velocity $`\mathbf{v}`$ simply *is* the last move.

<details><summary>Story: the heavy ball from Moscow</summary>

Boris Polyak, a Soviet mathematician, proposed the method in 1964, long before deep learning. He thought of a heavy ball that rolls through a landscape: its weight carries it over small bumps and along valleys. The method is still called the *heavy-ball method*. In 1986 Rumelhart, Hinton and Williams used the same idea in their paper on backpropagation, and that is how it came into every deep-learning library.

Source: [Stochastic gradient descent, Wikipedia](https://en.wikipedia.org/wiki/Stochastic_gradient_descent).

</details>

### 3.3 AdaGrad

Keep a running total of squared gradients for each weight, and divide by its root:

```math
A\leftarrow A+\mathbf{g}^2,\qquad\mathbf{w}\leftarrow\mathbf{w}-\frac\alpha{\sqrt{A}}\,\mathbf{g}
```

> **Say it:** Every weight keeps a record of how much it has been shaken so far. The more it has been shaken, the more careful its next step.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`A+\mathbf{g}^2`$ | add the new shake to the record | squared, so that left and right count the same |
| $`\sqrt A`$ | the typical total shake, in the units of $`\mathbf{g}`$ | undoes the square |
| $`\dfrac{\mathbf{g}}{\sqrt A}`$ | this gradient compared with what this weight is used to | the scale cancels: loud and quiet weights are treated alike |

</details>

A small $`\epsilon`$, about $`10^{-8}`$, is added to $`A`$ to avoid dividing by 0.

- **The scale of the gradient cancels.** The very first step is $`\alpha\mathbf{g}/\sqrt{\mathbf{g}^2}=\alpha\cdot\mathop{\mathrm{sign}}(\mathbf{g})`$: every weight moves by exactly $`\alpha`$, however large or small its gradient.
- **The weakness:** $`A`$ only grows. For a steady gradient the step after $`t`$ rounds is $`\alpha/\sqrt t`$, so progress fades away, perhaps before the minimum is reached.

### 3.4 RMSProp

Replace the total by a **fading average**:

```math
A\leftarrow\rho A+(1-\rho)\mathbf{g}^2,\qquad\mathbf{w}\leftarrow\mathbf{w}-\frac\alpha{\sqrt{A}}\,\mathbf{g}
```

> **Say it:** The same, but with a memory that fades. Old shakes are forgotten, so a weight that has calmed down may take larger steps again.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\rho A`$ | most of the old record | with $`\rho=0.9`$ it forgets a tenth at every step |
| $`(1-\rho)\mathbf{g}^2`$ | a small part of the news | the two parts add up to 1, so $`A`$ stays an *average* |

</details>

<details><summary>Story: a famous method that was never published</summary>

RMSProp is used all over the world, and there is no paper about it. Geoffrey Hinton presented it on a lecture slide in his free online course in 2012, and it is credited to him and his student Tijmen Tieleman. The slide was called "Divide the gradient by a running average of its recent magnitude". For years, researchers who wanted to give a source had to cite a lecture: "Lecture 6.5".

The slide's title is also the best way to read the formula. The name says the same: divide by the **r**oot of the **m**ean of the **s**quares.

Source: [RMSProp, *Dive into Deep Learning*](https://d2l.ai/chapter_optimization/rmsprop.html).

</details>

A gradient from $`t`$ steps ago counts only $`\rho^t`$ as much, so $`A`$ can shrink again and the steps don't die out.

**The weakness:** $`A`$ starts at 0, so at first it is far too small. On step 1, $`A=(1-\rho)\mathbf{g}^2`$ and the step is $`\dfrac\alpha{\sqrt{1-\rho}}`$. With $`\rho=0.9`$ that is 3.2 times what you asked for.

### 3.5 Adam

Use a fading average of the gradient (momentum) **and** of its square (RMSProp), and correct both for starting at 0:

```math
F\leftarrow\rho_fF+(1-\rho_f)\mathbf{g},\qquad A\leftarrow\rho A+(1-\rho)\mathbf{g}^2
```

> **Say it:** Adam keeps two fading memories for every weight: where has the slope been pointing lately, and how large has it been lately?

```math
\mathbf{w}\leftarrow\mathbf{w}-\alpha_t\frac{F}{\sqrt A},\qquad\alpha_t=\alpha\,\frac{\sqrt{1-\rho^t}}{1-\rho_f^t}
```

> **Say it:** Step in the usual direction, divided by the usual size. If a weight always hears the same message, it takes a full step. If the messages contradict each other, it hardly moves.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`F`$ | the average direction lately | cancels to almost 0 if the signs keep changing |
| $`\sqrt A`$ | the average size lately | never cancels, because of the squares |
| $`\dfrac F{\sqrt A}`$ | how consistent the messages are | usually between −1 and 1 |
| $`\alpha_t`$ | the learning rate, corrected for an empty memory at the start | tends to $`\alpha`$ after some time |

The name is short for *adaptive moment estimation*. "Moment" is the statistician's word for averages like $`E[g]`$ and $`E[g^2]`$.

</details>

Usual values: $`\rho_f=0.9`$, $`\rho=0.999`$, $`\alpha=0.001`$. (PyTorch calls the first two $`\beta_1`$ and $`\beta_2`$.)

<details><summary>Where the correction comes from (proof)</summary>

**Where the correction comes from.** For a steady gradient $`\mathbf{g}`$, after $`t`$ steps $`F=(1-\rho_f^t)\mathbf{g}`$ and $`A=(1-\rho^t)\mathbf{g}^2`$. (Add up the geometric series.) Both are too small by a known factor. Dividing those factors out gives $`\hat F=F/(1-\rho_f^t)`$ and $`\hat A=A/(1-\rho^t)`$. The update $`\alpha\hat F/\sqrt{\hat A}`$ is the formula above. $`\blacksquare`$

</details>

As $`t`$ grows, $`\rho^t`$ and $`\rho_f^t`$ tend to 0 and $`\alpha_t\to\alpha`$: the correction switches itself off.

**First step:** $`\hat F=\mathbf{g}`$ and $`\hat A=\mathbf{g}^2`$, so again the step is $`\alpha\cdot\mathop{\mathrm{sign}}(\mathbf{g})`$.

## 4. Worked example

Minimise $`J(w)=w^2`$ from $`w_0=1`$ with $`\alpha=0.1`$. Do two steps of each method. The gradient is $`g=2w`$.

**Momentum, $`\beta=0.9`$.**
- $`v_1=-0.1(2)=-0.2`$, so $`w_1=0.8`$.
- $`g=1.6`$, $`\;v_2=0.9(-0.2)-0.1(1.6)=-0.34`$, so $`w_2=0.46`$.

**AdaGrad.**
- $`A=4`$, step $`\tfrac{0.1}{2}\cdot2=0.1`$, so $`w_1=0.9`$.
- $`g=1.8`$, $`\;A=4+3.24=7.24`$, step $`\tfrac{0.1\cdot1.8}{2.6907}=0.0669`$, so $`w_2=0.8331`$.

**RMSProp, $`\rho=0.9`$.**
- $`A=0.1\cdot4=0.4`$, step $`\tfrac{0.1\cdot2}{0.6325}=0.3162`$, so $`w_1=0.6838`$.
- $`g=1.3675`$, $`\;A=0.36+0.1870=0.5470`$, step $`0.1849`$, so $`w_2=0.4989`$.

**Adam, $`\rho_f=0.9,\;\rho=0.999`$.**
- $`F=0.2`$, $`A=0.004`$, $`\;\alpha_1=0.1\cdot\tfrac{\sqrt{0.001}}{0.1}=0.03162`$, step $`0.03162\cdot\tfrac{0.2}{0.06325}=0.1`$, so $`w_1=0.9`$.
- $`g=1.8`$, $`\;F=0.36`$, $`A=0.007236`$, $`\;\alpha_2=0.02353`$, step $`0.0996`$, so $`w_2=0.8004`$.

| Method | $`w_1`$ | $`w_2`$ | $`w_3`$ | What to notice |
|---|---|---|---|---|
| Gradient descent | 0.8000 | 0.6400 | 0.5120 | step shrinks with the gradient |
| Momentum | 0.8000 | 0.4600 | 0.0620 | speeds up |
| AdaGrad | 0.9000 | 0.8331 | 0.7805 | first step exactly $`\alpha`$, then fading |
| RMSProp | 0.6838 | 0.4989 | 0.3692 | first step 3.16 times $`\alpha`$ |
| Adam | 0.9000 | 0.8004 | 0.7016 | steps stay close to $`\alpha`$ |

This doesn't show which is best. One smooth curve is too easy a test. The differences matter in valleys, with noise, and when weights have very different scales.

<details><summary>The same thing in Python</summary>

```python
from math import sqrt

def run(method, w=1.0, a=0.1, steps=3):
    v = A = F = 0.0
    path = []
    for t in range(1, steps + 1):
        g = 2 * w                                        # gradient of w^2
        if method == "gd":       w -= a * g
        elif method == "momentum": v = 0.9 * v - a * g; w += v
        elif method == "adagrad":  A += g * g; w -= a * g / sqrt(A)
        elif method == "rmsprop":  A = 0.9 * A + 0.1 * g * g; w -= a * g / sqrt(A)
        elif method == "adam":
            F = 0.9 * F + 0.1 * g; A = 0.999 * A + 0.001 * g * g
            w -= a * sqrt(1 - 0.999**t) / (1 - 0.9**t) * F / sqrt(A)
        path.append(round(w, 4))
    return path

for m in ("gd", "momentum", "adagrad", "rmsprop", "adam"):
    print(m, run(m))
```

</details>

## 5. Scenarios

### Physics: momentum is really momentum

A ball of mass $`m`$ rolls on a surface with potential energy $`U`$, slowed down by drag $`\gamma`$:

```math
m\,\dot{\mathbf{v}}=-\nabla U-\gamma\mathbf{v}
```

Take small time steps, and you get exactly the update of 3.2 (problem 10). The learning rate corresponds to $`\Delta t^2/m`$, and $`\beta=1-\gamma\Delta t/m`$ says how much speed survives each step. Heavy drag ($`\beta`$ near 0) is the ball in thick oil from [Unit 10](U10_Gradient_Descent_Convexity.md). Little drag ($`\beta`$ near 1) is a ball on ice: fast, but it overshoots.

**Terminal speed.** A falling raindrop stops accelerating when drag balances gravity, $`v=mg/\gamma`$. In the same way, with a steady gradient the momentum steps stop growing at $`\tfrac1{1-\beta}`$ times the plain step. For $`\beta=0.9`$ that is 10 times.

### AI/ML: typical settings for training a transformer

| Choice | Typical value | Which part of this unit |
|---|---|---|
| Optimiser | AdamW | Adam, plus weight decay done separately (problem 11) |
| $`\rho_f,\;\rho`$ | 0.9, and 0.95 to 0.999 | memory of about 10 and 20 to 1000 steps |
| Warm-up | learning rate rises from 0 over the first steps | early averages of $`\mathbf{g}^2`$ rest on few samples and are noisy |
| Decay | cosine | large steps early, small steps late |
| Clipping | scale $`\mathbf{g}`$ down if $`\Vert \mathbf{g}\Vert >1`$ | protects against cliffs |

*Example:* with a peak learning rate of $`3\cdot10^{-4}`$ and a linear warm-up of 1000 steps, step 100 uses $`3\cdot10^{-5}`$.

**What it costs.** Adam stores $`F`$ and $`A`$ for every weight. A model with 7 billion weights in 32-bit format needs 28 GB for the weights, another 28 GB for the gradients and 56 GB for Adam. The optimiser is the largest item. That is one reason for half-precision training and for LoRA ([Unit 3](U03_Vector_Spaces_Rank.md)).

### AI/ML: how large should a batch be?

The noise of the gradient falls like $`1/\sqrt B`$. Going from 32 to 128 examples costs 4 times as much and only halves the noise. After some point it is better to take more steps. A little noise even helps: it shakes the weights out of saddles and sharp minima.

### Where this comes back

- **Sparse features** such as rare words suit AdaGrad: a weight that is rarely updated keeps a small $`A`$ and therefore a large step.
- **Transformers** ([Unit 15](U15_Transformer_Maths.md)) are trained with exactly these settings.

## 6. Mistakes to avoid

1. Dividing by $`A`$ instead of $`\sqrt A`$.
2. Using the old $`A`$ in the update. Update $`A`$ first, then use it.
3. Sign confusion in momentum. With $`\mathbf{v}\leftarrow\beta\mathbf{v}-\alpha\mathbf{g}`$ you **add** $`\mathbf{v}`$. Some books use $`\mathbf{v}\leftarrow\beta\mathbf{v}+\alpha\mathbf{g}`$ and subtract it.
4. Adding the squared gradients of different weights together. Each weight has its own $`A`$.
5. Forgetting the factor $`(1-\rho)`$ in RMSProp and Adam.
6. Starting Adam's counter at $`t=0`$, which divides by zero. The first step is $`t=1`$.
7. Saying that AdaGrad takes smaller *steps* for weights with large gradients. The *rate* $`\alpha/\sqrt A`$ is smaller, but the step also contains the gradient, and the two cancel (problem 3).

## 7. Formula card

| Method | Update |
|---|---|
| SGD | $`\mathbf{w}\leftarrow\mathbf{w}-\alpha\hat{\mathbf{g}}`$, $`\;\hat{\mathbf{g}}`$ from a batch, unbiased |
| Momentum | $`\mathbf{v}\leftarrow\beta\mathbf{v}-\alpha\mathbf{g}`$; $`\;\mathbf{w}\leftarrow\mathbf{w}+\mathbf{v}`$ |
| AdaGrad | $`A\leftarrow A+\mathbf{g}^2`$; $`\;\mathbf{w}\leftarrow\mathbf{w}-\alpha\mathbf{g}/\sqrt A`$ |
| RMSProp | $`A\leftarrow\rho A+(1-\rho)\mathbf{g}^2`$; same update |
| Adam | also $`F\leftarrow\rho_fF+(1-\rho_f)\mathbf{g}`$; $`\;\mathbf{w}\leftarrow\mathbf{w}-\alpha_tF/\sqrt A`$ |
| Adam's rate | $`\alpha_t=\alpha\sqrt{1-\rho^t}/(1-\rho_f^t)`$ |
| Momentum gain | steady $`\tfrac1{1-\beta}`$; alternating $`\tfrac1{1+\beta}`$ |
| First step | AdaGrad, Adam: $`\alpha`$; RMSProp: $`\alpha/\sqrt{1-\rho}`$ |

**Blank-page test.** Without looking, write: the table of which method repairs what; all five updates; the unrolled momentum sum; why AdaGrad slows down; where Adam's correction comes from.

## 8. Practice

Work on paper, then open the [solutions](U11_Optimisers_Solutions.md).

### Easy
1. **How long is the memory?** In $`F\leftarrow\beta F+(1-\beta)g`$, an old gradient counts $`\beta^t`$ as much after $`t`$ steps. After how many steps has its weight fallen to one half, for $`\beta=0.9`$, $`0.99`$ and $`0.999`$?
2. With $`\beta=0.9`$, how many times longer do momentum steps become for a steady gradient? What about $`\beta=0.99`$? And for a gradient that changes sign every step?
3. Under AdaGrad, weight 1 gets gradients $`+100,-100,+100,\dots`$ and weight 2 gets $`0.1,0.1,0.1,\dots`$ Find the size of the $`t`$-th step for each, and how far each has moved after 4 steps.

### Medium
4. Two weights have the gradients $`1000`$ and $`0.001`$ in the first step, with $`\alpha=0.01`$. How far does each move with plain gradient descent, and with Adam? When is each behaviour an advantage?
5. Minimise $`f(x,y)=x^2+100y^2`$ from $`(1,1)`$ with $`\alpha=0.1`$. Take one step with gradient descent and one with AdaGrad. What does this show?
6. Four examples have gradients $`1,3,5,7`$, and the loss is their average. (a) Find the true gradient. (b) List all batches of size 2 and their gradients, and show that the estimate is unbiased. (c) Compare its variance with that of batches of size 1.

### Challenge
7. Momentum on $`f(x)=2x^2`$ starts at $`x_0=1`$ with $`\alpha=0.1`$ and unknown $`\beta`$. After two steps $`x_2=0.2`$. (a) Find $`\beta`$. (b) Find $`x_3`$. What has happened? (c) Where would plain gradient descent be after two steps?
8. Show that with a constant gradient $`g\neq0`$, every step of Adam has size exactly $`\alpha`$. What happens with RMSProp?
9. Show that the two forms of momentum in 3.2 are the same method.
10. **The rolling ball (physics).** Start from $`m\dot{\mathbf{v}}=-\nabla U-\gamma\mathbf{v}`$ and $`\dot{\mathbf{x}}=\mathbf{v}`$. Replace the derivatives by steps of length $`\Delta t`$, and bring the result into the form of 3.2. Which quantities play the parts of $`\alpha`$ and $`\beta`$?
11. **Why AdamW? (AI)** You want to pull every weight gently towards 0. Method 1 adds $`\lambda w`$ to the gradient and runs Adam. Method 2 (AdamW) runs Adam on the data gradient only and then subtracts $`\alpha\lambda w`$. Take a weight whose data gradient is exactly 0, with $`w=2`$, $`\alpha=0.01`$ and $`\lambda=0.1`$. How far does each method move it in the first step? What if $`\lambda=0.001`$? Which method respects $`\lambda`$?

## 9. Read more

- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** momentum, AdaGrad, RMSProp and Adam, with the same view of their weaknesses.
- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** section 7.1 (momentum and stochastic gradient descent).
- **Kingma & Ba (2015), "Adam: A Method for Stochastic Optimization"** and **Loshchilov & Hutter (2019), "Decoupled Weight Decay Regularization"** (AdamW).
