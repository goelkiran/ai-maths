# Unit 5: Eigenvalues, diagonalisation and Cholesky

**You need first:** determinants from [Unit 2](U02_Matrices_Determinants.md), null spaces from [Unit 3](U03_Vector_Spaces_Rank.md), orthogonal matrices from [Unit 4](U04_Norms_Orthogonality.md).
**After this unit you can:** find eigenvalues and eigenvectors, take a matrix to a high power, decide whether a matrix can be diagonalised, and factor a positive definite matrix as $`LL^T`$.
**Time:** about 3 hours with the practice.

## 1. Why this exists

Applying the same matrix again and again is common: a Markov chain stepping forward, a recurrent network, the power method. Working out $`A^{100}`$ by multiplying is hopeless by hand and tells you nothing.

But a **diagonal** matrix is easy: $`\mathop{\mathrm{diag}}(2,3)^{100}=\mathop{\mathrm{diag}}(2^{100},3^{100})`$. So the question is: *can I look at $`A`$ from a direction in which it acts like a diagonal matrix?* Those directions are the eigenvectors.

## 2. The idea: directions that don't turn

![The matrix stretches (1,1) to (3,3), keeps (1,-1) fixed, and turns (1,0) to (2,1)](../figures/U05.svg)

*Before (blue) and after (orange) applying A = [2 1; 1 2]. The first two directions are eigenvectors; the third isn't.*

```math
\begin{bmatrix}2&1\\1&2\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=3\begin{bmatrix}1\\1\end{bmatrix},\qquad\begin{bmatrix}2&1\\1&2\end{bmatrix}\begin{bmatrix}1\\-1\end{bmatrix}=1\begin{bmatrix}1\\-1\end{bmatrix}
```

Along an eigenvector, the whole matrix behaves like a single number. Any other vector can be split into eigenvector pieces, and each piece just gets scaled.

## 3. The maths

### 3.1 Definition

For a square matrix $`A`$, a number $`\lambda`$ is an **eigenvalue** with **eigenvector** $`\mathbf{x}`$ if

```math
A\mathbf{x}=\lambda\mathbf{x},\qquad\mathbf{x}\neq\mathbf{0}.
```

$`\mathbf{x}`$ must not be $`\mathbf{0}`$, but $`\lambda`$ may be 0. Any non-zero multiple of $`\mathbf{x}`$ is also an eigenvector.

### 3.2 How to find them

Rewrite it as $`(A-\lambda I)\mathbf{x}=\mathbf{0}`$. This has a non-zero solution exactly when $`A-\lambda I`$ is singular (Unit 2). So:

1. Solve the **characteristic equation** $`\det(A-\lambda I)=0`$.
2. For each root $`\lambda`$, the eigenvectors are the null space of $`A-\lambda I`$ (Unit 1).

For $`2\times2`$ you can write the equation straight down:

```math
\lambda^2-(\mathop{\mathrm{tr}}A)\,\lambda+\det A=0
```

Don't stop after step 1. The characteristic equation is only a tool.

### 3.3 Two free checks: trace and determinant

The **trace** is the sum of the diagonal entries.

```math
\boxed{\;\lambda_1+\dots+\lambda_n=\mathop{\mathrm{tr}}A\qquad\qquad\lambda_1\lambda_2\cdots\lambda_n=\det A\;}
```

**Why.** Write $`p(\lambda)=\det(A-\lambda I)=(\lambda_1-\lambda)\cdots(\lambda_n-\lambda)`$. Put $`\lambda=0`$: $`\det A=\lambda_1\cdots\lambda_n`$. For the trace, compare the $`\lambda^{n-1}`$ terms. On the right the coefficient is $`(-1)^{n-1}\sum\lambda_i`$. On the left, only the product of the diagonal, $`(a_{11}-\lambda)\cdots(a_{nn}-\lambda)`$, reaches that power, which gives $`(-1)^{n-1}\sum a_{ii}`$. $`\blacksquare`$

Repeated roots count as many times as they occur, and complex roots count too.

