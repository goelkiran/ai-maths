# Unit 4: Norms, inner products and orthogonality

**You need first:** [Unit 3](U03_Vector_Spaces_Rank.md) (basis, null space) and matrix shapes from [Unit 2](U02_Matrices_Determinants.md).
**After this unit you can:** measure length and angle, test whether a formula is an inner product, project one vector on another, and turn any basis into perpendicular unit vectors.
**Time:** about 2½ hours with the practice.

## 1. Why this exists

Unit 3 told you which vectors are redundant. It said nothing about **how long** a vector is or **how close** two vectors are. Machine learning needs both all the time: How big is the error? Are these two documents similar? Which point of a subspace is nearest to my data?

One tool gives length, distance and angle together: the **inner product**.

## 2. The idea: drop a perpendicular

![Vector u, its shadow on v, and the perpendicular leftover between them](../figures/U04.svg)

*u splits into a shadow along v plus a leftover perpendicular to v. The shadow is the point on v's line closest to u.*

Almost everything in this unit is that one picture. Cauchy–Schwarz says the shadow is never longer than $`\mathbf{u}`$. Gram–Schmidt keeps the leftover and throws away the shadow. Least squares keeps the shadow.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`\Vert\mathbf{x}\Vert`$ | "the norm of x", "the length of x" | how long the vector is | two bars, like a bigger version of $`\lvert x\rvert`$ |
| $`\ell_1,\;\ell_2`$ | "L one, L two" | two ways to measure length: along city blocks, or straight | the L is for Henri **L**ebesgue |
| $`\langle\mathbf{x},\mathbf{y}\rangle`$ | "the inner product of x and y" | how much two vectors agree | the brackets are only packaging |
| $`\mathbf{x}^T\mathbf{y}`$ | "x transpose y", "x dot y" | the usual inner product | a row times a column gives one number |
| $`\omega`$ | "omega" | the angle between two vectors | Greek letters are usual for angles |
| $`\mathop{\mathrm{proj}}_{\mathbf{v}}\mathbf{u}`$ | "the projection of u on v" | the shadow of $`\mathbf{u}`$ on the line of $`\mathbf{v}`$ | **proj**ection |
| $`\alpha`$ | "alpha" | how many copies of $`\mathbf{v}`$ the shadow is long | only habit |
| $`Q`$ | "Q" | a matrix whose columns are perpendicular and have length 1 | only habit |
| $`\mathbf{q}_i`$ | "q i" | one column of $`Q`$ | the small letter of the matrix |
| $`R`$ | "R" | the triangular partner of $`Q`$ | **r**ight triangular, another word for upper triangular |

**Watch out:** in the attention formula of [Unit 15](U15_Transformer_Maths.md) $`Q`$ is a table of *queries*, and $`\mathbf{q}`$ is one query.

</details>

### 3.1 Norm: what counts as a length

A **norm** $`\Vert \cdot\Vert `$ gives each vector a number, and must satisfy three rules for all $`\mathbf{x},\mathbf{y}`$ and numbers $`\lambda`$:

1. **Scaling:** $`\Vert \lambda\mathbf{x}\Vert =|\lambda|\,\Vert \mathbf{x}\Vert `$
2. **Triangle inequality:** $`\Vert \mathbf{x}+\mathbf{y}\Vert \le\Vert \mathbf{x}\Vert +\Vert \mathbf{y}\Vert `$
3. **Positive definite:** $`\Vert \mathbf{x}\Vert \ge0`$, and it is 0 only for $`\mathbf{x}=\mathbf{0}`$

> **Say it:** Twice the arrow has twice the length. A detour is never shorter than the direct way. And only "no arrow" has length 0.

| Name | Formula | For $`(3,-4)`$ |
|---|---|---|
| Manhattan, $`\ell_1`$ | $`\sum\lvert x_i\rvert`$ | 7 |
| Euclidean, $`\ell_2`$ | $`\sqrt{\sum x_i^2}`$ | 5 |

### 3.2 Inner product: the general dot product

An **inner product** $`\langle\mathbf{x},\mathbf{y}\rangle`$ must be:

1. **Linear** in each argument: $`\langle\lambda\mathbf{x}+\mu\mathbf{y},\mathbf{z}\rangle=\lambda\langle\mathbf{x},\mathbf{z}\rangle+\mu\langle\mathbf{y},\mathbf{z}\rangle`$, and the same on the right
2. **Symmetric:** $`\langle\mathbf{x},\mathbf{y}\rangle=\langle\mathbf{y},\mathbf{x}\rangle`$
3. **Positive definite:** $`\langle\mathbf{x},\mathbf{x}\rangle>0`$ for every $`\mathbf{x}\neq\mathbf{0}`$

The dot product $`\mathbf{x}^T\mathbf{y}`$ is the usual one. In $`\mathbb{R}^n`$ there are no surprises beyond it:

```math
\boxed{\;\text{every inner product is }\langle\mathbf{x},\mathbf{y}\rangle=\mathbf{x}^TA\mathbf{y}\text{ with }A\text{ symmetric positive definite}\;}
```

> **Say it:** Every way to say how much two vectors agree is the dot product with a table $`A`$ in between. The table decides which directions count more.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{x}^T\cdots\mathbf{y}`$ | compare the two vectors entry by entry | this alone is the dot product |
| $`A`$ in the middle | how much entry $`i`$ of one counts together with entry $`j`$ of the other | $`A=I`$ gives back the dot product |
| symmetric | $`\mathbf{x}`$ agrees with $`\mathbf{y}`$ as much as $`\mathbf{y}`$ agrees with $`\mathbf{x}`$ | otherwise "agreement" would make no sense |
| positive definite | every vector agrees with itself | otherwise lengths could be 0 or negative |

</details>

<details><summary>Why (proof)</summary>

**Why.** Write both vectors in the standard basis and use linearity: $`\langle\mathbf{x},\mathbf{y}\rangle=\sum_i\sum_jx_i\langle\mathbf{e}_i,\mathbf{e}_j\rangle y_j`$, so $`A_{ij}=\langle\mathbf{e}_i,\mathbf{e}_j\rangle`$. Symmetry of the inner product makes $`A`$ symmetric, and rule 3 is exactly $`\mathbf{x}^TA\mathbf{x}>0`$. $`\blacksquare`$

</details>

So a question like "is this formula an inner product?" becomes "write down $`A`$ and test it".

### 3.3 Positive definite matrices

A symmetric $`A`$ is **positive definite** if $`\mathbf{x}^TA\mathbf{x}>0`$ for **all** $`\mathbf{x}\neq\mathbf{0}`$. With $`\ge0`$ instead it is **positive semi-definite**.

> **Say it:** Positive definite means: whichever direction you walk away from the origin, $`\mathbf{x}^TA\mathbf{x}`$ goes up. It is a bowl with no flat direction.

Ways to test a symmetric matrix:
- $`2\times2`$, $`\begin{bmatrix}a&b\\b&c\end{bmatrix}`$: positive definite exactly when $`a>0`$ and $`ac-b^2>0`$.
- Any size: all pivots are positive when you eliminate without swaps or scaling. The same thing in determinants: every top-left corner determinant is positive.
- Any size: all eigenvalues are positive (Unit 5).

Quick rejections: a diagonal entry that isn't positive rules it out, because $`\mathbf{e}_i^TA\mathbf{e}_i=a_{ii}`$. A singular matrix is also ruled out.

**Positive entries are not enough.** $`\begin{bmatrix}1&2\\2&1\end{bmatrix}`$ has only positive entries, but $`\mathbf{x}=(1,-1)`$ gives $`1-4+1=-2`$.

### 3.4 Length, distance and angle

An inner product gives a norm, $`\Vert \mathbf{x}\Vert =\sqrt{\langle\mathbf{x},\mathbf{x}\rangle}`$, and a distance, $`d(\mathbf{x},\mathbf{y})=\Vert \mathbf{x}-\mathbf{y}\Vert `$. Not every norm comes from an inner product; $`\ell_1`$ doesn't.

**Cauchy–Schwarz:** $`\;|\langle\mathbf{u},\mathbf{v}\rangle|\le\Vert \mathbf{u}\Vert \,\Vert \mathbf{v}\Vert `$

> **Say it:** Two vectors can never agree more than their lengths allow. They reach the limit only if they lie on the same line.

<details><summary>Proof of Cauchy–Schwarz</summary>

**Proof.** For $`\mathbf{v}=\mathbf{0}`$ both sides are 0. Otherwise a squared length can't be negative, so for any number $`\alpha`$

```math
0\le\Vert \mathbf{u}-\alpha\mathbf{v}\Vert ^2=\Vert \mathbf{u}\Vert ^2-2\alpha\langle\mathbf{u},\mathbf{v}\rangle+\alpha^2\Vert \mathbf{v}\Vert ^2.
```

Choose $`\alpha=\langle\mathbf{u},\mathbf{v}\rangle/\Vert \mathbf{v}\Vert ^2`$, which makes $`\alpha\mathbf{v}`$ the shadow. This leaves $`0\le\Vert \mathbf{u}\Vert ^2-\langle\mathbf{u},\mathbf{v}\rangle^2/\Vert \mathbf{v}\Vert ^2`$. Rearrange. $`\blacksquare`$

</details>

Equality holds exactly when one vector is a multiple of the other.

Because of this, the ratio below always lies between $`-1`$ and $`1`$, so it can be a cosine:

```math
\cos\omega=\frac{\langle\mathbf{x},\mathbf{y}\rangle}{\Vert \mathbf{x}\Vert \,\Vert \mathbf{y}\Vert }
```

> **Say it:** Take how much the two vectors agree, and divide out their lengths. What is left is pure direction: 1 for the same way, 0 for unrelated, −1 for opposite.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\langle\mathbf{x},\mathbf{y}\rangle`$ | the raw agreement | it grows with the lengths, so it can't be compared fairly |
| $`\Vert\mathbf{x}\Vert\,\Vert\mathbf{y}\Vert`$ | the largest agreement these lengths allow | by Cauchy–Schwarz |
| the fraction | which part of the possible agreement is reached | always between −1 and 1 |

