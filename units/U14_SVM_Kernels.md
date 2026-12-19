# Unit 14: Support vector machines and kernels

**You need first:** distance to a plane from [Unit 4](U04_Norms_Orthogonality.md), positive semidefinite matrices from [Unit 5](U05_Eigenvalues.md), KKT and duality from [Unit 12](U12_Constrained_Optimisation.md).
**After this unit you can:** write the SVM primal and dual for given points, solve small ones by hand, explain slack and $`C`$, and build the feature map of a kernel.
**Time:** about 4 hours with the practice. Split it: sections 3.1–3.5 and the worked example on day 1, the rest on day 2.

## 1. Why this exists

If two classes can be separated by a line, they can usually be separated by infinitely many. Which one should you trust on new points? The SVM picks the line that stays as far as possible from both classes.

Turning that sentence into an answer uses norms, gradients, convexity, Lagrange multipliers and the dual. And the dual has a bonus: it contains only dot products, which opens the door to curved boundaries.

## 2. The idea: the widest street

![Left: two classes separated by the widest street. Right: the hinge loss](../figures/U14.svg)

*Left: the boundary (blue) is the centre line of the widest street between the classes, and the orange line is its width. Only the circled points hold the street in place. Right: the price of a point in the soft version. It is zero once the point is clear of the street.*

The points touching the edge of the street are the **support vectors**. Move any other point a little and nothing changes.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`y_i`$ | "y i" | the label of point $`i`$, $`+1`$ or $`-1`$ | the usual letter for what you want to predict |
| $`\mathbf{w}`$ | "w" | an arrow that points straight across the street | **w**eights |
| $`b`$ | "b" | moves the boundary away from the origin | **b**ias |
| $`f(\mathbf{x})`$ | "f of x" | the score of a point: its sign is the prediction | **f**unction |
| $`r`$ | "r" | the distance to the boundary | only habit |
| $`\alpha_i`$ | "alpha i" | how hard point $`i`$ pushes on the street; 0 for most points | only habit; it is a multiplier like $`\lambda`$ in [Unit 12](U12_Constrained_Optimisation.md) |
| $`\xi_i`$ | "xi" (say "ksee" or "zai") | by how much point $`i`$ breaks the rule | only habit |
| $`C`$ | "C" | the price of breaking the rule | **c**ost |
| $`\boldsymbol\phi`$ | "phi" | a map into a space with more dimensions | a Greek ph, as in **f**eature map |
| $`K`$ | "K" | the kernel: a similarity of two points | **k**ernel |
| $`\gamma`$ | "gamma" | how quickly similarity fades with distance | only habit |

**Watch out:** $`\alpha`$ was the learning rate in [Unit 10](U10_Gradient_Descent_Convexity.md). In the attention formula, $`K`$ is a table of *keys*, not a kernel.

</details>

Labels are $`y_i=+1`$ or $`-1`$. The classifier is $`f(\mathbf{x})=\mathbf{w}^T\mathbf{x}+b`$, and it predicts the sign of $`f`$.

### 3.1 Distance to the boundary

$`\mathbf{w}`$ is perpendicular to the boundary: if $`\mathbf{x}_a,\mathbf{x}_b`$ are both on it, then $`\mathbf{w}^T(\mathbf{x}_a-\mathbf{x}_b)=0`$.

To reach the boundary from $`\mathbf{x}`$, walk a distance $`r`$ along the unit vector $`-\mathbf{w}/\Vert \mathbf{w}\Vert `$. You arrive when $`\mathbf{w}^T\mathbf{x}-r\Vert \mathbf{w}\Vert +b=0`$, so

```math
\boxed{r=\frac{\mathbf{w}^T\mathbf{x}+b}{\Vert \mathbf{w}\Vert }}
```

