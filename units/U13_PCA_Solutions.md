# Unit 13 solutions: Principal component analysis (PCA)

Back to the [unit](U13_PCA.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** the mean is $`(4,5)`$. Subtract it.

**(a)** Centred points: $`(-3,-3),(-1,-2),(0,2),(4,3)`$. Then $`\sum x^2=26`$, $`\sum y^2=26`$, $`\sum xy=23`$.

```math
S=\begin{bmatrix}6.5&5.75\\5.75&6.5\end{bmatrix},\qquad\lambda_1=12.25,\;\lambda_2=0.75
```

```math
\mathbf{b}_1=\tfrac1{\sqrt2}(1,1),\qquad\mathbf{b}_2=\tfrac1{\sqrt2}(1,-1)
```

**Keep $`\mathbf{b}_1`$:** it has the larger variance, $`\tfrac{12.25}{13}\approx94\%`$ of the total.

**(b)** $`z=\tfrac1{\sqrt2}(-6,\,-3,\,2,\,7)\approx-4.24,\;-2.12,\;1.41,\;4.95`$. They add up to 0 ✓. Draw the line through the mean $`(4,5)`$ with slope 1.

**(c)** $`\tilde{\mathbf{x}}=(4,5)+z\mathbf{b}_1`$ gives $`\mathbf{(1,2),\,(2.5,3.5),\,(5,6),\,(7.5,8.5)}`$.

The squared errors are $`0,\;0.5,\;2,\;0.5`$. The average is $`\tfrac34=0.75=\lambda_2`$ ✓

### Problem 2
**Start:** $`\lambda=\sigma^2/N`$.

$`\lambda=9,\;1,\;0.25`$. The total is $`10.25`$.

One component keeps $`\tfrac9{10.25}=87.8\%`$. Two keep $`\tfrac{10}{10.25}=97.6\%`$. So **two components** are needed, and the average squared error is the part left out, **0.25**.

### Problem 3
**Start:** multiply again and again.

```math
(1,0)\to(2,1)\to(5,4)\to(14,13)
```

It approaches the direction $`(1,1)`$, the eigenvector for $`\lambda_1=3`$.

**How fast:** $`(1,0)=\tfrac12(1,1)+\tfrac12(1,-1)`$. After $`k`$ steps the two parts have grown by $`3^k`$ and $`1^k`$. So the wrong part shrinks by a factor of $`\lambda_2/\lambda_1=\tfrac13`$ per step, compared with the right one.

**It fails** from $`(1,-1)`$, or any multiple of it: that start has no part along $`(1,1)`$, and it stays where it is. In practice rounding errors supply a tiny part, and it grows.

## Medium

### Problem 4
**Start:** uncorrelated means that $`S=\mathop{\mathrm{diag}}(9,4,2,1)`$.

**(a)** The eigenvectors of a diagonal matrix are $`\mathbf{e}_1,\dots,\mathbf{e}_4`$. So the components *are* the sensors, in the order of their variances.

**(b)** The total is 16. One keeps $`\tfrac9{16}=56\%`$, two keep $`\tfrac{13}{16}=81\%`$. So **two**.

**(c)** An eigenvalue of 0 means no variance along some direction $`\mathbf{b}`$: $`\mathbf{b}^T\mathbf{x}`$ is the same for every measurement. So one sensor is an **exact linear combination** of the others and adds nothing. The determinant is the product of the eigenvalues, so it is 0, and the matrix has **no inverse**.

### Problem 5
**Start:** make the classes differ in a direction where the data hardly spreads.

**No.** Take

- class A: $`(-10,1),(0,1),(10,1)`$
- class B: $`(-10,-1),(0,-1),(10,-1)`$

The mean is $`\mathbf{0}`$ and $`S=\mathop{\mathrm{diag}}\left(\tfrac{200}3,1\right)`$. The first component is $`(1,0)`$. Both classes project onto $`-10,0,10`$, so no threshold can tell them apart. The *second* component separates them perfectly.

PCA never sees the labels. High variance doesn't mean useful for classification.

### Problem 6
**Start:** let $`A=\mathop{\mathrm{diag}}(\alpha_1,\dots,\alpha_D)`$. The new points are $`A\mathbf{x}`$.

```math
S'=\tfrac1N\sum(A\mathbf{x}_n)(A\mathbf{x}_n)^T=ASA
```

The data is still centred, because $`A\mathbf{0}=\mathbf{0}`$.

**(a) No.** The proposal is that $`A\mathbf{b}`$ is an eigenvector of $`S'`$. But $`S'(A\mathbf{b})=ASA^2\mathbf{b}`$, and the $`A^2`$ in the middle normally stops $`S`$ from meeting $`\mathbf{b}`$.

*Counterexample.* Take $`S=\begin{bmatrix}5&3\\3&5\end{bmatrix}`$ from the worked example, $`\mathbf{b}=(1,1)`$ and $`\alpha=(1,2)`$. Then $`S'=\begin{bmatrix}5&6\\6&20\end{bmatrix}`$ and $`A\mathbf{b}=(1,2)`$, but $`S'(1,2)^T=(17,46)^T`$. That isn't a multiple of $`(1,2)`$.

It does work in special cases: when all the $`|\alpha_i|`$ are equal, because then $`A^2=c^2I`$, or when $`S`$ is diagonal. In general you must find the eigenvectors again.

**(b) Yes.** Entry by entry, $`S'_{ij}=\alpha_i\alpha_jS_{ij}`$. That is a fixed amount of work for each of the $`D^2`$ entries, so $`O(D^2)`$, however large $`N`$ is.

**Lesson:** PCA depends on the units. That is why you standardise first.

### Problem 7
**Start:** the centre of mass is at the origin, so the points are already centred.

**(a)** $`\sum x^2=\sum y^2=10`$ and $`\sum xy=8`$, so $`S=\begin{bmatrix}2.5&2\\2&2.5\end{bmatrix}`$ with $`\lambda_1=4.5`$ and $`\lambda_2=0.5`$. The principal axes are $`\mathbf{b}_1=\tfrac1{\sqrt2}(1,1)`$ and $`\mathbf{b}_2=\tfrac1{\sqrt2}(1,-1)`$.

**(b)** The distance of $`\mathbf{x}`$ from the axis along $`\mathbf{b}`$ is the leftover of the projection, so its square is $`\Vert \mathbf{x}\Vert ^2-(\mathbf{b}^T\mathbf{x})^2`$. Add over the $`N=4`$ masses:

```math
I_{\mathbf{b}}=N\left(\mathop{\mathrm{tr}}S-\mathbf{b}^TS\mathbf{b}\right)
```

- About $`\mathbf{b}_1`$: $`4(5-4.5)=\mathbf2`$ kg·m²
- About $`\mathbf{b}_2`$: $`4(5-0.5)=\mathbf{18}`$ kg·m²

In two dimensions, the moment about one axis is $`N`$ times the *other* eigenvalue. The axis with the largest variance has the **smallest** moment of inertia. Physicists ask for the axis with the least inertia, data scientists for the line with the least rebuilding error, and it is the same line.

## Challenge

### Problem 8
**Start:** means 3 and 300. The centred values are $`(-2,-1,0,1,2)`$ and $`(-100,-200,100,0,200)`$.

**(a)** $`S=\begin{bmatrix}2&160\\160&20000\end{bmatrix}`$. The second variance is 10 000 times the first, so the first component is almost exactly the **$`x_2`$ axis**: about $`(0.008,\,1)`$. That reflects only the units. Measure $`x_2`$ in thousands, and the result changes completely.

**(b)** The standard deviations are $`\sqrt2`$ and $`100\sqrt2`$. The standardised values are

```math
\tfrac1{\sqrt2}(-2,-1,0,1,2)\qquad\text{and}\qquad\tfrac1{\sqrt2}(-1,-2,1,0,2)
```

```math
\rho=\tfrac15\cdot\tfrac12(2+2+0+0+4)=0.8,\qquad S=\begin{bmatrix}1&0.8\\0.8&1\end{bmatrix}
```

```math
\lambda_1=1.8,\;\;\lambda_2=0.2,\qquad\mathbf{b}_1=\tfrac1{\sqrt2}(1,1),\;\;\mathbf{b}_2=\tfrac1{\sqrt2}(1,-1)
```

One component keeps 90%.

**(c)** $`z=\tfrac1{\sqrt2}(\text{first}+\text{second})`$:

```math
\mathbf{-1.5,\;-1.5,\;0.5,\;0.5,\;2}
```

Sum 0 ✓, variance $`\tfrac{2.25+2.25+0.25+0.25+4}5=1.8=\lambda_1`$ ✓

**(d)** Use the **old** mean and standard deviation: $`\tfrac{4-3}{\sqrt2}`$ and $`\tfrac{500-300}{100\sqrt2}=\tfrac2{\sqrt2}`$. So $`z=\tfrac12(1+2)=\mathbf{1.5}`$.

### Problem 9
**Start:** there are 4 features and only 3 points, so use the small $`3\times3`$ matrix.

Every row adds up to 0, so the data is already centred. With $`N=3`$:

```math
\tfrac13X^TX=\tfrac13\begin{bmatrix}3&-1&-2\\-1&3&-2\\-2&-2&4\end{bmatrix}
```

Look for symmetric patterns. $`(1,1,-2)`$ has eigenvalue $`\tfrac63=2`$, $`(1,-1,0)`$ has $`\tfrac43`$, and $`(1,1,1)`$ has 0.

**$`\lambda=2`$:** $`X(1,1,-2)^T=(0,0,6,0)`$. Divide by the length: $`\mathbf{b}_1=(0,0,1,0)`$.

**$`\lambda=\tfrac43`$:** $`X(1,-1,0)^T=(2,2,0,0)`$, so $`\mathbf{b}_2=\tfrac1{\sqrt2}(1,1,0,0)`$.

*Check:* the trace of $`\tfrac13XX^T`$ is $`\tfrac13(2+2+6+0)=\tfrac{10}3=2+\tfrac43`$ ✓. Two components keep **100%**, because 3 centred points always lie in a plane.

The components are "images" themselves: the third pixel alone, and the first two pixels together. For photographs of faces they are called *eigenfaces*.

### Problem 10
**Start:** $`S=\begin{bmatrix}1&\rho\\\rho&1\end{bmatrix}`$.

**(a)** $`S(1,1)^T=(1+\rho)(1,1)^T`$ and $`S(1,-1)^T=(1-\rho)(1,-1)^T`$. These are two perpendicular eigenvectors, so they are all there are. For $`\rho>0`$ the larger eigenvalue is $`1+\rho`$. The trace is 2, so the share is $`\tfrac{1+\rho}2`$. $`\blacksquare`$

**(b)** $`\tfrac{1+\rho}2\ge0.95`$ gives $`\boldsymbol{\rho\ge0.9}`$.

**(c)** $`S=I`$. Every direction has variance 1, so **no direction is better than another** and PCA can't help.

*Worth remembering:* for two standardised features, the direction never depends on the data, only on the sign of $`\rho`$. (For $`\rho<0`$ it is $`\tfrac1{\sqrt2}(1,-1)`$.) The data only decide how good it is.
