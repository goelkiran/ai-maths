# Unit 13: Principal component analysis (PCA)

**You need first:** projections from [Unit 4](U04_Norms_Orthogonality.md), symmetric matrices from [Unit 5](U05_Eigenvalues.md), the SVD from [Unit 6](U06_SVD.md), Lagrange multipliers from [Unit 12](U12_Constrained_Optimisation.md).
**After this unit you can:** find principal components by hand, project and rebuild data, say how much variance is kept, and prove why it works.
**Time:** about 3 hours with the practice.

## 1. Why this exists

Real data has many columns, and many of them say nearly the same thing. Height, weight and shoe size rise together, so three numbers per person carry little more than one number's worth of information. PCA finds the few directions that carry most of the information, so you can plot, store or model the data with far fewer numbers.

It uses almost everything so far: projections, eigenvectors, the SVD and Lagrange multipliers all meet here.

## 2. The idea: look along the direction where the data spreads most

![The same eight points projected onto two different lines](../figures/U13.svg)

*The same eight points (black) and their shadows (coloured) on two lines. The grey drops are the information lost.*

Replace each point by its shadow on a line. On the left the shadows are spread out, so you can still tell the points apart. On the right they bunch together, and most of the information is gone. PCA picks the line with the **most spread-out shadows**. That is also the line with the **shortest grey drops**, as section 3.4 proves.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`N`$ | "N" | how many data points | **n**umber |
| $`D`$ | "D" | how many features each point has | **d**imension |
| $`M`$ | "M" | how many directions you keep | the letter before N; always at most $`D`$ |
| $`X`$ | "X" | all centred points in one table | capital of $`\mathbf{x}`$, one data point |
| $`S`$ | "S" | the covariance matrix of the data | the Latin partner of $`\Sigma`$, which is kept for the true covariance |
| $`\mathbf{b}`$ | "b" | a direction to project on, of length 1 | a **b**asis vector of the smaller space |
| $`\mathbf{q}_i`$ | "q i" | an eigenvector of $`S`$ | as in $`Q`$, the orthogonal matrix |
| $`\lambda`$ | "lambda" | a multiplier *and* an eigenvalue | here both are the same number, see 3.3 |
| $`\mathbf{z}`$ | "z" | the short code of a point | a common letter for hidden or compressed values |
| $`\tilde{\mathbf{x}}`$ | "x tilde" | the point rebuilt from its code | the wave means "nearly" |
| $`V`$ | "V" | the variance along a direction | **v**ariance |

**Watch out:** in 3.5, $`V`$ is a matrix from the SVD, not a variance. In [Unit 5](U05_Eigenvalues.md) $`D`$ was a diagonal matrix.

</details>

### 3.1 Set-up

The data are $`\mathbf{x}_1,\dots,\mathbf{x}_N\in\mathbb{R}^D`$. **First subtract the mean** from every point. From here on, $`\mathbf{x}_n`$ means the centred point. The covariance matrix is

```math
S=\frac1N\sum_{n=1}^N\mathbf{x}_n\mathbf{x}_n^T=\frac1NXX^T\qquad(D\times D)
```

