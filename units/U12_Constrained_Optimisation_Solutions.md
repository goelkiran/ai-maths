# Unit 12 solutions: Constraints, Lagrange multipliers, duality and KKT

Back to the [unit](U12_Constrained_Optimisation.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** draw the region and list its corners.

The lines $`2x+y=10`$ and $`x+y=7`$ meet where $`x=3`$, at $`(3,4)`$.

| Corner | $`Z=4x+3y`$ |
|---|---|
| $`(0,0)`$ | 0 |
| $`(5,0)`$ | 20 |
| $`(3,4)`$ | **24** |
| $`(0,7)`$ | 21 |

**Run 3 training and 4 evaluation jobs.** The region is bounded, so the best corner is the best point.

### Problem 2
**Start:** $`\mathcal L=x^2+y^2+\nu(x+y-2)`$.

$`2x+\nu=0`$ and $`2y+\nu=0`$ give $`x=y`$. With $`x+y=2`$: $`x=y=1`$, $`\;\nu=-2`$, and the minimum is **2**.

$`\nu`$ is negative, which is fine for an equality. There is no maximum, because you can go as far along the line as you like.

### Problem 3
**Start:** $`g=x-1\le0`$ in (a) and $`g=x-3\le0`$ in (b).

Stationarity: $`2(x-2)+\lambda=0`$.

**(a)** If $`\lambda=0`$ then $`x=2`$, which breaks $`x\le1`$. So the rule is tight: $`x=1`$ and $`\boldsymbol{\lambda=2}`$. The value is 1. *Meaning:* allow $`x\le1.1`$ and the value falls by about $`0.2`$ (exactly: $`0.9^2=0.81`$, a drop of 0.19).

**(b)** $`\lambda=0`$, $`x=2`$ satisfies $`x\le3`$ ✓. The value is 0. *Meaning:* the rule isn't in the way, so its price is 0.

## Medium

### Problem 4
**Start:** maximising $`\mathbf{g}^T\boldsymbol\delta`$ is minimising $`-\mathbf{g}^T\boldsymbol\delta`$.

```math
\mathcal L=-\mathbf{g}^T\boldsymbol\delta+\lambda(\Vert \boldsymbol\delta\Vert ^2-\varepsilon^2),\qquad-\mathbf{g}+2\lambda\boldsymbol\delta=\mathbf{0}
```

$`\lambda=0`$ would need $`\mathbf{g}=\mathbf{0}`$, so $`\lambda>0`$ and the rule is tight. $`\boldsymbol\delta`$ is a positive multiple of $`\mathbf{g}`$ with length $`\varepsilon`$:

```math
\boldsymbol\delta=\varepsilon\,\frac{\mathbf{g}}{\Vert \mathbf{g}\Vert },\qquad\text{damage }\varepsilon\Vert \mathbf{g}\Vert
```

This is the steepest-ascent direction of [Unit 8](U08_Gradients_Backprop.md), now found with a multiplier.

**With $`|\delta_i|\le\varepsilon`$** the pixels are independent. Each one goes to its limit in the direction that hurts: $`\delta_i=\varepsilon\mathop{\mathrm{sign}}(g_i)`$. The damage is $`\varepsilon\sum|g_i|`$. This is the *fast gradient sign method*. With a million pixels, tiny changes that nobody can see add up to a wrong answer.

### Problem 5
**Start:** $`\mathcal L=\sum I_k^2R_k+\nu\left(\sum I_k-7\right)`$.

$`2I_kR_k+\nu=0`$ for every $`k`$, so $`I_kR_k=-\tfrac\nu2`$ is **the same for all three**. That is Ohm's law for parallel resistors: $`I_kR_k`$ is the voltage $`V`$.

With $`I_k=V/R_k`$: $`V\left(1+\tfrac12+\tfrac14\right)=7`$, so $`V=4`$ V and

```math
(I_1,I_2,I_3)=(4,\,2,\,1)\text{ A}
```

The heat is $`16+8+4=28`$ W. The function is convex, so this is the minimum.

**The multiplier** is $`\nu=-2V=-8`$. Its size says how fast the heat grows with the total current: $`\tfrac{d}{dI}`$ of $`VI=\tfrac47I^2`$ at $`I=7`$ is $`8`$ ✓. So the current that "knows nothing" ends up distributed as if it had solved an optimisation problem.

### Problem 6
**Start:** use the quadratic program with $`Q=I`$ and $`\mathbf{c}=\mathbf{0}`$.

$`\mathcal L=\tfrac12\Vert \mathbf{x}\Vert ^2+\boldsymbol\lambda^T(A\mathbf{x}-\mathbf{b})`$ is smallest at $`\mathbf{x}=-A^T\boldsymbol\lambda`$, so

```math
D(\boldsymbol\lambda)=-\tfrac12\Vert A^T\boldsymbol\lambda\Vert ^2-\boldsymbol\lambda^T\mathbf{b}
```

For $`x_1+x_2\ge2`$, write $`-x_1-x_2\le-2`$: $`A=[-1\;-1]`$, $`b=-2`$. Then $`D(\lambda)=-\lambda^2+2\lambda`$, which is largest at $`\lambda=1`$ with $`D=1`$. The point is $`\mathbf{x}=-A^T\lambda=(1,1)`$, and $`\tfrac12\Vert \mathbf{x}\Vert ^2=1`$ ✓. The two values agree, so both are optimal.

## Challenge

### Problem 7
**Start:** flip every $`\ge`$.

**(a)**

```math
\mathbf{c}=\begin{bmatrix}2\\3\end{bmatrix},\quad A=\begin{bmatrix}-1&-1\\-1&-2\\-1&0\end{bmatrix},\quad\mathbf{b}=\begin{bmatrix}-4\\-5\\0\end{bmatrix}
```

**(b)** With $`\boldsymbol\lambda\ge0`$:

```math
\mathcal L=(2-\lambda_1-\lambda_2-\lambda_3)x_1+(3-\lambda_1-2\lambda_2)x_2+4\lambda_1+5\lambda_2
```

It is linear in $`x_1,x_2`$. So the minimum is $`4\lambda_1+5\lambda_2`$ if **both brackets are 0**, and $`-\infty`$ otherwise.

**(c)**

```math
\max\;4\lambda_1+5\lambda_2\quad\text{s.t.}\quad\lambda_1+\lambda_2+\lambda_3=2,\quad\lambda_1+2\lambda_2=3,\quad\boldsymbol\lambda\ge0
```

Solve in terms of $`\lambda_3`$: $`\lambda_2=1+\lambda_3`$ and $`\lambda_1=1-2\lambda_3`$. The objective is $`9-3\lambda_3`$, which is largest at $`\lambda_3=0`$: $`\boldsymbol\lambda=(1,1,0)`$ with the value **9**.

**(d)** $`\lambda_1,\lambda_2>0`$, so the first two rules are tight: $`x_1+x_2=4`$ and $`x_1+2x_2=5`$ give $`\mathbf{x}=(3,1)`$. The cost is $`6+3=\mathbf9`$. The two values agree ✓

**(e)** They are **shadow prices**. One more required processor would raise the cost by 1, and one more unit of memory also by 1. If somebody offered you a single processor for less than 1, you should rent it. The third price is 0, because $`x_1=3>0`$: that rule isn't in the way.

### Problem 8
**(a) Start:** $`1+2\nu x=0`$ and $`2+2\nu y=0`$, so $`y=2x`$.

With $`x^2+y^2=5`$: $`5x^2=5`$, so the candidates are $`(1,2)`$ with $`f=5`$ and $`(-1,-2)`$ with $`f=-5`$. The circle is closed and bounded, so a maximum and a minimum exist, and they must be among the candidates. **Settled:** maximum 5, minimum $`-5`$.

**(b) Start:** $`1+\nu y=0`$ and $`2+\nu x=0`$, so $`x=2y`$.

With $`xy=1`$: $`2y^2=1`$, so the candidates are $`\left(\sqrt2,\tfrac1{\sqrt2}\right)`$ with $`f=2\sqrt2`$ and $`\left(-\sqrt2,-\tfrac1{\sqrt2}\right)`$ with $`f=-2\sqrt2`$.

**Not settled.** On the curve $`f=x+\tfrac2x`$. For $`x>0`$ it goes to $`+\infty`$ at both ends, so $`2\sqrt2`$ is only a local **minimum**. For $`x<0`$, $`-2\sqrt2`$ is only a local **maximum**. So there is **no** global maximum or minimum, and the "maximum" candidate is even smaller than the "minimum" one.

Lagrange's method lists stationary points. Whether they are what you want needs a separate argument.

### Problem 9
**Start:** minimise $`-\sum\ln(1+p_i/n_i)`$, with $`\nu`$ for the sum and $`\lambda_i\ge0`$ for $`-p_i\le0`$.

```math
-\frac1{n_i+p_i}+\nu-\lambda_i=0,\qquad\lambda_ip_i=0
```

- If $`p_i>0`$, then $`\lambda_i=0`$ and $`n_i+p_i=\tfrac1\nu`$. Call this number $`\mu`$. It is **the same for every channel in use**.
- If $`p_i=0`$, then $`\lambda_i=\nu-\tfrac1{n_i}\ge0`$, so $`n_i\ge\mu`$.

So $`p_i=\max(0,\mu-n_i)`$. Try channels 1 and 2 only: $`(\mu-1)+(\mu-2)=3`$ gives $`\mu=3`$. Channel 3 has $`n_3=5\ge3`$ ✓.

```math
\boxed{\mathbf{p}=(2,\,1,\,0)}
```

The problem is convex, so this is the global optimum.

**The name:** draw the noise levels as the floor of a container, and pour in 3 units of water. It fills the deepest places first, up to the common level $`\mu=3`$. The floor at 5 stays dry. Good channels get more power, and hopeless ones get none.

### Problem 10
**(a) Start:** $`\mathcal L=\Vert \mathbf{w}-\mathbf{a}\Vert ^2+\lambda(\Vert \mathbf{w}\Vert ^2-1)`$.

$`2(\mathbf{w}-\mathbf{a})+2\lambda\mathbf{w}=\mathbf{0}`$ gives $`\mathbf{w}=\dfrac{\mathbf{a}}{1+\lambda}`$. Without the rule, $`\Vert \mathbf{a}\Vert =5>1`$, so it is tight: $`\tfrac5{1+\lambda}=1`$, $`\boldsymbol{\lambda=4}`$, $`\mathbf{w}=\mathbf{(0.6,\,0.8)}`$.

Ridge regression minimises $`\Vert \mathbf{w}-\mathbf{a}\Vert ^2+4\Vert \mathbf{w}\Vert ^2`$ and gets the same $`\mathbf{w}`$. A penalty and a budget are two ways to say the same thing. All weights shrink by the same factor, and none becomes 0.

**(b) Start:** the problem is convex, so it is enough to show that the point satisfies KKT.

Near $`\mathbf{w}=(1,0)`$ the rule is $`w_1+|w_2|\le1`$. Split the corner into two smooth rules: $`w_1+w_2\le1`$ and $`w_1-w_2\le1`$. Both are tight at $`(1,0)`$. Stationarity:

```math
2(1-3)+\mu_1+\mu_2=0,\qquad2(0-1)+\mu_1-\mu_2=0
```

So $`\mu_1+\mu_2=4`$ and $`\mu_1-\mu_2=2`$, which gives $`\mu_1=3`$, $`\mu_2=1`$. Both are $`\ge0`$ ✓ So $`(1,0)`$ is optimal. $`\blacksquare`$

**Remarkable:** the second weight is **exactly 0**, although $`a_2=1`$. The $`\ell_1`$ budget has corners on the axes, and the solution likes to sit in a corner. That is why the lasso selects features and ridge doesn't.