### 3.4 Eigenvalues of related matrices

If $`A\mathbf{x}=\lambda\mathbf{x}`$, then with the **same** $`\mathbf{x}`$:

| Matrix | Eigenvalue | Why |
|---|---|---|
| $`A^k`$ | $`\lambda^k`$ | apply $`A`$ again and again |
| $`A^{-1}`$ | $`1/\lambda`$ | multiply $`A\mathbf{x}=\lambda\mathbf{x}`$ by $`A^{-1}`$ |
| $`A+cI`$ | $`\lambda+c`$ | $`A\mathbf{x}+c\mathbf{x}`$ |
| $`cA`$ | $`c\lambda`$ | $`c\lambda\mathbf{x}`$ |

Combine the first row with 3.3:

```math
\mathop{\mathrm{tr}}(A^k)=\sum\lambda_i^k,\qquad\det(A^k)=(\det A)^k
```

$`A^T`$ has the same eigenvalues as $`A`$, because $`\det(A^T-\lambda I)=\det(A-\lambda I)`$, but usually different eigenvectors. **Similar** matrices $`A`$ and $`P^{-1}AP`$ also share their eigenvalues.

### 3.5 How many eigenvectors?

- **Algebraic multiplicity** of $`\lambda`$: how many times it is a root.
- **Geometric multiplicity**: the dimension of the null space of $`A-\lambda I`$, that is, how many independent eigenvectors it has.

Always $`1\le\text{geometric}\le\text{algebraic}`$.

**Eigenvectors for different eigenvalues are independent.** For two: suppose $`c_1\mathbf{x}_1+c_2\mathbf{x}_2=\mathbf{0}`$. Apply $`A`$: $`c_1\lambda_1\mathbf{x}_1+c_2\lambda_2\mathbf{x}_2=\mathbf{0}`$. Subtract $`\lambda_2`$ times the first equation: $`c_1(\lambda_1-\lambda_2)\mathbf{x}_1=\mathbf{0}`$. Since $`\lambda_1\ne\lambda_2`$ and $`\mathbf{x}_1\neq\mathbf{0}`$, $`c_1=0`$, and then $`c_2=0`$. The same step, repeated, works for any number. $`\blacksquare`$

### 3.6 Diagonalisation

Suppose $`A`$ has $`n`$ independent eigenvectors. Put them in the columns of $`P`$ and the matching eigenvalues in the diagonal matrix $`D`$. Column by column, $`AP=PD`$. So

```math
A=PDP^{-1},\qquad A^k=PD^kP^{-1}
```

The second holds because the inner $`P^{-1}P`$ cancel: $`PDP^{-1}PDP^{-1}=PD^2P^{-1}`$.

**When does it work?** Exactly when there are $`n`$ independent eigenvectors. That is guaranteed if all $`n`$ eigenvalues are different. If some repeat, check that geometric = algebraic for each.

| Matrix | Eigenvalues | Independent eigenvectors | Diagonalisable? |
|---|---|---|---|
| $`\begin{bmatrix}1&0\\0&1\end{bmatrix}`$ | 1, 1 | 2 | yes |
| $`\begin{bmatrix}0&1\\0&0\end{bmatrix}`$ | 0, 0 | 1 | no |
| $`\begin{bmatrix}1&0\\0&0\end{bmatrix}`$ | 1, 0 | 2 | yes, but not invertible |
| $`\begin{bmatrix}1&1\\0&1\end{bmatrix}`$ | 1, 1 | 1 | no, but invertible |

**Two separate questions.** *Invertible* asks whether 0 is an eigenvalue. *Diagonalisable* asks whether there are enough eigenvectors. Neither answers the other, as the table shows.

### 3.7 Symmetric matrices: everything works

**Spectral theorem.** If $`A`$ is real and symmetric, then all its eigenvalues are real, and there is an orthonormal basis of eigenvectors. So

```math
A=Q\Lambda Q^T\qquad(Q\text{ orthogonal, so no inverse to compute}).
```

