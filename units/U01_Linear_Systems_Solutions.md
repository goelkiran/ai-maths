# Unit 1 solutions: Linear systems

Back to the [unit](U01_Linear_Systems.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** $`R_2-2R_1`$ and $`R_3-R_1`$.

```math
\left[\begin{array}{rrr|r}1&1&1&4\\2&3&1&9\\1&-1&2&1\end{array}\right]\to\left[\begin{array}{rrr|r}1&1&1&4\\0&1&-1&1\\0&-2&1&-3\end{array}\right]\xrightarrow{R_3+2R_2}\left[\begin{array}{rrr|r}1&1&1&4\\0&1&-1&1\\0&0&-1&-1\end{array}\right]
```

Three pivots and three unknowns, so there is **exactly one solution**. Back-substitute: $`z=1`$, then $`y=1+z=2`$, then $`x=4-2-1=1`$.

**Answer:** $`(1,2,1)`$. Check in the second equation: $`2+6+1=9`$ ✓

### Problem 2
**Start:** the second equation is twice the first, so it disappears.

$`R_3-R_1`$ gives $`-3y=-3`$, so $`y=1`$. Then $`x+z=2`$. The rank is 2 for both $`A`$ and $`[A\mid\mathbf{b}]`$, and $`n=3`$, so there is one free variable and **infinitely many solutions**.

**Answer:** $`(x,y,z)=(2,1,0)+t(-1,0,1)`$, $`t\in\mathbb{R}`$. This is a line: two different planes meeting.

### Problem 3
**Start:** all three equations are multiples of the first.

The rank is 1 and $`n=3`$, so there are two free variables and **infinitely many solutions**. From $`x=4+3y-2z`$:

**Answer:** $`(4,0,0)+s(3,1,0)+t(-2,0,1)`$, $`s,t\in\mathbb{R}`$. This is a whole plane.

## Medium

### Problem 4
**Start:** reduce with $`k`$ and $`c`$ left as letters.

```math
\left[\begin{array}{rrr|r}1&1&1&2\\1&2&3&5\\1&3&k&c\end{array}\right]\to\left[\begin{array}{rrr|r}1&1&1&2\\0&1&2&3\\0&2&k-1&c-2\end{array}\right]\to\left[\begin{array}{rrr|r}1&1&1&2\\0&1&2&3\\0&0&k-5&c-8\end{array}\right]
```

Look only at the last row:
- $`k\neq5`$: a third pivot, so **one solution**, whatever $`c`$ is.
- $`k=5,\;c\neq8`$: it says $`0=c-8\ne0`$, so **no solution**.
- $`k=5,\;c=8`$: it says $`0=0`$, so **infinitely many**.

For $`k=5,\;c=8`$, set $`z=t`$: $`y=3-2t`$ and $`x=2-y-z=-1+t`$.

**Answer for the infinite case:** $`(-1,3,0)+t(1,-2,1)`$.

**Watch out:** don't divide by $`k-5`$ before dealing with the case $`k=5`$.

### Problem 5
**(a) Start:** $`R_2-R_1`$ gives $`(0,2,-6)`$, which scales to $`(0,1,-3)`$.

Clearing above the pivot gives the RREF $`\begin{bmatrix}1&0&5\\0&1&-3\end{bmatrix}`$. With $`x_3=t`$: $`x_1=-5t`$ and $`x_2=3t`$.

Null space $`=\{t(-5,3,1)\}`$, **dimension 1**. Check: $`-5+3+2=0`$ and $`-5+9-4=0`$ ✓

**(b) Start:** rows 2 and 3 are $`2R_1`$ and $`-3R_1`$, so the rank is 1.

The only equation left is $`x_1=2x_2-4x_3`$, with $`x_2,x_3`$ chosen freely.

Null space $`=\{s(2,1,0)+t(-4,0,1)\}`$, **dimension 2**.

Both fit the rule: the dimension of the null space is $`n-r`$, which is $`3-2=1`$ and $`3-1=2`$.

### Problem 6
**Start:** work from the last column backwards, so each pivot row has nothing left to its right when you use it.

Full rank means all $`n`$ diagonal entries are pivots. For $`j=n,n-1,\dots,1`$:
- **Scale** row $`j`$ by $`1/a_{jj}`$. Everything to the right of the pivot is already 0, so this is 1 division.
- **Clear** the $`j-1`$ entries above it with $`R_i-a_{ij}R_j`$. Row $`j`$ has only its pivot 1 left, so each of these changes one entry: 1 multiplication and 1 subtraction.

| Count | Total |
|---|---|
| Row operations | $`n`$ scalings $`+\;\frac{n(n-1)}2`$ clearings $`=\frac{n(n+1)}2`$ |
| Divisions | $`n`$ |
| Multiplications | $`\frac{n(n-1)}2`$ |
| Additions/subtractions | $`\frac{n(n-1)}2`$ |

This counts only entries that can change. If you carry a right-hand side $`\mathbf{b}`$ along, the same amounts are needed again for $`\mathbf{b}`$. The count depends on the order of work. For example, scaling every row first costs $`\frac{n(n+1)}2`$ divisions instead of $`n`$.

**Compare:** getting *to* REF takes $`\frac{n(n-1)(2n-1)}6\approx\frac{n^3}3`$ multiplications. For $`n=1000`$ that is about 333 million, against about half a million here. The forward part is the expensive one.

## Challenge

### Problem 7
**Start:** turn each column relation into a vector that $`A`$ sends to zero.

**(i)** $`C_3=2C_1-C_2`$ means $`2C_1-C_2-C_3=\mathbf{0}`$, so $`A(2,-1,-1,0)^T=\mathbf{0}`$.
$`C_4=C_1+C_2`$ means $`C_1+C_2-C_4=\mathbf{0}`$, so $`A(1,1,0,-1)^T=\mathbf{0}`$.

The rank is 2 and $`n=4`$, so the null space has dimension $`4-2=2`$. These two vectors are independent, so they give all of it:

```math
\mathbf{x}=\begin{bmatrix}3\\1\\0\\0\end{bmatrix}+\lambda_1\begin{bmatrix}2\\-1\\-1\\0\end{bmatrix}+\lambda_2\begin{bmatrix}1\\1\\0\\-1\end{bmatrix}
```

**(ii)** $`C_3`$ and $`C_4`$ depend on $`C_1`$ and $`C_2`$, so the pivot columns are 1 and 2. In RREF they are $`C_1=\mathbf{e}_1`$ and $`C_2=\mathbf{e}_2`$. The particular solution says $`\mathbf{b}=3C_1+1C_2`$:

```math
\mathbf{b}=(3,1,0,0)^T
```

**Don't skip** the reason why two null-space vectors are enough ($`n-r=2`$). Without it you haven't shown that the solution is complete.

### Problem 8
**Start:** the rank can't be more than the number of non-zero rows, or of non-zero columns. With three entries, that is at most 3.

- **Rank 3:** all three entries are in different rows *and* different columns. Each non-zero row then has its only entry in a column of its own, so the rows are independent.
- **Rank 1:** all three are in the same row, or all three are in the same column. Then every non-zero row is a multiple of one row vector.
- **Rank 2:** everything else. For example, two entries share a row and the third is in another row and another column: $`(1,1),(1,2),(2,3)`$.

An L-shape such as $`(1,1),(1,2),(2,1)`$ also has rank 2: its $`2\times2`$ corner has determinant $`0-a_{12}a_{21}\neq0`$.

**Answer:** 1, 2 or 3. The rank is never 0, because something is left.

**Why it matters:** the size of the matrix plays no part. A pruned $`10\,000\times10\,000`$ layer with three weights can output at most a 3-dimensional space.

### Problem 9
**Start:** "lower triangular" means the $`(i,j)`$ entry is 0 whenever $`i<j`$. Work with a general entry.

**(a) True.** Let $`C=AB`$ and take any $`i<j`$:

```math
c_{ij}=\sum_{k=1}^{n}a_{ik}\,b_{kj}
```

Look at any one term:
- if $`k>i`$, then $`a_{ik}=0`$, because $`A`$ is lower triangular;
- if $`k\le i`$, then $`k\le i<j`$, so $`b_{kj}=0`$, because $`B`$ is lower triangular.

Every term is 0, so $`c_{ij}=0`$. This holds for every $`n`$ and every $`i<j`$. By repeating the argument, any number of causal layers is still causal: no information leaks back from later words. $`\blacksquare`$

**(b) False.** One counterexample is enough:

```math
A=\begin{bmatrix}0&0\\0&0\end{bmatrix},\quad B=\begin{bmatrix}0&1\\0&0\end{bmatrix},\quad AB=\begin{bmatrix}0&0\\0&0\end{bmatrix}
```

$`A`$ and $`AB`$ are lower triangular but $`B`$ is not.

**The tempting wrong step** is $`B=A^{-1}(AB)`$. If $`A`$ is invertible, the claim is true, because the inverse of a lower triangular matrix is lower triangular, and then part (a) applies. Nobody said that $`A`$ is invertible.

**Habit to build:** for "prove or disprove", try the zero matrix, the identity and a singular matrix before you start a proof.

### Problem 10
**Start:** "average of its neighbours" means $`T_1=\tfrac12(0+T_2)`$, and so on. Multiply by 2.

**(a)**

```math
\left[\begin{array}{rrr|r}2&-1&0&0\\-1&2&-1&0\\0&-1&2&100\end{array}\right]\quad\Longrightarrow\quad T_1=25,\;T_2=50,\;T_3=75
```

Check the middle one: $`\tfrac12(25+75)=50`$ ✓. The temperature rises in a straight line, as you would expect.

**(b)** The equations are $`T_1-T_2=0`$, $`-T_1+2T_2-T_3=0`$ and $`T_3-T_2=0`$. Add all three: $`0=0`$. So one is redundant, the rank is 2, and there are **infinitely many solutions**: $`T_1=T_2=T_3=t`$.

**Meaning:** with both ends insulated, the rod ends up at one even temperature. Which one depends on how much heat was in it at the start, and the equations never mention that. A free variable often means that *a piece of information is missing from the model*.

This "average of the neighbours" matrix appears again in image smoothing and in graph neural networks.
