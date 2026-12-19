# Unit 2: Matrices, determinants and inverses

**You need first:** [Unit 1](U01_Linear_Systems.md), especially row moves and pivots.
**After this unit you can:** check shapes before multiplying, find a determinant the fast way, decide whether an inverse exists, and split a matrix into $`LU`$.
**Time:** about 2½ hours with the practice.

## 1. Why this exists

Unit 1 solved $`A\mathbf{x}=\mathbf{b}`$ for one $`\mathbf{b}`$. Often the same $`A`$ is used again and again with different right-hand sides. Then you want to ask about $`A`$ itself: *can what it does be undone?*

For a square matrix, one number answers that: the **determinant**. If it is not zero, $`A`$ can be undone and $`A^{-1}`$ exists. If it is zero, information has been lost and nothing can bring it back.

## 2. The idea: a matrix moves space

Feed the unit square into a $`2\times2`$ matrix. The corner $`(1,0)`$ goes to the first column, and $`(0,1)`$ goes to the second. The square becomes a parallelogram.

![A unit square, the same square stretched into a parallelogram of area 5, and the square flattened onto a line](../figures/U02.svg)

*The determinant is the area scale factor. The last matrix squashes the whole plane onto one line, so you can't tell which point each output came from.*

```math
\det\begin{bmatrix}3&1\\1&2\end{bmatrix}=3\cdot2-1\cdot1=5\qquad\qquad\det\begin{bmatrix}2&2\\1&1\end{bmatrix}=0
```

In 3D it scales volume. A negative determinant means the space was also flipped over, like a mirror image.

> **Say it:** The determinant is the factor by which the matrix scales every area. If it is 0, the plane has been crushed onto a line, and nobody can undo that.

<!-- live:matrix -->

<details><summary>Story: why it is called a matrix</summary>

*Matrix* is an old word for a womb. James Joseph Sylvester chose it in 1850. For him the interesting objects were determinants, and he saw the rectangle of numbers as the thing they are born from: remove some rows and columns, and out comes a determinant. A year later he wrote that different systems of determinants may be "engendered from the womb of a common parent".

It helps to remember the order of the ideas. Determinants came first, and the matrix was only their container. Today the container is the star.