**Why eigenvectors for different eigenvalues are perpendicular.** Let $`A\mathbf{x}=\lambda\mathbf{x}`$ and $`A\mathbf{y}=\mu\mathbf{y}`$. Work out $`\mathbf{x}^TA\mathbf{y}`$ in two ways. It is $`\mu\,\mathbf{x}^T\mathbf{y}`$. It is also $`(A\mathbf{x})^T\mathbf{y}=\lambda\,\mathbf{x}^T\mathbf{y}`$, using $`A^T=A`$. So $`(\lambda-\mu)\,\mathbf{x}^T\mathbf{y}=0`$, and since $`\lambda\neq\mu`$, $`\mathbf{x}^T\mathbf{y}=0`$. $`\blacksquare`$

**Why the eigenvalues are real.** Allow $`\mathbf{x}`$ to be complex and let $`\mathbf{x}^H`$ be its conjugate transpose. Then $`\mathbf{x}^HA\mathbf{x}`$ equals its own conjugate, so it is real. It also equals $`\lambda\,\mathbf{x}^H\mathbf{x}`$, and $`\mathbf{x}^H\mathbf{x}`$ is real and positive. So $`\lambda`$ is real. $`\blacksquare`$

The last part, that there are always enough eigenvectors even when eigenvalues repeat, is stated here without proof. The books in section 9 prove it.

### 3.8 Positive definite means positive eigenvalues

For symmetric $`A`$: **positive definite $`\iff`$ all $`\lambda_i>0`$**, and positive semi-definite $`\iff`$ all $`\lambda_i\ge0`$.

**Why.** If $`A`$ is positive definite and $`A\mathbf{x}=\lambda\mathbf{x}`$, then $`0<\mathbf{x}^TA\mathbf{x}=\lambda\Vert \mathbf{x}\Vert ^2`$, so $`\lambda>0`$. Conversely, let $`\mathbf{y}=Q^T\mathbf{x}`$. Then $`\mathbf{x}^TA\mathbf{x}=\mathbf{y}^T\Lambda\mathbf{y}=\sum\lambda_iy_i^2>0`$ for $`\mathbf{x}\neq\mathbf{0}`$. $`\blacksquare`$

### 3.9 Cholesky

A symmetric positive definite $`A`$ can be written $`A=LL^T`$, with $`L`$ lower triangular and positive diagonal. It is $`LU`$ with half the work. Compare entries, column by column:

```math
\ell_{11}=\sqrt{a_{11}},\quad\ell_{21}=\frac{a_{21}}{\ell_{11}},\quad\ell_{31}=\frac{a_{31}}{\ell_{11}}
```

```math
\ell_{22}=\sqrt{a_{22}-\ell_{21}^2},\quad\ell_{32}=\frac{a_{32}-\ell_{31}\ell_{21}}{\ell_{22}},\quad\ell_{33}=\sqrt{a_{33}-\ell_{31}^2-\ell_{32}^2}
```

If a square root of a negative number or zero appears, $`A`$ was not positive definite. That makes this the quickest test on a computer.

## 4. Worked example

For $`A=\begin{bmatrix}1&4\\2&3\end{bmatrix}`$ find the eigenvalues, the eigenvectors, the diagonalisation and a formula for $`A^k`$.

**Step 1.** $`\mathop{\mathrm{tr}}A=4`$ and $`\det A=3-8=-5`$, so

```math
\lambda^2-4\lambda-5=(\lambda-5)(\lambda+1)=0\quad\Longrightarrow\quad\lambda=5,\;-1
```

**Step 2: eigenvectors.**

- $`\lambda=5`$: $`\;A-5I=\begin{bmatrix}-4&4\\2&-2\end{bmatrix}`$ gives $`x_1=x_2`$, so $`\mathbf{x}=(1,1)`$.
- $`\lambda=-1`$: $`\;A+I=\begin{bmatrix}2&4\\2&4\end{bmatrix}`$ gives $`x_1=-2x_2`$, so $`\mathbf{x}=(-2,1)`$.