> **Say it:** For every pair of features, how much do they vary together? The covariance matrix is the table of all the answers.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{x}_n\mathbf{x}_n^T`$ | one point's vote: every feature multiplied by every other | a table, not a number: column times row |
| $`\sum_n`$ and $`\tfrac1N`$ | the average vote of all points | one odd point shouldn't decide alone |
| $`XX^T`$ | the same sum, written as one matrix product | computers are fast at this |

</details>

$`S`$ is symmetric and positive semidefinite, so its eigenvalues are $`\lambda_1\ge\lambda_2\ge\dots\ge\lambda_D\ge0`$ with orthonormal eigenvectors (Unit 5).

**Layout warning.** This unit puts each *point in a column* ($`X`$ is $`D\times N`$), so $`S=\tfrac1NXX^T`$. Data tables and most software put each *point in a row*, and then it is $`\tfrac1NX^TX`$. Either way, $`S`$ must be (features) × (features).

**$`N`$ or $`N-1`$?** This unit divides by $`N`$. Much software divides by $`N-1`$. The directions don't change, and neither do the percentages. Only the eigenvalues are scaled by $`\tfrac N{N-1}`$. Say which one you use.

### 3.2 The variance along a direction

Take a unit vector $`\mathbf{b}`$. The shadow of $`\mathbf{x}_n`$ has coordinate $`z_n=\mathbf{b}^T\mathbf{x}_n`$. The $`z_n`$ have mean 0, so their variance is

```math
V=\frac1N\sum z_n^2=\frac1N\sum\mathbf{b}^T\mathbf{x}_n\mathbf{x}_n^T\mathbf{b}=\boxed{\mathbf{b}^TS\,\mathbf{b}}
```

> **Say it:** To find the spread of the data along any direction, let the direction act on the covariance matrix from both sides. No need to look at the data again.

<!-- live:pca -->

We need $`\Vert \mathbf{b}\Vert =1`$. Otherwise, making $`\mathbf{b}`$ longer would make $`V`$ as large as we like.

### 3.3 The best direction is an eigenvector

Maximise $`\mathbf{b}^TS\mathbf{b}`$ subject to $`\mathbf{b}^T\mathbf{b}=1`$. With $`\mathcal L=\mathbf{b}^TS\mathbf{b}+\lambda(1-\mathbf{b}^T\mathbf{b})`$:

```math
\frac{\partial\mathcal L}{\partial\mathbf{b}}=2\mathbf{b}^TS-2\lambda\mathbf{b}^T=\mathbf{0}\quad\Longrightarrow\quad S\mathbf{b}=\lambda\mathbf{b}
```

> **Say it:** The direction with the largest spread is one that the covariance matrix doesn't turn. And its eigenvalue *is* the spread.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{b}^TS\mathbf{b}`$ | the spread along $`\mathbf{b}`$ | this should be as large as possible |
| $`\lambda(1-\mathbf{b}^T\mathbf{b})`$ | a price for changing the length | otherwise a longer $`\mathbf{b}`$ would win by cheating |
| $`S\mathbf{b}=\lambda\mathbf{b}`$ | at the best direction, pushing further only makes $`\mathbf{b}`$ longer | and that isn't allowed |

</details>

<details><summary>Story: lines and planes of closest fit</summary>

Karl Pearson published the idea in 1901, in a paper called "On Lines and Planes of Closest Fit to Systems of Points in Space". He wasn't looking for variance at all. He asked for the line that passes as close as possible to a cloud of points. Harold Hotelling found the same method again in the 1930s, from the other side, and gave it its name: *principal components*.

So the two views in this unit, "most spread" and "smallest error", are also two people, thirty years apart. Section 3.4 shows that they were looking for the same thing.

