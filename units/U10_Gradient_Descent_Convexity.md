# Unit 10: Gradient descent and convexity

**You need first:** gradients from [Unit 8](U08_Gradients_Backprop.md), the Hessian from [Unit 9](U09_Taylor_Hessian.md), eigenvalues from [Unit 5](U05_Eigenvalues.md).
**After this unit you can:** run gradient descent by hand, find the best step size, say when a step is too large, and prove that a function is convex.
**Time:** about 3 hours with the practice.

## 1. Why this exists

Unit 9 found minima by solving $`\nabla f=\mathbf{0}`$. For most machine-learning losses nobody can solve that equation. **Gradient descent** gets there by walking: look at the slope, take a step downhill, repeat.

Two questions follow at once. *How big should the step be?* And *when I stop, is this really the lowest point?* The second has a clean answer for one special family of functions: the **convex** ones.

## 2. The idea: walking down a valley

![Elliptical contours with a zigzag path of gradient descent steps towards the centre](../figures/U10.svg)

*Gradient descent on ½(x² + 4y²), using the best possible step each time. Every step crosses the contours at a right angle, so on a stretched bowl the path zigzags.*

The steepest direction *here* is not the direction *to the minimum*, unless the bowl is perfectly round. In the picture every step is as good as a steepest-descent step can be, and each still only shrinks the distance by a factor of 0.6. The more stretched the bowl, the worse it gets.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`\mathbf{x}_k`$ | "x k" | where you are after $`k`$ steps | the small number counts the steps, it isn't an entry |
| $`\alpha`$ | "alpha" | the learning rate: how far you go for a given slope | only habit; many books write $`\eta`$ ("eta") |
| $`\mathbf{g}`$ | "g" | the gradient at the current point, as a column | **g**radient |
| $`\lambda_{\max},\;\lambda_{\min}`$ | "the largest, the smallest eigenvalue" | the steepest and the flattest curvature of the bowl | $`\lambda`$ as in [Unit 5](U05_Eigenvalues.md) |
| $`\kappa`$ | "kappa" | how stretched the bowl is | a Greek k; the usual letter for a **c**ondition number |
| $`H(\alpha)`$ | "H of alpha" | the height of $`f`$ along the downhill line | only habit |
| $`\theta`$ | "theta" | a number between 0 and 1 that slides along a segment | Greek, to keep it apart from the points |
| $`\leftarrow`$ | "becomes" | replace the old value by the new one | as in a computer program |
| $`\dot{\mathbf{x}}`$ | "x dot" | speed: how fast $`\mathbf{x}`$ changes in time | Newton's dot for changes in time |

**Watch out:** $`H(\alpha)`$ is an ordinary function here. $`H`$ without brackets, in the table of 3.5, is the Hessian matrix of [Unit 9](U09_Taylor_Hessian.md).

</details>

### 3.1 The update

```math
\boxed{\;\mathbf{x}_{k+1}=\mathbf{x}_k-\alpha_k\,\nabla f(\mathbf{x}_k)^T\;}
```