</details>

Vectors are **orthogonal** when $`\langle\mathbf{x},\mathbf{y}\rangle=0`$. **This depends on the inner product.** $`(1,1)`$ and $`(-1,1)`$ are orthogonal under the dot product. With $`A=\begin{bmatrix}3&0\\0&1\end{bmatrix}`$ the inner product is $`-3+1=-2`$, both lengths are $`2`$, and $`\cos\omega=-\tfrac12`$.

### 3.5 Projection

The shadow of $`\mathbf{u}`$ on $`\mathbf{v}`$ is $`\alpha\mathbf{v}`$, with $`\alpha`$ chosen so that the leftover is perpendicular to $`\mathbf{v}`$:

```math
(\mathbf{u}-\alpha\mathbf{v})^T\mathbf{v}=0\quad\Longrightarrow\quad\mathop{\mathrm{proj}}_{\mathbf{v}}\mathbf{u}=\frac{\mathbf{u}^T\mathbf{v}}{\mathbf{v}^T\mathbf{v}}\,\mathbf{v}
```

> **Say it:** The projection is the shadow of u on the line of v: as long as u reaches in the direction of v, and lying along v.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{u}^T\mathbf{v}`$ | how much $`\mathbf{u}`$ goes along with $`\mathbf{v}`$ | negative if it goes the other way |
| $`\mathbf{v}^T\mathbf{v}`$ | the squared length of $`\mathbf{v}`$ | divides out how long $`\mathbf{v}`$ happens to be |
| $`\mathbf{v}`$ at the end | the direction in which the shadow lies | turns the number back into an arrow |
| $`\mathbf{u}-\alpha\mathbf{v}`$ | what is left of $`\mathbf{u}`$ without its shadow | it must be perpendicular, like light falling straight down |

</details>

<!-- live:shadow -->

**Onto a whole subspace.** Put a basis in the columns of $`A`$. The projection of $`\mathbf{b}`$ is $`A\mathbf{c}`$, and the leftover must be perpendicular to every column: $`A^T(\mathbf{b}-A\mathbf{c})=\mathbf{0}`$. This gives the **normal equations**

```math
A^TA\,\mathbf{c}=A^T\mathbf{b}.
```

> **Say it:** Choose the weights so that the leftover error is perpendicular to everything the model can do. Then no small change of the weights can reduce it.

<details><summary>Story: the planet that got lost</summary>

On 1 January 1801 Giuseppe Piazzi discovered a new body in the sky, Ceres. He followed it until February, when he fell ill, and soon it was too close to the Sun to be seen. Where would it come out again? There were only a few measurements, all with errors. The 24-year-old Carl Friedrich Gauss worked out an orbit, and at the end of the year Ceres was found again near the place he had predicted.

This success helped to make *least squares* famous: choose the curve with the smallest total squared error. Adrien-Marie Legendre was the first to publish the method, in 1805. Gauss claimed that he had known it for years, and the two quarrelled about who was first. Every regression you run is a relative of that search for a lost dot of light.

Sources: [Ceres](https://en.wikipedia.org/wiki/Ceres_%28dwarf_planet%29) and [Least squares](https://en.wikipedia.org/wiki/Least_squares), Wikipedia.

</details>

This is linear regression: $`A`$ holds the data, $`\mathbf{c}`$ the weights, and $`A\mathbf{c}`$ the predictions nearest to $`\mathbf{b}`$.

**Can it always be solved uniquely?** Only if $`A^TA`$ is invertible, and that holds exactly when the columns of $`A`$ are independent, because **$`A^TA`$ and $`A`$ have the same null space.** If $`A\mathbf{x}=\mathbf{0}`$ then $`A^TA\mathbf{x}=\mathbf{0}`$. Conversely, if $`A^TA\mathbf{x}=\mathbf{0}`$ then $`0=\mathbf{x}^TA^TA\mathbf{x}=\Vert A\mathbf{x}\Vert ^2`$, so $`A\mathbf{x}=\mathbf{0}`$. $`\blacksquare`$

### 3.6 Orthonormal vectors and orthogonal matrices

Vectors are **orthonormal** if they are orthogonal to each other and each has length 1. Coordinates in an orthonormal basis need no equation solving: the coefficient of $`\mathbf{q}_i`$ in $`\mathbf{x}`$ is just $`\mathbf{q}_i^T\mathbf{x}`$.

A **square** matrix $`Q`$ with orthonormal columns is called an **orthogonal matrix** (the name really ought to be "orthonormal"). Entry $`(i,j)`$ of $`Q^TQ`$ is $`\mathbf{q}_i^T\mathbf{q}_j`$, so

```math
Q^TQ=I=QQ^T,\qquad Q^{-1}=Q^T.
```

> **Say it:** A matrix with perpendicular columns of length 1 only turns or mirrors. To undo it, you just flip it over.

It preserves lengths and angles: $`\Vert Q\mathbf{x}\Vert ^2=\mathbf{x}^TQ^TQ\mathbf{x}=\Vert \mathbf{x}\Vert ^2`$. So it can only rotate or reflect. Also $`\det Q=\pm1`$. Example: $`\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}`$.

If $`Q`$ has orthonormal columns but isn't square, then $`Q^TQ=I`$ still holds but $`QQ^T`$ is not $`I`$.

### 3.7 Gram–Schmidt

Turn a basis $`\mathbf{u}_1,\mathbf{u}_2,\dots`$ into an orthogonal one by removing the shadows on everything already done:

```math
\mathbf{v}_1=\mathbf{u}_1,\qquad\mathbf{v}_2=\mathbf{u}_2-\frac{\mathbf{u}_2^T\mathbf{v}_1}{\mathbf{v}_1^T\mathbf{v}_1}\mathbf{v}_1,\qquad\mathbf{v}_3=\mathbf{u}_3-\frac{\mathbf{u}_3^T\mathbf{v}_1}{\mathbf{v}_1^T\mathbf{v}_1}\mathbf{v}_1-\frac{\mathbf{u}_3^T\mathbf{v}_2}{\mathbf{v}_2^T\mathbf{v}_2}\mathbf{v}_2,\;\dots
```

> **Say it:** Take the vectors one at a time. From each one remove its shadows on the ones you have already finished. Whatever is left points in a new direction.

Divide each by its length at the end to get $`\mathbf{q}_1,\mathbf{q}_2,\dots`$ At every stage the span is unchanged.

<details><summary>A shortcut by elimination</summary>

**A shortcut by elimination.** Put the basis in the columns of $`A`$ and run elimination (downwards only, no swaps, no scaling) on $`[A^TA\mid A^T]`$. The rows on the right become $`\mathbf{v}_1^T,\mathbf{v}_2^T,\dots`$ It works because elimination gives $`L^{-1}A^T=Q^T`$, and then $`Q^TQ=U(L^{-1})^T`$ is both symmetric and upper triangular, so it must be diagonal.

</details>

**QR decomposition.** With the $`\mathbf{q}`$'s in the columns of $`Q`$, we get $`A=QR`$, where $`R=Q^TA`$ is upper triangular.

## 4. Worked example

Make an orthonormal basis from $`\mathbf{u}_1=(1,1,0)`$, $`\mathbf{u}_2=(1,0,1)`$, $`\mathbf{u}_3=(0,1,1)`$.

**Step 1.** $`\mathbf{v}_1=(1,1,0)`$, with $`\mathbf{v}_1^T\mathbf{v}_1=2`$.

**Step 2.** $`\mathbf{u}_2^T\mathbf{v}_1=1`$, so

```math
\mathbf{v}_2=(1,0,1)-\tfrac12(1,1,0)=\left(\tfrac12,-\tfrac12,1\right),\qquad\mathbf{v}_2^T\mathbf{v}_2=\tfrac32
```

**Step 3.** $`\mathbf{u}_3^T\mathbf{v}_1=1`$ and $`\mathbf{u}_3^T\mathbf{v}_2=-\tfrac12+1=\tfrac12`$, so

```math
\mathbf{v}_3=(0,1,1)-\tfrac12(1,1,0)-\tfrac{1/2}{3/2}\left(\tfrac12,-\tfrac12,1\right)=\left(-\tfrac23,\tfrac23,\tfrac23\right)
```

**Step 4: normalise.** Multiplying a vector by a positive number doesn't change its direction, so clear the fractions first:

```math
\mathbf{q}_1=\tfrac1{\sqrt2}(1,1,0),\qquad\mathbf{q}_2=\tfrac1{\sqrt6}(1,-1,2),\qquad\mathbf{q}_3=\tfrac1{\sqrt3}(-1,1,1)
```

**Always check every pair:** $`\mathbf{q}_1\cdot\mathbf{q}_2\propto1-1+0=0`$, $`\;\mathbf{q}_1\cdot\mathbf{q}_3\propto-1+1+0=0`$, $`\;\mathbf{q}_2\cdot\mathbf{q}_3\propto-1-1+2=0`$ ✓

<details><summary>The same thing in NumPy</summary>

```python
import numpy as np

