# Unit 6: Singular value decomposition

**You need first:** orthogonal matrices from [Unit 4](U04_Norms_Orthogonality.md) and symmetric eigenvalue problems from [Unit 5](U05_Eigenvalues.md).
**After this unit you can:** find the SVD of a small matrix by hand, build the best low-rank approximation, and say exactly how much it loses.
**Time:** about 2½ hours with the practice.

## 1. Why this exists

Diagonalisation is powerful but picky. The matrix must be square, it needs enough eigenvectors, and those eigenvectors may not be perpendicular. Real data is usually a tall rectangle: 10,000 customers by 50 features.

The **singular value decomposition** works for **every** matrix, of any shape, and always gives perpendicular directions. It also ranks those directions by importance, so you can keep the first few and drop the rest. That is why it sits behind PCA, image compression and recommender systems.

## 2. The idea: every matrix turns a circle into an ellipse

![A unit circle with two perpendicular directions v1 and v2, and the ellipse they become, with perpendicular axes along u1 and u2](../figures/U06.svg)

*For A = [3 0; 4 5]. Two perpendicular input directions land on two perpendicular output directions. The stretch factors are the singular values.*

For any matrix there are perpendicular input directions $`\mathbf{v}_1,\mathbf{v}_2,\dots`$ that stay perpendicular on the way out. Each one is stretched by its own factor:

```math
A\mathbf{v}_i=\sigma_i\mathbf{u}_i
```

That single line is the whole SVD. Eigenvectors ask for *the same direction* in and out. The SVD allows a different direction out, and that freedom is why it always works.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`U`$ | "U" | the output directions, side by side | only habit |
| $`V`$ | "V" | the input directions, side by side | the letter after U |
| $`\Sigma`$ | "capital sigma" | a matrix with the singular values on its diagonal | a Greek S, which fits **s**ingular |
| $`\sigma_i`$ | "sigma i" | a singular value: how strongly direction $`i`$ is stretched | the small Greek s |
| $`\mathbf{u}_i,\;\mathbf{v}_i`$ | "u i, v i" | output direction $`i`$ and input direction $`i`$ | the small letters of $`U`$ and $`V`$ |
| $`r`$ | "the rank" | how many singular values aren't zero | **r**ank |
| $`A_k`$ | "A k" | $`A`$ rebuilt from its $`k`$ strongest layers | $`k`$ is the number you choose to keep |
| $`\Vert A\Vert_2`$ | "the spectral norm" | the largest stretch that $`A`$ can give | the 2 belongs to the ordinary length $`\ell_2`$ |
| $`\Vert A\Vert_F`$ | "the Frobenius norm" | the size of all entries together | Georg **F**robenius |

**Watch out: $`\Sigma`$ has three jobs.** Here it is the matrix of singular values. In [Unit P1](P01_Probability_Basics.md) it is a covariance matrix. And with a letter underneath, $`\sum_i`$, it means "add up". In the same way, $`\sigma`$ is a singular value here, a standard deviation in Unit P1 and the sigmoid function in [Unit 7](U07_Limits_Derivatives.md).

</details>

### 3.1 The statement

Every $`A\in\mathbb{R}^{m\times n}`$ of rank $`r`$ can be written

```math
\underbrace{A}_{m\times n}=\underbrace{U}_{m\times m}\;\underbrace{\Sigma}_{m\times n}\;\underbrace{V^T}_{n\times n}
```

> **Say it:** Every matrix, whatever its shape, does three simple things: it turns, it stretches along perpendicular axes, and it turns again.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`V^T`$ (acts first) | turn the input so that its special directions lie along the axes | a turn changes no lengths |
| $`\Sigma`$ | stretch each axis by its $`\sigma_i`$, and drop or add axes if the shapes differ | all the "strength" of $`A`$ is here |
| $`U`$ (acts last) | turn the result into its final position | again no change of length |

"Turn" may include a mirror image.

</details>

<details><summary>Story: Professor SVD</summary>