> **Say it:** Feel which way is uphill, take a step the other way, and repeat. Steep ground gives long steps, flat ground short ones.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{x}_k`$ | where you are now | every step starts from here |
| $`\nabla f(\mathbf{x}_k)`$ | the direction that climbs fastest from here | it must be computed again after every step |
| the minus sign | go the other way | we want to go down |
| $`\alpha_k`$ | how far to trust this slope | it is only correct close to where you stand |

</details>

<!-- live:descent -->

<details><summary>Story: a method for finding orbits</summary>

Gradient descent is about a hundred years older than the electronic computer. Augustin-Louis Cauchy described it in October 1847, in a note of three pages. He wanted to find the orbit of a heavenly body from its equations, with six unknowns. Eliminating the unknowns one by one led to hopeless formulas. So he turned the problem around: make one quantity that is zero only at the solution, and let it decrease step by step.

He didn't give a real proof that it always works, and only said that the values would get smaller and smaller. Today the same loop runs with billions of unknowns instead of six.

Source: [Lemaréchal (2012), *Cauchy and the Gradient Method*](https://ems.press/content/book-chapter-files/27368?nt=1).

</details>

$`\alpha>0`$ is the **step size** or **learning rate**. (Other common letters are $`\eta`$ and $`\gamma`$.) It works because, by first-order Taylor, $`f(\mathbf{x}-\alpha\nabla f^T)\approx f(\mathbf{x})-\alpha\Vert \nabla f\Vert ^2`$, which is lower as long as $`\alpha`$ is small enough for the approximation to hold.

### 3.2 How large is too large?

Take the simplest curve, $`f(x)=\tfrac12\lambda x^2`$ with $`\lambda>0`$. Then $`x_{k+1}=x_k-\alpha\lambda x_k=(1-\alpha\lambda)x_k`$. Every step multiplies $`x`$ by the same number:

| $`\alpha\lambda`$ | Factor $`1-\alpha\lambda`$ | What you see |
|---|---|---|
| between 0 and 1 | between 0 and 1 | slides in smoothly |
| exactly 1 | 0 | lands in one step |
| between 1 and 2 | between $`-1`$ and 0 | jumps from side to side, but gets there |
| more than 2 | below $`-1`$ | **diverges** |

> **Say it:** Each step multiplies your distance from the goal by the same number. If that number is between −1 and 1, you arrive. If it is outside, you are thrown further away every time.

For $`f=\tfrac12\mathbf{x}^TA\mathbf{x}+\mathbf{b}^T\mathbf{x}`$ with $`A`$ symmetric positive definite, the same thing happens separately along each eigenvector of $`A`$. So the **largest** eigenvalue sets the limit:

```math
\text{converges exactly when}\quad0<\alpha<\frac2{\lambda_{\max}}
```

while the **smallest** eigenvalue decides how slow it is. Their ratio $`\kappa=\lambda_{\max}/\lambda_{\min}`$ is the **condition number**. Large $`\kappa`$ means a stretched bowl and a slow zigzag.

> **Say it:** The steepest direction decides how bold you may be. The flattest direction decides how long you have to wait.

**Feature scaling** attacks exactly this. If one feature runs from 0 to 100 and another from 0 to 1, the bowl is badly stretched. Subtract the mean and divide by the standard deviation, and it becomes rounder.

### 3.3 The best step: exact line search

Along the downhill direction, $`f`$ is a function of $`\alpha`$ alone. Minimise it:

```math
H(\alpha)=f(\mathbf{x}-\alpha\mathbf{g}),\qquad\mathbf{g}=\nabla f(\mathbf{x})^T,\qquad\text{solve }H'(\alpha)=0
```

For the quadratic above this gives

```math
\alpha=\frac{\mathbf{g}^T\mathbf{g}}{\mathbf{g}^TA\mathbf{g}}
```

> **Say it:** The best step is slope divided by curvature: go far where the ground hardly bends, and carefully where it bends sharply.

**Why.** $`H'(\alpha)=-\nabla f(\mathbf{x}-\alpha\mathbf{g})\,\mathbf{g}=-(\mathbf{g}-\alpha A\mathbf{g})^T\mathbf{g}`$. Set it to 0. $`\blacksquare`$

It also says that the **new gradient is perpendicular to the old one**. That is the right-angled zigzag in the picture.

When $`H'(\alpha)=0`$ can't be solved by hand, search numerically on $`[0,\alpha_{\max}]`$, assuming $`H`$ goes down and then up (it is *unimodal*):
- **Binary search:** test whether $`H`$ is rising or falling at the midpoint, and keep the half that contains the minimum.
- **Golden-section search:** compare $`H`$ at two inside points and drop the end piece next to the worse one. With the points placed at the golden ratio, only one new value is needed per round.

### 3.4 Shrinking steps

Large steps cover ground early; small steps settle down late. Two common schedules:

```math
\text{exponential: }\alpha_t=\alpha_0e^{-kt},\qquad\text{inverse: }\alpha_t=\frac{\alpha_0}{1+kt}
```

### 3.5 Convex sets and functions

A set $`C`$ is **convex** if the segment between any two of its points stays inside it: $`\theta\mathbf{x}+(1-\theta)\mathbf{y}\in C`$ for $`0\le\theta\le1`$.

A function on a convex set is **convex** if its graph never rises above its chords. There are three ways to say this, and you may use whichever is easiest:

| Test | Condition | Needs |
|---|---|---|
| Chord | $`f(\theta\mathbf{x}+(1-\theta)\mathbf{y})\le\theta f(\mathbf{x})+(1-\theta)f(\mathbf{y})`$ | nothing |
| Tangent | $`f(\mathbf{y})\ge f(\mathbf{x})+\nabla f(\mathbf{x})(\mathbf{y}-\mathbf{x})`$ for all $`\mathbf{x},\mathbf{y}`$ | one derivative |
| Curvature | $`f''\ge0`$ everywhere, or $`H`$ positive semi-definite everywhere | two derivatives |

> **Say it:** A function is convex if a string pulled tight between two points of its graph never dips below the graph. Or: lay a ruler against it anywhere, and the whole graph stays above the ruler. Or: it never bends downwards.

For a formula you can differentiate twice, use the **curvature** test. For norms and abstract proofs, use the **chord** test. $`f`$ is **concave** if $`-f`$ is convex.

**Why everyone wants convexity: a point with $`\nabla f=\mathbf{0}`$ is a global minimum.** Put $`\nabla f(\mathbf{x})=\mathbf{0}`$ into the tangent test: $`f(\mathbf{y})\ge f(\mathbf{x})`$ for every $`\mathbf{y}`$. $`\blacksquare`$

**Building blocks that keep convexity:** adding convex functions; multiplying by a number $`\ge0`$; taking the maximum of several; and replacing $`\mathbf{x}`$ by $`A\mathbf{x}+\mathbf{b}`$.

### 3.6 What can go wrong without it

- **Several minima.** $`F(x)=x^4-4x^2+x`$ has its global minimum at $`-1.47`$ (value $`-5.44`$) and another local one at $`1.35`$ (value $`-2.62`$), with a hill at $`0.13`$ in between. With small steps, where you start decides where you end.
- **Flat regions.** The step is proportional to the gradient, so where the gradient is nearly 0, progress nearly stops.
- **Cliffs.** A sudden steep part gives one enormous step.
- **Saddles.** The gradient is 0, but it isn't a minimum.

These are the reasons for the improved methods in Unit 11.

## 4. Worked example

Take one step of gradient descent with the best step size on $`f(x,y)=\tfrac12(x^2+4y^2)`$, from $`(4,1)`$. This is the first arrow in the picture.

**Step 1: gradient.** $`\mathbf{g}=(x,4y)=(4,4)`$.

**Step 2: $`f`$ along the line.**

```math
H(\alpha)=f(4-4\alpha,\,1-4\alpha)=\tfrac12\left[(4-4\alpha)^2+4(1-4\alpha)^2\right]
```

**Step 3: minimise.** $`H'(\alpha)=-4(4-4\alpha)-16(1-4\alpha)=-32+80\alpha=0`$, so $`\alpha=0.4`$.

**Step 4: move.**

```math
\mathbf{x}_1=(4-1.6,\;1-1.6)=(2.4,\,-0.6)
```

$`f`$ drops from 10 to $`\tfrac12(5.76+1.44)=3.6`$.

**Check with the formula.** $`A=\mathop{\mathrm{diag}}(1,4)`$: $`\dfrac{\mathbf{g}^T\mathbf{g}}{\mathbf{g}^TA\mathbf{g}}=\dfrac{32}{16+64}=0.4`$ ✓

**Check the right angle.** The new gradient is $`(2.4,-2.4)`$, and $`4\cdot2.4-4\cdot2.4=0`$ ✓

**What a fixed step would do:** $`\lambda_{\max}=4`$, so any fixed $`\alpha\ge\tfrac12`$ fails to converge.

<details><summary>The same thing in NumPy</summary>

```python
import numpy as np

A = np.diag([1., 4.])                       # f = 1/2 x^T A x
f = lambda x: 0.5 * x @ A @ x

x = np.array([4., 1.])
for k in range(3):                          # best step each time
    g = A @ x
    x = x - (g @ g) / (g @ A @ g) * g
    print(k + 1, np.round(x, 4).tolist(), round(f(x), 4))
# 1 [2.4, -0.6] 3.6
# 2 [1.44, 0.36] 1.296
# 3 [0.864, -0.216] 0.4666

for a in (0.1, 0.48, 0.52):                 # fixed steps, limit is 1/2
    x = np.array([4., 1.])
    for _ in range(50): x = x - a * A @ x
    print(a, f"{f(x):.1e}")                 # small, small, huge
```

</details>

## 5. Scenarios

### Physics: a ball in thick oil

Drop a steel ball into a bowl filled with thick machine oil. Friction is so strong that inertia plays no part, and the speed is simply proportional to the force: $`\gamma\,\dot{\mathbf{x}}=-\nabla U`$. To simulate it, take small time steps $`\Delta t`$:

```math
\mathbf{x}_{k+1}=\mathbf{x}_k-\frac{\Delta t}{\gamma}\,\nabla U(\mathbf{x}_k)
```

That *is* gradient descent, with learning rate $`\alpha=\Delta t/\gamma`$. So everything in this unit has a physical meaning:

- **Too large a learning rate** is too large a time step. The ball jumps across the bowl, lands higher on the other side, and the simulation "explodes". Game programmers know this from stiff springs.
- **The stiffest direction sets the limit.** With $`U=\tfrac12\lambda x^2`$, the limit is $`\alpha<2/\lambda`$.
- **The softest direction sets the waiting time.** The ball creeps along it as $`e^{-\lambda t/\gamma}`$, like a processor cooling down ([Unit 7](U07_Limits_Derivatives.md)).

### AI/ML: one step of logistic regression

The model says $`p=\sigma(\mathbf{w}^T\mathbf{x})`$ for the chance of class 1. For one example the gradient is $`(p-y)\,\mathbf{x}`$: the error times the input.

Start with $`\mathbf{w}=(0,0)`$, and take an example $`\mathbf{x}=(1,2)`$ of class $`y=1`$ with $`\alpha=1`$:

```math
p=\sigma(0)=0.5,\qquad\mathbf{w}\leftarrow(0,0)-1\cdot(0.5-1)(1,2)=(0.5,\,1)
```

Now $`\mathbf{w}^T\mathbf{x}=2.5`$ and $`p=0.92`$. One step turned "no idea" into "quite sure". The loss is convex (problem 10), so no starting point can trap you.

### AI/ML: why you must scale your features

A house has 1 to 5 rooms and 500 to 3000 square feet. For a linear model with squared loss, the curvature in each direction grows with the *square* of the feature's size. Sizes of about 3 and 2000 give a condition number of roughly $`(2000/3)^2\approx440\,000`$. Gradient descent then needs hundreds of thousands of steps. Subtract the mean and divide by the standard deviation, and it needs a few dozen. **Layer normalisation** in transformers does something similar inside the network, at every layer.

### Where this comes back

- **Optimisers** ([Unit 11](U11_Optimisers.md)) repair the weaknesses listed in 3.6.
- **Duality** ([Unit 12](U12_Constrained_Optimisation.md)) and the **SVM** ([Unit 14](U14_SVM_Kernels.md)) depend on convexity.

## 6. Mistakes to avoid

1. **Testing convexity with the wrong derivative.** The sign of the slope $`f'`$ says nothing about convexity. You need $`f''\ge0`$ on the whole interval.
2. **Solving $`f''=0`$ when you need $`f'=0`$.** Critical points come from the first derivative. If you run into the logarithm of a negative number, stop and check which equation you are solving.
3. **Losing a factor in the first iteration.** Every later value carries the error. Recompute $`f'(x_0)`$ once before you go on.
4. Adding the gradient instead of subtracting it.
5. Using the old value of one variable and the new value of another in the same step. Update all together.
6. Saying "convex" after checking two points. Two points can only disprove it.
7. Confusing a convex *set* with a convex *function*.

## 7. Formula card

| | |
|---|---|
| Update | $`\mathbf{x}\leftarrow\mathbf{x}-\alpha\nabla f^T`$ |
| Safe step (quadratic) | $`0<\alpha<2/\lambda_{\max}`$ |
| Condition number | $`\lambda_{\max}/\lambda_{\min}`$; large means slow |
| Best step | minimise $`f(\mathbf{x}-\alpha\mathbf{g})`$ over $`\alpha`$; quadratic: $`\mathbf{g}^T\mathbf{g}/\mathbf{g}^TA\mathbf{g}`$ |
| Decay | $`\alpha_0e^{-kt}`$ or $`\alpha_0/(1+kt)`$ |
| Convex: chord | $`f(\theta\mathbf{x}+(1-\theta)\mathbf{y})\le\theta f(\mathbf{x})+(1-\theta)f(\mathbf{y})`$ |
| Convex: tangent | $`f(\mathbf{y})\ge f(\mathbf{x})+\nabla f(\mathbf{x})(\mathbf{y}-\mathbf{x})`$ |
| Convex: curvature | $`f''\ge0`$, or $`H`$ positive semi-definite, everywhere |
| Why it matters | $`\nabla f=\mathbf{0}`$ is then a global minimum |