A = np.array([[1, 1, 0], [1, 0, 1], [0, 1, 1]], float)   # u1, u2, u3 as columns
Q = []
for u in A.T:
    v = u - sum((u @ q) * q for q in Q)                  # remove the shadows
    Q.append(v / np.linalg.norm(v))
Q = np.column_stack(Q)
R = Q.T @ A
print(np.allclose(Q.T @ Q, np.eye(3)), np.allclose(Q @ R, A))   # True True
print(np.allclose(np.tril(R, -1), 0))                           # True, R is upper triangular
```

</details>

`np.linalg.qr(A)` does this more accurately. Its columns may have the opposite sign, which is just as correct.

## 5. Scenarios

### Physics: a block on a slope

A 10 kg block sits on a slope of 30°. Gravity pulls straight down with $`\mathbf{F}=(0,-98)`$ N. How much of it pulls the block *along* the slope?

The unit vector down the slope is $`\mathbf{d}=(\cos30°,-\sin30°)\approx(0.866,-0.5)`$. Project:

```math
\mathbf{F}^T\mathbf{d}=98\cdot0.5=49\text{ N}
```

That is the shadow. The leftover is perpendicular to the slope and has length $`\sqrt{98^2-49^2}\approx84.9`$ N. It presses the block onto the surface and decides how strong the friction can be. One arrow was split into two useful parts by a dot product.

**Work** is the same formula: $`W=\mathbf{F}^T\mathbf{s}`$. If you carry a suitcase along a level floor, the force is vertical and the path is horizontal. The dot product is 0: in the physics sense you do no work.

### AI/ML: which text is similar?

An embedding turns a text into a vector. Take three tiny ones:

```math
\mathbf{a}=(3,4),\qquad\mathbf{b}=(6,8),\qquad\mathbf{c}=(4,-3)
```

| Pair | Dot product | Distance | Cosine |
|---|---|---|---|
| $`\mathbf{a},\mathbf{b}`$ | 50 | 5 | **1** |
| $`\mathbf{a},\mathbf{c}`$ | 0 | 7.07 | **0** |

$`\mathbf{b}`$ points exactly the same way as $`\mathbf{a}`$ and is only longer, as a longer text on the same topic may be. The cosine ignores the length, so it says "identical topic". Search engines for embeddings therefore usually normalise all vectors to length 1 first. After that, cosine and dot product are the same thing.

**Attention scores** in a transformer are dot products too: $`\mathbf{q}^T\mathbf{k}`$ asks "how well does what this word is looking for match what that word offers?" Here the length *does* count, so a key can shout louder by being longer.

### AI/ML: regression is a projection

[Unit 1](U01_Linear_Systems.md) tried to pass a line through $`(0,1),(1,3),(2,6)`$ and failed. The vector $`\mathbf{y}=(1,3,6)`$ isn't in the column space. So take the nearest point that is:

```math
A=\begin{bmatrix}0&1\\1&1\\2&1\end{bmatrix},\qquad A^TA=\begin{bmatrix}5&3\\3&3\end{bmatrix},\qquad A^T\mathbf{y}=\begin{bmatrix}15\\10\end{bmatrix}\quad\Longrightarrow\quad w=2.5,\;b\approx0.83
```

"Least squares" and "drop a perpendicular" are the same sentence.

### AI/ML: high dimensions are strange

Take two random directions. In the plane they can make any angle. In 1000 dimensions, the cosine between them is typically about $`1/\sqrt{1000}\approx0.03`$, so they are almost perpendicular. That is why a model can store a huge number of nearly independent "concepts" in a vector of a few thousand numbers.

### Where this comes back

- **Regularisation:** ridge regression adds $`\Vert \mathbf{w}\Vert _2^2`$ to the loss, lasso adds $`\Vert \mathbf{w}\Vert _1`$.
- **PCA and the SVD** ([Unit 6](U06_SVD.md), [Unit 13](U13_PCA.md)) build orthonormal bases chosen to fit the data.
- **SVM margins** ([Unit 14](U14_SVM_Kernels.md)) are distances measured with the $`\ell_2`$ norm.

## 6. Mistakes to avoid

1. **"There exists" instead of "for all".** Positive definite means $`\mathbf{x}^TA\mathbf{x}>0`$ for **every** $`\mathbf{x}\neq\mathbf{0}`$. One good $`\mathbf{x}`$ proves nothing.
2. **Checking half of a definition.** Positive definite matrices must also be symmetric. Say so; it is usually one line.
3. Judging positive definiteness by looking at the signs of the entries.
4. In Gram–Schmidt, projecting on the old $`\mathbf{u}`$'s instead of the new $`\mathbf{v}`$'s.
5. Calling a matrix orthogonal when its columns are perpendicular but not of length 1.
6. Forgetting to divide by $`\mathbf{v}^T\mathbf{v}`$ in a projection. It is only safe to leave out when $`\mathbf{v}`$ has length 1.
7. Reading a large dot product as "very similar". A long vector far away can have a larger dot product than a short one nearby. Compare directions with the cosine.

## 7. Formula card

| | |
|---|---|
| Norm rules | scaling, triangle, positive definite |
| Inner product | linear, symmetric, positive definite; always $`\mathbf{x}^TA\mathbf{y}`$ with $`A`$ SPD |
| $`2\times2`$ SPD test | $`a>0`$ and $`ac-b^2>0`$ |
| Cauchy–Schwarz | $`\lvert\langle\mathbf{u},\mathbf{v}\rangle\rvert\le\Vert \mathbf{u}\Vert \Vert \mathbf{v}\Vert `$ |
| Angle | $`\cos\omega=\langle\mathbf{x},\mathbf{y}\rangle/(\Vert \mathbf{x}\Vert \Vert \mathbf{y}\Vert )`$ |
| Projection on $`\mathbf{v}`$ | $`\dfrac{\mathbf{u}^T\mathbf{v}}{\mathbf{v}^T\mathbf{v}}\mathbf{v}`$ |
| Projection on a subspace | solve $`A^TA\mathbf{c}=A^T\mathbf{b}`$, then $`A\mathbf{c}`$ |
| Orthogonal matrix | $`Q^TQ=QQ^T=I`$; keeps lengths and angles; $`\det=\pm1`$ |
| Gram–Schmidt | subtract the shadows on the earlier $`\mathbf{v}`$'s, then normalise |
| Same null space | $`A`$ and $`A^TA`$ |

**Blank-page test.** Without looking, write: the three norm rules and three inner-product rules; the proof of Cauchy–Schwarz; where the projection formula comes from; why $`A`$ and $`A^TA`$ have the same null space; the Gram–Schmidt steps.

## 8. Practice

Work on paper, then open the [solutions](U04_Norms_Orthogonality_Solutions.md).

### Easy
1. For $`\mathbf{x}=(1,2,2)`$ and $`\mathbf{y}=(2,-1,2)`$ find the $`\ell_1`$ and $`\ell_2`$ norms, the distance, the cosine of the angle, and the projection of $`\mathbf{x}`$ on $`\mathbf{y}`$.
2. Which of these are positive definite? (a) $`\begin{bmatrix}2&1\\1&2\end{bmatrix}`$ (b) $`\begin{bmatrix}1&2\\2&1\end{bmatrix}`$ (c) $`\begin{bmatrix}1&1\\1&1\end{bmatrix}`$
3. Make an orthogonal basis from $`(2,1)`$ and $`(1,3)`$ in two ways: by Gram–Schmidt and by elimination on $`[A^TA\mid A^T]`$.

### Medium
4. Which of these are norms on $`\mathbb{R}^2`$? For each one that isn't, name a rule that fails. (a) $`\max(|x_1|,|x_2|)`$ (b) $`|x_1|`$ (c) $`x_1^2+x_2^2`$ (d) the number of non-zero entries
5. Let $`\langle\mathbf{x},\mathbf{y}\rangle=x_1y_1+x_1y_2+x_2y_1+3x_2y_2`$. Is it an inner product on $`\mathbb{R}^2`$? If so, are $`(1,0)`$ and $`(0,1)`$ orthogonal under it?
6. Find the point of $`\mathop{\mathrm{span}}\{(1,1,0),(1,0,1)\}`$ closest to $`\mathbf{b}=(1,2,3)`$, and how far away it is.

### Challenge
7. **A mirror (physics).** Light with direction $`\mathbf{d}`$ hits a mirror whose normal is the unit vector $`\mathbf{n}`$. It leaves in the direction $`R\mathbf{d}`$ with $`R=I-2\mathbf{n}\mathbf{n}^T`$. (a) Show that $`R`$ is symmetric and orthogonal. (b) Find $`R^2`$ and say what it means. (c) Reflect $`\mathbf{d}=(1,-2,2)`$ in a mirror with normal $`(0,0,1)`$. (d) What goes wrong if $`\mathbf{n}`$ doesn't have length 1?
8. **Why ridge regression always has an answer (AI).** $`X`$ is a data matrix of size $`m\times n`$. (a) Show that $`X^TX`$ is symmetric and positive semi-definite. (b) When isn't it positive definite? (c) Show that $`X^TX+\lambda I`$ is positive definite for every $`\lambda>0`$, so ridge regression always has exactly one solution.
9. **Kinetic energy in new coordinates (physics).** The kinetic energy is $`\tfrac12\dot{\mathbf{x}}^TM\dot{\mathbf{x}}`$ with $`M`$ symmetric positive definite. You change coordinates with $`\dot{\mathbf{x}}=J\dot{\mathbf{q}}`$, where the columns of $`J`$ are independent. Show that the new mass matrix $`J^TMJ`$ is also symmetric positive definite. Where do you need the independence?
10. **Nearest neighbours (AI).** (a) For vectors of length 1, show that $`\Vert \mathbf{a}-\mathbf{b}\Vert ^2=2-2\cos\omega`$. What does this say about searching by distance and searching by cosine? (b) A query $`\mathbf{q}=(1,1)`$ is compared with the keys $`\mathbf{k}_1=(1,1.2)`$ and $`\mathbf{k}_2=(5,0)`$. Which one wins by dot product? Which by cosine? Which by distance?

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 3.1 to 3.5 (norms, inner products, angles, orthonormal bases) and 3.8 (projections).
- **Strang, *Introduction to Linear Algebra*:** the chapter on orthogonality: projections, least squares and Gram–Schmidt.
- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** least squares seen as a projection.
