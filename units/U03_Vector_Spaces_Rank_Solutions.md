# Unit 3 solutions: Vector spaces, basis and rank

Back to the [unit](U03_Vector_Spaces_Rank.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** put the vectors in as columns and reduce.

```math
\begin{bmatrix}1&3&5\\2&1&5\\1&-2&0\end{bmatrix}\to\begin{bmatrix}1&3&5\\0&-5&-5\\0&-5&-5\end{bmatrix}\to\text{RREF}\begin{bmatrix}1&0&2\\0&1&1\\0&0&0\end{bmatrix}
```

Column 3 has no pivot, so they are **dependent**. Reading it: $`\mathbf{v}_3=2\mathbf{v}_1+\mathbf{v}_2`$.

**Check:** $`2(1,2,1)+(3,1,-2)=(5,5,0)`$ ✓

### Problem 2
**Start:** same method, now with a $`4\times3`$ matrix.

```math
\begin{bmatrix}1&0&1\\0&1&1\\2&1&0\\-1&3&1\end{bmatrix}\to\begin{bmatrix}1&0&1\\0&1&1\\0&1&-2\\0&3&2\end{bmatrix}\to\begin{bmatrix}1&0&1\\0&1&1\\0&0&-3\\0&0&-1\end{bmatrix}
```

There is a pivot in every column, so they are **independent**. (They are a basis of their span, not of $`\mathbb{R}^4`$.)

### Problem 3
**Start:** is $`(0,0,0)`$ in the set?

**(a) Yes, a subspace.** $`(0,0,0)`$ fits. The condition $`c-2a+b=0`$ is a system $`A\mathbf{x}=\mathbf{0}`$ with $`A=[-2\;\;1\;\;1]`$, and the solutions of such a system always form a subspace (3.2).

**Basis:** pull the free choices apart: $`(a,b,2a-b)=a(1,0,2)+b(0,1,-1)`$. The basis is $`\{(1,0,2),(0,1,-1)\}`$ and the **dimension is 2**.

**(b) Not a subspace.** $`(0,0,0)`$ would need $`0=0+2`$.

**(c) Not a subspace,** although it contains $`\mathbf{0}`$. $`(1,1,0)`$ and $`(1,-1,0)`$ are in the set, but their sum $`(2,0,0)`$ isn't: $`4\neq0`$. So the $`\mathbf{0}`$ test can only reject, never accept.

## Medium

### Problem 4
**Start:** the dimension of the span is the rank. You can put the vectors in as rows here, because only the rank is asked for.

```math
\begin{bmatrix}1&0&1&2&1\\2&1&0&3&1\\0&1&-2&-1&-1\\1&1&1&1&0\end{bmatrix}\to\begin{bmatrix}1&0&1&2&1\\0&1&-2&-1&-1\\0&1&-2&-1&-1\\0&1&0&-1&-1\end{bmatrix}\to\begin{bmatrix}1&0&1&2&1\\0&1&-2&-1&-1\\0&0&0&0&0\\0&0&2&0&0\end{bmatrix}
```

Three non-zero rows with pivots, so the **dimension is 3**. The third vector is the second minus twice the first.

### Problem 5
**Start:** by 3.7 the $`\mathbf{b}`$'s don't matter. Test the coordinate columns.

**(a)**

```math
\det\begin{bmatrix}1&0&1\\1&1&0\\0&1&1\end{bmatrix}=1(1)-0+1(1)=2\neq0\quad\Longrightarrow\quad\textbf{independent}
```

**(b)** Add all three: $`(\mathbf{b}_1-\mathbf{b}_2)+(\mathbf{b}_2-\mathbf{b}_3)+(\mathbf{b}_3-\mathbf{b}_1)=\mathbf{0}`$. A combination with coefficients $`1,1,1`$ gives $`\mathbf{0}`$, so they are **dependent**.

**Lesson:** differences around a closed loop always add up to zero. The same thing happens with voltages around a circuit loop.

### Problem 6
**Start:** $`R_2-2R_1`$, $`R_3-3R_1`$, then $`R_3-R_2`$.

```math
\text{RREF}=\begin{bmatrix}1&2&0&1\\0&0&1&-1\\0&0&0&0\end{bmatrix}
```

The pivots are in columns 1 and 3, so $`r=2`$.

| Space | Basis | Dimension |
|---|---|---|
| Column space | $`(1,2,3)`$ and $`(0,1,1)`$, columns 1 and 3 of the **original** $`A`$ | 2 |
| Row space | $`(1,2,0,1)`$ and $`(0,0,1,-1)`$ | 2 |
| Null space | $`(-2,1,0,0)`$ and $`(-1,0,1,1)`$ | 2 |

Rank–nullity: $`2+2=4=n`$ ✓

**The classic mistake:** giving $`(1,0,0)`$ and $`(0,1,0)`$, the pivot columns of the RREF. Every column of $`A`$ has third entry = first + second, and $`(1,0,0)`$ doesn't. So it isn't even in the column space.

## Challenge

### Problem 7
**Start:** write a general member: $`\begin{bmatrix}a&b\\b&-a\end{bmatrix}`$.

**(i)** The zero matrix is symmetric with trace 0. If $`A`$ and $`B`$ are in $`M`$, then $`(\lambda A+\mu B)^T=\lambda A+\mu B`$, and the trace is $`\lambda\cdot0+\mu\cdot0=0`$. So $`\lambda A+\mu B\in M`$. $`\blacksquare`$

**(ii)**

```math
\begin{bmatrix}a&b\\b&-a\end{bmatrix}=a\begin{bmatrix}1&0\\0&-1\end{bmatrix}+b\begin{bmatrix}0&1\\1&0\end{bmatrix}
```

These two matrices span $`M`$ and are independent (the combination is zero only for $`a=b=0`$). So they are a basis, and the **dimension is 2**.

**(iii) Dependent:** three members of a 2-dimensional space always are. Reading off $`a=2`$, $`b=-3`$: the third is $`2`$ times the first minus $`3`$ times the second.

In quantum physics the two basis matrices are the Pauli matrices $`\sigma_z`$ and $`\sigma_x`$.

### Problem 8
**Start:** find the pivots from the three non-zero entries.

$`p`$, $`q`$ and $`s`$ are each the first non-zero entry of their row, and each is further right than the one above. So the matrix is already in REF with pivots in columns 2, 3 and 5, and the **rank is 3**. The stars don't matter.

**(a) For every $`\mathbf{b}`$.** There are 3 rows and 3 pivots, so $`[A\mid\mathbf{b}]`$ can't contain a row $`[0\cdots0\mid c]`$ with $`c\neq0`$.

**(b)** $`n-r=5-3=\mathbf{2}`$.

**(c)** The columns without a pivot: $`x_1`$ and $`x_4`$.

### Problem 9
**Start:** think of columns. Every column of $`BA`$ is a mix of the columns of $`B`$.

**(a)** Every column of $`B_1A_1+B_2A_2`$ is a mix of the 4 columns of $`B_1`$ and the 4 columns of $`B_2`$. So the column space is spanned by 8 vectors, and the rank is at most **8**. $`\blacksquare`$ (You can also write the sum as $`[B_1\;B_2]\begin{bmatrix}A_1\\A_2\end{bmatrix}`$.)

**(b) Yes.** Let $`M`$ have rank 4. Choose a basis of its column space: 4 vectors. Put them in the columns of $`B`$. Every column of $`M`$ is a mix of them in exactly one way. Put the numbers of each mix in the columns of $`A`$. Then $`M=BA`$. $`\blacksquare`$

So "rank at most $`r`$" and "product of two thin matrices of width $`r`$" are the same thing. LoRA can express every low-rank change, and nothing else.

### Problem 10
**Start:** one column for each quantity, one row for each unit. A newton is kg·m/s².

```math
\begin{array}{c|cccc}&F&\rho&v&S\\\hline\text{kg}&1&1&0&0\\\text{m}&1&-3&1&2\\\text{s}&-2&0&-1&0\end{array}
```

The rank is 3, so the null space has dimension 1. Set the power of $`F`$ to 1:

- kg: $`1+b=0`$ gives $`b=-1`$
- s: $`-2-c=0`$ gives $`c=-2`$
- m: $`1+3-2+2d=0`$ gives $`d=-1`$

So $`\dfrac{F}{\rho v^2S}`$ has no units, and it must be constant:

```math
\boxed{F=C\,\rho\,v^2S}
```

**Doubling the speed multiplies the drag by 4.** Wind tunnels measure the constant, usually written $`\tfrac12c_d`$. (This assumes that nothing else matters. Including the stickiness of the air adds a column, and then $`C`$ can depend on one more unit-free number, the Reynolds number.)
