# Unit P1: Random variables, mean, variance and covariance

**You need first:** derivatives from [Unit 7](U07_Limits_Derivatives.md), and matrix products from [Unit 2](U02_Matrices_Determinants.md) for the covariance matrix. Integration is introduced here.
**After this unit you can:** check whether a distribution is valid, find means and variances for discrete and continuous variables, and read a covariance matrix.
**Time:** about 2½ hours with the practice. This is a side unit. Do it any time after Unit 7, and best before [Unit 13](U13_PCA.md).

## 1. Why this exists

Models deal with things we don't know exactly: the label of an image, the position of a robot, the noise in a sensor. Probability puts numbers on "how likely". Two summaries do most of the work: the **mean** (where the values are centred) and the **variance** (how far they spread).

You need no earlier knowledge of integration. Section 3.3 introduces as much as this unit uses.

## 2. The idea: total weight 1, spread over the possible values

![Left: bar heights of a discrete distribution. Right: area under a density](../figures/P01.svg)

*Left: the chance of each value is the height of its bar. Right: the chance of landing between 1 and 2 is the darker area. The mean is the point where the picture would balance.*

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`P(A)`$ | "the probability of A" | how likely the event $`A`$ is | **p**robability |
| $`\Omega`$ | "capital omega" | everything that can happen | the last Greek letter, for "the whole list, to the end" |
| $`\cap,\;\cup`$ | "and", "or" | both happen; at least one happens | $`\cup`$ looks like a U, for **u**nion |
| $`P(A\mid B)`$ | "the probability of A, given B" | how likely $`A`$ is once you know $`B`$ | the bar says "given" |
| $`X`$ | "X" | a number that depends on chance | capital for the random quantity, small $`x`$ for a value it can take |
| $`\mu`$ | "mu" | the mean | a Greek m, for **m**ean |
| $`E[X]`$ | "the expected value of X" | the same mean, written as an instruction | **e**xpected value |
| $`\sigma,\;\sigma^2`$ | "sigma", "sigma squared" | standard deviation, variance | a Greek s, for **s**tandard deviation |
| $`\Sigma`$ | "capital sigma" | the covariance matrix | the capital of $`\sigma`$, because it holds the variances |
| $`\rho`$ | "rho" | correlation | a Greek r |
| $`\int`$ | "the integral of" | add up infinitely many thin strips | a stretched S, for *summa* (see the story in 3.3) |
| $`\varepsilon`$ | "epsilon" | random noise | a Greek e, for **e**rror |
| $`N(\mu,\sigma^2)`$ | "normal with mean mu and variance sigma squared" | the bell curve | **n**ormal |

**Watch out:** $`\sum`$ with a letter underneath means "add up", while $`\Sigma`$ on its own is a matrix. They are the same Greek letter. And $`A`$ is an event here, not a matrix.

</details>

### 3.1 The rules of probability

- The **sample space** $`\Omega`$ is the set of all outcomes. An **event** is a part of it.
- $`P(E)\ge0`$, $`\;P(\Omega)=1`$, and for events that can't happen together, the probabilities add.
- From these: $`P(\text{not }E)=1-P(E)`$ and $`P(A\cup B)=P(A)+P(B)-P(A\cap B)`$.

**Conditional probability** is the chance of $`A`$ once you know that $`B`$ happened:

```math
P(A\mid B)=\frac{P(A\cap B)}{P(B)}
```

> **Say it:** Forget every case in which B didn't happen. Among those that are left, in which share does A happen?

Write $`P(A\cap B)`$ in both orders and you get **Bayes' rule**:

```math
\boxed{P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}},\qquad P(B)=P(B\mid A)P(A)+P(B\mid\text{not }A)P(\text{not }A)
```

> **Say it:** Start with what you believed before. Multiply by how well A explains what you saw. Then compare with all the other explanations.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`P(A)`$ | what you believed before the evidence | called the *prior* |
| $`P(B\mid A)`$ | how likely this evidence is if $`A`$ is true | called the *likelihood*; a good explanation makes the evidence unsurprising |
| $`P(B)`$ | how likely the evidence is anyway, whatever the cause | makes all the answers add up to 1 |
| $`P(A\mid B)`$ | what you should believe now | called the *posterior* |