**Always check:** $`A(1,1)=(5,5)`$ ✓ and $`A(-2,1)=(2,-1)=-1\cdot(-2,1)`$ ✓

**Step 3.**

```math
P=\begin{bmatrix}1&-2\\1&1\end{bmatrix},\quad D=\begin{bmatrix}5&0\\0&-1\end{bmatrix},\quad P^{-1}=\frac13\begin{bmatrix}1&2\\-1&1\end{bmatrix}
```

Keep the order: column 1 of $`P`$ goes with entry 1 of $`D`$.

**Step 4.**

```math
A^k=PD^kP^{-1}=\frac13\begin{bmatrix}5^k+2(-1)^k&2\cdot5^k-2(-1)^k\\5^k-(-1)^k&2\cdot5^k+(-1)^k\end{bmatrix}
```

For $`k=1`$ this returns $`A`$ ✓, and $`k=3`$ gives $`\begin{bmatrix}41&84\\42&83\end{bmatrix}`$.

### The same thing in NumPy

```python
import numpy as np

A = np.array([[1, 4], [2, 3]], float)
lam, P = np.linalg.eig(A)                          # columns of P are unit eigenvectors
print(sorted(np.round(lam, 6).tolist()))           # [-1.0, 5.0]
print(np.allclose(P @ np.diag(lam) @ np.linalg.inv(P), A))        # True
print(np.round(P @ np.diag(lam**3) @ np.linalg.inv(P)).tolist())  # [[41.0, 84.0], [42.0, 83.0]]

S = np.array([[4, 2, -2], [2, 5, 1], [-2, 1, 6]], float)          # symmetric
print(np.all(np.linalg.eigvalsh(S) > 0))           # True, so positive definite
print(np.round(np.linalg.cholesky(S), 6).tolist()) # [[2.0, 0.0, 0.0], [1.0, 2.0, 0.0], [-1.0, 1.0, 2.0]]
```

For symmetric matrices use `eigh` or `eigvalsh`. They are faster and always return real values.

## 5. Scenarios

### Physics: two masses and three springs

Two masses of 1 kg sit between two walls, joined by three equal springs of stiffness $`k=1`$. Let $`x_1`$ and $`x_2`$ be their distances from rest. Each spring pulls in proportion to how far it is stretched:

```math
\begin{aligned}\ddot x_1&=-2x_1+x_2\\\ddot x_2&=x_1-2x_2\end{aligned}\qquad\text{or}\qquad\ddot{\mathbf{x}}=-K\mathbf{x},\quad K=\begin{bmatrix}2&-1\\-1&2\end{bmatrix}
```

The two equations are tangled: each mass affects the other. The eigenvectors untangle them.

| Eigenvalue | Eigenvector | Motion |
|---|---|---|
| 1 | $`(1,1)`$ | both masses swing together; the middle spring never stretches |
| 3 | $`(1,-1)`$ | they swing against each other; the middle spring works hardest |

Along an eigenvector, $`\ddot{\mathbf{x}}=-\lambda\mathbf{x}`$, which is one simple oscillator with angular frequency $`\omega=\sqrt\lambda`$: 1 and 1.73. Every possible motion, however messy it looks, is a mix of these two **modes**. Engineers do the same with bridges and aircraft wings, to make sure that wind or an engine never shakes them at one of these frequencies.

### AI/ML: PageRank

Three web pages link to each other. Page 1 links to 2 and 3, page 2 links to 1 and 3, and page 3 links to 1. A surfer follows a random link each time. Column $`j`$ says where the surfer goes from page $`j`$:

```math
A=\begin{bmatrix}0&\tfrac12&1\\\tfrac12&0&0\\\tfrac12&\tfrac12&0\end{bmatrix}
```

After many clicks, the share of time spent on each page stops changing: $`A\mathbf{x}=\mathbf{x}`$. So the ranking is an **eigenvector with eigenvalue 1**. Solving it gives $`x_2=\tfrac12x_1`$ and $`x_3=\tfrac34x_1`$, or as shares:

