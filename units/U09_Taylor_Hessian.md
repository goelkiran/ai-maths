# Unit 9: Taylor series, the Hessian, maxima and minima

**You need first:** gradients from [Unit 8](U08_Gradients_Backprop.md), positive definite matrices from [Unit 4](U04_Norms_Orthogonality.md) and their eigenvalues from [Unit 5](U05_Eigenvalues.md).
**After this unit you can:** replace a complicated function by a simple one near a point, say how wrong that is, and decide whether a point is a minimum, a maximum or a saddle.
**Time:** about 3 hours with the practice.

## 1. Why this exists

The loss of a real model is far too complicated to see as a whole. But near any one point it looks like something simple: first a flat slope, then a bowl, a dome or a saddle. **Taylor's theorem** makes that exact.

Once you know which of these shapes you are standing on, you know whether you have found a minimum. That is the question behind every "find the maximum/minimum" problem, and behind training itself.

## 2. The idea: match more and more derivatives

![The curve e to the x with its tangent line and its second-degree Taylor polynomial at 0](../figures/U09.svg)

*At x = 0 the line matches the value and slope of eˣ. The dashed parabola also matches its curvature, so it stays close for longer.*

One number, $`f(a)`$, gives a flat guess. Add the slope and you get a tangent line. Add the second derivative and you get a parabola that bends the right way. Each extra derivative keeps the approximation good a little further out.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`T_n(x)`$ | "the Taylor polynomial of degree n" | the best imitation of $`f`$ near $`a`$ with $`n+1`$ terms | Brook **T**aylor |
| $`a`$ | "a" | the point around which you imitate the function | only habit |
| $`f^{(k)}`$ | "the k-th derivative of f" | differentiate $`k`$ times | the brackets say that it isn't a power |
| $`k!`$ | "k factorial" | $`1\cdot2\cdots k`$ | see 3.1 |
| $`c`$ | "c" | some unknown point in between | only habit |
| $`H`$ | "the Hessian" | a table of all second derivatives | Ludwig Otto **H**esse |
| $`f_{xy}`$ | "f x y" | the slope in direction $`x`$, and how it changes in direction $`y`$ | short for $`\dfrac{\partial^2f}{\partial y\,\partial x}`$ |
| $`\boldsymbol\delta`$ | "delta" | a small step | a Greek d, for **d**ifference |
| $`D`$ | "D" | the determinant of the $`2\times2`$ Hessian | **d**eterminant |
| $`w^*`$ | "w star" | the star marks the best point | only habit |

**Watch out:** in [Unit P2](P02_Softmax_Entropy_KL.md) $`H`$ is an entropy. In the XGBoost example below $`H`$ is a *sum* of second derivatives, one for each example. In [Unit 5](U05_Eigenvalues.md) $`D`$ was a diagonal matrix.

</details>

### 3.1 Taylor polynomial, one variable

```math
T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k=f(a)+f'(a)(x-a)+\frac{f''(a)}{2}(x-a)^2+\dots
```

> **Say it:** Build a stand-in for the function from what you know at one point: first its value, then its slope, then its bend, and so on. Each piece corrects what the earlier ones missed.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`f(a)`$ | start at the right height | a flat guess |
| $`f'(a)(x-a)`$ | lean in the right direction | slope × distance |
| $`\dfrac{f''(a)}2(x-a)^2`$ | bend the right way | matters more the further you go |
| $`(x-a)^k`$ | the distance from your base, to the power $`k`$ | tiny near $`a`$, so late terms only matter further out |
| $`k!`$ underneath | cancels the numbers that differentiating brings down | so that each derivative comes out exactly right |

</details>

<!-- live:taylor -->

<details><summary>Story: two hundred years before Taylor</summary>

Brook Taylor published his series in 1715. But in Kerala, in the south of India, the mathematician Madhava of Sangamagrama had found series for the sine, the cosine and the arctangent in the 14th century. His own writings on them are lost. We know about them because his pupils, and their pupils, kept passing them on.

They were astronomers, and they needed accurate sine tables. That is still the best reason for a Taylor series: to replace something you can't compute by additions and multiplications, which you can.