**Blank-page test.** Without looking, write: the table of $`1-\alpha\lambda`$; why $`\lambda_{\max}`$ sets the limit; the derivation of the best step; the three convexity tests; why a stationary point of a convex function is a global minimum.

## 8. Practice

Work on paper, then open the [solutions](U10_Gradient_Descent_Convexity_Solutions.md).

### Easy
1. Which are convex? (a) $`x^2`$ (b) $`x^3`$ on $`\mathbb{R}`$ (c) $`e^x`$ (d) $`-\ln x`$ for $`x>0`$ (e) $`|x|`$
2. Training starts with $`\alpha_0=0.1`$. Find the learning rate after 10 epochs for (i) exponential decay with $`k=0.1`$, (ii) inverse decay with $`k=0.1`$ and (iii) the *cosine schedule* $`\alpha_t=\tfrac12\alpha_0\left(1+\cos\tfrac{\pi t}T\right)`$ with $`T=20`$. Which one reaches exactly 0 at the end?
3. For $`f=\tfrac12\mathbf{x}^TA\mathbf{x}+\mathbf{b}^T\mathbf{x}`$ with $`A=\begin{bmatrix}3&1\\1&3\end{bmatrix}`$ and $`\mathbf{b}=\begin{bmatrix}-5\\-7\end{bmatrix}`$: (a) take one step from $`(0,0)`$ with $`\alpha=0.2`$; (b) find the exact minimum; (c) find the largest safe fixed step.

### Medium
4. $`f(x)=(x^2-1)^2`$ has a minimum at 1. Start at $`x_0=0.5`$ and find $`x_1,x_2,x_3`$ for (a) $`\alpha=0.4`$ and (b) $`\alpha=0.2`$. Explain the difference with $`f''(1)`$.
5. **The worst zigzag.** Take $`f=\tfrac12(x^2+\kappa y^2)`$ with $`\kappa>1`$ and start at $`(\kappa,1)`$. (a) Show that the best step is $`\alpha=\tfrac2{1+\kappa}`$. (b) Show that one step shrinks both coordinates by the factor $`\tfrac{\kappa-1}{\kappa+1}`$, with a change of sign in $`y`$. (c) About how many steps do you need to get 1000 times closer for $`\kappa=4`$ and for $`\kappa=100`$?

### Challenge
6. $`f(x)=e^x+x^2-4x`$. (a) Is it convex on $`\mathbb{R}`$? (b) Find and classify the critical points. (c) Do five iterations from $`x_0=0`$ with $`\alpha=0.1`$, recording $`x_k`$ and $`f(x_k)`$.
7. **Basins (physics and AI).** $`f(x)=x^3-3x`$. (a) Find and classify the critical points. (b) From which starting points does gradient descent with tiny steps reach the minimum? (c) Start at $`x_0=3`$. What happens in the first step with $`\alpha=0.1`$, and with $`\alpha=0.2`$?
8. **Sharp and flat (AI).** At a minimum of the loss, the Hessian is $`H=\begin{bmatrix}5&2\\2&2\end{bmatrix}`$. (a) You disturb the weights by a step of length 0.1. What are the largest and the smallest possible increase of the loss, and in which directions? (b) What is the largest learning rate with which gradient descent still converges here? (c) Why might a "flat" minimum be better for new data?
9. (i) Prove that every norm is a convex function. (ii) $`g`$ is convex. Prove that $`h(\mathbf{x})=g(A\mathbf{x}+\mathbf{b})`$ is convex. (iii) Conclude that the lasso loss $`\Vert X\mathbf{w}-\mathbf{y}\Vert ^2+\lambda\Vert \mathbf{w}\Vert _1`$ is convex for $`\lambda\ge0`$.
10. **Logistic regression has no traps (AI).** For one example with label $`y=\pm1`$ the loss is $`\ell(\mathbf{w})=\ln(1+e^{-y\,\mathbf{w}^T\mathbf{x}})`$. Find its Hessian and show that the loss over any number of examples is convex.

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 7.1 (gradient descent) and 7.3 (convex optimisation).
- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** learning rates, line search, feature scaling and difficult loss surfaces.
- **Kreyszig, *Advanced Engineering Mathematics*:** the method of steepest descent.