```math
\mathbf{x}=\tfrac19(4,2,3)\approx(0.44,\,0.22,\,0.33)
```

Page 1 ranks first. Pages 2 and 3 both get half of page 1's vote, but page 3 also gets one from page 2.

For billions of pages nobody solves equations. You just multiply by $`A`$ again and again. Each step shrinks every part except the one with eigenvalue 1. This is the **power method**.

### AI/ML: exploding and vanishing gradients

A recurrent network multiplies by the same matrix at every time step, and so does its gradient on the way back. Along an eigenvector, 50 steps multiply by $`\lambda^{50}`$:

```math
1.1^{50}\approx117\qquad\qquad0.9^{50}\approx0.005
```

A tiny difference in $`\lambda`$ decides between a gradient that explodes and one that disappears. Gates (LSTM), residual connections, orthogonal initialisation and gradient clipping are all answers to this one fact.

### Where this comes back

- **PCA** ([Unit 13](U13_PCA.md)): the principal components are the eigenvectors of the covariance matrix.
- **The SVD** ([Unit 6](U06_SVD.md)) is built from the eigenvectors of $`A^TA`$.
- **Minimum, maximum or saddle** ([Unit 9](U09_Taylor_Hessian.md)): the signs of the eigenvalues of the Hessian decide.
- **Gradient descent** ([Unit 10](U10_Gradient_Descent_Convexity.md)): the largest eigenvalue of the Hessian limits the learning rate.
- **Sampling from a Gaussian:** if $`\Sigma=LL^T`$ and $`\mathbf{z}`$ is standard normal, then $`L\mathbf{z}`$ has covariance $`\Sigma`$.

## 6. Mistakes to avoid

1. **Inventing a rule for the trace of a power.** $`\mathop{\mathrm{tr}}(A^k)`$ is the **sum** $`\sum\lambda_i^k`$. It isn't $`\mathop{\mathrm{tr}}(A)`$ times something.
2. **Stopping at the characteristic equation.** Solve it. For $`3\times3`$, try small whole numbers that divide the determinant.
3. **An eigenvector of the wrong size.** For a $`k\times k`$ matrix it has $`k`$ entries.
4. Giving $`\mathbf{0}`$ as an eigenvector. If you only find $`\mathbf{0}`$, your $`\lambda`$ is wrong.
5. Columns of $`P`$ in a different order from the entries of $`D`$.
6. Using $`P^T`$ instead of $`P^{-1}`$ when $`A`$ isn't symmetric.
7. Concluding "repeated eigenvalue, so not diagonalisable". The identity matrix disproves it.
8. **"The rank is the number of non-zero eigenvalues."** This is false in general: $`\begin{bmatrix}0&1\\0&0\end{bmatrix}`$ has rank 1 and no non-zero eigenvalue. It is true for diagonalisable matrices, which includes all symmetric ones.

## 7. Formula card

| | |
|---|---|
| Definition | $`A\mathbf{x}=\lambda\mathbf{x}`$, $`\mathbf{x}\neq\mathbf{0}`$ |
| Find $`\lambda`$ | $`\det(A-\lambda I)=0`$; for $`2\times2`$: $`\lambda^2-\mathop{\mathrm{tr}}\lambda+\det=0`$ |
| Find $`\mathbf{x}`$ | null space of $`A-\lambda I`$ |
| Checks | $`\sum\lambda_i=\mathop{\mathrm{tr}}A`$, $`\;\prod\lambda_i=\det A`$ |
| Powers | $`A^k`$ has $`\lambda^k`$; $`\mathop{\mathrm{tr}}A^k=\sum\lambda_i^k`$ |
| Inverse, shift | $`1/\lambda`$; $`\;\lambda+c`$ |
| Diagonalise | $`A=PDP^{-1}`$ when there are $`n`$ independent eigenvectors |
| Distinct eigenvalues | always diagonalisable |
| Invertible | 0 is not an eigenvalue |
| Symmetric | real $`\lambda`$, orthonormal eigenvectors, $`A=Q\Lambda Q^T`$ |
| Positive definite | symmetric with all $`\lambda_i>0`$; $`A=LL^T`$ |

