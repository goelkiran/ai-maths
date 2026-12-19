# Unit 4 solutions: Norms, inner products and orthogonality

Back to the [unit](U04_Norms_Orthogonality.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** find $`\mathbf{x}^T\mathbf{y}`$, $`\mathbf{x}^T\mathbf{x}`$ and $`\mathbf{y}^T\mathbf{y}`$; everything else uses them.

$`\mathbf{x}^T\mathbf{y}=2-2+4=4`$, $`\;\mathbf{x}^T\mathbf{x}=9`$, $`\;\mathbf{y}^T\mathbf{y}=9`$.

| Quantity | Value |
|---|---|
| $`\ell_1`$ norms | $`\Vert \mathbf{x}\Vert _1=5`$, $`\;\Vert \mathbf{y}\Vert _1=5`$ |
| $`\ell_2`$ norms | $`\Vert \mathbf{x}\Vert _2=3`$, $`\;\Vert \mathbf{y}\Vert _2=3`$ |
| Distance | $`\Vert (-1,3,0)\Vert =\sqrt{10}`$ |
| Cosine | $`\tfrac4{3\cdot3}=\tfrac49`$ |
| Projection of $`\mathbf{x}`$ on $`\mathbf{y}`$ | $`\tfrac49(2,-1,2)=\left(\tfrac89,-\tfrac49,\tfrac89\right)`$ |

**Check:** the leftover $`\mathbf{x}-\tfrac49\mathbf{y}`$ has dot product $`4-\tfrac49\cdot9=0`$ with $`\mathbf{y}`$ ✓

### Problem 2
**Start:** all three are symmetric, so use $`a>0`$ and $`ac-b^2>0`$.

- **(a) Yes:** $`2>0`$ and $`4-1=3>0`$.
- **(b) No:** $`1-4=-3<0`$. For instance $`\mathbf{x}=(1,-1)`$ gives $`-2`$.
- **(c) No, only semi-definite:** $`1-1=0`$. Here $`\mathbf{x}^TA\mathbf{x}=(x_1+x_2)^2\ge0`$, and it is 0 for $`(1,-1)`$.

### Problem 3
**Start:** $`\mathbf{v}_1=(2,1)`$ in both methods.

**Gram–Schmidt:** $`\mathbf{v}_2=(1,3)-\tfrac55(2,1)=(-1,2)`$.

**Elimination:** with $`A=\begin{bmatrix}2&1\\1&3\end{bmatrix}`$,

```math
[A^TA\mid A^T]=\left[\begin{array}{rr|rr}5&5&2&1\\5&10&1&3\end{array}\right]\xrightarrow{R_2-R_1}\left[\begin{array}{rr|rr}5&5&2&1\\0&5&-1&2\end{array}\right]
```

The rows on the right are $`(2,1)`$ and $`(-1,2)`$, the same answer. Dot product: $`-2+2=0`$ ✓

## Medium

### Problem 4
**Start:** test each rule separately; one counterexample is enough to break a rule.

**(a) A norm** (the *max norm*, $`\ell_\infty`$). Scaling: $`\max|\lambda x_i|=|\lambda|\max|x_i|`$. Triangle: $`|x_i+y_i|\le|x_i|+|y_i|\le\max|x_j|+\max|y_j|`$ for each $`i`$. It is 0 only for $`\mathbf{0}`$.

**(b) Not a norm.** It isn't positive definite: $`(0,5)`$ has "length" 0.

**(c) Not a norm.** Scaling fails: doubling $`\mathbf{x}`$ multiplies the value by 4, not 2. You need the square root.

**(d) Not a norm.** Scaling fails: $`(1,0)`$ and $`(2,0)`$ both give 1. (It is often called the "$`\ell_0`$ norm" when people talk about sparse models, but it isn't one.)

### Problem 5
**Start:** write it as $`\mathbf{x}^TA\mathbf{y}`$ by reading off the coefficients.

```math
A=\begin{bmatrix}1&1\\1&3\end{bmatrix}
```

- **Linear in each argument:** yes, because any $`\mathbf{x}^TA\mathbf{y}`$ is.
- **Symmetric:** yes, because $`A^T=A`$.
- **Positive definite:** $`1>0`$ and $`3-1=2>0`$. You can also complete the square: $`\langle\mathbf{x},\mathbf{x}\rangle=x_1^2+2x_1x_2+3x_2^2=(x_1+x_2)^2+2x_2^2`$, which is 0 only for $`\mathbf{x}=\mathbf{0}`$.

**Yes, it is an inner product.** $`\langle(1,0),(0,1)\rangle=1\neq0`$, so these two vectors are **not orthogonal** under it. "Perpendicular" depends on how you measure.

### Problem 6
**Start:** put the two vectors in the columns of $`A`$ and solve $`A^TA\mathbf{c}=A^T\mathbf{b}`$.

```math
A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad A^T\mathbf{b}=\begin{bmatrix}3\\4\end{bmatrix}\quad\Longrightarrow\quad\mathbf{c}=\begin{bmatrix}\tfrac23\\\tfrac53\end{bmatrix}
```

**Closest point:** $`\tfrac23(1,1,0)+\tfrac53(1,0,1)=\left(\tfrac73,\tfrac23,\tfrac53\right)`$

**Leftover:** $`(1,2,3)-\left(\tfrac73,\tfrac23,\tfrac53\right)=\left(-\tfrac43,\tfrac43,\tfrac43\right)`$, with length $`\tfrac43\sqrt3=\tfrac4{\sqrt3}\approx2.31`$.

**Check:** the leftover is perpendicular to both vectors: $`-\tfrac43+\tfrac43=0`$ twice ✓

This is a regression with three data points and two weights.

## Challenge

### Problem 7
**Start:** $`(\mathbf{n}\mathbf{n}^T)^T=\mathbf{n}\mathbf{n}^T`$ and $`\mathbf{n}^T\mathbf{n}=1`$.

**(a)** $`R^T=R`$, so it is symmetric. Then

```math
R^TR=(I-2\mathbf{n}\mathbf{n}^T)^2=I-4\mathbf{n}\mathbf{n}^T+4\mathbf{n}(\mathbf{n}^T\mathbf{n})\mathbf{n}^T=I-4\mathbf{n}\mathbf{n}^T+4\mathbf{n}\mathbf{n}^T=I
```

$`R`$ is square, so it is orthogonal. $`\blacksquare`$

**(b)** $`R^2=R^TR=I`$: reflecting twice brings you back.

**(c)** $`\mathbf{n}^T\mathbf{d}=2`$, so $`R\mathbf{d}=(1,-2,2)-2\cdot2\,(0,0,1)=(1,-2,-2)`$. Only the part along the normal changes its sign. Both lengths are 3 ✓

**(d)** The calculation gives $`R^TR=I+4(\Vert \mathbf{n}\Vert ^2-1)\mathbf{n}\mathbf{n}^T`$, which isn't $`I`$. The "reflected" ray would have the wrong length. Use $`I-\dfrac{2\mathbf{n}\mathbf{n}^T}{\mathbf{n}^T\mathbf{n}}`$.

The same matrix, called a *Householder reflection*, is how software computes QR.

### Problem 8
**Start:** the definition has **two** conditions, so every proof needs two checks.

**(a)** *Symmetric:* $`(X^TX)^T=X^TX`$. *Non-negative:* for any $`\mathbf{v}\in\mathbb{R}^n`$,

```math
\mathbf{v}^TX^TX\mathbf{v}=\Vert X\mathbf{v}\Vert ^2\ge0.\qquad\blacksquare
```

**(b)** When $`X\mathbf{v}=\mathbf{0}`$ for some $`\mathbf{v}\neq\mathbf{0}`$, that is, when the columns of $`X`$ are dependent. This always happens with more features than data points ($`n>m`$).

**(c)** It is symmetric, and for $`\mathbf{v}\neq\mathbf{0}`$

```math
\mathbf{v}^T(X^TX+\lambda I)\mathbf{v}=\Vert X\mathbf{v}\Vert ^2+\lambda\Vert \mathbf{v}\Vert ^2\ge\lambda\Vert \mathbf{v}\Vert ^2>0.
```

Positive definite matrices are invertible: if $`A\mathbf{v}=\mathbf{0}`$, then $`\mathbf{v}^TA\mathbf{v}=0`$, so $`\mathbf{v}=\mathbf{0}`$. So $`(X^TX+\lambda I)\mathbf{w}=X^T\mathbf{y}`$ has exactly one solution. $`\blacksquare`$

The small number $`\lambda`$ chooses *one* of the infinitely many perfect fits from Unit 1: a short one.

### Problem 9
**Start:** copy the pattern of problem 8, but now you need strictly $`>0`$.

*Symmetric:* $`(J^TMJ)^T=J^TM^TJ=J^TMJ`$.

*Positive definite:* take any $`\mathbf{q}\neq\mathbf{0}`$ and let $`\mathbf{y}=J\mathbf{q}`$. The columns of $`J`$ are independent, so $`\mathbf{y}\neq\mathbf{0}`$. Then

```math
\mathbf{q}^TJ^TMJ\mathbf{q}=\mathbf{y}^TM\mathbf{y}>0.\qquad\blacksquare
```

**Where the independence is used:** only to get $`\mathbf{y}\neq\mathbf{0}`$. Without it there would be a change of $`\mathbf{q}`$ that moves nothing, and that "motion" would have no energy.

### Problem 10
**Start:** expand the square.

**(a)** $`\Vert \mathbf{a}-\mathbf{b}\Vert ^2=\Vert \mathbf{a}\Vert ^2+\Vert \mathbf{b}\Vert ^2-2\mathbf{a}^T\mathbf{b}=2-2\cos\omega`$.

A larger cosine always means a smaller distance. So for vectors of length 1, **both searches give the same ranking**. Vector databases use this to run cosine search with fast distance code.

**(b)**

| | Dot product | Cosine | Distance |
|---|---|---|---|
| $`\mathbf{k}_1=(1,1.2)`$ | 2.2 | **0.996** | **0.2** |
| $`\mathbf{k}_2=(5,0)`$ | **5** | 0.707 | 4.12 |

$`\mathbf{k}_2`$ wins by dot product only because it is long. By direction and by distance, $`\mathbf{k}_1`$ is clearly the better match. Without normalising, the choice of measure changes the result.