</details>

<details><summary>Story: the rule that was found in a drawer</summary>

Thomas Bayes was an English minister, and he never published his rule. When he died in 1761, his papers went to a friend, Richard Price. Price found the manuscript, worked on it for about two years, and sent it in. It was read at the Royal Society on 23 December 1763. Without Price we might know it only under the name of Laplace, who found it independently.

The rule itself describes what happened to it: the belief of one person, updated by someone who looked at the evidence again.

Source: [Bayes' theorem, Wikipedia](https://en.wikipedia.org/wiki/Bayes%27_theorem).

</details>

### 3.2 Discrete random variables

A **random variable** $`X`$ turns each outcome into a number, for example the number of heads in three tosses. It is discrete if you can list its values. Its **probability mass function** (pmf) is $`p(x)=P(X=x)`$, and it is valid when

```math
p(x)\ge0\quad\text{and}\quad\sum_xp(x)=1
```

> **Say it:** No value has a negative chance, and together the chances account for everything that can happen.

### 3.3 Integration in one page

For a continuous variable, sums become areas. The **integral** $`\int_a^bf(x)\,dx`$ is the area between the curve and the axis from $`a`$ to $`b`$ (parts below the axis count as negative).

**How to find it: reverse the derivative.** If $`F'(x)=f(x)`$, then

```math
\int_a^bf(x)\,dx=F(b)-F(a),\qquad\text{written }\big[F(x)\big]_a^b
```

> **Say it:** To find the area under a curve, find a function that grows at exactly that rate, and see how much it grew between the two ends.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\int_a^b`$ | add up everything from $`a`$ to $`b`$ | the stretched S is a "sum" |
| $`f(x)\,dx`$ | one thin strip: its height times its tiny width | an area needs both |
| $`F`$ | a function whose slope is $`f`$ | it keeps count of the area collected so far |
| $`F(b)-F(a)`$ | the count at the end minus the count at the start | only the growth in between matters |

</details>

<details><summary>Story: a long S</summary>

Gottfried Wilhelm Leibniz thought of an area as the sum of infinitely many, infinitely thin strips. In 1675 he wrote the first letter of *summa*, the Latin word for sum, in his private notes. At that time the letter s often had a long form, ſ, and that is the sign we still use.

So $`\int f(x)\,dx`$ can be read quite literally: "the **s**um of all the strips with height $`f(x)`$ and width $`dx`$". The sign $`\sum`$ says the same with a Greek S, for things you can count.

Source: [Integral symbol, Wikipedia](https://en.wikipedia.org/wiki/Integral_symbol).

</details>

<details><summary>Why it works</summary>

*Why:* let $`A(x)`$ be the area up to $`x`$. Move $`x`$ by a tiny $`h`$ and you add a strip of width $`h`$ and height about $`f(x)`$. So $`A(x+h)-A(x)\approx f(x)h`$, which says $`A'(x)=f(x)`$.

</details>

| $`f(x)`$ | $`F(x)`$ | Check |
|---|---|---|
| $`c`$ | $`cx`$ | derivative of $`cx`$ is $`c`$ |
| $`x^n`$ ($`n\ne-1`$) | $`\dfrac{x^{n+1}}{n+1}`$ | power rule backwards |
| $`e^{ax}`$ ($`a\neq0`$) | $`\tfrac1ae^{ax}`$ | chain rule backwards |

Integrals are linear: $`\int(af+bg)=a\int f+b\int g`$.

*Example:* $`\displaystyle\int_0^3(x+1)\,dx=\left[\tfrac{x^2}2+x\right]_0^3=4.5+3=7.5`$

### 3.4 Continuous random variables

$`X`$ has a **probability density function** (pdf) $`f`$ when

```math
f(x)\ge0,\qquad\int_{-\infty}^\infty f(x)\,dx=1,\qquad P(a\le X\le b)=\int_a^bf(x)\,dx
```

> **Say it:** A density says how tightly the probability is packed at each place. To get a probability, you need a stretch of road and not a single point.

Two things surprise people:

- **$`P(X=x)=0`$ for every single value.** A line has no area. Only intervals have a chance.
- **$`f(x)`$ is not a probability, and it can be larger than 1.** On $`[0,\tfrac12]`$ the uniform density is 2. Only the *area* must be 1.

### 3.5 Mean (expected value)

```math
\mu=E[X]=\sum_xx\,p(x)\qquad\text{or}\qquad\int x\,f(x)\,dx
```

> **Say it:** The mean is the average you would get after very many tries: every value, weighted by how often it turns up.

For a function of $`X`$, weight its values the same way: $`E[g(X)]=\sum g(x)p(x)`$ or $`\int g(x)f(x)\,dx`$.

**The mean is linear:**

```math
E[aX+b]=aE[X]+b,\qquad E[X+Y]=E[X]+E[Y]
```

The second rule holds always, even when $`X`$ and $`Y`$ depend on each other.

### 3.6 Variance

```math
\mathop{\mathrm{Var}}(X)=E[(X-\mu)^2],\qquad\text{standard deviation }\sigma=\sqrt{\mathop{\mathrm{Var}}(X)}
```

> **Say it:** The variance is the average squared distance from the mean. The standard deviation takes the root, and tells you in ordinary units how far off a typical value is.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`X-\mu`$ | how far this value is from the centre | can be positive or negative |
| $`(\,\cdots)^2`$ | square it | otherwise plus and minus would cancel, and the average would be 0 |
| $`E[\,\cdots]`$ | average over everything that can happen | one number for the whole spread |
| $`\sqrt{\;\;}`$ | undo the square at the end | brings cm² back to cm |

</details>

**The quick formula.** Expand the square and use linearity:

```math
E[X^2-2\mu X+\mu^2]=E[X^2]-2\mu\cdot\mu+\mu^2\quad\Longrightarrow\quad\boxed{\mathop{\mathrm{Var}}(X)=E[X^2]-\mu^2}\qquad\blacksquare
```

**Shifting and scaling:** $`\mathop{\mathrm{Var}}(aX+b)=a^2\mathop{\mathrm{Var}}(X)`$. A shift moves everything and changes no spread. A scale is squared.

### 3.7 Covariance

```math
\mathop{\mathrm{Cov}}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]=E[XY]-\mu_X\mu_Y
```

> **Say it:** Covariance asks: when one is above its average, does the other tend to be above its average too?

Positive: they tend to rise together. Negative: one rises as the other falls. Dividing by both standard deviations gives the **correlation** $`\rho`$, which always lies between $`-1`$ and $`1`$.

```math
\mathop{\mathrm{Var}}(X+Y)=\mathop{\mathrm{Var}}(X)+\mathop{\mathrm{Var}}(Y)+2\mathop{\mathrm{Cov}}(X,Y)
```

**Independent** means $`P(X\in A,\,Y\in B)=P(X\in A)P(Y\in B)`$ for all choices of $`A`$ and $`B`$. Independent variables have covariance 0. **The reverse is false** (problem 7): covariance only sees straight-line relationships.

**The covariance matrix** of a random vector $`\mathbf{x}`$ collects all the pairs: $`\Sigma=E[(\mathbf{x}-\boldsymbol\mu)(\mathbf{x}-\boldsymbol\mu)^T]`$. The diagonal holds the variances. For any fixed vector $`\mathbf{b}`$,

```math
\boxed{\mathop{\mathrm{Var}}(\mathbf{b}^T\mathbf{x})=\mathbf{b}^T\Sigma\mathbf{b}}
```

> **Say it:** Mix several random quantities with weights b. The spread of the mix is found by letting the weights act on the covariance table from both sides: once for each half of the square.

This is the formula that PCA maximises. Because a variance can't be negative, it also proves that every covariance matrix is positive semidefinite.

### 3.8 From data

With $`n`$ observations, each gets weight $`\tfrac1n`$:

```math
\bar x=\tfrac1n\sum x_i,\qquad\sigma^2=\tfrac1n\sum x_i^2-\bar x^2,\qquad\mathop{\mathrm{cov}}=\tfrac1n\sum(x_i-\bar x)(y_i-\bar y)
```

Many tools divide by $`n-1`$ instead. That corrects the estimate when the data is a sample from a larger population. These units use $`n`$. Say which one you use, and check your software: `np.var` divides by $`n`$, while `np.cov` and pandas divide by $`n-1`$.

### 3.9 Three distributions to know

| | Formula | Mean | Variance |
|---|---|---|---|
| **Bernoulli** (yes/no) | $`P(1)=p,\;P(0)=1-p`$ | $`p`$ | $`p(1-p)`$ |
| **Uniform** on $`[a,b]`$ | $`f=\tfrac1{b-a}`$ | $`\tfrac{a+b}2`$ | $`\tfrac{(b-a)^2}{12}`$ |
| **Gaussian** $`N(\mu,\sigma^2)`$ | $`\tfrac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}`$ | $`\mu`$ | $`\sigma^2`$ |

For a Gaussian, about 68% of the values lie within $`1\sigma`$ of the mean and about 95% within $`2\sigma`$.

> **Say it:** The Gaussian formula: the further a value is from the mean, counted in standard deviations, the rarer it is, and it gets rare very quickly.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`x-\mu`$ | the distance from the centre | the curve is highest at the centre |
| divided by $`\sigma`$ | measured in standard deviations | 3 cm is far for a watchmaker and nothing for a road builder |
| squared, with a minus, in $`e^{\cdots}`$ | falls off on both sides, and faster and faster | this makes the bell shape |
| $`\tfrac1{\sigma\sqrt{2\pi}}`$ | a fixed factor | makes the total area 1 |

</details>

<!-- live:bell -->

## 4. Worked example

Particles hit a round detector with a radius of 3 cm, evenly spread over its area. Let $`X`$ be the distance from the centre. Larger rings have more area, so larger distances are more likely: the density is $`f(x)=\tfrac29x`$ for $`0\le x\le3`$ and 0 otherwise. Check that it is a valid density. Find the mean and the variance, and say what they mean.

**Step 1: valid?** $`f\ge0`$ on $`[0,3]`$ ✓, and

```math
\int_0^3\tfrac29x\,dx=\tfrac29\left[\tfrac{x^2}2\right]_0^3=\tfrac29\cdot4.5=1\;✓
```

**Step 2: mean.**

```math
E[X]=\tfrac29\int_0^3x^2\,dx=\tfrac29\left[\tfrac{x^3}3\right]_0^3=\tfrac29\cdot9=\mathbf{2}
```

**Step 3: $`E[X^2]`$.**

```math
E[X^2]=\tfrac29\int_0^3x^3\,dx=\tfrac29\left[\tfrac{x^4}4\right]_0^3=\tfrac29\cdot20.25=4.5
```

**Step 4: variance.** $`\mathop{\mathrm{Var}}(X)=4.5-2^2=\mathbf{0.5}`$, so $`\sigma\approx0.71`$ cm.

**Step 5: meaning.** On average a particle lands 2 cm from the centre, and a typical one is about 0.7 cm nearer or further. The mean is above the middle of the range (1.5), because there is more room near the rim.

**Extra:** the chance of landing within 2 cm is $`\tfrac29\left[\tfrac{x^2}2\right]_0^2=\tfrac49`$. That is the ratio of the areas, $`2^2/3^2`$, as it should be.

<details><summary>The same thing in Python</summary>

```python
import numpy as np

# Areas as sums of thin strips: no integration rules needed
n = 300_000
x = (np.arange(n) + 0.5) * 3 / n
weight = 2 / 9 * x * 3 / n                 # density times strip width

mean = (x * weight).sum()
var = (x**2 * weight).sum() - mean**2
print("total", round(weight.sum(), 4), " mean", round(mean, 4), " variance", round(var, 4))

# The same from simulated data: draw x by inverting the cumulative area x^2 / 9 = u
u = np.random.default_rng(0).random(1_000_000)
sample = 3 * np.sqrt(u)
print("simulated", sample.mean().round(2), sample.var().round(2))
```

</details>

## 5. Scenarios

### Physics: how fast is the air around you?

The speed of a gas molecule along one axis is random. It follows a Gaussian with mean 0 and variance $`\sigma^2=kT/m`$, where $`k`$ is Boltzmann's constant, $`T`$ the temperature and $`m`$ the mass. The *average velocity* is 0, because the air in the room isn't going anywhere. But the molecules aren't still. Use $`E[v^2]=\mathop{\mathrm{Var}}+\text{mean}^2`$ for all three axes:

```math
E[v_x^2+v_y^2+v_z^2]=3\,\frac{kT}m\qquad\Longrightarrow\qquad\tfrac12m\,E[v^2]=\tfrac32kT
```

**Temperature is a variance.** For nitrogen at 300 K, $`\sqrt{E[v^2]}`$ is about 517 m/s, faster than sound.

**Repeated measurements.** One measurement has a standard deviation of $`\sigma`$. The average of $`n`$ independent ones has variance $`\tfrac1{n^2}\cdot n\sigma^2=\tfrac{\sigma^2}n`$, so its standard deviation is $`\sigma/\sqrt n`$. To get one more correct digit, you need 100 times as many measurements.

### AI/ML: why attention divides by $`\sqrt{d_k}`$

A transformer scores how well a query $`\mathbf{q}`$ matches a key $`\mathbf{k}`$ with a dot product of length $`d_k`$. Suppose that all their entries are independent with mean 0 and variance 1. Each product $`q_ik_i`$ then has mean 0 and variance $`E[q_i^2]E[k_i^2]=1`$. Variances of independent terms add up:

```math
\mathop{\mathrm{Var}}(\mathbf{q}^T\mathbf{k})=d_k
```

For $`d_k=64`$ the scores have a standard deviation of 8. Scores that far apart make the softmax put nearly all its weight on one word, and its gradient almost vanishes. Divide by $`\sqrt{d_k}=8`$, and by the rule $`\mathop{\mathrm{Var}}(aX)=a^2\mathop{\mathrm{Var}}(X)`$ the variance is 1 again, for *every* size of model. One line of probability explains one of the best-known formulas in AI.

### AI/ML: dropout

During training, dropout keeps each activation with probability $`p`$ and divides it by $`p`$. Its output is $`x/p`$ with probability $`p`$ and 0 otherwise. So the mean is $`p\cdot\tfrac xp=x`$: on average nothing changes, and the layer can be used without dropout later. The variance is $`x^2\,\tfrac{1-p}p`$, which is the noise that makes the network robust.

### Where this comes back

- **PCA** ([Unit 13](U13_PCA.md)) finds the direction $`\mathbf{b}`$ with the largest $`\mathbf{b}^T\Sigma\mathbf{b}`$.
- **SGD** ([Unit 11](U11_Optimisers.md)): the mini-batch gradient has the right *mean*. The batch size controls its *variance*.
- **Entropy, cross-entropy and KL divergence** ([Unit P2](P02_Softmax_Entropy_KL.md)) are expected values of logarithms.
- **VAEs and diffusion models** sample with $`x=\mu+\sigma\varepsilon`$, where $`\varepsilon\sim N(0,1)`$ (problem 10).
- **Robots** use Bayes' rule each time they sense something (problem 9), and combine estimates by their variances (problem 8).

## 6. Mistakes to avoid

1. Not checking that the total is 1 before doing anything else.
2. Treating a density value as a probability.
3. Confusing $`E[X^2]`$ with $`(E[X])^2`$. The difference between them *is* the variance.
4. A **negative variance**: you subtracted in the wrong order, or made an arithmetic slip.
5. Writing $`\mathop{\mathrm{Var}}(aX)=a\mathop{\mathrm{Var}}(X)`$. It is $`a^2`$.
6. Adding variances when the variables are related. You need the $`2\mathop{\mathrm{Cov}}`$ term.
7. Concluding "independent" from covariance 0.
8. Giving the variance as a spread in the original units. Its unit is *squared* (cm²). Use $`\sigma`$ to describe the spread.
9. Mixing up $`P(A\mid B)`$ and $`P(B\mid A)`$. "Most positive tests come from sick people" and "most sick people test positive" are different claims.

## 7. Formula card

| | |
|---|---|
| Valid pmf / pdf | never negative; adds up to 1 / total area 1 |
| Bayes | $`P(A\mid B)=P(B\mid A)P(A)/P(B)`$ |
| Integral | $`\int_a^bf=F(b)-F(a)`$ with $`F'=f`$; $`\;\int x^n=\tfrac{x^{n+1}}{n+1}`$ |
| Mean | $`\sum xp(x)`$ or $`\int xf(x)dx`$; $`\;E[aX+b]=aE[X]+b`$ |
| Variance | $`E[X^2]-\mu^2`$; $`\;\mathop{\mathrm{Var}}(aX+b)=a^2\mathop{\mathrm{Var}}(X)`$ |
| Covariance | $`E[XY]-\mu_X\mu_Y`$ |
| Sum | $`\mathop{\mathrm{Var}}(X+Y)=\mathop{\mathrm{Var}}X+\mathop{\mathrm{Var}}Y+2\mathop{\mathrm{Cov}}`$ |
| Vector | $`\mathop{\mathrm{Var}}(\mathbf{b}^T\mathbf{x})=\mathbf{b}^T\Sigma\mathbf{b}`$ |

**Blank-page test.** Without looking, write: the conditions for a pmf and a pdf; why an integral reverses a derivative; the proof that $`\mathop{\mathrm{Var}}(X)=E[X^2]-\mu^2`$; what happens to mean and variance under $`aX+b`$; an example with covariance 0 but not independent; Bayes' rule.

## 8. Practice

Work on paper, then open the [solutions](P01_Probability_Basics_Solutions.md).

### Easy
1. A program calls a web service and repeats the call if it fails. $`X`$ is the number of repeats:

| $`x`$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $`P(X=x)`$ | 0.50 | 0.25 | 0.15 | 0.07 | 0.03 |

(a) Is it a valid distribution? (b) Find the mean. (c) Find the variance. (d) Say what they mean.

2. Toss a fair coin three times. $`X`$ is the number of heads. Write the pmf, then find the mean and the variance.
3. Which are valid densities? (a) $`f=2x`$ on $`[0,1]`$. (b) $`f=x`$ on $`[-1,\sqrt3]`$. (c) $`f=3`$ on $`[0,\tfrac13]`$. (d) $`f=x^2`$ on $`[0,1]`$. Each is 0 elsewhere.

### Medium
4. In problem 1, every call takes 5 seconds plus 2 seconds for each repeat. Find the mean, the variance and the standard deviation of the total time.
5. $`f(x)=c\,x(2-x)`$ on $`[0,2]`$ and 0 elsewhere. Find $`c`$, the mean, the variance and $`P(X\le\tfrac12)`$.
6. For the data $`(1,2),(3,3),(4,7),(8,8)`$, find the covariance matrix (divide by $`n`$) and the correlation.
7. $`X`$ is $`-1`$, $`0`$ or $`1`$, each with probability $`\tfrac13`$, and $`Y=X^2`$. Find $`\mathop{\mathrm{Cov}}(X,Y)`$. Are they independent?

### Challenge
8. **Combining sensors (physics).** Two independent sensors measure the same distance without bias. Their variances are 4 and 1. You combine them as $`Z=wX_1+(1-w)X_2`$. Which $`w`$ gives the smallest variance, and what is it?
9. **A robot and a door (AI).** A robot believes that a door is open with probability 0.5. Its sensor says "open" with probability 0.6 if the door is open and 0.3 if it is closed. It says "open". What should the robot believe now? It senses again, independently, and gets "open" again. And now?
10. $`\varepsilon`$ has mean 0 and variance 1, and $`X=\mu+\sigma\varepsilon`$. (a) Find the mean and variance of $`X`$. (b) Find $`E[X^2]`$. (c) Prove that $`\mathop{\mathrm{Var}}(\mathbf{b}^T\mathbf{x})=\mathbf{b}^T\Sigma\mathbf{b}`$ for a random vector $`\mathbf{x}`$ with covariance matrix $`\Sigma`$.

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 6.1 to 6.5 (probability, Bayes' rule, mean and covariance, the Gaussian).
- **Kreyszig, *Advanced Engineering Mathematics*:** the chapters on probability and statistics.
- **Thomas & Finney, *Calculus and Analytic Geometry*:** integration as area, and the fundamental theorem.
- **Vaswani et al. (2017), "Attention Is All You Need":** the original argument for dividing by $`\sqrt{d_k}`$.