The idea is from the 1870s: Eugenio Beltrami and Camille Jordan found it independently. But for almost a hundred years nobody could *compute* it well. That changed with Gene Golub, who published the first effective algorithm with William Kahan in 1965, and an improved one with Christian Reinsch in 1970.

Golub was so attached to his subject that the licence plate of his car said "PROF SVD". Good theory can wait a century for a good algorithm.

Sources: [Professor SVD, MathWorks](https://www.mathworks.com/company/technical-articles/professor-svd.html); [Singular value decomposition, Wikipedia](https://en.wikipedia.org/wiki/Singular_value_decomposition).

</details>

- $`U`$ is orthogonal. Its columns $`\mathbf{u}_i`$ are the **left singular vectors**.
- $`V`$ is orthogonal. Its columns $`\mathbf{v}_i`$ are the **right singular vectors**.
- $`\Sigma`$ has the same shape as $`A`$, with $`\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0`$ on its diagonal and zeros everywhere else. These are the **singular values**.

Read it from right to left: turn ($`V^T`$), stretch ($`\Sigma`$), turn again ($`U`$).

### 3.2 Where the pieces come from

Multiply out, using $`U^TU=I`$ and $`V^TV=I`$:

```math
A^TA=V(\Sigma^T\Sigma)V^T\qquad\qquad AA^T=U(\Sigma\Sigma^T)U^T
```

> **Say it:** $`A^TA`$ means "there and back again". The turn on the output side cancels, and what is left is the input directions, stretched twice. That is why its eigenvalues are the *squares* of the singular values.

These are exactly the diagonalisations of two symmetric matrices. So:

- the $`\mathbf{v}_i`$ are the eigenvectors of $`A^TA`$;
- the $`\mathbf{u}_i`$ are the eigenvectors of $`AA^T`$;
- $`\sigma_i=\sqrt{\lambda_i}`$, where the $`\lambda_i`$ are the non-zero eigenvalues of either one.

### 3.3 Why it always exists

In one sentence: the best input directions are perpendicular, and $`A`$ sends them to outputs that are *still* perpendicular.

<details><summary>The proof, in two steps</summary>

$`A^TA`$ is symmetric, so the spectral theorem gives an orthonormal basis of eigenvectors $`\mathbf{v}_1,\dots,\mathbf{v}_n`$. Its eigenvalues are never negative, because $`\lambda_i=\mathbf{v}_i^TA^TA\mathbf{v}_i=\Vert A\mathbf{v}_i\Vert ^2`$. So $`\sigma_i=\sqrt{\lambda_i}`$ makes sense, and it is the length of $`A\mathbf{v}_i`$.

Now the key step: the outputs are still perpendicular. For $`i\neq j`$,

```math
(A\mathbf{v}_i)^T(A\mathbf{v}_j)=\mathbf{v}_i^T(A^TA\mathbf{v}_j)=\lambda_j\mathbf{v}_i^T\mathbf{v}_j=0.
```

So for $`\sigma_i>0`$ the vectors $`\mathbf{u}_i=A\mathbf{v}_i/\sigma_i`$ are orthonormal. If there are fewer than $`m`$ of them, fill up with any orthonormal vectors. Then $`AV=U\Sigma`$, and multiplying by $`V^T`$ gives $`A=U\Sigma V^T`$. $`\blacksquare`$

</details>

### 3.4 The recipe

1. Compute $`A^TA`$ (or $`AA^T`$ if it is smaller, see the tip).
2. Find its eigenvalues and sort them from largest to smallest. $`\sigma_i=\sqrt{\lambda_i}`$.
3. Find **unit** eigenvectors $`\mathbf{v}_i`$.
4. For each $`\sigma_i>0`$: $`\;\mathbf{u}_i=\dfrac1{\sigma_i}A\mathbf{v}_i`$.
5. If $`U`$ or $`V`$ still needs columns, complete it with unit vectors perpendicular to the ones you have.
6. Write $`V^T`$, not $`V`$, and check one entry.

**Don't find $`U`$ and $`V`$ separately** from $`AA^T`$ and $`A^TA`$. An eigenvector's sign is free, so the two sets may not match, and the product comes out wrong. Step 4 fixes the signs for you.

**Tip.** If $`AA^T`$ is smaller, find the $`\mathbf{u}_i`$ first and use $`\mathbf{v}_i=\tfrac1{\sigma_i}A^T\mathbf{u}_i`$.

### 3.5 A sum of simple layers

Multiplying out $`U\Sigma V^T`$ gives

```math
A=\sigma_1\mathbf{u}_1\mathbf{v}_1^T+\sigma_2\mathbf{u}_2\mathbf{v}_2^T+\dots+\sigma_r\mathbf{u}_r\mathbf{v}_r^T
```

> **Say it:** A matrix is a stack of very simple layers. Each is one pattern down the columns times one pattern along the rows, and its singular value says how much it matters.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{u}_i\mathbf{v}_i^T`$ | a table in which every row is a multiple of the same row | the simplest table there is: rank 1 |
| $`\sigma_i`$ in front | the strength of this layer | sorted, so the important ones come first |
| the sum | put the layers on top of each other | after $`r`$ of them you have all of $`A`$ |

</details>

Each $`\mathbf{u}_i\mathbf{v}_i^T`$ is an outer product, so it is an $`m\times n`$ matrix of rank 1 (Unit 2). The layers come in order of importance.

Everything from Unit 3 can be read off:

| Space | Orthonormal basis |
|---|---|
| Column space of $`A`$ | $`\mathbf{u}_1,\dots,\mathbf{u}_r`$ |
| Row space of $`A`$ | $`\mathbf{v}_1,\dots,\mathbf{v}_r`$ |
| Null space of $`A`$ | $`\mathbf{v}_{r+1},\dots,\mathbf{v}_n`$ |

And **rank = number of non-zero singular values**. (Remember from Unit 5 that this fails for eigenvalues.)

### 3.6 The best low-rank approximation

Keep only the first $`k`$ layers:

```math
A_k=\sum_{i=1}^k\sigma_i\mathbf{u}_i\mathbf{v}_i^T
```

> **Say it:** Keep the $`k`$ strongest layers and throw the rest away.

<!-- live:layers -->

**Eckart–Young theorem:** no matrix of rank $`k`$ or less is closer to $`A`$. The error is known exactly:

```math
\Vert A-A_k\Vert _2=\sigma_{k+1},\qquad\Vert A-A_k\Vert _F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}
```

> **Say it:** The worst error in any direction is the first layer you threw away. The total error is all thrown-away layers together, added like the sides of a right triangle: squares first, then the root.

$`\Vert \cdot\Vert _F`$ is the **Frobenius norm**, the square root of the sum of all squared entries. Since $`\Vert A\Vert _F^2=\sum\sigma_i^2`$, the share of "energy" kept is $`\dfrac{\sigma_1^2+\dots+\sigma_k^2}{\sigma_1^2+\dots+\sigma_r^2}`$.

**Storage.** An $`m\times n`$ matrix needs $`mn`$ numbers; $`A_k`$ needs only $`k(m+n+1)`$.

### 3.7 The spectral norm

$`\Vert A\Vert _2=\max_{\mathbf{x}\neq\mathbf{0}}\dfrac{\Vert A\mathbf{x}\Vert }{\Vert \mathbf{x}\Vert }`$ is the largest stretch $`A`$ can give, and it equals $`\sigma_1`$.

> **Say it:** Try every direction, see how much longer each one gets, and keep the record. The record holder is $`\mathbf{v}_1`$.

**Why.** Write a unit vector as $`\mathbf{x}=\sum c_i\mathbf{v}_i`$ with $`\sum c_i^2=1`$. Then $`\Vert A\mathbf{x}\Vert ^2=\sum\sigma_i^2c_i^2\le\sigma_1^2`$, and $`\mathbf{x}=\mathbf{v}_1`$ reaches it. $`\blacksquare`$

### 3.8 Compared with diagonalisation

| | $`A=PDP^{-1}`$ | $`A=U\Sigma V^T`$ |
|---|---|---|
| Works for | square, with $`n`$ independent eigenvectors | every matrix |
| Directions perpendicular | only guaranteed for symmetric $`A`$ | always |
| Diagonal entries | can be negative or complex | real and $`\ge0`$ |
| In and out directions | the same | different |

For a symmetric positive semi-definite matrix the two agree. For a symmetric matrix with negative eigenvalues, $`\sigma_i=|\lambda_i|`$, and the minus sign moves into $`\mathbf{u}_i`$.

## 4. Worked example

Find the SVD of

```math
A=\begin{bmatrix}4&7&5\\-4&5&7\end{bmatrix}.
```

**Step 1.** $`AA^T`$ is only $`2\times2`$, so get the singular values there:

```math
AA^T=\begin{bmatrix}90&54\\54&90\end{bmatrix},\qquad\lambda^2-180\lambda+5184=(\lambda-144)(\lambda-36)=0
```

So $`\sigma_1=12`$ and $`\sigma_2=6`$. ($`A^TA`$ has the same two, plus a 0.)

**Step 2: $`\mathbf{u}`$'s.** $`\lambda=144`$ gives $`\mathbf{u}_1=\tfrac1{\sqrt2}(1,1)`$ and $`\lambda=36`$ gives $`\mathbf{u}_2=\tfrac1{\sqrt2}(1,-1)`$.

**Step 3: $`\mathbf{v}`$'s from the $`\mathbf{u}`$'s,** using $`\mathbf{v}_i=\tfrac1{\sigma_i}A^T\mathbf{u}_i`$:

```math
\mathbf{v}_1=\frac1{12\sqrt2}(0,12,12)=\frac1{\sqrt2}(0,1,1),\qquad\mathbf{v}_2=\frac1{6\sqrt2}(8,2,-2)=\frac1{\sqrt{18}}(4,1,-1)
```

**Step 4: complete $`V`$.** $`\mathbf{v}_3`$ must be perpendicular to both. From $`x_2+x_3=0`$ and $`4x_1+x_2-x_3=0`$: take $`x_2=2`$, $`x_3=-2`$, $`x_1=-1`$, so $`\mathbf{v}_3=\tfrac13(-1,2,-2)`$.

```math
A=\underbrace{\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{U}\underbrace{\begin{bmatrix}12&0&0\\0&6&0\end{bmatrix}}_{\Sigma}\underbrace{\begin{bmatrix}0&\tfrac1{\sqrt2}&\tfrac1{\sqrt2}\\\tfrac4{\sqrt{18}}&\tfrac1{\sqrt{18}}&-\tfrac1{\sqrt{18}}\\-\tfrac13&\tfrac23&-\tfrac23\end{bmatrix}}_{V^T}
```

**Step 5: as layers.**

```math
A=\underbrace{\begin{bmatrix}0&6&6\\0&6&6\end{bmatrix}}_{\sigma_1\mathbf{u}_1\mathbf{v}_1^T}+\underbrace{\begin{bmatrix}4&1&-1\\-4&-1&1\end{bmatrix}}_{\sigma_2\mathbf{u}_2\mathbf{v}_2^T}
```

The sum is $`A`$ ✓. The first layer alone is the best rank-1 approximation. Its error is $`\sigma_2=6`$, and it keeps $`\tfrac{144}{144+36}=80\%`$ of the energy.

<details><summary>The same thing in NumPy</summary>

```python
import numpy as np

A = np.array([[4, 7, 5], [-4, 5, 7]], float)
U, s, Vt = np.linalg.svd(A)                    # gives V transposed, and s as a list
print(np.round(s, 6).tolist())                 # [12.0, 6.0]
S = np.zeros_like(A); S[:2, :2] = np.diag(s)
print(np.allclose(U @ S @ Vt, A))              # True
A1 = s[0] * np.outer(U[:, 0], Vt[0])
print(np.allclose(A1, [[0, 6, 6], [0, 6, 6]])) # True
print(round(np.linalg.norm(A - A1, 2), 6))     # 6.0
```

</details>

NumPy may return some $`\mathbf{u}_i`$ and $`\mathbf{v}_i`$ with both signs flipped. The product is the same.

## 5. Scenarios

### Physics: shearing a rubber sheet

Push the top of a square rubber sheet sideways by one side length. Every point moves by

```math
F=\begin{bmatrix}1&1\\0&1\end{bmatrix}
```

Where does the rubber stretch most, and by how much? The eigenvalues of $`F`$ are no help: they are 1 and 1. The singular values answer the question:

```math
F^TF=\begin{bmatrix}1&1\\1&2\end{bmatrix},\qquad\lambda=\frac{3\pm\sqrt5}2,\qquad\sigma_1\approx1.618,\quad\sigma_2\approx0.618
```

A line drawn along $`\mathbf{v}_1`$ becomes 62% longer, and one along $`\mathbf{v}_2`$ becomes 38% shorter. The two are perpendicular before and after. Engineers call them the *principal stretches*, and the rubber tears along them first. The product is $`\sigma_1\sigma_2=1=\det F`$: the area hasn't changed.

### AI/ML: what do these people like?

Four people rate three films from 1 to 5:

| | Space opera | Robot war | Love story |
|---|---|---|---|
| Asha | 5 | 4 | 1 |
| Ben | 4 | 5 | 1 |
| Chen | 1 | 1 | 5 |
| Dina | 2 | 1 | 4 |

The singular values are about 10.1, 5.4 and 1.1. Two layers keep about 99% of the energy. So twelve ratings are really about **two tastes**: roughly "how highly do you rate films" and "science fiction or romance". Nobody told the matrix about genres. It found them.

Recommender systems use the same idea on a huge scale: store a few "taste" numbers for each person and each film, and multiply them to predict a missing rating. (Real rating tables are mostly empty, so the factors are fitted only to the ratings that exist.)

### AI/ML: compressing an image or a layer

A $`1000\times1000`$ matrix needs 1 000 000 numbers. Keep $`k=50`$ layers, and you need $`50\cdot2001=100\,050`$, ten times fewer. Photographs, and many weight matrices, have singular values that fall quickly, so little is lost. Random noise has no such structure: all its singular values are of similar size, and it can't be compressed this way.

### Where this comes back

- **PCA** ([Unit 13](U13_PCA.md)) is the SVD of centred data.
- **Robot vision:** the rotation between two camera pictures is read from the SVD of a $`3\times3`$ matrix.
- **Numerical safety:** $`\sigma_1/\sigma_n`$ is the *condition number*. When it is huge, small errors in the data give large errors in the answer (problem 9).

## 6. Mistakes to avoid

1. Writing $`V`$ where $`V^T`$ belongs. The $`\mathbf{v}_i`$ are the **rows** of $`V^T`$.
2. Forgetting the square root: $`\sigma_i=\sqrt{\lambda_i}`$.
3. Not normalising the eigenvectors.
4. Giving $`\Sigma`$ the wrong shape. It has the shape of $`A`$.
5. Not sorting the singular values from largest to smallest.
6. Finding $`U`$ and $`V`$ separately, with signs that don't match (3.4).
7. Saying "$`A^TA`$ is positive definite". In general it is only positive *semi*-definite. It is definite only if the columns of $`A`$ are independent.
8. Taking singular values for eigenvalues. A shear has eigenvalues 1 and 1, but it clearly stretches things.

**A trick worth remembering:** insert $`U^TU=I`$ or $`V^TV=I`$ in the middle of a product. It solves many proofs about the SVD (problem 7).

## 7. Formula card

| | |
|---|---|
| SVD | $`A=U\Sigma V^T`$, shapes $`(m\times m)(m\times n)(n\times n)`$ |
| Core relation | $`A\mathbf{v}_i=\sigma_i\mathbf{u}_i`$ |
| $`V`$, $`U`$ | eigenvectors of $`A^TA`$ and of $`AA^T`$ |
| Singular values | $`\sigma_i=\sqrt{\lambda_i(A^TA)}`$, sorted, $`\ge0`$ |
| Layers | $`A=\sum\sigma_i\mathbf{u}_i\mathbf{v}_i^T`$ |
| Rank | number of non-zero $`\sigma_i`$ |
| Best rank $`k`$ | first $`k`$ layers |
| Error | $`\Vert A-A_k\Vert _2=\sigma_{k+1}`$; Frobenius: root of the sum of the dropped $`\sigma_i^2`$ |
| Spectral norm | $`\Vert A\Vert _2=\sigma_1`$ |
| Frobenius norm | $`\Vert A\Vert _F^2=\sum\sigma_i^2`$ |
| Storage | $`k(m+n+1)`$ instead of $`mn`$ |

**Blank-page test.** Without looking, write: the statement with shapes; why $`A\mathbf{v}_i`$ and $`A\mathbf{v}_j`$ are perpendicular; the six-step recipe; the rank-$`k`$ error formulas; why $`\Vert A\Vert _2=\sigma_1`$.

## 8. Practice

Work on paper, then open the [solutions](U06_SVD_Solutions.md).

### Easy
1. Write down the SVD of $`\begin{bmatrix}3&0\\0&-2\end{bmatrix}`$ without computing any eigenvalues.
2. A $`5\times3`$ matrix has singular values $`10,4,1`$. Find its rank, $`\Vert A\Vert _2`$, the spectral-norm errors of $`A_1`$ and $`A_2`$, and the energy each keeps.
3. A $`4000\times1000`$ weight matrix is stored with $`k=100`$ layers. How many numbers is that, and how much smaller than the original? From which $`k`$ on does it save nothing?

### Medium
4. Find the SVD of $`\begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix}`$.
5. **One taste (AI).** Three people rate two films: $`R=\begin{bmatrix}2&4\\1&2\\3&6\end{bmatrix}`$. (a) Why is there only one non-zero singular value? (b) Find $`\sigma_1`$, $`\mathbf{u}_1`$, $`\mathbf{v}_1`$. (c) A new person gives the first film 2.5. What does the model predict for the second?

### Challenge
6. $`A=\begin{bmatrix}-1.5&3.5\\3.5&-1.5\end{bmatrix}`$. Find its eigenvalues, its singular values and its best rank-1 approximation. What is the trap?
7. **Rotation and stretch (physics).** Every change of shape $`F`$ (a square, invertible matrix) can be split into a pure stretch $`S`$ followed by a rotation or reflection $`R`$: $`F=RS`$, with $`S`$ symmetric positive definite and $`R`$ orthogonal. (a) Show that $`UV^T`$ is orthogonal. (b) Use the SVD to find $`R`$ and $`S`$. (c) Do it for $`F=\begin{bmatrix}0&-1\\2&0\end{bmatrix}`$ and describe the result.
8. Prove that $`A^TA`$ and $`AA^T`$ have the same non-zero eigenvalues, without using the SVD.
9. **A dangerous matrix.** $`A=\begin{bmatrix}1&1\\1&1.001\end{bmatrix}`$. (a) Solve $`A\mathbf{x}=(2,2)`$ and $`A\mathbf{x}=(2,2.001)`$. (b) The right-hand sides differ by 0.05%. By how much do the answers differ? (c) Estimate $`\sigma_1`$ and $`\sigma_2`$ from the trace of $`A^TA`$ and from $`\det A`$, and explain what you saw.

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 4.5 (SVD) and 4.6 (matrix approximation).
- **Strang, *Introduction to Linear Algebra*:** the chapter on the SVD, with image compression and geometry.
- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** the SVD and matrix factorisation for recommender systems.
