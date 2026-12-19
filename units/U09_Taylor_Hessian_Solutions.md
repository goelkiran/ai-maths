# Unit 9 solutions: Taylor series, the Hessian, maxima and minima

Back to the [unit](U09_Taylor_Hessian.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** $`h'(t)=20-10t=0`$ gives $`t=2`$.

$`h''(t)=-10<0`$, so it is a **maximum**, with $`h(2)=20`$ m. The parabola opens downwards everywhere, so it is also the global maximum.

**Meaning:** the ball is highest when its speed is zero. The second derivative is the acceleration, $`-10`$ m/s²: gravity is the reason why the point is a maximum.

### Problem 2
**Start:** $`f'(x)=4x^3-16x=4x(x-2)(x+2)`$.

Critical points: $`x=0,2,-2`$. With $`f''(x)=12x^2-16`$:

| $`x`$ | $`f''`$ | Kind | $`f`$ |
|---|---|---|---|
| $`-2`$ | $`32`$ | local minimum | $`-11`$ |
| $`0`$ | $`-16`$ | local maximum | $`5`$ |
| $`2`$ | $`32`$ | local minimum | $`-11`$ |

**Global minimum: yes,** $`-11`$, reached at two points, because $`f\to+\infty`$ on both sides. There is **no global maximum**.

### Problem 3
**Start:** $`f=(1+x)^{1/2}`$, $`f'=\tfrac12(1+x)^{-1/2}`$, $`f''=-\tfrac14(1+x)^{-3/2}`$.

```math
T_2(x)=1+\frac x2-\frac{x^2}8,\qquad T_2(0.1)=1+0.05-0.00125=\mathbf{1.04875}
```

**Error:** $`f'''=\tfrac38(1+x)^{-5/2}`$, which is at most $`\tfrac38`$ for $`x\ge0`$. So

```math
|\text{error}|\le\frac{3/8}{6}(0.1)^3=6.25\times10^{-5}
```

The true value is $`1.048809`$, so the actual error is about $`5.9\times10^{-5}`$ ✓

## Medium

### Problem 4
**Start:** $`\sin\theta=\theta-\dfrac{\theta^3}6+\cdots`$, with $`\theta`$ in **radians**.

**(a)** $`\dfrac{\theta-\sin\theta}{\sin\theta}\approx\dfrac{\theta^3/6}{\theta}=\dfrac{\theta^2}6`$.

**(b)**

| Angle | $`\theta`$ in rad | $`\theta^2/6`$ | Exact |
|---|---|---|---|
| 10° | 0.1745 | 0.51% | 0.51% |
| 30° | 0.5236 | 4.6% | 4.7% |

One extra Taylor term tells you not only that an approximation is good, but *how far you can trust it*.

### Problem 5
**Start:** $`\nabla f=[\,2x-2y+4,\;\;4y-2x,\;\;2z-6\,]=\mathbf{0}`$.

From the second, $`x=2y`$. Put it in the first: $`2y+4=0`$, so $`y=-2`$ and $`x=-4`$. The third gives $`z=3`$.

```math
H=\begin{bmatrix}2&-2&0\\-2&4&0\\0&0&2\end{bmatrix}
```

Corner determinants: $`2,\;4,\;8`$, all positive. So $`H`$ is positive definite and $`(-4,-2,3)`$ is a **minimum**, with $`f=-17`$.

$`H`$ doesn't depend on the point, so $`f`$ is a bowl everywhere, and the minimum is global. There is no maximum.

### Problem 6
**Start:** the test is silent, so look at the function itself near the origin.

- **(a)** $`x^4+y^4\ge0`$, with 0 only at the origin: **minimum**.
- **(b)** **Maximum**, for the same reason with the sign changed.
- **(c)** $`x^3`$ is negative on the left and positive on the right, so the origin is **neither**.

**Lesson:** the same Hessian, three different answers. A zero Hessian says nothing at all, so never conclude anything from $`D=0`$.

## Challenge

### Problem 7
**Start:** compute the value, the slope and the curvature at 0, in that order.

**(a)** $`L(0)=\ln2`$. $`L'(w)=\dfrac{-e^{-w}}{1+e^{-w}}=-\sigma(-w)`$, so $`L'(0)=-\tfrac12`$. $`L''(w)=\sigma(w)\sigma(-w)`$, so $`L''(0)=\tfrac14`$.

```math
T_2(w)=\boxed{\ln2-\frac w2+\frac{w^2}8}
```

**(b)** $`T_2(0.5)=0.69315-0.25+0.03125=\mathbf{0.47440}`$. Exact: $`\ln(1+e^{-0.5})=\mathbf{0.47408}`$. The error is about 0.0003.

**(c)** $`w=0-\dfrac{L'(0)}{L''(0)}=\mathbf{2}`$. But $`L`$ has no minimum at all: it keeps falling as $`w\to\infty`$. The parabola has a lowest point only because it is a local model. Newton keeps taking steps (the next one is $`1/\sigma(2)\approx1.14`$) and never arrives. When the curvature fades faster than the slope, the steps can even explode. In practice you limit the step or add a penalty, as $`\lambda`$ does in XGBoost.

### Problem 8
**Start:** the variables are separate. $`f_x=4x(x^2-1)`$ and $`f_y=4y(y^2-1)`$.

**(a)** $`x\in\{-1,0,1\}`$ and $`y\in\{-1,0,1\}`$: nine points. The Hessian is diagonal with entries $`12x^2-4`$ and $`12y^2-4`$. Each entry is $`8`$ at $`\pm1`$ and $`-4`$ at $`0`$.

| Points | Diagonal | Kind | Number | $`f`$ |
|---|---|---|---|---|
| $`(\pm1,\pm1)`$ | $`8,8`$ | minimum | 4 | 0 |
| $`(\pm1,0)`$, $`(0,\pm1)`$ | one of each | saddle | 4 | 1 |
| $`(0,0)`$ | $`-4,-4`$ | maximum | 1 | 2 |

**(b)** $`3^n`$ critical points and $`2^n`$ minima. For $`n=10`$: 1024 of 59 049, or **1.7%**. Only one point is a maximum, and almost everything else is a saddle. All minima are equally good here, so finding *any* of them is enough.

### Problem 9
**Start:** $`U'(x)=x^3-x=x(x-1)(x+1)`$ and $`U''(x)=3x^2-1`$.

**(a)** Equilibrium means no force, $`-U'=0`$: $`x=0,\pm1`$. $`U''(0)=-1`$, so $`x=0`$ is **unstable**. $`U''(\pm1)=2`$, so both are **stable**.

**(b)** Near $`x=1`$: $`U\approx-\tfrac14+\tfrac12\cdot2\,(x-1)^2`$. That is a spring with stiffness $`k=2`$. With mass 1, $`\omega=\sqrt{k/m}=\boldsymbol{\sqrt2}`$.

**(c)** It must reach the top of the hill at $`x=0`$: $`U(0)-U(1)=0-(-\tfrac14)=\mathbf{\tfrac14}`$.

Training has the same picture: to get from one minimum to another you must climb over a barrier, and noise in the gradient can supply the energy.

### Problem 10
**Start:** $`\nabla f(\mathbf{x}_0)=\mathbf{x}_0^TQ`$, so $`g(\mathbf{x})=\tfrac12\mathbf{x}_0^TQ\mathbf{x}_0+\mathbf{x}_0^TQ(\mathbf{x}-\mathbf{x}_0)`$.

Write $`\mathbf{x}=\mathbf{x}_0+\boldsymbol\delta`$ and expand $`f`$, using $`Q^T=Q`$:

```math
f=\tfrac12\mathbf{x}_0^TQ\mathbf{x}_0+\mathbf{x}_0^TQ\boldsymbol\delta+\tfrac12\boldsymbol\delta^TQ\boldsymbol\delta=g+\tfrac12\boldsymbol\delta^TQ\boldsymbol\delta.\qquad\blacksquare
```

**($`\Leftarrow`$)** If $`Q`$ is positive semi-definite, the last term is never negative, so $`f\ge g`$ everywhere.

**($`\Rightarrow`$)** If $`f\ge g`$ for all $`\mathbf{x}`$, then $`\boldsymbol\delta^TQ\boldsymbol\delta\ge0`$ for every $`\boldsymbol\delta`$, and that is the definition of positive semi-definite. $`\blacksquare`$

A function that lies above all its tangent planes is **convex**, the subject of [Unit 10](U10_Gradient_Descent_Convexity.md).
