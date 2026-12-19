# Unit 14 solutions: Support vector machines and kernels

Back to the [unit](U14_SVM_Kernels.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** $`\Vert \mathbf{w}\Vert =5`$.

| Point | $`f=3x_1+4x_2-10`$ | Distance $`f/5`$ | Hinge loss | Meaning |
|---|---|---|---|---|
| $`P(3,4)`$ | 15 | 3 | **0** | well clear |
| $`Q(2,1.2)`$ | 0.8 | 0.16 | **0.2** | right side, but inside the street |
| $`R(1,2)`$ | 1 | 0.2 | **0** | exactly on the edge |
| $`S(0,1)`$ | −6 | −1.2 | **7** | wrong side |

$`Q`$ is the one to remember: correctly classified, but still charged.

### Problem 2
**Start:** $`(2,2)`$ and $`(4,0)`$ both lie on the line $`x_1+x_2=4`$.

The widest street lies between the origin and that line. The boundary is $`x_1+x_2=2`$, and the width is the distance from the origin to $`(2,2)`$, $`2\sqrt2`$. So $`\Vert \mathbf{w}\Vert =\tfrac2{2\sqrt2}=\tfrac1{\sqrt2}`$, which gives $`\mathbf{w}=(0.5,0.5)`$ and $`b=-1`$. *Check:* $`f(0,0)=-1`$, $`f(2,2)=1`$, $`f(4,0)=1`$ ✓

**The $`\alpha_i`$:** $`\mathbf{w}=\alpha_2(2,2)+\alpha_3(4,0)=(0.5,0.5)`$. The second coordinate gives $`\alpha_2=\tfrac14`$, the first then gives $`\alpha_3=0`$. From $`-\alpha_1+\alpha_2+\alpha_3=0`$: $`\alpha_1=\tfrac14`$.

```math
\alpha=(\tfrac14,\,\tfrac14,\,0)\qquad\text{(sum }\tfrac12=\Vert \mathbf{w}\Vert ^2\text{ ✓)}
```

**$`(4,0)`$ lies exactly on the edge, but $`\alpha_3=0`$.** It touches the plate without pushing. You could remove it, and nothing would change. So "on the edge" doesn't imply $`\alpha>0`$, only the other way round.

### Problem 3
**Start:** use the table in section 3.6.

- **$`\alpha=0`$:** $`yf\ge1`$. It is outside the street, or just touching the edge. It has no effect on the boundary.
- **$`\alpha=0.7`$:** strictly between 0 and $`C`$, so $`yf=1`$ exactly. It is **on the edge**. Use a point like this to find $`b`$.
- **$`\alpha=2=C`$:** $`yf\le1`$. It is on the edge, inside the street, or on the wrong side. You must work out $`f`$ to know which.

## Medium

### Problem 4
**Start:** for a positive point the condition is $`\mathbf{w}^T\mathbf{x}+b\ge1`$.

**(a)** Because $`\sum\beta_j=1`$, we can write $`b=\sum\beta_jb`$. Then

```math
f(\mathbf{x}_{\text{new}})=\sum_j\beta_j\left(\mathbf{w}^T\mathbf{x}_j+b\right)\ge\sum_j\beta_j\cdot1=1
```

So the hinge loss is **0**. The same inequality shows that every hyperplane allowed before is still allowed, so the best one **doesn't change**.

**(b)** A support vector lies on the edge, so $`f(\mathbf{x}_{\text{new}})=1`$, which means

```math
\sum_j\beta_j\underbrace{\left(f(\mathbf{x}_j)-1\right)}_{\ge0}=0
```

A sum of non-negative terms is zero only if every term is zero. So **every $`\mathbf{x}_j`$ in the mixture lies on the edge of the street too.**

Mixing within a class teaches a linear SVM nothing. Mixing *between* classes, with mixed labels ("mixup"), does change a model.

### Problem 5
**Start:** think of the primal. A new point adds a rule.

Every $`(\mathbf{w},b)`$ that satisfies the $`n+1`$ rules also satisfies the first $`n`$. So the allowed set can only shrink, and the minimum of $`\tfrac12\Vert \mathbf{w}\Vert ^2`$ can only rise or stay. Therefore $`\tfrac2{\Vert \mathbf{w}\Vert }`$ can only fall or stay. $`\blacksquare`$

**It stays the same** exactly when the old best hyperplane also satisfies the new rule, that is, when the new point isn't inside the old street or on its wrong side. (The best hyperplane is unique, because the objective is strictly convex in $`\mathbf{w}`$.)

**The dual:** by strong duality its maximum equals the primal minimum, so it can only rise or stay. You can see it directly: put $`\alpha_{n+1}=0`$, and the old solution is still allowed in the new dual with the same value.

### Problem 6
**Start:** let $`s=\mathbf{x}^T\mathbf{z}`$ and multiply out.

```math
K=s^2+2s+1+3s^2=4s^2+2s+1
```

Treat each term separately:

- $`4s^2=\sum_i\sum_j(2x_ix_j)(2z_iz_j)`$ needs the $`n^2`$ parts $`2x_ix_j`$
- $`2s=\sum_i(\sqrt2x_i)(\sqrt2z_i)`$ needs the $`n`$ parts $`\sqrt2\,x_i`$
- $`1=1\cdot1`$ needs the single part $`1`$

```math
\boldsymbol\phi(\mathbf{x})=\left(2x_1x_1,\,2x_1x_2,\dots,2x_nx_n,\;\sqrt2x_1,\dots,\sqrt2x_n,\;1\right)
```

That is $`n^2+n+1`$ parts.

*Check with $`n=1`$, $`x=1`$, $`z=2`$:* $`K=9+12=21`$, and $`\boldsymbol\phi(1)^T\boldsymbol\phi(2)=2\cdot8+2\cdot2+1=21`$ ✓

$`2x_1x_2`$ and $`2x_2x_1`$ are equal, so you could merge them into $`2\sqrt2x_1x_2`$ and save parts. A feature map is not unique.

### Problem 7
**Start:** for "yes", use the Gram matrix or a feature map. For "no", one small example is enough.

**(a) Yes.** $`\mathbf{c}^T(K_1+K_2)\mathbf{c}=\mathbf{c}^TK_1\mathbf{c}+\mathbf{c}^TK_2\mathbf{c}\ge0`$.

**(b) No.** Take $`K_1=xz`$ and $`K_2=2xz`$ for numbers. Then $`K_1-K_2=-xz`$, and for a single point $`x=1`$ the "Gram matrix" is $`[-1]`$, which is negative.

**(c) Yes.** With feature maps $`\boldsymbol\phi`$ and $`\boldsymbol\psi`$:

```math
K_1K_2=\Big(\sum_i\phi_i(\mathbf{x})\phi_i(\mathbf{z})\Big)\Big(\sum_j\psi_j(\mathbf{x})\psi_j(\mathbf{z})\Big)=\sum_{i,j}\big(\phi_i(\mathbf{x})\psi_j(\mathbf{x})\big)\big(\phi_i(\mathbf{z})\psi_j(\mathbf{z})\big)
```

So all the products $`\phi_i\psi_j`$ form a feature map.

**(d) Yes.** $`e^s=1+s+\tfrac{s^2}2+\tfrac{s^3}6+\cdots`$ ([Unit 9](U09_Taylor_Hessian.md)). Each power of $`s=\mathbf{x}^T\mathbf{z}`$ is a kernel by (c), positive multiples and sums are kernels by (a), and limits of positive semidefinite matrices are positive semidefinite. It has infinitely many features. This is the kernel inside attention.

### Problem 8
**Start:** compare the training result with the result on new data.

**Model 1 overfits:** a perfect memory, but poor on new data. $`C`$ is too large: it bends the boundary around every single email, including wrongly labelled ones. Try a **smaller $`C`$**, or a smoother kernel (smaller $`\gamma`$).

**Model 2 underfits:** it is equally mediocre on both. $`C`$ is probably too small. Try a **larger $`C`$**, a larger $`\gamma`$, or better features.

In practice you try values such as $`C=0.01,0.1,1,10,100`$ together with several $`\gamma`$, and choose by cross-validation, never by the training result.

## Challenge

### Problem 9
**Start:** $`\sum\alpha_iy_i=0`$ gives $`\alpha_1=\alpha_2+\alpha_3`$.

The first point is the origin, so it adds nothing to $`\mathbf{w}`$:

```math
\mathbf{w}=-\alpha_2\begin{bmatrix}4\\0\end{bmatrix}-\alpha_3\begin{bmatrix}0\\2\end{bmatrix}=\begin{bmatrix}-4\alpha_2\\-2\alpha_3\end{bmatrix}
```

```math
\boxed{Q(\alpha_2,\alpha_3)=2\alpha_2+2\alpha_3-8\alpha_2^2-2\alpha_3^2}
```

Two variables, four terms, and no mixed term. Set the slopes to zero: $`2-16\alpha_2=0`$ and $`2-4\alpha_3=0`$, so $`\alpha_2=\tfrac18`$, $`\alpha_3=\tfrac12`$ and $`\alpha_1=\tfrac58`$. All are positive ✓. $`Q`$ is concave, so this is the maximum.

$`\mathbf{w}=(-0.5,-1)`$, and from $`(0,0)`$: $`b=1`$.

```math
\boxed{-0.5x_1-x_2+1=0\quad\text{or}\quad x_1+2x_2=2}
```

*Check:* $`f(0,0)=1`$, $`f(4,0)=-1`$, $`f(0,2)=-1`$ ✓. $`\sum\alpha_i=1.25=\Vert \mathbf{w}\Vert ^2`$ ✓. The margin is $`\tfrac2{\sqrt{1.25}}\approx1.79`$.

### Problem 10
**Start:** one line for each point, $`1-y_i(\mathbf{w}^T\mathbf{x}_i+b)\le0`$. Nothing has to be solved in (a)–(d).

**(a) Primal.**

```math
\min_{w_1,w_2,b}\tfrac12(w_1^2+w_2^2)\quad\text{subject to}
```

```math
\begin{aligned}1-(2w_1+3w_2+b)&\le0\\1+(w_2+b)&\le0\\1+(w_1-2w_2+b)&\le0\end{aligned}
```

**(b) Lagrangian.** With $`\alpha_1,\alpha_2,\alpha_3\ge0`$:

```math
\begin{aligned}\mathcal L=\tfrac12(w_1^2+w_2^2)&+\alpha_1\left[1-2w_1-3w_2-b\right]\\&+\alpha_2\left[1+w_2+b\right]+\alpha_3\left[1+w_1-2w_2+b\right]\end{aligned}
```

Collect the terms:

```math
\begin{aligned}\mathcal L=\tfrac12(w_1^2+w_2^2)&-w_1\left[2\alpha_1-\alpha_3\right]-w_2\left[3\alpha_1-\alpha_2+2\alpha_3\right]\\&-b(\alpha_1-\alpha_2-\alpha_3)+\alpha_1+\alpha_2+\alpha_3\end{aligned}
```

The two square brackets are $`w_1`$ and $`w_2`$ at the minimum, and the bracket with $`b`$ must be 0.

**(c) Dual.** The dot products are

| | $`\mathbf{x}_A`$ | $`\mathbf{x}_B`$ | $`\mathbf{x}_C`$ |
|---|---|---|---|
| $`\mathbf{x}_A`$ | 13 | 3 | −4 |
| $`\mathbf{x}_B`$ | | 1 | −2 |
| $`\mathbf{x}_C`$ | | | 5 |

Each mixed term appears twice in the double sum, which cancels the $`\tfrac12`$. Its sign in $`Q`$ is $`-y_iy_j`$: plus for $`AB`$ and $`AC`$, minus for $`BC`$.

```math
\max\;Q=\alpha_1+\alpha_2+\alpha_3-\tfrac12\left(13\alpha_1^2+\alpha_2^2+5\alpha_3^2\right)+3\alpha_1\alpha_2-4\alpha_1\alpha_3+2\alpha_2\alpha_3
```

```math
\text{subject to}\quad\alpha_1-\alpha_2-\alpha_3=0,\qquad\alpha_1,\alpha_2,\alpha_3\ge0
```

**(d)**

```math
\boxed{\frac{\partial Q}{\partial\alpha_1}=1-13\alpha_1+3\alpha_2-4\alpha_3}
```

*Fast way for any SVM:* $`\dfrac{\partial Q}{\partial\alpha_i}=1-y_i\,\mathbf{w}^T\mathbf{x}_i`$ with $`\mathbf{w}=\sum_j\alpha_jy_j\mathbf{x}_j`$.

**(e) Solve it.** Guess that only the two closest points matter: $`A`$ and $`B`$, with $`\mathbf{x}_A-\mathbf{x}_B=(2,2)`$. Put $`\alpha_3=0`$ and $`\alpha_1=\alpha_2=\alpha`$. Then $`\mathbf{w}=\alpha(2,2)`$ and

```math
Q=2\alpha-\tfrac12\cdot8\alpha^2\quad\Longrightarrow\quad\alpha=\tfrac14,\qquad\mathbf{w}=(0.5,\,0.5)
```

From $`A`$: $`b=1-2.5=-1.5`$. The boundary is

```math
\boxed{x_1+x_2=3}
```

*Check $`C`$:* $`f(1,-2)=-0.5-1.5=-2\le-1`$ ✓. So $`C`$ is clear of the street and $`\alpha_3=0`$ was right. All the KKT conditions hold. The margin is $`\tfrac2{\Vert \mathbf{w}\Vert }=2\sqrt2=\Vert \mathbf{x}_A-\mathbf{x}_B\Vert `$ ✓

### Problem 11
**Start:** $`\mathbf{x}^T\mathbf{x}=2`$ for every point, so the diagonal of $`K`$ is $`(1+2)^2=9`$.

Take the order $`(-1,-1),(-1,1),(1,-1),(1,1)`$. The other dot products are $`0`$ or $`-2`$, and $`(1+0)^2=(1-2)^2=1`$. So

```math
K=\begin{bmatrix}9&1&1&1\\1&9&1&1\\1&1&9&1\\1&1&1&9\end{bmatrix},\qquad\mathbf{y}=(-1,1,1,-1)
```

**The $`\alpha_i`$.** Setting $`\partial Q/\partial\alpha_i=1-\sum_jy_iy_jK_{ij}\alpha_j=0`$ gives, for the first point, $`9\alpha_1-\alpha_2-\alpha_3+\alpha_4=1`$, and similar equations for the others. By symmetry try $`\alpha_i=\alpha`$ for all $`i`$: $`8\alpha=1`$, so

```math
\alpha_i=\tfrac18\quad\text{for all four}
```

*Check:* $`\sum\alpha_iy_i=0`$ ✓. (We set the slopes to zero without using this constraint. It holds at the solution, so nothing was lost.)

**$`\mathbf{w}`$ in feature space**, with $`\boldsymbol\phi=(1,x_1^2,\sqrt2x_1x_2,x_2^2,\sqrt2x_1,\sqrt2x_2)`$:

```math
\mathbf{w}=\tfrac18\left[-\boldsymbol\phi(\mathbf{x}_1)+\boldsymbol\phi(\mathbf{x}_2)+\boldsymbol\phi(\mathbf{x}_3)-\boldsymbol\phi(\mathbf{x}_4)\right]=\left(0,0,-\tfrac1{\sqrt2},0,0,0\right)
```

Only the $`x_1x_2`$ part survives. **$`b`$:** at $`\mathbf{x}_2`$, $`\mathbf{w}^T\boldsymbol\phi(\mathbf{x}_2)=1`$, so $`b=0`$.

```math
\boxed{f(\mathbf{x})=-x_1x_2}
```

*Check:* $`f=-1,\,1,\,1,\,-1`$ ✓. $`\sum\alpha_i=\tfrac12=\Vert \mathbf{w}\Vert ^2`$ ✓. The boundary $`x_1x_2=0`$ is the two axes: a flat plane in feature space, and a cross in the original plane.