Source: [Principal component analysis, Wikipedia](https://en.wikipedia.org/wiki/Principal_component_analysis).

</details>

So every candidate is an eigenvector, and its variance is $`V=\mathbf{b}^TS\mathbf{b}=\lambda\mathbf{b}^T\mathbf{b}=\lambda`$. The largest variance is $`\lambda_1`$, in the direction $`\mathbf{b}_1`$. That is the **first principal component**.

For $`M`$ directions the answer is what you would hope for: take the eigenvectors of the $`M`$ largest eigenvalues. The variance kept is $`\lambda_1+\dots+\lambda_M`$.

<details><summary>Several directions at once (proof)</summary>

**Several directions at once.** Choose $`M`$ orthonormal directions $`\mathbf{b}_1,\dots,\mathbf{b}_M`$, and let $`\mathbf{q}_i`$ be the unit eigenvectors of $`S`$. Then the total variance kept is

```math
\sum_{m}\mathbf{b}_m^TS\mathbf{b}_m=\sum_i\lambda_iw_i,\qquad w_i=\sum_m(\mathbf{b}_m^T\mathbf{q}_i)^2,\qquad0\le w_i\le1,\quad\sum_iw_i=M
```

It is like having $`M`$ coins to place on the eigenvalues, at most one on each. The best you can do is to cover the $`M`$ largest. So the answer is the **top $`M`$ eigenvectors**, and the variance kept is $`\lambda_1+\dots+\lambda_M`$. $`\blacksquare`$

You can also find them one at a time: remove $`\mathbf{b}_1`$ from the data, then find the best direction of what is left. Removing it leaves the other eigenvectors alone and turns $`\lambda_1`$ into 0.

</details>

**Share of variance kept:**

> **Say it:** What you kept, divided by everything there was.

```math
\frac{\lambda_1+\dots+\lambda_M}{\lambda_1+\dots+\lambda_D},\qquad\lambda_1+\dots+\lambda_D=\mathop{\mathrm{tr}}(S)=\text{the sum of the feature variances}
```

### 3.4 The other view: the smallest rebuilding error

Put the chosen directions in the columns of $`B=[\mathbf{b}_1,\dots,\mathbf{b}_M]`$.

```math
\text{code: }\mathbf{z}=B^T\mathbf{x}\;(M\text{ numbers}),\qquad\text{rebuilt: }\tilde{\mathbf{x}}=B\mathbf{z}=BB^T\mathbf{x}
```

> **Say it:** Describe each point by how far it reaches along the chosen directions, and throw the rest away. To rebuild it, walk these distances along the same directions.

$`BB^T`$ is an orthogonal projection, so by Pythagoras $`\Vert \mathbf{x}\Vert ^2=\Vert \mathbf{z}\Vert ^2+\Vert \mathbf{x}-\tilde{\mathbf{x}}\Vert ^2`$. Average over the data:

```math
\underbrace{\mathop{\mathrm{tr}}(S)}_{\text{fixed}}=\text{variance kept}+\text{average squared error}
```

The left side never changes. So the **most variance** and the **least error** are the same goal, and

```math
\boxed{\text{average squared error}=\lambda_{M+1}+\dots+\lambda_D}\qquad\blacksquare
```

> **Say it:** The price of leaving out directions is exactly the variance that lived in them.

### 3.5 PCA from the SVD

If the centred data is $`X=U\Sigma V^T`$ ($`D\times N`$), then $`S=\tfrac1NXX^T=U\left(\tfrac1N\Sigma\Sigma^T\right)U^T`$. So

```math
\mathbf{b}_m=\mathbf{u}_m,\qquad\boxed{\lambda_m=\frac{\sigma_m^2}N}
```

Keeping $`M`$ components is exactly the best rank-$`M`$ approximation of $`X`$ (Eckart–Young, Unit 6). With points in rows, use $`\mathbf{v}_m`$ instead of $`\mathbf{u}_m`$.

### 3.6 Fewer points than features

With 50 images of 10 000 pixels, $`S`$ is $`10\,000\times10\,000`$. Use the small $`N\times N`$ matrix instead:

```math
\frac1NX^TX\,\mathbf{c}=\lambda\mathbf{c}\quad\xrightarrow{\;\times X\;}\quad S\,(X\mathbf{c})=\lambda\,(X\mathbf{c})
```

> **Say it:** Solve the small problem about the points, and carry the answer over to the big problem about the features.

So: find an eigenvector $`\mathbf{c}`$ of the small matrix with $`\lambda\neq0`$, compute $`X\mathbf{c}`$, and **divide by its length**.

### 3.7 Power iteration

To get only the top eigenvector, start anywhere and repeat $`\mathbf{x}\leftarrow S\mathbf{x}/\Vert S\mathbf{x}\Vert `$. Write the start as $`\sum c_i\mathbf{q}_i`$. After $`k`$ steps the parts have grown by $`\lambda_i^k`$, so the largest wins.

It needs $`c_1\neq0`$ (some part along $`\mathbf{q}_1`$) and $`\lambda_1>\lambda_2`$. It is slow when $`\lambda_2/\lambda_1`$ is near 1.

### 3.8 The steps in practice

1. **Centre:** subtract the mean of each feature.
2. **Standardise** if the features have different units: divide each by its standard deviation. Then $`S`$ is the **correlation matrix**.
3. **Eigenvectors** of $`S`$, largest eigenvalue first. Make them unit length.
4. **Project:** $`\mathbf{z}=B^T\mathbf{x}`$.
5. **Rebuild** if needed: $`\tilde{\mathbf{x}}=B\mathbf{z}`$, then multiply by the standard deviation and add the mean back.

A **new** point must go through the same steps with the **training** mean and standard deviation.

**Why step 2 matters.** Measure height in millimetres instead of metres, and its variance grows a million times. PCA would then report "height" as the first component, just because of the unit.

## 4. Worked example

Four points: $`(1,5),\;(3,3),\;(5,9),\;(7,7)`$. Find the covariance matrix, its eigenvalues and unit eigenvectors, and project the data onto one dimension.

**Step 1: centre.** The mean is $`(4,6)`$. The centred points are $`(-3,-1),\;(-1,-3),\;(1,3),\;(3,1)`$.

**Step 2: covariance.**

```math
\sum x^2=20,\qquad\sum y^2=20,\qquad\sum xy=4\cdot3=12
```

```math
S=\tfrac14\begin{bmatrix}20&12\\12&20\end{bmatrix}=\begin{bmatrix}5&3\\3&5\end{bmatrix}
```

**Step 3: eigenvalues and eigenvectors.** $`(5-\lambda)^2=9`$ gives $`\lambda_1=8`$, $`\lambda_2=2`$.

```math
\mathbf{b}_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad\mathbf{b}_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
```

*Check:* $`8+2=10=\mathop{\mathrm{tr}}(S)`$ ✓

**Step 4: project.** We project onto the line through the mean in the direction $`(1,1)`$. With $`z=\tfrac1{\sqrt2}(x+y)`$ on the centred points:

```math
z=-\tfrac4{\sqrt2},\;-\tfrac4{\sqrt2},\;\tfrac4{\sqrt2},\;\tfrac4{\sqrt2}\;\approx\;-2.83,\;-2.83,\;2.83,\;2.83
```

*Check:* the variance of $`z`$ is $`\tfrac{16}2=8=\lambda_1`$ ✓

**Step 5: how good is it?** It keeps $`\tfrac8{10}=80\%`$ of the variance.

**Step 6: rebuild the first point.** $`-\tfrac4{\sqrt2}\mathbf{b}_1=(-2,-2)`$. Add the mean: $`(2,4)`$, against the original $`(1,5)`$. The squared error is $`1+1=2=\lambda_2`$ ✓ (Here it is the same for all four points.)

<details><summary>The same thing in Python</summary>

```python
import numpy as np

X = np.array([[1., 5.], [3., 3.], [5., 9.], [7., 7.]])   # one point per row
mean = X.mean(axis=0)
C = X - mean
S = C.T @ C / len(X)

lam, B = np.linalg.eigh(S)            # smallest eigenvalue first
lam, B = lam[::-1], B[:, ::-1]
b1 = B[:, :1] * np.sign(B[0, 0])      # fix the sign so the answer is easy to compare
z = C @ b1
print("eigenvalues", lam.round(3))
print("kept", round(lam[0] / lam.sum(), 4))
print("codes", z.ravel().round(2))
print("rebuilt", (mean + z @ b1.T).round(2).tolist())

s = np.linalg.svd(C, compute_uv=False)
print("from the SVD", (s**2 / len(X)).round(3))
```

</details>

## 5. Scenarios

### Physics: why a thrown book tumbles

Every solid body has three perpendicular **principal axes**. They are the eigenvectors of a matrix built from the positions of its parts, the same covariance matrix as in PCA. Along $`\mathbf{b}_1`$ the mass is spread out most. Turning about that axis is easiest, because all the mass stays close to it (problem 7).

Hold a book closed with a rubber band and spin it. About its longest and its shortest axis it spins steadily. About the middle one it soon starts to tumble, however carefully you throw it. The eigenvectors tell you which axes exist; the order of the eigenvalues tells you which is which.

<details><summary>Story: the wing nut that kept turning over</summary>

In 1985 the cosmonaut Vladimir Dzhanibekov noticed something strange on board a space station. A spinning wing nut floated through the air, turned over by itself, flew on, and turned over again, at regular intervals. Nothing had touched it.

It was the same effect as with the book. The French mathematician Louis Poinsot had already described it in 1834, but on Earth things fall before you can see it properly. In Russia it is called the *Dzhanibekov effect*, elsewhere the *tennis racket theorem*. Try it with a racket or a phone over a bed.

Source: [Tennis racket theorem, Wikipedia](https://en.wikipedia.org/wiki/Tennis_racket_theorem).

</details>

### Physics: the shape of an uncertainty

A GPS position comes with a $`2\times2`$ covariance matrix. Its eigenvectors are the axes of the error ellipse, and the square roots of its eigenvalues are the half-lengths. Between tall buildings the ellipse is long and thin: you know your position well across the street and badly along it.

### AI/ML: making embeddings smaller

A search system stores 10 million texts as vectors of length 768. In 32-bit format that is about 31 GB. If the first 128 principal components keep most of the variance, store only those: about 5 GB, and each comparison is 6 times faster. Then measure whether the search results are still good, because high variance doesn't guarantee usefulness (problem 5).

### AI/ML: PCA is the simplest autoencoder

An autoencoder squeezes the input through a narrow layer and tries to rebuild it. With linear layers and squared error, the best one finds the same subspace as PCA: $`B^T`$ is the encoder, $`B`$ is the decoder and $`\mathbf{z}`$ is the code. Deep autoencoders replace these with curved maps, and VAEs add a probability distribution over $`\mathbf{z}`$.

### Where this comes back

- **In production,** fit the mean, the scale and $`B`$ on the training set only, save them, and reuse them. Refitting on test data is data leakage.
- **Looking inside networks:** PCA of the hidden vectors of a language model often shows directions with a meaning, such as the position in the text.

## 6. Mistakes to avoid

1. **Not doing what was asked.** If you are asked to project the original data, do that, and mention the standardised version separately. Say which data you use.
2. **No sanity checks.** The projections of centred data must add up to 0. Standardised data must give exactly 1 on the diagonal of $`S`$. The eigenvalues must add up to the trace.
3. Forgetting to centre the data. Without it, $`\tfrac1NXX^T`$ isn't the covariance matrix, and the first direction may simply point at the mean.
4. Building $`S`$ with the wrong shape. It must be features × features.
5. Not making eigenvectors unit length. The codes are then stretched, and their variance isn't $`\lambda`$.
6. Forgetting the $`\tfrac1N`$ in $`\lambda=\sigma^2/N`$.
7. Saying "PCA selects features". Each component is a *mixture* of all the features.
8. Expecting PCA to separate classes. It never looks at labels (problem 5).
9. Worrying about signs. $`\mathbf{b}`$ and $`-\mathbf{b}`$ are both right.

## 7. Formula card

| | |
|---|---|
| Covariance | $`S=\tfrac1N\sum\mathbf{x}_n\mathbf{x}_n^T`$, centred data, features × features |
| Variance along unit $`\mathbf{b}`$ | $`\mathbf{b}^TS\mathbf{b}`$ |
| Principal components | unit eigenvectors of $`S`$, largest $`\lambda`$ first |
| Code and rebuild | $`\mathbf{z}=B^T\mathbf{x}`$, $`\;\tilde{\mathbf{x}}=BB^T\mathbf{x}`$, then add the mean |
| Share kept | $`\sum_{m\le M}\lambda_m/\mathop{\mathrm{tr}}(S)`$ |
| Average squared error | $`\lambda_{M+1}+\dots+\lambda_D`$ |
| From the SVD | $`\lambda_m=\sigma_m^2/N`$ |
| $`N<D`$ | eigenvector $`\mathbf{c}`$ of $`\tfrac1NX^TX`$, then $`X\mathbf{c}/\Vert X\mathbf{c}\Vert `$ |
| Two standardised features | $`\lambda=1\pm\rho`$, $`\;\mathbf{b}=\tfrac1{\sqrt2}(1,\pm1)`$ |

**Blank-page test.** Without looking, write: why $`V=\mathbf{b}^TS\mathbf{b}`$; the Lagrange argument that gives $`S\mathbf{b}=\lambda\mathbf{b}`$; why the most variance and the least error are the same goal; the five steps in practice; the trick for $`N<D`$.

## 8. Practice

Work on paper, then open the [solutions](U13_PCA_Solutions.md).

### Easy
1. Points $`(1,2),(3,3),(4,7),(8,8)`$. (a) Find the unit principal directions. Which one would you keep? (b) Find the four codes and draw the projections. (c) Rebuild the data from one component and find the average squared error.
2. Centred data with $`N=100`$ points has singular values 30, 10 and 5. Find the eigenvalues of $`S`$. How many components keep at least 95% of the variance? What is the average squared error then?
3. Use power iteration on $`A=\begin{bmatrix}2&1\\1&2\end{bmatrix}`$, starting from $`(1,0)`$. Do three steps without normalising. Which direction does it approach, and how fast? From which start would it fail?

### Medium
4. Four sensors give uncorrelated signals with variances $`9,4,2,1`$. (a) What are the principal components? (b) How many do you need for 80% of the variance? (c) For another data set, the smallest eigenvalue of the covariance matrix is exactly 0. What does that say about the sensors, and can you invert the matrix?
5. Two classes are projected onto the first principal component. Can a simple threshold always separate them? Prove it or give a counterexample.
6. **A change of units.** After the PCA is done, somebody changes the units: every centred point $`(x_1,\dots,x_D)`$ becomes $`(\alpha_1x_1,\dots,\alpha_Dx_D)`$. (a) Can you simply rescale each old eigenvector in the same way? (b) Can you find the new covariance matrix without touching the $`N`$ data points? How much work is it?
7. **Principal axes (physics).** Four masses of 1 kg sit at $`(2,1),(1,2),(-2,-1),(-1,-2)`$. (a) Find the principal axes. (b) The moment of inertia about an axis is the sum of mass × (distance from the axis)². Find it for both axes, and connect it to the eigenvalues.

### Challenge
8. Two variables measured five times: $`x_1=1,2,3,4,5`$ and $`x_2=200,100,400,300,500`$.
   (a) Without standardising, what is the first principal component (roughly), and why? (b) Standardise both, and find the covariance matrix, its eigenvalues and eigenvectors. (c) Find the five codes. (d) A new measurement $`(4,500)`$ arrives. Find its code.
9. **More features than points (AI).** Three centred "images" of 4 pixels are the columns of $`X`$. Find the first two principal components with the small $`3\times3`$ matrix.
   ```math
   X=\begin{bmatrix}1&-1&0\\1&-1&0\\1&1&-2\\0&0&0\end{bmatrix}
   ```
10. Two standardised features have correlation $`\rho>0`$. (a) Prove that the first principal component is always $`\tfrac1{\sqrt2}(1,1)`$ and that it keeps $`\tfrac{1+\rho}2`$ of the variance. (b) For which $`\rho`$ does one component keep at least 95%? (c) What happens when $`\rho=0`$?

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** chapter 10. Sections 10.2 (maximum variance), 10.3 (projection), 10.5 (high dimensions) and 10.6 (PCA in practice).
- **Strang, *Introduction to Linear Algebra*:** PCA as an application of the SVD.
- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** PCA, the SVD and their use in machine learning.
