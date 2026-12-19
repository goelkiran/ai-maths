# Unit 2 solutions: Matrices, determinants and inverses

Back to the [unit](U02_Matrices_Determinants.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** write the sizes: $`\mathbf{r}`$ is $`3\times1`$, so $`\mathbf{r}^T`$ is $`1\times3`$.

$`\mathbf{r}^T\mathbf{r}`$ is $`(1\times3)(3\times1)=1\times1`$: $`\;1+4+9=14`$.

$`\mathbf{r}\mathbf{r}^T`$ is $`(3\times1)(1\times3)=3\times3`$:

```math
\mathbf{r}\mathbf{r}^T=\begin{bmatrix}1&2&3\\2&4&6\\3&6&9\end{bmatrix}
```

Notice that rows 2 and 3 are multiples of row 1, so the rank is 1. The diagonal adds up to 14, the same number as $`\mathbf{r}^T\mathbf{r}`$.

### Problem 2
**Start:** use the rules in 3.4 and 3.5 with $`n=3`$.

| | Value | Why |
|---|---|---|
| $`\det(2A)`$ | $`40`$ | $`2^3\cdot5`$ |
| $`\det(A^{-1})`$ | $`\tfrac15`$ | $`1/\det A`$ |
| $`\det(A^TA)`$ | $`25`$ | $`\det A^T\det A=5\cdot5`$ |
| after a swap | $`-5`$ | sign changes |
| after $`3R_1`$ | $`15`$ | one row scaled |

### Problem 3
**Start:** find the nine minors, then apply the chessboard signs.

```math
\text{minors }=\begin{bmatrix}-3&-3&6\\-2&-1&2\\2&1&-5\end{bmatrix},\qquad C=\begin{bmatrix}-3&3&6\\2&-1&-2\\2&-1&-5\end{bmatrix}
```

**Determinant** along row 1: $`1(-3)+2(3)+0(6)=3`$. It isn't 0, so the inverse exists.

```math
\mathop{\mathrm{adj}}A=C^T=\begin{bmatrix}-3&2&2\\3&-1&-1\\6&-2&-5\end{bmatrix},\qquad A^{-1}=\frac13\begin{bmatrix}-3&2&2\\3&-1&-1\\6&-2&-5\end{bmatrix}
```

**Check** row 2 of $`A`$ times column 2 of $`\mathop{\mathrm{adj}}A`$: $`3(2)+1(-1)+1(-2)=3=\det A`$ ✓

## Medium

### Problem 4
**Start:** clear column 1 with $`R_2-2R_1`$ and $`R_3+R_1`$.

```math
\begin{bmatrix}1&2&0&1\\0&1&1&-2\\0&2&3&3\\0&1&2&4\end{bmatrix}\xrightarrow[R_4-R_2]{R_3-2R_2}\begin{bmatrix}1&2&0&1\\0&1&1&-2\\0&0&1&7\\0&0&1&6\end{bmatrix}\xrightarrow{R_4-R_3}\begin{bmatrix}1&2&0&1\\0&1&1&-2\\0&0&1&7\\0&0&0&-1\end{bmatrix}
```

No swaps and no scaling, so $`\det B=1\cdot1\cdot1\cdot(-1)=\mathbf{-1}`$. It isn't 0, so **the inverse exists**.

By cofactors this would take up to four $`3\times3`$ determinants. Elimination is the better habit from $`4\times4`$ up.

### Problem 5
**Start:** $`R_2-R_1`$ and $`R_3-R_1`$, which don't change the determinant.

```math
\det\begin{bmatrix}1&1&1\\0&1&k-1\\0&k-1&1\end{bmatrix}=1-(k-1)^2=k(2-k)
```

**Singular when $`k=0`$ or $`k=2`$.** Then the rank is less than 3, so $`A\mathbf{x}=\mathbf{0}`$ has infinitely many solutions besides $`\mathbf{0}`$:
- $`k=0`$: $`\mathbf{x}=t(-2,1,1)`$
- $`k=2`$: $`\mathbf{x}=t(0,-1,1)`$

Both come from back-substituting in the reduced rows, as in Unit 1.

### Problem 6
**Start:** one move is enough: $`R_2-\tfrac34R_1`$.

```math
E=\begin{bmatrix}1&0\\-\tfrac34&1\end{bmatrix},\qquad EA=\begin{bmatrix}4&2\\0&\tfrac72\end{bmatrix}=U
```

$`L=E^{-1}`$ undoes the move, so it adds $`\tfrac34R_1`$ back:

```math
A=\underbrace{\begin{bmatrix}1&0\\\tfrac34&1\end{bmatrix}}_{L}\underbrace{\begin{bmatrix}4&2\\0&\tfrac72\end{bmatrix}}_{U}
```

**Check:** $`\det A=20-6=14`$ and $`\det U=4\cdot\tfrac72=14`$ ✓

## Challenge

### Problem 7
**Start:** the 1s are on $`U`$, so this is the Crout version. Write the unknowns and compare entries, column by column.

1. **Column 1 of $`A`$:** $`\ell_{11}=2,\;\ell_{21}=1,\;\ell_{31}=3`$.
2. **Row 1:** $`2u_{12}=4`$ gives $`u_{12}=2`$; $`2u_{13}=-2`$ gives $`u_{13}=-1`$.
3. **Column 2:** $`1(2)+\ell_{22}=5`$ gives $`\ell_{22}=3`$; $`3(2)+\ell_{32}=3`$ gives $`\ell_{32}=-3`$.
4. **Row 2:** $`1(-1)+3u_{23}=2`$ gives $`u_{23}=1`$.
5. **Last entry:** $`3(-1)+(-3)(1)+\ell_{33}=-4`$ gives $`\ell_{33}=2`$.

```math
L=\begin{bmatrix}2&0&0\\1&3&0\\3&-3&2\end{bmatrix},\qquad U=\begin{bmatrix}1&2&-1\\0&1&1\\0&0&1\end{bmatrix}
```

**Solve in two easy steps.** $`L\mathbf{y}=(2,3,9)`$ from the top down: $`y_1=1`$; $`1+3y_2=3`$ gives $`y_2=\tfrac23`$; $`3-2+2y_3=9`$ gives $`y_3=4`$.

$`U\mathbf{x}=\mathbf{y}`$ from the bottom up: $`x_3=4`$; $`x_2=\tfrac23-4=-\tfrac{10}3`$; $`x_1=1-2(-\tfrac{10}3)+4=\tfrac{35}3`$.

**Check** in the first equation: $`2\cdot\tfrac{35}3-4\cdot\tfrac{10}3-8=\tfrac{70-40-24}3=2`$ ✓

For another right-hand side, you repeat only the two easy steps.

### Problem 8
**Start:** regroup $`(\mathbf{v}\mathbf{v}^T)\mathbf{x}`$ as $`\mathbf{v}(\mathbf{v}^T\mathbf{x})`$. The outer product becomes a number times $`\mathbf{v}`$.

**(a)** $`P\mathbf{v}=\mathbf{v}-\mathbf{v}(\mathbf{v}^T\mathbf{v})=\mathbf{v}-\mathbf{v}=\mathbf{0}`$. If $`\mathbf{x}\perp\mathbf{v}`$, then $`\mathbf{v}^T\mathbf{x}=0`$ and $`P\mathbf{x}=\mathbf{x}`$. So $`P`$ erases the part along $`\mathbf{v}`$ and leaves the rest alone.

**(b)** $`P\mathbf{v}=\mathbf{0}`$ with $`\mathbf{v}\neq\mathbf{0}`$. So $`P\mathbf{x}=\mathbf{0}`$ has a non-zero solution, and by 3.5 $`P`$ is singular. $`\blacksquare`$

**Meaning:** the edit can't be undone from the result alone. All embeddings that differ only along $`\mathbf{v}`$ become equal.

### Problem 9
**Start:** shapes first: $`(256\times1)(1\times768)`$.

- **Shape:** $`256\times768`$, the same as the weight matrix.
- **Rank 1:** row $`i`$ of $`G`$ is $`\delta_i\,\mathbf{x}^T`$, so every row is a multiple of the same row. The rank is at most 1, and since neither vector is zero, it isn't 0.
- **A batch of 32:** the sum $`\sum_{b=1}^{32}\boldsymbol\delta_b\mathbf{x}_b^T`$ is a product of a $`256\times32`$ and a $`32\times768`$ matrix. Its rank is **at most 32**.

So one training step changes a layer only within a low-dimensional set of directions. That is one reason why low-rank methods such as LoRA work at all.

### Problem 10
**Start:** "every row adds up to 0" is a statement about $`K`$ times the vector of all ones.

**(a)** The forces are $`K\mathbf{x}`$ for positions $`\mathbf{x}`$. Move everything by the same distance: $`\mathbf{x}=(c,c,c,c)`$. No spring is stretched, so all forces are 0. That says $`c\cdot(\text{row sum})=0`$ for every row.

**(b)** $`K\mathbf{1}=\mathbf{0}`$ with $`\mathbf{1}\neq\mathbf{0}`$, so $`K`$ is singular and $`\det K=\mathbf{0}`$. $`\blacksquare`$

**(c)** The positions are not determined by the forces. If $`\mathbf{x}`$ is a solution, so is $`\mathbf{x}+c\mathbf{1}`$: the whole chain can slide. And there is a solution only if the forces add up to zero (for a symmetric $`K`$). Fix one mass to the wall, and the matrix becomes invertible.

The same matrix, under the name *graph Laplacian*, is used in clustering and graph neural networks.
