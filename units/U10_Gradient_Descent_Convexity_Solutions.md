# Unit 10 solutions: Gradient descent and convexity

Back to the [unit](U10_Gradient_Descent_Convexity.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** find $`f''`$ where you can.

- **(a) Convex:** $`f''=2`$.
- **(b) Not convex on $`\mathbb{R}`$:** $`f''=6x<0`$ for $`x<0`$. (On $`x\ge0`$ alone it is convex.)
- **(c) Convex:** $`f''=e^x>0`$.
- **(d) Convex:** $`f''=1/x^2>0`$.
- **(e) Convex,** but $`f''`$ doesn't exist at 0, so use the chord test: $`|\theta x+(1-\theta)y|\le\theta|x|+(1-\theta)|y|`$, by the triangle inequality.

### Problem 2
**Start:** substitute $`t=10`$.

- (i) $`0.1\,e^{-1}\approx\mathbf{0.0368}`$
- (ii) $`\dfrac{0.1}{1+1}=\mathbf{0.05}`$
- (iii) $`\tfrac12\cdot0.1\,(1+\cos\tfrac\pi2)=\mathbf{0.05}`$

The **cosine schedule** reaches exactly 0 at $`t=T`$. It stays high for a while, falls fastest in the middle and lands gently. It is a common choice for training transformers. The other two only approach 0.

### Problem 3
**Start:** as a column, the gradient is $`A\mathbf{x}+\mathbf{b}`$.

**(a)** At $`(0,0)`$ the gradient is $`\mathbf{b}=(-5,-7)`$, so $`\mathbf{x}_1=-0.2(-5,-7)=(1,\,1.4)`$.

**(b)** Solve $`A\mathbf{x}=-\mathbf{b}=(5,7)`$. With $`\det A=8`$:

```math
\mathbf{x}^*=\frac18\begin{bmatrix}3&-1\\-1&3\end{bmatrix}\begin{bmatrix}5\\7\end{bmatrix}=(1,\,2)
```

**(c)** The eigenvalues are $`3\pm1=4`$ and $`2`$. The limit is $`\alpha<\tfrac24=\mathbf{0.5}`$. The condition number is only 2, so this bowl is nearly round.

## Medium

### Problem 4
**Start:** $`f'(x)=4x(x^2-1)`$.

| $`k`$ | (a) $`x_k`$, $`\alpha=0.4`$ | (b) $`x_k`$, $`\alpha=0.2`$ |
|---|---|---|
| 0 | 0.5 | 0.5 |
| 1 | 1.1 | 0.8 |
| 2 | 0.7304 | 1.0304 |
| 3 | 1.2756 | 0.9795 |

**(a)** jumps back and forth across 1, and the jumps get larger. **(b)** also overshoots slightly, but each error is smaller than the one before.

**Why:** $`f''(1)=12-4=8`$, so near the minimum a safe step needs $`\alpha<\tfrac28=0.25`$. With 0.4 the error is multiplied by $`1-3.2=-2.2`$ near the minimum, with 0.2 by $`1-1.6=-0.6`$.

### Problem 5
**(a) Start:** $`\mathbf{g}=(x,\kappa y)=(\kappa,\kappa)`$ at $`(\kappa,1)`$.

```math
\alpha=\frac{\mathbf{g}^T\mathbf{g}}{\mathbf{g}^TA\mathbf{g}}=\frac{2\kappa^2}{\kappa^2+\kappa\cdot\kappa^2}=\frac2{1+\kappa}
```

**(b)** $`x_1=\kappa-\alpha\kappa=\kappa\left(1-\tfrac2{1+\kappa}\right)=\kappa\,\tfrac{\kappa-1}{\kappa+1}`$ and $`y_1=1-\alpha\kappa=1-\tfrac{2\kappa}{1+\kappa}=-\tfrac{\kappa-1}{\kappa+1}`$.

So the new point is $`q\,(\kappa,-1)`$ with $`q=\tfrac{\kappa-1}{\kappa+1}`$. It has the same shape as the start, mirrored. So the same thing happens in every step. $`\blacksquare`$

**(c)** You need $`q^n\le0.001`$, so $`n=\dfrac{\ln1000}{-\ln q}`$.

- $`\kappa=4`$: $`q=0.6`$, $`n\approx13.5`$, so **14 steps**.
- $`\kappa=100`$: $`q\approx0.980`$, $`n\approx345.4`$, so about **346 steps**.

The number of steps grows in proportion to the condition number. Momentum ([Unit 11](U11_Optimisers.md)) does much better.

## Challenge

### Problem 6
**Start:** $`f'(x)=e^x+2x-4`$ and $`f''(x)=e^x+2`$. Write both down before anything else.

**(a) Convex.** $`f''(x)>2>0`$ everywhere. $`\blacksquare`$

**(b)** Solve $`e^x+2x-4=0`$. It can't be solved with algebra. But $`f'(0.8)=2.226+1.6-4=-0.17<0`$ and $`f'(0.9)=2.460+1.8-4=0.26>0`$, so there is a root between them. A few Newton steps give $`\boldsymbol{x^*\approx0.8408}`$.

It is the only one, because $`f''>0`$ means that $`f'`$ always increases. It is a **minimum** because $`f''>0`$, and by convexity it is the global one. $`f(x^*)\approx-0.3380`$.

**(c)** $`x_{k+1}=x_k-0.1\,f'(x_k)`$. First step: $`f'(0)=1+0-4=-3`$.

| $`k`$ | $`x_k`$ | $`f(x_k)`$ |
|---|---|---|
| 0 | 0.0000 | 1.0000 |
| 1 | 0.3000 | 0.2399 |
| 2 | 0.5050 | $`-0.1080`$ |
| 3 | 0.6383 | $`-0.2525`$ |
| 4 | 0.7213 | $`-0.3078`$ |
| 5 | 0.7713 | $`-0.3277`$ |

**Sanity check:** $`x_k`$ climbs towards 0.841, and $`f`$ falls every time.

### Problem 7
**(a) Start:** $`f'(x)=3x^2-3=0`$ gives $`x=\pm1`$, and $`f''(x)=6x`$.

$`x=-1`$ is a **local maximum** ($`f''=-6`$), $`x=1`$ is a **local minimum** ($`f''=6`$).

**(b)** Look at the sign of $`f'`$:

| Region | $`f'`$ | Gradient descent moves |
|---|---|---|
| $`x<-1`$ | $`+`$ | left, towards $`-\infty`$ |
| $`-1<x<1`$ | $`-`$ | right, towards 1 |
| $`x>1`$ | $`+`$ | left, towards 1 |

So it reaches the minimum from every $`\boldsymbol{x>-1}`$. This is the *basin of attraction*, like the area from which rain flows into one lake. Exactly at $`-1`$ nothing moves.

**(c)** $`f'(3)=24`$.

- $`\alpha=0.1`$: $`x_1=3-2.4=0.6`$. Still in the basin, and it converges.
- $`\alpha=0.2`$: $`x_1=3-4.8=-1.8`$. One step jumped over the hill at $`-1`$, and from there it runs away to $`-\infty`$.

The basin from (b) is a promise for *small* steps only. Gradient clipping exists to prevent such jumps.

### Problem 8
**Start:** at a minimum the gradient is 0, so the increase is $`\tfrac12\boldsymbol\delta^TH\boldsymbol\delta`$.

The eigenvalues of $`H`$: $`\lambda^2-7\lambda+6=0`$ gives $`6`$ with $`(2,1)`$ and $`1`$ with $`(1,-2)`$.

**(a)** For $`\Vert \boldsymbol\delta\Vert =0.1`$ the increase lies between $`\tfrac12\lambda_{\min}\Vert \boldsymbol\delta\Vert ^2`$ and $`\tfrac12\lambda_{\max}\Vert \boldsymbol\delta\Vert ^2`$:

- largest: $`\tfrac12\cdot6\cdot0.01=\mathbf{0.03}`$ along $`\pm(2,1)`$
- smallest: $`\tfrac12\cdot1\cdot0.01=\mathbf{0.005}`$ along $`\pm(1,-2)`$

**(b)** $`\alpha<\dfrac2{\lambda_{\max}}=\boldsymbol{\tfrac13}`$. So a large learning rate can't settle in a sharp minimum. It is thrown out again.

**(c)** New data give a slightly different loss surface, as if the minimum had moved a little. In a flat minimum a small shift costs little. In a sharp one it costs a lot. (This is a useful picture, but not a theorem: "sharpness" also changes when you rescale the weights.)

### Problem 9
**(i) Start:** use the chord test, then two norm rules.

```math
\Vert \theta\mathbf{x}+(1-\theta)\mathbf{y}\Vert \le\Vert \theta\mathbf{x}\Vert +\Vert (1-\theta)\mathbf{y}\Vert =\theta\Vert \mathbf{x}\Vert +(1-\theta)\Vert \mathbf{y}\Vert
```

The first step is the triangle inequality. The second is the scaling rule, with $`\theta\ge0`$ and $`1-\theta\ge0`$. $`\blacksquare`$

**(ii) Start:** push the mixture through the linear map. Since $`\mathbf{b}=\theta\mathbf{b}+(1-\theta)\mathbf{b}`$,

```math
A(\theta\mathbf{x}+(1-\theta)\mathbf{y})+\mathbf{b}=\theta(A\mathbf{x}+\mathbf{b})+(1-\theta)(A\mathbf{y}+\mathbf{b})
```

So, using the convexity of $`g`$,

```math
h(\theta\mathbf{x}+(1-\theta)\mathbf{y})\le\theta\,g(A\mathbf{x}+\mathbf{b})+(1-\theta)\,g(A\mathbf{y}+\mathbf{b})=\theta h(\mathbf{x})+(1-\theta)h(\mathbf{y}).\qquad\blacksquare
```

**(iii)** $`\Vert \cdot\Vert ^2`$ is convex (its Hessian is $`2I`$), so $`\Vert X\mathbf{w}-\mathbf{y}\Vert ^2`$ is convex by (ii). $`\lambda\Vert \mathbf{w}\Vert _1`$ is convex by (i) and because $`\lambda\ge0`$. A sum of convex functions is convex. $`\blacksquare`$

### Problem 10
**Start:** let $`s=y\,\mathbf{w}^T\mathbf{x}`$ and differentiate $`\ln(1+e^{-s})`$ with respect to $`s`$ first.

The first derivative is $`-\sigma(-s)`$ and the second is $`\sigma(s)\sigma(-s)`$ ([Unit 9](U09_Taylor_Hessian.md), problem 7). By the chain rule, with $`y^2=1`$:

```math
\nabla\ell=-\sigma(-s)\,y\,\mathbf{x}^T,\qquad H=\sigma(s)\,\sigma(-s)\;\mathbf{x}\mathbf{x}^T
```

For any $`\mathbf{v}`$: $`\mathbf{v}^TH\mathbf{v}=\sigma(s)\sigma(-s)\,(\mathbf{x}^T\mathbf{v})^2\ge0`$, because the sigmoid is always positive. So $`H`$ is positive semi-definite everywhere, and $`\ell`$ is convex. The total loss is a sum of convex functions, so it is convex too. $`\blacksquare`$

If the classes can be separated perfectly, there is no minimum at all: the loss falls towards 0 as $`\mathbf{w}`$ grows. A small penalty $`\lambda\Vert \mathbf{w}\Vert ^2`$ fixes that.