Source: [Matrix (mathematics), Wikipedia](https://en.wikipedia.org/wiki/Matrix_%28mathematics%29), which quotes Sylvester's papers.

</details>

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`a_{ij}`$ | "a i j" | the number in row $`i`$ and column $`j`$ | the small letter of the matrix; row first, then column |
| $`A^T`$ | "A transpose" | the matrix turned over: rows become columns | **t**ranspose |
| $`\det A`$ | "the determinant of A" | by how much $`A`$ scales area or volume | **det**erminant: it *determines* whether there is exactly one solution |
| $`M_{ij}`$ | "the minor" | a smaller determinant, with one row and one column removed | **m**inor |
| $`C_{ij}`$ | "the cofactor" | the minor with its chessboard sign | **c**ofactor |
| $`\mathop{\mathrm{adj}}A`$ | "the adjoint of A" | all cofactors, turned over | **adj**oint |
| $`E`$ | "E" | one row move, written as a matrix | **e**lementary |
| $`L,\;U`$ | "L, U" | triangular matrices | **l**ower and **u**pper |
| $`I`$ | "the identity" | ones on the diagonal, zeros elsewhere | **i**dentity |
| $`n!`$ | "n factorial" | $`1\cdot2\cdot3\cdots n`$ | the exclamation mark fits: it grows shockingly fast |

**Watch out:** $`L`$ is a triangular matrix here. From [Unit 8](U08_Gradients_Backprop.md) on, $`L`$ is usually the loss. And $`A^T`$ has nothing to do with "$`A`$ to the power $`T`$".

</details>

### 3.1 Multiplying: check shapes first

```math
\underbrace{A}_{m\times p}\;\underbrace{B}_{p\times n}=\underbrace{C}_{m\times n},\qquad c_{ij}=\sum_{k=1}^{p}a_{ik}\,b_{kj}
```

> **Say it:** Every entry of the product is one row of the first matrix meeting one column of the second: multiply them partner by partner and add.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`c_{ij}`$ | the result in row $`i`$, column $`j`$ | one number for each pair of a row and a column |
| $`a_{ik}`$ | walks along row $`i`$ of $`A`$ | $`i`$ stays, $`k`$ moves |
| $`b_{kj}`$ | walks down column $`j`$ of $`B`$ | $`j`$ stays, $`k`$ moves |
| $`\sum_{k=1}^{p}`$ | add up over all $`p`$ partners | $`k`$ is the place where row and column meet, so it disappears from the answer |

The inner size $`p`$ is the number of partners. That is the whole reason why the inner sizes must match.

</details>

The inner sizes must match, and the outer sizes give the answer's shape. Write the sizes underneath **every time**.

The same two vectors can give a number or a whole matrix. For $`\mathbf{r}\in\mathbb{R}^k`$ as a column:

| Product | Shapes | Result |
|---|---|---|
| $`\mathbf{r}^T\mathbf{r}`$ (inner) | $`(1\times k)(k\times1)`$ | one number, $`\sum r_i^2`$ |
| $`\mathbf{r}\mathbf{r}^T`$ (outer) | $`(k\times1)(1\times k)`$ | a $`k\times k`$ matrix with entries $`r_ir_j`$ |

Rules worth knowing cold:
- $`AB\neq BA`$ in general, even when both exist.
- $`(AB)C=A(BC)`$, and $`A(B+C)=AB+AC`$.
- $`(AB)^T=B^TA^T`$ and $`(AB)^{-1}=B^{-1}A^{-1}`$. **The order reverses**, like taking off shoes before socks.

**Why $`(AB)^T=B^TA^T`$.** The $`(i,j)`$ entry of $`(AB)^T`$ is the $`(j,i)`$ entry of $`AB`$:

```math
\sum_k a_{jk}b_{ki}=\sum_k (B^T)_{ik}(A^T)_{kj}=(B^TA^T)_{ij}.\qquad\blacksquare
```

### 3.2 Names you will meet

| Name | Meaning |
|---|---|
| Symmetric | $`A^T=A`$ |
| Skew-symmetric | $`A^T=-A`$, so the diagonal is all zeros |
| Upper / lower triangular | zeros below / above the diagonal |
| Diagonal | zeros everywhere off the diagonal |
| Singular | square, with no inverse |

### 3.3 The determinant, by cofactors

The **minor** $`M_{ij}`$ is the determinant left after deleting row $`i`$ and column $`j`$. The **cofactor** adds a sign: $`C_{ij}=(-1)^{i+j}M_{ij}`$. The signs form a chessboard:

```math
\begin{bmatrix}+&-&+\\-&+&-\\+&-&+\end{bmatrix}
```

Expand along any row or column; the answer is the same:

```math
\det A=a_{i1}C_{i1}+a_{i2}C_{i2}+\dots+a_{in}C_{in}
```

> **Say it:** Walk along one row. Multiply each entry by the determinant of what is left when you cross out its row and its column, give it the chessboard sign, and add.

**Pick the row or column with the most zeros.** Only square matrices have determinants.

### 3.4 The determinant, the fast way

Cofactors take about $`n!`$ steps, which is hopeless beyond small sizes. Row moves are much faster, because each changes the determinant in a simple way:

| Row move | Effect on $`\det`$ |
|---|---|
| Swap two rows | changes sign |
| Multiply one row by $`k`$ | multiplied by $`k`$ |
| Add a multiple of another row | **no change** |

A triangular matrix has $`\det=`$ the product of its diagonal. So reduce $`A`$ to triangular $`U`$ using only swaps and "add a multiple", then

```math
\det A=(-1)^{s}\,u_{11}u_{22}\cdots u_{nn},\qquad s=\text{number of swaps}.
```

> **Say it:** Make the matrix triangular and multiply the diagonal. Each swap of two rows turns the sign over once.

<details><summary>Why these rules hold (proofs)</summary>

**Why two equal rows give 0.** Swap them. The matrix hasn't changed, but the determinant must change sign. So $`D=-D`$, which forces $`D=0`$. $`\blacksquare`$

**Why adding a multiple changes nothing.** Expand along the changed row. The result splits into $`\det A`$ plus $`c`$ times the determinant of a matrix with two equal rows, and that is 0. $`\blacksquare`$

</details>

### 3.5 What the determinant tells you

For an $`n\times n`$ matrix these all say the same thing:

- $`\det A\neq0`$
- $`A^{-1}`$ exists
- $`\mathop{\mathrm{rank}}(A)=n`$
- $`A\mathbf{x}=\mathbf{0}`$ has only the solution $`\mathbf{x}=\mathbf{0}`$
- $`A\mathbf{x}=\mathbf{b}`$ has exactly one solution for every $`\mathbf{b}`$

<details><summary>Why they all say the same (proof)</summary>

**Why.** Elimination takes $`A`$ to $`U`$ and never turns a non-zero determinant into zero. $`\det U`$ is the product of the diagonal, so it is non-zero exactly when there are $`n`$ pivots. The rest is Unit 1. $`\blacksquare`$

</details>

Useful rules:

```math
\det(AB)=\det A\,\det B,\quad \det A^T=\det A,\quad \det A^{-1}=\frac1{\det A},\quad \det(cA)=c^{n}\det A
```

> **Say it:** One matrix after the other: the scale factors multiply. Undoing a matrix undoes its scaling. And if all $`n`$ directions are stretched by $`c`$, the volume is multiplied by $`c`$ once for each direction.

The last one has $`c^n`$ because **every one of the $`n`$ rows** is multiplied by $`c`$. There is no rule for $`\det(A+B)`$.

### 3.6 The inverse by the adjoint

Put every cofactor in place and transpose. That is the **adjoint**, $`\mathop{\mathrm{adj}}A=C^T`$, and

```math
A\,\mathop{\mathrm{adj}}A=(\det A)\,I\quad\Longrightarrow\quad A^{-1}=\frac{\mathop{\mathrm{adj}}A}{\det A},\quad\text{only if }\det A\neq0.
```

> **Say it:** To undo a matrix, collect its cofactors, turn the table over, and divide by the determinant. If the determinant is 0 there is nothing to divide by, and the matrix can't be undone.

<details><summary>Why it works (proof)</summary>

**Why it works.** The $`(i,i)`$ entry of $`A\mathop{\mathrm{adj}}A`$ is row $`i`$ times its own cofactors, which is $`\det A`$. The $`(i,j)`$ entry with $`i\ne j`$ is row $`i`$ times the cofactors of row $`j`$. That is the determinant of a matrix whose rows $`i`$ and $`j`$ are equal, so it is 0. $`\blacksquare`$

</details>

For $`2\times2`$: swap the diagonal, change the sign of the other two, divide by the determinant.

```math
\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}
```

For $`3\times3`$ the adjoint and $`[A\mid I]`$ (Unit 1) take similar effort. From $`4\times4`$ up, use $`[A\mid I]`$.

### 3.7 Elimination as multiplication: $`A=LU`$

> **Say it:** $`A=LU`$ splits a hard problem into two easy ones. $`U`$ is what elimination leaves behind, and $`L`$ is the diary of the steps that led there.

Each row move is the same as multiplying on the left by an **elementary matrix**: the identity with that one move done to it. For example, $`R_2-2R_1`$ is

```math
E=\begin{bmatrix}1&0\\-2&1\end{bmatrix}.
```

If no swaps are needed, $`E_k\cdots E_1A=U`$, so $`A=(E_1^{-1}\cdots E_k^{-1})\,U=LU`$. $`L`$ is lower triangular, and you can write it down without any extra work: **put each multiplier in the position it cleared**. If you did $`R_2-2R_1`$, then $`\ell_{21}=2`$.

There are two common versions:

| Name | Which factor has 1s on the diagonal |
|---|---|
| Doolittle | $`L`$ |
| Crout | $`U`$ |

Once you have $`LU`$, each new $`\mathbf{b}`$ needs only two easy triangular solves: $`L\mathbf{y}=\mathbf{b}`$, then $`U\mathbf{x}=\mathbf{y}`$.

## 4. Worked example

Find the determinant and inverse of

```math
A=\begin{bmatrix}2&1&3\\1&0&2\\4&1&5\end{bmatrix}.
```

**Step 1: determinant by cofactors,** along row 2, because it contains a zero. The signs there are $`-,+,-`$:

```math
\det A=-1\,(1\cdot5-3\cdot1)+0-2\,(2\cdot1-1\cdot4)=-2+4=2
```

It isn't 0, so the inverse exists.

**Step 2: check it the fast way.** Swap $`R_1\leftrightarrow R_2`$ (one swap), then $`R_2-2R_1`$, $`R_3-4R_1`$, then $`R_3-R_2`$:

```math
\begin{bmatrix}1&0&2\\2&1&3\\4&1&5\end{bmatrix}\to\begin{bmatrix}1&0&2\\0&1&-1\\0&1&-3\end{bmatrix}\to\begin{bmatrix}1&0&2\\0&1&-1\\0&0&-2\end{bmatrix}
```

```math
\det A=(-1)^1\cdot1\cdot1\cdot(-2)=2\;✓
```

**Step 3: all nine cofactors.**

```math
C=\begin{bmatrix}-2&3&1\\-2&-2&2\\2&-1&-1\end{bmatrix}
```

For example, $`C_{12}=-(1\cdot5-2\cdot4)=3`$.

**Step 4: transpose, then divide by 2.**

```math
\mathop{\mathrm{adj}}A=\begin{bmatrix}-2&-2&2\\3&-2&-1\\1&2&-1\end{bmatrix},\qquad A^{-1}=\begin{bmatrix}-1&-1&1\\1.5&-1&-0.5\\0.5&1&-0.5\end{bmatrix}
```

**Always check** one row of $`AA^{-1}`$. Row 1 times column 1: $`2(-1)+1(1.5)+3(0.5)=1`$ ✓

<details><summary>The same thing in NumPy</summary>

```python
import numpy as np

A = np.array([[2, 1, 3], [1, 0, 2], [4, 1, 5]], float)
print(round(np.linalg.det(A), 6))              # 2.0
print(np.round(np.linalg.inv(A), 6).tolist())  # [[-1.0, -1.0, 1.0], [1.5, -1.0, -0.5], [0.5, 1.0, -0.5]]

r = np.array([[1.], [2.], [3.]])               # a column, shape (3, 1)
print((r.T @ r).shape, (r @ r.T).shape)        # (1, 1) (3, 3)
```

</details>

Never test `det(A) == 0` in code. Rounding makes a singular matrix come out as something like `1e-17`, and a perfectly good matrix can have a tiny determinant. Use `np.linalg.matrix_rank` or `np.linalg.cond`.

## 5. Scenarios

### Physics: rotations, reflections and volume

Turning a drone by an angle $`\theta`$ multiplies every position by

```math
R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix},\qquad\det R=\cos^2\theta+\sin^2\theta=1
```

The determinant is 1 because a rotation changes no areas. A mirror, $`\begin{bmatrix}1&0\\0&-1\end{bmatrix}`$, has determinant $`-1`$: the area stays the same, but left and right are exchanged.

**The order matters.** Rotate the point $`(1,0)`$ by 90° and then mirror it: $`(1,0)\to(0,1)\to(0,-1)`$. Mirror first and then rotate: $`(1,0)\to(1,0)\to(0,1)`$. So $`AB\neq BA`$ isn't a technicality. A robot arm that applies its joint rotations in the wrong order reaches the wrong place.

**Stretching a solid.** Heat a block so that it grows by 1%, 2% and 3% along its three axes. The volume is multiplied by $`\det\mathop{\mathrm{diag}}(1.01,1.02,1.03)\approx1.061`$. The determinant *is* the volume factor.

### AI/ML: shapes inside a network

A layer turns a batch of inputs into outputs: $`Y=XW`$. With 32 examples, 768 inputs and 3072 outputs:

```math
\underbrace{Y}_{32\times3072}=\underbrace{X}_{32\times768}\;\underbrace{W}_{768\times3072}
```

Most errors in deep-learning code are shape errors, so write the shapes under every product. Here is single-head attention for a sentence of $`n`$ words, with vectors of length $`d`$:

```math
\underbrace{Q}_{n\times d}\,\underbrace{K^T}_{d\times n}=\underbrace{S}_{n\times n},\qquad\underbrace{S}_{n\times n}\,\underbrace{V}_{n\times d}=\underbrace{\text{output}}_{n\times d}
```

$`S`$ has one score for every *pair* of words. That is why the memory for attention grows with $`n^2`$.

**The order of multiplication costs money.** $`(\mathbf{u}\mathbf{v}^T)\mathbf{x}`$ and $`\mathbf{u}(\mathbf{v}^T\mathbf{x})`$ are equal. For vectors of length 1000 the first needs about 2 000 000 multiplications, the second 2000. "Linear attention" methods use the same regrouping to avoid the $`n\times n`$ matrix.

### Where this comes back

- **Eigenvalues** ([Unit 5](U05_Eigenvalues.md)) are the numbers $`\lambda`$ that make $`\det(A-\lambda I)=0`$.
- **Normalising flows** are generative models whose loss contains $`\log|\det J|`$, the volume factor of section 2. Their layers are designed so that $`J`$ is triangular, because then the determinant is just the product of the diagonal.
- **Gaussians:** the density divides by $`\sqrt{\det\Sigma}`$. If one feature is an exact combination of the others, $`\det\Sigma=0`$ and the formula breaks.

## 6. Mistakes to avoid

1. **Reading an outer product as a number.** $`\mathbf{r}\mathbf{r}^T`$ is a $`k\times k`$ matrix. $`\mathbf{r}^T\mathbf{r}`$ is a number. Write the shapes underneath and you will never mix them up (problem 9).
2. **Dividing by a determinant without a condition.** Whenever you do it, write "if $`\det\neq0`$" next to it.
3. **Output shapes that don't fit.** If $`A`$ is $`m\times n`$, then $`A\mathbf{x}`$ is in $`\mathbb{R}^m`$, not $`\mathbb{R}^n`$.
4. Writing $`\det(2A)=2\det A`$. For $`3\times3`$ it is $`8\det A`$.
5. Forgetting to transpose the cofactors, or forgetting the chessboard signs.
6. Scaling a row during elimination and not correcting the determinant.
7. Cancelling: $`AB=AC`$ does **not** give $`B=C`$ unless $`A`$ is invertible.

## 7. Formula card

| | |
|---|---|
| Shapes | $`(m\times p)(p\times n)=m\times n`$ |
| Reverse the order | $`(AB)^T=B^TA^T`$, $`\;(AB)^{-1}=B^{-1}A^{-1}`$ |
| Cofactor | $`C_{ij}=(-1)^{i+j}M_{ij}`$ |
| Fast determinant | $`(-1)^{\text{swaps}}\times`$ product of pivots (no row scaling) |
| Row moves | swap: $`\times(-1)`$; scale by $`k`$: $`\times k`$; add multiple: no change |
| Rules | $`\det(AB)=\det A\det B`$, $`\;\det A^T=\det A`$, $`\;\det(cA)=c^n\det A`$ |
| Inverse | $`\mathop{\mathrm{adj}}A/\det A`$, with $`\mathop{\mathrm{adj}}A=C^T`$ |
| Invertible when | $`\det\ne0`$, same as $`n`$ pivots, same as $`A\mathbf{x}=\mathbf{0}`$ only for $`\mathbf{x}=\mathbf{0}`$ |
| $`LU`$ | $`U`$ from elimination; multipliers go in $`L`$ |

**Blank-page test.** Without looking, write: the three row-move effects; why two equal rows give 0; why $`A\mathop{\mathrm{adj}}A=(\det A)I`$; the five statements that mean "invertible".

## 8. Practice

Work on paper, then open the [solutions](U02_Matrices_Determinants_Solutions.md).

### Easy
1. Let $`\mathbf{r}=(1,2,3)^T`$. Write the shapes of $`\mathbf{r}^T\mathbf{r}`$ and $`\mathbf{r}\mathbf{r}^T`$, then calculate both.
2. $`A`$ is $`3\times3`$ with $`\det A=5`$. Find $`\det(2A)`$, $`\det(A^{-1})`$, $`\det(A^TA)`$, the determinant after swapping two rows, and the determinant after multiplying row 1 by 3.
3. For this matrix find every minor and cofactor, the determinant, the adjoint and, if it exists, the inverse.
   ```math
   A=\begin{bmatrix}1&2&0\\3&1&1\\0&2&-1\end{bmatrix}
   ```

### Medium
4. Find the determinant by elimination. Does the inverse exist?
   ```math
   B=\begin{bmatrix}1&2&0&1\\2&5&1&0\\-1&0&3&2\\0&1&2&4\end{bmatrix}
   ```
5. For which $`k`$ is this matrix singular? For those values, what do you know about the solutions of $`A\mathbf{x}=\mathbf{0}`$?
   ```math
   \begin{bmatrix}1&1&1\\1&2&k\\1&k&2\end{bmatrix}
   ```
6. Write an elementary matrix for the row move, and factor $`A=\begin{bmatrix}4&2\\3&5\end{bmatrix}`$ as $`LU`$ with 1s on the diagonal of $`L`$.

### Challenge
7. Factor $`A=LU`$ with $`L`$ lower triangular and $`U`$ upper triangular **with 1s on its diagonal**. Then use it to solve $`A\mathbf{x}=(2,3,9)^T`$.
   ```math
   A=\begin{bmatrix}2&4&-2\\1&5&2\\3&3&-4\end{bmatrix}
   ```
8. **Removing one direction (AI).** To delete a concept from an embedding, you multiply by $`P=I_n-\mathbf{v}\mathbf{v}^T`$, where $`\mathbf{v}`$ has length 1. (a) What does $`P`$ do to $`\mathbf{v}`$? To a vector perpendicular to $`\mathbf{v}`$? (b) Show that $`P`$ has no inverse. What does that say about the edit?
9. **A single training example (AI).** For a linear layer with input $`\mathbf{x}\in\mathbb{R}^{768}`$, the gradient of the loss with respect to the weights is $`G=\boldsymbol\delta\mathbf{x}^T`$ with $`\boldsymbol\delta\in\mathbb{R}^{256}`$. Both are non-zero. What are the shape and rank of $`G`$? What is the largest possible rank when you add up the gradients of a batch of 32?
10. **Forces in balance (physics).** Four masses on frictionless rails are joined by springs. The stiffness matrix $`K`$ has the property that every row adds up to 0. (a) Why must it, if moving all masses by the same distance stretches nothing? (b) Find $`\det K`$. (c) What does that mean for the problem "given the forces, find the positions"?

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** section 2.2 (matrices) and section 4.1 (determinant and trace).
- **Strang, *Introduction to Linear Algebra*:** the chapters on matrix multiplication, $`A=LU`$ and determinants.
- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** matrix multiplication seen as a chain of simple moves, with machine-learning examples.
- **Kreyszig, *Advanced Engineering Mathematics*:** determinants, cofactors and inverses, with many drill problems.