> **Say it:** Your distance from the boundary is your score, measured in units of how fast the score changes when you walk.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{w}^T\mathbf{x}+b`$ | the score at your place | 0 on the boundary, positive on one side, negative on the other |
| $`\Vert\mathbf{w}\Vert`$ | how much the score changes for each step straight across | turns a score into a distance |

</details>

The sign says which side you are on. $`y_if(\mathbf{x}_i)>0`$ means that the point is classified correctly.

### 3.2 The primal problem

$`(\mathbf{w},b)`$ and $`(5\mathbf{w},5b)`$ describe the same line. Use that freedom to fix the scale: let the **closest** points have $`y_if(\mathbf{x}_i)=1`$. The edges of the street are then $`f=+1`$ and $`f=-1`$. Each is $`\tfrac1{\Vert \mathbf{w}\Vert }`$ from the boundary, so

```math
\text{margin width}=\frac2{\Vert \mathbf{w}\Vert }
```

Making this large is the same as making $`\tfrac12\Vert \mathbf{w}\Vert ^2`$ small:

```math
\boxed{\min_{\mathbf{w},b}\tfrac12\Vert \mathbf{w}\Vert ^2\quad\text{subject to}\quad1-y_i(\mathbf{w}^T\mathbf{x}_i+b)\le0\;\text{ for every }i}
```

> **Say it:** Make the street as wide as you can, while every point stays on its own side and off the road.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\tfrac12\Vert\mathbf{w}\Vert^2`$ | small $`\mathbf{w}`$ means a wide street | the width is $`2/\Vert\mathbf{w}\Vert`$; square and half only make the calculus neat |
| $`y_i(\mathbf{w}^T\mathbf{x}_i+b)`$ | the score, counted as positive if the point is on its correct side | one formula for both classes, thanks to the labels ±1 |
| $`1-\cdots\le0`$ | this must be at least 1 | "correct" isn't enough: the point has to be clear of the street |

</details>

<details><summary>Story: thirty years until it worked</summary>

Vladimir Vapnik published the widest-street idea in the Soviet Union in 1963. But it could only draw straight lines, and it stayed a speciality. In the early 1990s he shared an office at AT&T Bell Laboratories with Isabelle Guyon, and the two worked on competing methods. Out of their heated discussions, and with their colleague Bernhard Boser, came the missing step: replace every dot product by a kernel. The result was published in 1992 and soon did very well at reading handwritten digits.

Two good ideas, the street and the kernel, had been known separately since the 1960s. It took an argument across a desk to put them together.

