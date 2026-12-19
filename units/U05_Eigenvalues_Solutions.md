# Unit 5 solutions: Eigenvalues, diagonalisation and Cholesky

Back to the [unit](U05_Eigenvalues.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** $`\mathop{\mathrm{tr}}=7`$, $`\det=12-2=10`$, so $`\lambda^2-7\lambda+10=0`$.

$`(\lambda-5)(\lambda-2)=0`$ gives $`\lambda=5`$ and $`\lambda=2`$.

- $`\lambda=5`$: $`\begin{bmatrix}-1&1\\2&-2\end{bmatrix}`$ gives $`x_1=x_2`$, so $`(1,1)`$.
- $`\lambda=2`$: $`\begin{bmatrix}2&1\\2&1\end{bmatrix}`$ gives $`x_2=-2x_1`$, so $`(1,-2)`$.

**Check:** $`5+2=7`$ ✓, $`5\cdot2=10`$ ✓, and $`A(1,-2)=(2,-4)=2(1,-2)`$ ✓

### Problem 2
**Start:** use the sum, the product and the table in 3.4.

| | Answer |
|---|---|
| $`\mathop{\mathrm{tr}}A`$ | $`2+3-1=4`$ |
| $`\det A`$ | $`2\cdot3\cdot(-1)=-6`$ |
| $`A^2`$ | $`4,9,1`$ |
| $`A^{-1}`$ | $`\tfrac12,\tfrac13,-1`$ |
| $`A+2I`$ | $`4,5,1`$ |

**Invertible:** yes, 0 is not an eigenvalue. **Diagonalisable:** yes, the three eigenvalues are different.

### Problem 3
**Start:** build $`A=PDP^{-1}`$ with $`P=\begin{bmatrix}1&1\\1&-1\end{bmatrix}`$ and $`D=\mathop{\mathrm{diag}}(4,-2)`$.

$`P^{-1}=\tfrac12\begin{bmatrix}1&1\\1&-1\end{bmatrix}`$, so

```math
A=\tfrac12\begin{bmatrix}4&-2\\4&2\end{bmatrix}\begin{bmatrix}1&1\\1&-1\end{bmatrix}=\begin{bmatrix}1&3\\3&1\end{bmatrix}
```

**Check:** $`A(1,1)=(4,4)`$ ✓ and $`A(1,-1)=(-2,2)`$ ✓. The eigenvectors are perpendicular, so the matrix had to be symmetric.

## Medium

### Problem 4
**Start:** $`\mathop{\mathrm{tr}}A=0`$ and $`\det A=-5`$, so $`\lambda=\pm\sqrt5`$.

Then $`D^2=5I`$, so $`A^2=PD^2P^{-1}=5I`$. This gives

```math
A^9=(A^2)^4A=5^4A=\begin{bmatrix}625&1250\\1250&-625\end{bmatrix}
```

**Lesson:** look at the eigenvalues before building $`P`$. Here you never need the eigenvectors.

### Problem 5
**Start:** column $`j`$ says where the users of app $`j`$ go. Each column adds up to 1.

**(a)** $`A=\begin{bmatrix}0.9&0.2\\0.1&0.8\end{bmatrix}`$

**(b)** $`\mathop{\mathrm{tr}}=1.7`$ and $`\det=0.72-0.02=0.7`$, so $`\lambda^2-1.7\lambda+0.7=(\lambda-1)(\lambda-0.7)=0`$. The eigenvalues are **1 and 0.7**.

**(c)** For $`\lambda=1`$: $`-0.1x_1+0.2x_2=0`$, so $`x_1=2x_2`$. The shares are **two thirds and one third**, whatever the start.

**(d)** The difference from the long-run shares lies along the other eigenvector, $`(1,-1)`$, and shrinks by 0.7 each month. After 10 months $`0.7^{10}\approx\mathbf{0.028}`$ of it is left, under 3%.

The second eigenvalue tells you how fast a random process forgets its start. The same idea measures how fast a sampling method (MCMC) mixes.

### Problem 6
**Start:** work column by column with the formulas in 3.9.

- Column 1: $`\ell_{11}=\sqrt4=2`$, $`\;\ell_{21}=\tfrac22=1`$, $`\;\ell_{31}=\tfrac{-2}2=-1`$
- Column 2: $`\ell_{22}=\sqrt{5-1^2}=2`$, $`\;\ell_{32}=\dfrac{1-(-1)(1)}2=1`$
- Column 3: $`\ell_{33}=\sqrt{6-(-1)^2-1^2}=2`$

```math
L=\begin{bmatrix}2&0&0\\1&2&0\\-1&1&2\end{bmatrix}
```

**Check:** row 2 times row 3 of $`L`$ is $`-1+2+0=1=a_{32}`$ ✓. All the square roots were of positive numbers, so the matrix is positive definite. Also $`\det A=(2\cdot2\cdot2)^2=64`$.

## Challenge

### Problem 7
**Start:** treat the two claims separately. They are about different things.

**(a) No.** One of the three eigenvalues could be 0. Then $`\det A=\prod\lambda_i=0`$. Example: $`\mathop{\mathrm{diag}}(2,1,0)`$.

**(b) Yes.** Eigenvectors for different eigenvalues are independent (3.5). So a $`3\times3`$ matrix with 3 different eigenvalues has 3 independent eigenvectors. Put them in $`P`$: then $`P`$ is invertible, $`AP=PD`$, and $`A=PDP^{-1}`$. $`\blacksquare`$

### Problem 8
**Start:** you need the eigenvalues, so build the characteristic equation from three numbers.

For $`3\times3`$ the equation is $`\lambda^3-(\mathop{\mathrm{tr}})\lambda^2+(m)\lambda-\det=0`$, where $`m`$ is the sum of the three $`2\times2`$ determinants centred on the diagonal.

- $`\mathop{\mathrm{tr}}C=11+0-6=5`$
- $`m=(0+30)+(-66+24)+(0+8)=-4`$
- $`\det C=11(0+8)+6(-30-8)+3(40-0)=88-228+120=-20`$

```math
\lambda^3-5\lambda^2-4\lambda+20=\lambda^2(\lambda-5)-4(\lambda-5)=(\lambda-5)(\lambda^2-4)
```

So $`\lambda=5,\;2,\;-2`$.

**(i)** $`\mathop{\mathrm{tr}}(C^7)=5^7+2^7+(-2)^7=5^7=\mathbf{78\,125}`$. The 2 and $`-2`$ cancel because 7 is odd.

**(ii)** $`\det(C^6)=(\det C)^6=(-20)^6=\mathbf{64\,000\,000}`$. This part needs no eigenvalues at all.

### Problem 9
**Start:** $`W=I+0.1\begin{bmatrix}0&1\\1&0\end{bmatrix}`$ is symmetric.

**(a)** $`\lambda=1.1`$ with $`(1,1)`$ and $`\lambda=0.9`$ with $`(1,-1)`$.

**(b)** Split the start: $`(1,0)=\tfrac12(1,1)+\tfrac12(1,-1)`$. Each part is multiplied by its own $`\lambda^{50}`$:

```math
\mathbf{h}_{50}=\tfrac12(1.1^{50})(1,1)+\tfrac12(0.9^{50})(1,-1)\approx(58.7,\,58.7)
```

One part grew 117 times. The other practically vanished, and with it the information about which of the two entries was 1 at the start.

**(c)** An orthogonal matrix keeps lengths: $`\Vert W\mathbf{h}\Vert =\Vert \mathbf{h}\Vert `$. All its eigenvalues have absolute value 1. So after any number of steps, nothing has exploded and nothing has vanished.

### Problem 10
**Start:** look for symmetric patterns, or use $`\det(K-\lambda I)=(2-\lambda)\left[(2-\lambda)^2-2\right]=0`$.

```math
\lambda=2,\qquad\lambda=2\pm\sqrt2,\qquad\omega=\sqrt\lambda
```

| $`\lambda`$ | $`\omega`$ | Mode | Motion |
|---|---|---|---|
| $`2-\sqrt2\approx0.59`$ | 0.77 | $`(1,\sqrt2,1)`$ | all move together, the middle one furthest |
| $`2`$ | 1.41 | $`(1,0,-1)`$ | the outer two move oppositely; the middle one stands still |
| $`2+\sqrt2\approx3.41`$ | 1.85 | $`(1,-\sqrt2,1)`$ | neighbours always move in opposite directions |

**Check** the first: $`K(1,\sqrt2,1)=(2-\sqrt2,\;2\sqrt2-2,\;2-\sqrt2)=(2-\sqrt2)(1,\sqrt2,1)`$ ✓

The more the pattern wiggles, the higher the frequency. With hundreds of masses this becomes a guitar string with its overtones.

### Problem 11
**Start:** apply $`\mathbf{x}\mathbf{x}^T`$ to $`\mathbf{x}`$ and regroup.

**(a)** $`(\mathbf{x}\mathbf{x}^T)\mathbf{x}=\mathbf{x}(\mathbf{x}^T\mathbf{x})=\Vert \mathbf{x}\Vert ^2\mathbf{x}`$. So $`\Vert \mathbf{x}\Vert ^2`$ is an eigenvalue with eigenvector $`\mathbf{x}`$. Every vector perpendicular to $`\mathbf{x}`$ is sent to $`\mathbf{0}`$, and there are $`n-1`$ independent ones. So the eigenvalues are $`\Vert \mathbf{x}\Vert ^2`$ once and $`0`$ with multiplicity $`n-1`$.

For $`M=I-\eta\mathbf{x}\mathbf{x}^T`$ use the shift rule: $`1-\eta\Vert \mathbf{x}\Vert ^2`$ once, and $`1`$ with multiplicity $`n-1`$.

**(b)** You need $`|1-\eta\Vert \mathbf{x}\Vert ^2|\le1`$, that is

```math
0\le\eta\le\frac2{\Vert \mathbf{x}\Vert ^2}
```

Strictly inside this range, the error along $`\mathbf{x}`$ shrinks. Large inputs force a small learning rate. This is one reason to normalise inputs.

**(c)** The parts perpendicular to $`\mathbf{x}`$ have eigenvalue 1. One example says something about $`\mathbf{w}`$ only in the direction $`\mathbf{x}`$. To learn the rest you need more examples, pointing in other directions.
