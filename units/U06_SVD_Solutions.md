# Unit 6 solutions: Singular value decomposition

Back to the [unit](U06_SVD.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** singular values can't be negative, so the minus sign has to go somewhere else.

```math
\begin{bmatrix}3&0\\0&-2\end{bmatrix}=\underbrace{\begin{bmatrix}1&0\\0&-1\end{bmatrix}}_{U}\underbrace{\begin{bmatrix}3&0\\0&2\end{bmatrix}}_{\Sigma}\underbrace{\begin{bmatrix}1&0\\0&1\end{bmatrix}}_{V^T}
```

Here $`\mathbf{u}_2=\tfrac12A\mathbf{e}_2=(0,-1)`$. The eigenvalues are $`3`$ and $`-2`$; the singular values are $`3`$ and $`2`$. (Putting the $`-1`$ into $`V`$ instead is also correct.)

### Problem 2
**Start:** everything comes from the list $`10,4,1`$.

- **Rank** 3: three non-zero singular values.
- $`\Vert A\Vert _2=\sigma_1=10`$.
- Errors: $`\Vert A-A_1\Vert _2=\sigma_2=4`$ and $`\Vert A-A_2\Vert _2=\sigma_3=1`$.
- Total energy: $`100+16+1=117`$. $`A_1`$ keeps $`\tfrac{100}{117}\approx85.5\%`$ and $`A_2`$ keeps $`\tfrac{116}{117}\approx99.1\%`$.

### Problem 3
**Start:** each layer needs one $`\mathbf{u}`$, one $`\mathbf{v}`$ and one $`\sigma`$.

$`100\,(4000+1000+1)=500\,100`$ numbers instead of $`4\,000\,000`$. That is about **8 times smaller**.

It saves nothing once $`k\cdot5001\ge4\,000\,000`$, that is from $`\boldsymbol{k=800}`$ on.

## Medium

### Problem 4
**Start:** $`A^TA`$ is $`2\times2`$, so it is quicker than $`AA^T`$.

```math
A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad\lambda=3,\,1,\qquad\sigma_1=\sqrt3,\;\sigma_2=1
```

$`\mathbf{v}_1=\tfrac1{\sqrt2}(1,1)`$ and $`\mathbf{v}_2=\tfrac1{\sqrt2}(1,-1)`$. Then $`\mathbf{u}_i=\tfrac1{\sigma_i}A\mathbf{v}_i`$:

```math
\mathbf{u}_1=\tfrac1{\sqrt6}(1,1,2),\qquad\mathbf{u}_2=\tfrac1{\sqrt2}(1,-1,0)
```

$`\mathbf{u}_3`$ is perpendicular to both: $`x_1=x_2`$ and $`2x_1+2x_3=0`$ give $`\mathbf{u}_3=\tfrac1{\sqrt3}(1,1,-1)`$.

```math
A=\begin{bmatrix}\tfrac1{\sqrt6}&\tfrac1{\sqrt2}&\tfrac1{\sqrt3}\\\tfrac1{\sqrt6}&-\tfrac1{\sqrt2}&\tfrac1{\sqrt3}\\\tfrac2{\sqrt6}&0&-\tfrac1{\sqrt3}\end{bmatrix}\begin{bmatrix}\sqrt3&0\\0&1\\0&0\end{bmatrix}\begin{bmatrix}\tfrac1{\sqrt2}&\tfrac1{\sqrt2}\\\tfrac1{\sqrt2}&-\tfrac1{\sqrt2}\end{bmatrix}
```

**Check** entry $`(3,1)`$: $`\tfrac2{\sqrt6}\cdot\sqrt3\cdot\tfrac1{\sqrt2}=1`$ ✓

### Problem 5
**Start:** every row is a multiple of $`(1,2)`$.

**(a)** $`R=(2,1,3)^T(1,2)`$ is an outer product, so its rank is 1, and the rank is the number of non-zero singular values.

**(b)** Normalise the two vectors and collect the lengths:

```math
\mathbf{u}_1=\tfrac1{\sqrt{14}}(2,1,3),\qquad\mathbf{v}_1=\tfrac1{\sqrt5}(1,2),\qquad\sigma_1=\sqrt{14}\cdot\sqrt5=\sqrt{70}\approx8.37
```

**(c)** In this model everybody rates the second film twice as high as the first, so the prediction is **5**. $`\mathbf{v}_1`$ holds the pattern of the films, and $`\mathbf{u}_1`$ holds how strongly each person shows it.

## Challenge

### Problem 6
**Start:** $`(1,1)`$ and $`(1,-1)`$ are eigenvectors, because the matrix has the form $`\begin{bmatrix}a&b\\b&a\end{bmatrix}`$.

The eigenvalues are $`a+b=2`$ and $`a-b=-5`$. The singular values are their absolute values, sorted: $`\sigma_1=\mathbf5`$, $`\sigma_2=\mathbf2`$.

The best rank-1 approximation keeps the layer with the largest *singular* value, which belongs to $`\lambda=-5`$:

```math
A_1=-5\cdot\tfrac12\begin{bmatrix}1\\-1\end{bmatrix}\begin{bmatrix}1&-1\end{bmatrix}=\begin{bmatrix}-2.5&2.5\\2.5&-2.5\end{bmatrix}
```

The error is $`\sigma_2=2`$.

**The trap:** picking the largest eigenvalue, 2. That layer would leave an error of 5. Size matters, not sign.

### Problem 7
**Start for (a):** test whether $`(UV^T)^T(UV^T)=I`$.

**(a)** $`(UV^T)^TUV^T=VU^TUV^T=VV^T=I`$, and the matrix is square. $`\blacksquare`$

**(b)** Insert $`V^TV=I`$ between $`U`$ and $`\Sigma`$:

```math
F=U\Sigma V^T=U(V^TV)\Sigma V^T=\underbrace{(UV^T)}_{R}\;\underbrace{(V\Sigma V^T)}_{S}
```

$`R`$ is orthogonal by (a). $`S`$ is symmetric, and its eigenvalues are the $`\sigma_i`$. $`F`$ is invertible, so they are all positive, and $`S`$ is positive definite. $`\blacksquare`$

**(c)** $`F^TF=\begin{bmatrix}4&0\\0&1\end{bmatrix}`$, so $`V=I`$, $`\sigma=(2,1)`$ and $`S=\begin{bmatrix}2&0\\0&1\end{bmatrix}`$. Then

```math
R=FS^{-1}=\begin{bmatrix}0&-1\\1&0\end{bmatrix}
```

In words: stretch to double length along $`x`$, then turn by 90°. This is called the *polar decomposition*. It is the matrix version of writing a complex number as $`re^{i\theta}`$, and it lets engineers separate the rotation (no stress) from the stretch (stress).

### Problem 8
**Start:** take an eigenvector of $`A^TA`$ and multiply the equation by $`A`$.

Let $`A^TA\mathbf{x}=\lambda\mathbf{x}`$ with $`\mathbf{x}\neq\mathbf{0}`$ and $`\lambda\neq0`$. Multiply on the left by $`A`$:

```math
AA^T(A\mathbf{x})=\lambda(A\mathbf{x})
```

So $`A\mathbf{x}`$ is an eigenvector of $`AA^T`$ with the same $`\lambda`$, **provided $`A\mathbf{x}\neq\mathbf{0}`$**. And it isn't: if $`A\mathbf{x}=\mathbf{0}`$, then $`\lambda\mathbf{x}=A^T\mathbf{0}=\mathbf{0}`$, which contradicts $`\lambda\neq0`$ and $`\mathbf{x}\neq\mathbf{0}`$.

Swapping the roles of $`A`$ and $`A^T`$ gives the other direction. $`\blacksquare`$

**Why it matters:** for a $`10{,}000\times50`$ data matrix you can work with a $`50\times50`$ matrix instead of a $`10{,}000\times10{,}000`$ one. Unit 13 uses this for "PCA in high dimensions".

### Problem 9
**Start:** subtract the two rows: $`0.001x_2=b_2-b_1`$.

**(a)** For $`(2,2)`$: $`x_2=0`$, $`x_1=2`$. For $`(2,2.001)`$: $`x_2=1`$, $`x_1=1`$.

**(b)** The right-hand side changed by 0.001 in one entry. The answer jumped from $`(2,0)`$ to $`(1,1)`$. That is a completely different solution.

**(c)** $`\mathop{\mathrm{tr}}(A^TA)=\sigma_1^2+\sigma_2^2=1+1+1+1.002\approx4`$, so $`\sigma_1\approx2`$. And $`\sigma_1\sigma_2=|\det A|=0.001`$, so $`\sigma_2\approx0.0005`$. The condition number is $`\sigma_1/\sigma_2\approx\mathbf{4000}`$.

$`A`$ almost flattens the plane onto a line. Undoing that means multiplying by $`1/\sigma_2=2000`$ in one direction, and any error in the data is multiplied too. Two nearly identical features in a regression do exactly this to the weights. Ridge regression ([Unit 4](U04_Norms_Orthogonality.md), problem 8) is the usual cure.