Sources: [Guyon's own account, KDnuggets](https://www.kdnuggets.com/?p=51814); [Support vector machine, Wikipedia](https://en.wikipedia.org/wiki/Support_vector_machine).

</details>

The objective is convex and the rules are linear. So if the data can be separated, strong duality holds (Unit 12).

### 3.3 The dual problem

One multiplier $`\alpha_i\ge0`$ for each point:

```math
\mathcal L=\tfrac12\Vert \mathbf{w}\Vert ^2+\sum_i\alpha_i\left[1-y_i(\mathbf{w}^T\mathbf{x}_i+b)\right]
```

```math
\frac{\partial\mathcal L}{\partial\mathbf{w}}=\mathbf{0}\;\Rightarrow\;\boxed{\mathbf{w}=\sum_i\alpha_iy_i\mathbf{x}_i}\qquad\qquad\frac{\partial\mathcal L}{\partial b}=0\;\Rightarrow\;\boxed{\sum_i\alpha_iy_i=0}
```

> **Say it:** Left: the direction of the street is a weighted mix of the data points themselves. Right: the two sides push equally hard.

Put these back. The $`b`$ term disappears, and $`\sum_i\alpha_iy_i\mathbf{w}^T\mathbf{x}_i=\mathbf{w}^T\mathbf{w}`$:

```math
\mathcal L=\tfrac12\Vert \mathbf{w}\Vert ^2+\sum_i\alpha_i-\Vert \mathbf{w}\Vert ^2=\sum_i\alpha_i-\tfrac12\Vert \mathbf{w}\Vert ^2
```

```math
\boxed{\max_{\boldsymbol\alpha}\;\sum_i\alpha_i-\tfrac12\sum_i\sum_j\alpha_i\alpha_jy_iy_j\,\mathbf{x}_i^T\mathbf{x}_j\quad\text{s.t.}\quad\alpha_i\ge0,\;\;\sum_i\alpha_iy_i=0}
```

> **Say it:** Give every point a weight. Points earn something for having weight, but pairs that are similar and on the same side cost something, because they say the same thing twice.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\sum_i\alpha_i`$ | reward for using points | without it, all weights would be 0 |
| $`\mathbf{x}_i^T\mathbf{x}_j`$ | how similar two points are | the data appears *only* here: the door for kernels |
| $`y_iy_j`$ | $`+1`$ for the same class, $`-1`$ for different classes | similar points of *different* classes are the interesting ones |
| $`\alpha_i\ge0`$ | points can push, but never pull | a price is never negative |
| $`\sum_i\alpha_iy_i=0`$ | both sides push equally | otherwise the street would move away |

</details>

### 3.4 Support vectors

> **Say it:** A point has influence only if the street touches it.

Complementary slackness says $`\alpha_i\left[1-y_if(\mathbf{x}_i)\right]=0`$. So for every point:

- either $`\alpha_i=0`$, and the point plays no part in $`\mathbf{w}`$,
- or $`y_if(\mathbf{x}_i)=1`$, and the point is on the edge of the street: a **support vector**.

Get $`b`$ from any support vector: $`b=y_i-\mathbf{w}^T\mathbf{x}_i`$. The prediction is $`f(\mathbf{x})=\sum_i\alpha_iy_i\mathbf{x}_i^T\mathbf{x}+b`$.

**A free check.** At the best point the primal and dual values are equal, $`\tfrac12\Vert \mathbf{w}\Vert ^2=\sum\alpha_i-\tfrac12\Vert \mathbf{w}\Vert ^2`$, so

```math
\sum_i\alpha_i=\Vert \mathbf{w}\Vert ^2
```

### 3.5 Solving a small one by hand

1. Draw the points and **guess the support vectors**.
2. Either use $`\sum\alpha_iy_i=0`$ to remove one $`\alpha`$ from the dual and set the other slopes to zero, or solve $`y_if(\mathbf{x}_i)=1`$ for the guessed points together with $`\sum\alpha_iy_i=0`$.
3. **Check** $`\alpha_i\ge0`$ and $`y_if(\mathbf{x}_i)\ge1`$ for *every* point. If a check fails, change the guess and solve again. A negative $`\alpha`$ suggests dropping that point.

The problem is convex, so if every KKT condition holds, you have the answer.

### 3.6 Soft margin

Real data overlaps. Let point $`i`$ break the rule by $`\xi_i\ge0`$, and charge for it:

```math
\min_{\mathbf{w},b,\boldsymbol\xi}\tfrac12\Vert \mathbf{w}\Vert ^2+C\sum_i\xi_i\quad\text{s.t.}\quad y_i(\mathbf{w}^T\mathbf{x}_i+b)\ge1-\xi_i,\;\;\xi_i\ge0
```

The cheapest allowed slack is $`\xi_i=\max(0,\,1-y_if(\mathbf{x}_i))`$. This is the **hinge loss**. So the soft SVM is a normal "regulariser plus loss" problem with no constraints:

```math
\min_{\mathbf{w},b}\;\tfrac12\Vert \mathbf{w}\Vert ^2+C\sum_i\max\left(0,\,1-y_if(\mathbf{x}_i)\right)
```

> **Say it:** Balance two wishes: a wide street, and few points on the road. C says how much the second wish counts.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`1-y_if(\mathbf{x}_i)`$ | how far the point is past the edge of its side | negative means that it is safely clear |
| $`\max(0,\,\cdots)`$ | safe points cost nothing | being *extra* right earns no bonus |
| $`C`$ | how much each bit of trespassing costs | you choose it, usually by testing several values |

</details>

<!-- live:margin -->

- **Large $`C`$:** mistakes are expensive, so the street is narrow and follows the training data (risk of overfitting).
- **Small $`C`$:** mistakes are cheap, so the street is wide and noise is tolerated (risk of underfitting).

**In the dual only one thing changes: $`0\le\alpha_i\le C`$.** The reason is that $`\xi_i\ge0`$ gets its own multiplier $`\mu_i\ge0`$. The slope with respect to $`\xi_i`$ gives $`C-\alpha_i-\mu_i=0`$, so $`\alpha_i=C-\mu_i\le C`$.

| $`\alpha_i`$ | Where the point is |
|---|---|
| $`0`$ | on the edge or clear of the street, $`y_if\ge1`$ |
| between $`0`$ and $`C`$ | exactly on the edge, $`y_if=1`$ |
| $`C`$ | on the edge, inside the street or on the wrong side, $`y_if\le1`$ |

### 3.7 Kernels

If no straight line works, map the points to a space with more dimensions, $`\boldsymbol\phi(\mathbf{x})`$, and use a plane there. The dual and the prediction only need **dot products**, so we only need

```math
K(\mathbf{x},\mathbf{z})=\boldsymbol\phi(\mathbf{x})^T\boldsymbol\phi(\mathbf{z})
```

> **Say it:** A kernel tells you how similar two points would be in a richer space, without ever going there.

Replace every $`\mathbf{x}_i^T\mathbf{x}_j`$ by $`K(\mathbf{x}_i,\mathbf{x}_j)`$ and never compute $`\boldsymbol\phi`$. That is the **kernel trick**.

**Example.** In two dimensions, multiply out:

```math
(1+\mathbf{x}^T\mathbf{z})^2=1+x_1^2z_1^2+x_2^2z_2^2+2x_1x_2z_1z_2+2x_1z_1+2x_2z_2
```

```math
\boldsymbol\phi(\mathbf{x})=\left(1,\;x_1^2,\;\sqrt2x_1x_2,\;x_2^2,\;\sqrt2x_1,\;\sqrt2x_2\right)
```

One short formula in the original two dimensions replaces a dot product with six parts.

<details><summary>When is a function a valid kernel? (with proof)</summary>

**When is $`K`$ a valid kernel?** When it is symmetric and, for every set of points, the **Gram matrix** $`K_{ij}=K(\mathbf{x}_i,\mathbf{x}_j)`$ is positive semidefinite (Mercer). One direction is easy to prove:

```math
\mathbf{c}^TK\mathbf{c}=\sum_{i,j}c_ic_j\boldsymbol\phi(\mathbf{x}_i)^T\boldsymbol\phi(\mathbf{x}_j)=\Big\Vert \sum_ic_i\boldsymbol\phi(\mathbf{x}_i)\Big\Vert ^2\ge0\qquad\blacksquare
```

</details>

**Building new kernels.** If $`K_1,K_2`$ are kernels and $`c\ge0`$, then these are kernels too:

| New kernel | Its feature map |
|---|---|
| $`cK_1`$ | $`\sqrt c\,\boldsymbol\phi_1`$ |
| $`K_1+K_2`$ | put $`\boldsymbol\phi_1`$ and $`\boldsymbol\phi_2`$ one after the other |
| $`K_1K_2`$ | all products (a part of $`\boldsymbol\phi_1`$) × (a part of $`\boldsymbol\phi_2`$) |
| the constant $`c`$ | the single number $`\sqrt c`$ |

**Common kernels:** linear $`\mathbf{x}^T\mathbf{z}`$; polynomial $`(1+\mathbf{x}^T\mathbf{z})^p`$; Gaussian (RBF) $`\exp(-\gamma\Vert \mathbf{x}-\mathbf{z}\Vert ^2)`$, whose feature space has infinitely many dimensions.

## 4. Worked example

Find the SVM for $`(0,2)`$ and $`(2,0)`$ in class $`-1`$, and $`(3,3)`$ in class $`+1`$. This is the picture above.

**Step 1: constraint.** $`-\alpha_1-\alpha_2+\alpha_3=0`$, so $`\alpha_3=\alpha_1+\alpha_2`$.

**Step 2: $`\mathbf{w}`$.**

```math
\mathbf{w}=-\alpha_1\begin{bmatrix}0\\2\end{bmatrix}-\alpha_2\begin{bmatrix}2\\0\end{bmatrix}+(\alpha_1+\alpha_2)\begin{bmatrix}3\\3\end{bmatrix}=\begin{bmatrix}3\alpha_1+\alpha_2\\\alpha_1+3\alpha_2\end{bmatrix}
```

**Step 3: the dual in two variables.**

```math
\begin{aligned}Q&=2(\alpha_1+\alpha_2)-\tfrac12\left[(3\alpha_1+\alpha_2)^2+(\alpha_1+3\alpha_2)^2\right]\\&=2(\alpha_1+\alpha_2)-\tfrac12\left[10\alpha_1^2+12\alpha_1\alpha_2+10\alpha_2^2\right]\end{aligned}
```

**Step 4: slopes to zero.**

```math
10\alpha_1+6\alpha_2=2,\qquad6\alpha_1+10\alpha_2=2\quad\Longrightarrow\quad\alpha_1=\alpha_2=\tfrac18,\;\;\alpha_3=\tfrac14
```

All are positive, so all three points are support vectors.

**Step 5: $`\mathbf{w}`$ and $`b`$.** $`\mathbf{w}=(0.5,0.5)`$. From $`(3,3)`$: $`b=1-3=-2`$.

```math
\boxed{0.5x_1+0.5x_2-2=0\quad\text{or}\quad x_1+x_2=4}
```

**Step 6: check.**

- $`f(0,2)=-1`$, $`f(2,0)=-1`$, $`f(3,3)=+1`$ ✓
- $`\sum\alpha_i=0.5=\Vert \mathbf{w}\Vert ^2`$ ✓
- Margin $`\tfrac2{0.5\sqrt2}=2\sqrt2\approx2.83`$. That is the distance from $`(3,3)`$ to the midpoint $`(1,1)`$ of the other two ✓

<details><summary>The same thing in Python</summary>

```python
from itertools import combinations
import numpy as np

def svm(X, y, K=lambda a, b: a @ b):
    """Hard-margin SVM for a few points: try every set of support vectors."""
    X, y = np.asarray(X, float), np.asarray(y, float)
    n = len(y)
    G = np.array([[K(a, b) for b in X] for a in X])
    for size in range(2, n + 1):
        for S in map(list, combinations(range(n), size)):
            # y_i f(x_i) = 1 on the support vectors, and sum alpha_i y_i = 0
            M = np.block([[G[np.ix_(S, S)] * np.outer(y[S], y[S]), y[S][:, None]],
                          [y[S][None, :], np.zeros((1, 1))]])
            if np.linalg.matrix_rank(M) <= size:
                continue
            sol = np.linalg.solve(M, np.append(np.ones(size), 0))
            alpha, b = np.zeros(n), sol[-1]
            alpha[S] = sol[:-1]
            f = G @ (alpha * y) + b
            if alpha.min() >= -1e-9 and (y * f).min() >= 1 - 1e-9:
                return alpha, b

X, y = np.array([[0, 2], [2, 0], [3, 3]]), np.array([-1, -1, 1])
alpha, b = svm(X, y)
print("alpha", alpha.round(3), " w", ((alpha * y) @ X).round(3), " b", round(b, 3))

xor, t = [[-1, -1], [-1, 1], [1, -1], [1, 1]], [-1, 1, 1, -1]
print("XOR, straight line:", svm(xor, t))
print("XOR, kernel alpha:", svm(xor, t, lambda a, b: (1 + a @ b) ** 2)[0].round(3))
```

The second line prints `None`: no straight line separates XOR. The kernel does (problem 11).

</details>

## 5. Scenarios

### Physics: a plate held in place by the points

Imagine a stiff, thick plate between the two classes, as thick as the street is wide. Each support vector touches the plate and pushes on it at a right angle with a force of size $`\alpha_i`$. The other points don't touch it, and their force is 0. The plate stays still when two things hold:

- **The forces balance.** The pushes from the two sides add up to the same amount: $`\sum\alpha_iy_i=0`$.
- **The turning effects balance,** so the plate doesn't rotate. That follows from $`\mathbf{w}=\sum\alpha_iy_i\mathbf{x}_i`$: the turning effect of the forces is $`\sum\alpha_iy_i\,\mathbf{x}_i\times\mathbf{w}=\mathbf{w}\times\mathbf{w}=\mathbf{0}`$.

So the two equations of the dual are the equations of statics. "Support vector" is meant literally: these points support the plate. As in [Unit 12](U12_Constrained_Optimisation.md), the multipliers are forces.

### AI/ML: the kernel hiding in attention

Attention in a transformer compares a query with keys $`\mathbf{k}_i`$ and mixes the values:

```math
\text{output}=\sum_iw_i\mathbf{v}_i,\qquad w_i=\frac{e^{\mathbf{q}^T\mathbf{k}_i/\sqrt d}}{\sum_je^{\mathbf{q}^T\mathbf{k}_j/\sqrt d}}
```

Compare this with the SVM: $`f(\mathbf{x})=\sum_i\alpha_iy_iK(\mathbf{x}_i,\mathbf{x})+b`$. Both say "compare the new item with stored ones and add up what they contribute". $`e^{\mathbf{q}^T\mathbf{k}/\sqrt d}`$ is even a valid kernel (problem 7).

| | SVM | Attention |
|---|---|---|
| What is compared | the new point with the support vectors | a word with the words before it |
| Weights of the sum | fixed $`\alpha_iy_i`$, can be negative | positive, add up to 1, new for every query |
| How similarity is defined | you choose the kernel | learned, through the matrices that make $`\mathbf{q}`$ and $`\mathbf{k}`$ |

That last line is the big step. Kernels made similarity flexible; transformers *learn* it.

### AI/ML: when is an SVM the right tool?

With a few thousand examples and good features, a kernel SVM trains in seconds and has only two or three settings. With a million examples, the $`N\times N`$ kernel matrix has $`10^{12}`$ entries, and neural networks take over.

### Where this comes back

- **Logistic regression** with an $`\ell_2`$ penalty is the same "regulariser plus loss" problem, with a smooth loss in place of the hinge.
- **GANs:** some discriminators are trained with the hinge loss.
- **Gaussian processes** use the same kernels, with the Gram matrix as a covariance matrix.

## 6. Mistakes to avoid

1. **Stopping at "maximise the margin".** Put the numbers in: one line $`1-y_i(\mathbf{w}^T\mathbf{x}_i+b)\le0`$ for each point. Writing the primal and the Lagrangian needs no solving at all.
2. **Getting the negative class wrong.** For $`y_i=-1`$ the rule is $`\mathbf{w}^T\mathbf{x}_i+b\le-1`$.
3. Forgetting $`\sum\alpha_iy_i=0`$, or forgetting the $`y_iy_j`$ in the dual.
4. Assuming that every point is a support vector and not checking $`\alpha_i\ge0`$.
5. **Mixing two versions of the problem.** Some texts add a 1 to every point and treat $`b`$ as part of $`\mathbf{w}`$. That minimises $`\Vert \mathbf{w}\Vert ^2+b^2`$, which is a different problem, with $`\sum\alpha_iy_i=b`$ instead of 0. In general the line comes out slightly different.
6. Mixing up the margin: $`\tfrac1{\Vert \mathbf{w}\Vert }`$ is one side, $`\tfrac2{\Vert \mathbf{w}\Vert }`$ is the full width.
7. Thinking that the hinge loss is 0 for every correct classification. Inside the street a correct point still pays.
8. Getting $`C`$ backwards. Large $`C`$ means *less* tolerance.
9. Missing the $`\sqrt2`$ in a feature map. Check with actual numbers.
10. Calling any formula a kernel. $`\tanh(\beta_0\mathbf{x}^T\mathbf{z}+\beta_1)`$, for example, isn't positive semidefinite for every choice of $`\beta_0,\beta_1`$.

## 7. Formula card

| | |
|---|---|
| Signed distance | $`(\mathbf{w}^T\mathbf{x}+b)/\Vert \mathbf{w}\Vert `$ |
| Margin width | $`2/\Vert \mathbf{w}\Vert `$ |
| Primal | $`\min\tfrac12\Vert \mathbf{w}\Vert ^2`$, $`\;1-y_i(\mathbf{w}^T\mathbf{x}_i+b)\le0`$ |
| Dual | $`\max\sum\alpha_i-\tfrac12\sum\sum\alpha_i\alpha_jy_iy_j\mathbf{x}_i^T\mathbf{x}_j`$, $`\;\alpha_i\ge0`$, $`\;\sum\alpha_iy_i=0`$ |
| Back to the line | $`\mathbf{w}=\sum\alpha_iy_i\mathbf{x}_i`$, $`\;b=y_i-\mathbf{w}^T\mathbf{x}_i`$ at a support vector |
| Check | $`\sum\alpha_i=\Vert \mathbf{w}\Vert ^2`$ (hard margin) |
| Hinge loss | $`\max(0,1-y_if(\mathbf{x}_i))`$ |
| Soft margin dual | the same, with $`0\le\alpha_i\le C`$ |
| Kernel prediction | $`\mathop{\mathrm{sign}}\left(\sum\alpha_iy_iK(\mathbf{x}_i,\mathbf{x})+b\right)`$ |
| Valid kernel | symmetric, every Gram matrix positive semidefinite |

**Blank-page test.** Without looking, write: why the margin is $`2/\Vert \mathbf{w}\Vert `$; the primal; the Lagrangian and the two conditions it gives; the dual; why only support vectors matter; where $`\alpha_i\le C`$ comes from; the feature map of $`(1+\mathbf{x}^T\mathbf{z})^2`$.

## 8. Practice

Work on paper, then open the [solutions](U14_SVM_Kernels_Solutions.md).

### Easy
1. A classifier has $`\mathbf{w}=(3,4)`$, $`b=-10`$. For the points $`P(3,4)`$, $`Q(2,1.2)`$, $`R(1,2)`$ and $`S(0,1)`$, all with label $`+1`$, find $`f`$, the distance to the boundary and the hinge loss.
2. $`(0,0)`$ is in class $`-1`$, and $`(2,2)`$ and $`(4,0)`$ are in class $`+1`$. Find $`\mathbf{w}`$, $`b`$ and the margin by looking at a sketch. Then find the $`\alpha_i`$. What is special about $`(4,0)`$?
3. A soft-margin SVM with $`C=2`$ gives $`\alpha=0`$, $`\alpha=0.7`$ and $`\alpha=2`$ for three points. What can you say about where each one lies?

### Medium
4. **Mixing examples (AI).** You create a new positive example as a mixture of positive ones: $`\mathbf{x}_{\text{new}}=\sum_j\beta_j\mathbf{x}_j`$ with $`\beta_j>0`$ and $`\sum\beta_j=1`$. The data can be separated. (a) What is its hinge loss for the best hyperplane? Does adding it change the hyperplane? (b) If it turns out to be a support vector, what must be true of every $`\mathbf{x}_j`$ in the mixture?
5. You add one more point to a separable data set, and it stays separable. Show that the margin can't become wider. When does it stay the same? What happens to the maximum of the dual?
6. For $`\mathbf{x},\mathbf{z}\in\mathbb{R}^n`$, find a feature map for $`K(\mathbf{x},\mathbf{z})=(\mathbf{x}^T\mathbf{z}+1)^2+3(\mathbf{x}^T\mathbf{z})^2`$ with $`n^2+n+1`$ parts.
7. Let $`K_1`$ and $`K_2`$ be kernels. Which of these are always kernels? Give a reason or a counterexample. (a) $`K_1+K_2`$ (b) $`K_1-K_2`$ (c) $`K_1K_2`$ (d) $`e^{\mathbf{x}^T\mathbf{z}}`$
8. **Choosing $`C`$ (AI).** Two spam filters are trained with an RBF kernel. Model 1: 100% right on training data, 71% on new data. Model 2: 74% and 73%. Which one has a $`C`$ that is too large, and which one probably too small? What would you try next for each?

### Challenge
9. Points $`(0,0)`$ in class $`+`$, $`(4,0)`$ in class $`-`$, and $`(0,2)`$ in class $`-`$. Write the dual objective in as few variables and terms as possible. Find the best hyperplane with calculus.
10. $`\mathbf{x}_A=(2,3)`$, $`y_A=+1`$; $`\;\mathbf{x}_B=(0,1)`$, $`y_B=-1`$; $`\;\mathbf{x}_C=(1,-2)`$, $`y_C=-1`$. (a) Write the primal with the numbers put in, with every inequality in $`\le`$ form. (b) Write the Lagrangian with $`\alpha_1,\alpha_2,\alpha_3`$. (c) Write the dual with the numbers put in. (d) Find $`\partial Q/\partial\alpha_1`$. (e) Solve it.
11. **XOR.** $`(-1,-1)`$ and $`(1,1)`$ are in class $`-1`$; $`(-1,1)`$ and $`(1,-1)`$ are in class $`+1`$. Use $`K(\mathbf{x},\mathbf{z})=(1+\mathbf{x}^T\mathbf{z})^2`$. Find the kernel matrix, the $`\alpha_i`$, $`\mathbf{w}`$ in feature space, $`b`$ and the decision function.

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** chapter 12. Sections 12.1 (hyperplanes), 12.2 (primal), 12.3 (dual) and 12.4 (kernels).
- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** support vector machines, the hinge loss and kernels.
- **Burges (1998), "A Tutorial on Support Vector Machines for Pattern Recognition":** includes the mechanical picture of section 5.