Source: [Taylor series, Wikipedia](https://en.wikipedia.org/wiki/Taylor_series).

</details>

**Where the $`k!`$ comes from.** You want a polynomial $`\sum c_k(x-a)^k`$ with the same derivatives as $`f`$ at $`a`$. Differentiate it $`k`$ times and put $`x=a`$: only one term survives, $`k!\,c_k`$. Set that equal to $`f^{(k)}(a)`$. $`\blacksquare`$

With $`a=0`$ it is called a **Maclaurin** series. Three to know:

```math
\begin{aligned}
e^x&=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots\\
\sin x&=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots\\
\ln(1+u)&=u-\frac{u^2}2+\frac{u^3}3-\cdots\qquad(|u|<1)
\end{aligned}
```

If $`f`$ is itself a polynomial of degree $`n`$, then $`T_n`$ is not an approximation: it *is* $`f`$.

### 3.2 How wrong is it?

**Taylor's theorem.** If $`f`$ has enough derivatives, there is a point $`c`$ between $`a`$ and $`x`$ with

```math
f(x)=\underbrace{\sum_{k=0}^{n-1}\frac{f^{(k)}(a)}{k!}(x-a)^k}_{\text{stop here}}+\underbrace{\frac{f^{(n)}(c)}{n!}(x-a)^n}_{\text{the error}}
```

> **Say it:** Stop the series wherever you like. The whole error then has the same form as the next term alone, only with its derivative taken at some point you don't know.

So the error looks like the **next term**, with the derivative taken at an unknown $`c`$. You can't find $`c`$, but you can bound the error using the largest value of $`|f^{(n)}|`$ on the interval.

For $`n=1`$ this is the **mean value theorem**: somewhere between $`a`$ and $`b`$ the tangent is parallel to the chord, $`f'(c)=\dfrac{f(b)-f(a)}{b-a}`$. The general proof applies Rolle's theorem $`n`$ times, once for each derivative.

### 3.3 Several variables: the Hessian

The **Hessian** collects all second partial derivatives:

```math
H=\nabla^2f=\begin{bmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{bmatrix}\qquad\text{and in general }H_{ij}=\frac{\partial^2f}{\partial x_i\partial x_j}
```

> **Say it:** The gradient tells you how steep the ground is. The Hessian tells you how the steepness changes when you walk: how the ground is curved, in every direction at once.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`f_{xx}`$ | walk in direction $`x`$: does the $`x`$-slope get steeper? | positive means cup, negative means cap |
| $`f_{xy}`$ | walk in direction $`y`$: does the $`x`$-slope change? | a twist of the ground |
| $`f_{xy}=f_{yx}`$ | the order doesn't matter | this is why the table is symmetric |

</details>

When the second derivatives are continuous, $`f_{xy}=f_{yx}`$, so $`H`$ is **symmetric**. Everything about symmetric matrices from Unit 5 applies to it.

**Second-order Taylor,** for a step $`\boldsymbol\delta`$ from $`\mathbf{a}`$:

```math
\boxed{\;f(\mathbf{a}+\boldsymbol\delta)\approx f(\mathbf{a})+\nabla f(\mathbf{a})\,\boldsymbol\delta+\tfrac12\,\boldsymbol\delta^TH(\mathbf{a})\,\boldsymbol\delta\;}
```

> **Say it:** Where you land = where you are + the slope in the direction of your step + half the curvature in that direction.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`f(\mathbf{a})`$ | the height where you stand | flat ground |
| $`\nabla f(\mathbf{a})\,\boldsymbol\delta`$ | how much your step agrees with the slope | a tilted plane |
| $`\boldsymbol\delta^TH\,\boldsymbol\delta`$ | the curvature you meet along this step | the step appears twice, because curvature grows with the *square* of the distance |
| $`\tfrac12`$ | half of it | the same 2! as in one variable |

</details>

For two variables with $`\boldsymbol\delta=(h,k)`$ the last term is $`\tfrac12(h^2f_{xx}+2hk\,f_{xy}+k^2f_{yy})`$.

<details><summary>Why (proof)</summary>

**Why.** Walk in a straight line: $`F(t)=f(\mathbf{a}+t\boldsymbol\delta)`$ is a function of one variable. The chain rule gives $`F'(0)=\nabla f\,\boldsymbol\delta`$ and $`F''(0)=\boldsymbol\delta^TH\boldsymbol\delta`$. Now use the one-variable formula at $`t=1`$. $`\blacksquare`$

</details>

### 3.4 Finding candidates

> **Say it:** On a summit and at the bottom of a valley, the ground is level in every direction.

At a maximum or minimum inside the domain, every slope is zero. So first solve

```math
\nabla f=\mathbf{0}.
```

Solutions are **critical points** (or stationary points). They are only candidates. Two other kinds of point must also be looked at: the **ends** of an interval, and points where the derivative **doesn't exist** (like 0 for $`|x|`$).

### 3.5 One variable: which kind is it?

**Second derivative test** at a point where $`f'(c)=0`$:

| $`f''(c)`$ | Shape | Point |
|---|---|---|
| $`>0`$ | cup | local minimum |
| $`<0`$ | cap | local maximum |
| $`=0`$ | unknown | **test fails**; use the first derivative test |

**First derivative test:** look at the sign of $`f'`$ on each side. $`+`$ to $`-`$ is a maximum, $`-`$ to $`+`$ is a minimum, and no change means neither.

**Local or global?** These tests only see the neighbourhood. For the global answer, compare the values at all candidates and ends, and check what happens as $`x\to\pm\infty`$.

### 3.6 Several variables: which kind is it?

At a critical point the gradient term vanishes, so

```math
f(\mathbf{a}+\boldsymbol\delta)-f(\mathbf{a})\approx\tfrac12\boldsymbol\delta^TH\boldsymbol\delta.
```

> **Say it:** On level ground only the curvature counts. If every direction curves up, you are in a valley. If every direction curves down, you are on a summit. If it depends on the direction, you are on a mountain pass.

The sign of that expression in every direction is exactly the question "is $`H`$ positive definite?" from Unit 4.

| Hessian at the critical point | Eigenvalues | Point |
|---|---|---|
| positive definite | all $`>0`$ | local **minimum** |
| negative definite | all $`<0`$ | local **maximum** |
| indefinite | some $`>0`$, some $`<0`$ | **saddle** |
| otherwise (a zero eigenvalue, the rest of one sign) | – | test fails |

**For two variables** use $`D=f_{xx}f_{yy}-f_{xy}^2=\det H`$:

- $`D>0`$ and $`f_{xx}>0`$: minimum
- $`D>0`$ and $`f_{xx}<0`$: maximum
- $`D<0`$: saddle (the eigenvalues have opposite signs, since their product is $`D`$)
- $`D=0`$: test fails

**For more variables** use the top-left corner determinants. All positive: minimum. Signs $`-,+,-,\dots`$ starting with $`-`$: maximum.

### 3.7 Newton's shortcut

> **Say it:** Pretend that the ground is a perfect bowl with the slope and curvature you feel here. Jump straight to the bottom of that bowl, and look again.

Minimise the quadratic model in 3.3 instead of $`f`$ itself. If $`H`$ is positive definite, its lowest point is at $`\boldsymbol\delta=-H^{-1}\nabla f^T`$. Repeating that step is **Newton's method**. It needs far fewer steps than gradient descent, but for a model with a million weights $`H`$ has $`10^{12}`$ entries. That is why deep learning sticks to first derivatives (U10, U11).

## 4. Worked example

Find and classify the critical points of $`f(x,y)=x^3+y^3-3xy`$. Then write the second-order approximation at the minimum.

**Step 1: gradient.** $`f_x=3x^2-3y=0`$ and $`f_y=3y^2-3x=0`$.

So $`y=x^2`$ and $`x=y^2=x^4`$. That gives $`x(x^3-1)=0`$, so $`x=0`$ or $`x=1`$. **Critical points: $`(0,0)`$ and $`(1,1)`$.**

**Step 2: Hessian.**

```math
H=\begin{bmatrix}6x&-3\\-3&6y\end{bmatrix}
```

**Step 3: classify.**

- $`(0,0)`$: $`D=0\cdot0-9=-9<0`$, so it is a **saddle**.
- $`(1,1)`$: $`D=36-9=27>0`$ and $`f_{xx}=6>0`$, so it is a **local minimum**, with $`f(1,1)=-1`$.

**Step 4: is it global?** No. Along $`y=0`$, $`f=x^3\to-\infty`$.

**Step 5: approximation at $`(1,1)`$.** The gradient is zero there, so with $`x=1+h`$, $`y=1+k`$:

```math
f\approx-1+\tfrac12\left(6h^2-6hk+6k^2\right)=-1+3h^2-3hk+3k^2
```

**Check** at $`h=0.1`$, $`k=0`$: the approximation gives $`-0.97`$. Exactly: $`1.331+1-3.3=-0.969`$ ✓

<details><summary>The same thing in NumPy</summary>

```python
import numpy as np

f = lambda p: p[0]**3 + p[1]**3 - 3 * p[0] * p[1]
H = lambda p: np.array([[6 * p[0], -3], [-3, 6 * p[1]]], float)

for p in [(0, 0), (1, 1)]:
    lam = np.linalg.eigvalsh(H(p))
    kind = "minimum" if lam.min() > 0 else "maximum" if lam.max() < 0 else "saddle" if lam.min() < 0 < lam.max() else "unclear"
    print(p, lam.tolist(), kind)
# (0, 0) [-3.0, 3.0] saddle
# (1, 1) [3.0, 9.0] minimum
print(round(f((1.1, 1)), 4))   # -0.969
```

</details>

## 5. Scenarios

### Physics: why a clock's pendulum keeps time

The potential energy of a pendulum is $`U(\theta)=mgL(1-\cos\theta)`$. That leads to an equation nobody can solve with ordinary functions. Now expand around the lowest point:

```math
\cos\theta\approx1-\frac{\theta^2}2\quad\Longrightarrow\quad U\approx\tfrac12mgL\,\theta^2
```

This is the energy of a spring. So for small swings the pendulum is a simple oscillator with a period of $`2\pi\sqrt{L/g}`$, whatever the size of the swing. The next term tells you when that stops being true (problem 4).

<details><summary>Story: the clock that needed small swings</summary>

Christiaan Huygens built the first pendulum clock at the end of 1656, and pendulum clocks were the best timekeepers in the world for almost three hundred years. The idea rested on something Galileo had noticed: a pendulum takes the same time for large and small swings. In 1673 Huygens showed that this isn't quite true. Wide swings take longer, so a clock with wide swings runs unevenly. Good clocks therefore use narrow ones.

In the language of this unit: near the bottom, the second-order term is all there is. Swing too wide, and the next Taylor term starts to spoil your clock.

Source: [Pendulum clock, Wikipedia](https://en.wikipedia.org/wiki/Pendulum_clock).

</details>

**The same trick works everywhere.** Near a minimum, *every* smooth energy looks like a parabola, $`U\approx U_0+\tfrac12U''x^2`$. So atoms in a crystal, bridges and molecules all vibrate like springs, with stiffness $`k=U''`$.

**Stability is the second derivative test.** A ball at the bottom of a valley ($`U''>0`$) rolls back when pushed. On a hilltop ($`U''<0`$) it rolls away. On a mountain pass, which is a saddle, it depends on the direction.

### AI/ML: what XGBoost does in each leaf

Boosting adds small trees that correct the current predictions. For each training example it needs two numbers: the slope $`g`$ and the curvature $`h`$ of the loss at the current prediction. If all examples in a leaf are moved by the same amount $`w`$, then

```math
\text{loss}(w)\approx\text{const}+G\,w+\tfrac12(H+\lambda)\,w^2,\qquad G=\sum g,\quad H=\sum h
```

($`\lambda`$ is a penalty on large values.) This is a parabola, so the best $`w`$ is at its lowest point:

```math
w^*=-\frac G{H+\lambda}
```

*Example:* three positive examples, all with prediction 0 and logistic loss. Each has $`g=-0.5`$ and $`h=0.25`$. With $`\lambda=1`$: $`w^*=\dfrac{1.5}{0.75+1}\approx0.86`$. The leaf pushes the score up. This is one Newton step (3.7) in each leaf.

### AI/ML: saddles in deep networks

At a critical point of a function with $`n`$ inputs, the Hessian has $`n`$ eigenvalues. A minimum needs *all* of them to be positive. If each sign were a coin toss, the chance would be $`1/2^n`$: for $`n=20`$, less than one in a million. Real networks aren't coin tosses, but the direction is right: in high dimensions, flat spots are usually saddles and not bad local minima. Noise from mini-batches helps to leave them ([Unit 11](U11_Optimisers.md)).

### Where this comes back

- **Gradient descent** ([Unit 10](U10_Gradient_Descent_Convexity.md)) uses the first-order model. The largest eigenvalue of $`H`$ tells you how big a step is safe.
- **Convexity** ([Unit 10](U10_Gradient_Descent_Convexity.md)): if $`H`$ is positive semi-definite *everywhere*, every local minimum is global.

## 6. Mistakes to avoid

1. Forgetting the $`\tfrac12`$ in front of $`\boldsymbol\delta^TH\boldsymbol\delta`$, or the 2 in $`2hk\,f_{xy}`$.
2. Leaving $`x`$ and $`y`$ in the derivatives. Put in the numbers of the expansion point.
3. Writing the polynomial in $`x`$ when it should be in $`(x-a)`$.
4. Saying "$`f''=0`$, so it's an inflection point". $`x^4`$ has $`f''(0)=0`$ and a minimum there.
5. Using the second derivative test at the **end** of an interval. Ends need a direct comparison of values.
6. Calling a local maximum "the maximum" without checking the rest of the domain.
7. Deciding from $`f_{xx}>0`$ and $`f_{yy}>0`$ alone. $`x^2+y^2-4xy`$ has both positive and is a saddle.
8. Skipping Taylor questions because they look long. The method never changes: value, gradient, Hessian, put in the point.

## 7. Formula card

| | |
|---|---|
| Taylor, one variable | $`\sum\dfrac{f^{(k)}(a)}{k!}(x-a)^k`$ |
| Error | next term, with the derivative at some $`c`$ in between |
| Second order, many variables | $`f(\mathbf{a})+\nabla f\,\boldsymbol\delta+\tfrac12\boldsymbol\delta^TH\boldsymbol\delta`$ |
| Hessian | $`H_{ij}=\partial^2f/\partial x_i\partial x_j`$, symmetric |
| Candidates | $`\nabla f=\mathbf{0}`$, ends, points with no derivative |
| One variable | $`f''>0`$ min, $`f''<0`$ max, $`f''=0`$ test fails |
| Two variables | $`D=f_{xx}f_{yy}-f_{xy}^2`$: $`D>0`$ look at $`f_{xx}`$; $`D<0`$ saddle; $`D=0`$ fails |
| Any number | all $`\lambda>0`$ min, all $`\lambda<0`$ max, mixed signs saddle |
| Newton step | $`-H^{-1}\nabla f^T`$ |

**Blank-page test.** Without looking, write: where $`k!`$ comes from; Taylor's theorem with its error term; the second-order formula with $`H`$ and why it follows from one variable; the table of four cases; a function where the second derivative test fails.

## 8. Practice

Work on paper, then open the [solutions](U09_Taylor_Hessian_Solutions.md).

### Easy
1. **A ball thrown upwards (physics).** Its height is $`h(t)=20t-5t^2`$ metres. Find the critical point, its kind, and what it means.
2. Find and classify the critical points of $`f(x)=x^4-8x^2+5`$. Is there a global minimum? A global maximum?
3. For $`f(x)=\sqrt{1+x}`$ find $`T_2`$ at 0, use it to estimate $`\sqrt{1.1}`$, and bound the error.

### Medium
4. **How small is a small swing? (physics)** The pendulum formula uses $`\sin\theta\approx\theta`$. (a) Use the next Taylor term to show that the relative error is about $`\theta^2/6`$. (b) Find this estimate and the exact relative error (compared with $`\sin\theta`$) for 10° and 30°.
5. Find and classify the critical points of $`f(x,y,z)=x^2+2y^2+z^2-2xy+4x-6z`$.
6. At the origin, each of these has a zero gradient and a zero Hessian: (a) $`x^4+y^4`$ (b) $`-x^4-y^4`$ (c) $`x^3+y^3`$. What kind of point is the origin in each case, and what is the lesson?

### Challenge
7. **Logistic loss (AI).** $`L(w)=\ln(1+e^{-w})`$. (a) Find its second-order Taylor polynomial at 0. (b) Use it to estimate $`L(0.5)`$, and compare with the exact value. (c) What is one Newton step from $`w=0`$? Why shouldn't you trust it blindly here?
8. **A toy loss landscape (AI).** $`f(x,y)=(x^2-1)^2+(y^2-1)^2`$. (a) Find all nine critical points and classify them. (b) The same function with $`n`$ variables: how many critical points, and how many of them are minima? What share is that for $`n=10`$?
9. **A double well (physics).** A particle of mass 1 has the potential energy $`U(x)=\tfrac14x^4-\tfrac12x^2`$. (a) Find the equilibrium points and say which are stable. (b) Find the angular frequency of small oscillations around a stable one. (c) How much energy does the particle need to get from one well to the other?
10. Let $`f(\mathbf{x})=\tfrac12\mathbf{x}^TQ\mathbf{x}`$ with $`Q`$ symmetric, and let $`g`$ be its linear approximation at $`\mathbf{x}_0`$. Show that $`f(\mathbf{x})-g(\mathbf{x})=\tfrac12(\mathbf{x}-\mathbf{x}_0)^TQ(\mathbf{x}-\mathbf{x}_0)`$. Conclude that $`f`$ lies above all its tangent planes exactly when $`Q`$ is positive semi-definite.

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 5.7 and 5.8 (higher derivatives, Taylor series in several variables).
- **Thomas & Finney, *Calculus and Analytic Geometry*:** Taylor's theorem with remainder, and maxima and minima in one and two variables.
- **Kreyszig, *Advanced Engineering Mathematics*:** power series and oscillations.
- **Chen & Guestrin (2016), "XGBoost: A Scalable Tree Boosting System".**