**Blank-page test.** Without looking, write: why $`\det(A-\lambda I)=0`$; the trace and determinant rules; why $`A^k=PD^kP^{-1}`$; why a symmetric matrix has perpendicular eigenvectors; one matrix that is invertible but not diagonalisable, and one the other way round.

## 8. Practice

Work on paper, then open the [solutions](U05_Eigenvalues_Solutions.md).

### Easy
1. Find the eigenvalues and eigenvectors of $`\begin{bmatrix}4&1\\2&3\end{bmatrix}`$ and check the trace and determinant.
2. A $`3\times3`$ matrix $`A`$ has eigenvalues $`2,3,-1`$. Find $`\mathop{\mathrm{tr}}A`$, $`\det A`$, and the eigenvalues of $`A^2`$, $`A^{-1}`$ and $`A+2I`$. Is $`A`$ invertible? Is it diagonalisable?
3. Find the $`2\times2`$ matrix that has eigenvector $`(1,1)`$ with eigenvalue 4 and eigenvector $`(1,-1)`$ with eigenvalue $`-2`$.

### Medium
4. Compute $`A^9`$ for $`A=\begin{bmatrix}1&2\\2&-1\end{bmatrix}`$ without repeated multiplication.
5. **Switching apps.** Each month 10% of the users of app 1 move to app 2, and 20% of the users of app 2 move to app 1. (a) Write the matrix. (b) Find its eigenvalues. (c) What are the shares in the long run? (d) How far from the long-run shares is the market after 10 months, compared with the start?
6. Find the Cholesky factor of $`\begin{bmatrix}4&2&-2\\2&5&1\\-2&1&6\end{bmatrix}`$.

### Challenge
7. A matrix has three different real eigenvalues and size $`3\times3`$. Must it be (a) invertible, (b) diagonalisable? Give a proof or a counterexample for each.
8. Without multiplying matrices, find (i) $`\mathop{\mathrm{tr}}(C^7)`$ and (ii) $`\det(C^6)`$.
   ```math
   C=\begin{bmatrix}11&-6&3\\5&0&-1\\-8&8&-6\end{bmatrix}
   ```
9. **A tiny recurrent network (AI).** $`\mathbf{h}_t=W\mathbf{h}_{t-1}`$ with $`W=\begin{bmatrix}1&0.1\\0.1&1\end{bmatrix}`$ and $`\mathbf{h}_0=(1,0)`$. (a) Find the eigenvalues and eigenvectors. (b) Find $`\mathbf{h}_{50}`$. (c) Why does an orthogonal $`W`$ avoid the problem?
10. **Three masses (physics).** Three equal masses and four equal springs between two walls give $`K=\begin{bmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{bmatrix}`$. Find the three modes and their frequencies. Describe each motion in words.
11. **One training example (AI).** One step of gradient descent on the loss $`\tfrac12(\mathbf{w}^T\mathbf{x}-y)^2`$ multiplies the error in $`\mathbf{w}`$ by $`M=I-\eta\,\mathbf{x}\mathbf{x}^T`$. Here $`\mathbf{x}\in\mathbb{R}^n`$ isn't $`\mathbf{0}`$. (a) Find all eigenvalues of $`\mathbf{x}\mathbf{x}^T`$, and then those of $`M`$. (b) For which learning rates $`\eta`$ does no part of the error grow? (c) Which parts of the error never change, and why?

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 4.1 to 4.4 (trace, eigenvalues, Cholesky, diagonalisation).
- **Strang, *Introduction to Linear Algebra*:** the chapter on eigenvalues, including systems of differential equations and symmetric matrices.
- **Kreyszig, *Advanced Engineering Mathematics*:** matrix eigenvalue problems, with vibrating systems.
- **Hoffman & Kunze, *Linear Algebra*:** a full proof of the spectral theorem.
