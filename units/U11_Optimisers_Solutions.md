# Unit 11 solutions: SGD, momentum, AdaGrad, RMSProp and Adam

Back to the [unit](U11_Optimisers.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** solve $`\beta^t=\tfrac12`$: $`\;t=\dfrac{\ln2}{-\ln\beta}`$.

| $`\beta`$ | Steps to one half |
|---|---|
| 0.9 | 6.6 |
| 0.99 | 69 |
| 0.999 | 693 |

Rule of thumb: the memory is about $`\tfrac1{1-\beta}`$ steps long. This is the same calculation as the half-life of a radioactive substance.

### Problem 2
**Start:** add up the geometric series.

- Steady: $`1+\beta+\beta^2+\dots=\dfrac1{1-\beta}`$. That is **10 times** for 0.9 and **100 times** for 0.99, once it has built up.
- Alternating: $`1-\beta+\beta^2-\dots=\dfrac1{1+\beta}`$. That is **0.53 times** for 0.9 and about **0.50** for 0.99.

A higher $`\beta`$ needs more steps to build up speed, and also more to slow down again, so it can shoot past the minimum.

### Problem 3
**Start:** after $`t`$ rounds $`A=t\,g^2`$, since squaring removes the sign.

Step size for both:

```math
\frac{\alpha|g|}{\sqrt{t\,g^2}}=\frac\alpha{\sqrt t}
```

The 100 and the 0.1 cancel completely. **The sizes are equal.** After 4 steps, ignoring the overall sign:

- Weight 1: $`\alpha\left(1-\tfrac1{\sqrt2}+\tfrac1{\sqrt3}-\tfrac12\right)\approx0.37\alpha`$
- Weight 2: $`\alpha\left(1+\tfrac1{\sqrt2}+\tfrac1{\sqrt3}+\tfrac12\right)\approx2.78\alpha`$

So weight 2 gets about 7.5 times as far, because its steps agree, not because they are larger.

## Medium

### Problem 4
**Start:** Adam's first step is $`\alpha\cdot\mathop{\mathrm{sign}}(g)`$.

| | $`g=1000`$ | $`g=0.001`$ |
|---|---|---|
| Gradient descent | 10 | 0.00001 |
| Adam | 0.01 | 0.01 |

**Adam's advantage:** neither weight explodes and neither stands still, so one learning rate suits layers with very different gradients.

**Gradient descent's advantage:** near a minimum the gradients fade, and so do its steps. Adam keeps taking steps of about $`\alpha`$ as long as the gradients agree in sign, even when they are tiny. So Adam needs a learning rate that decays.

### Problem 5
**Start:** $`\mathbf{g}=(2x,200y)=(2,200)`$.

- **Gradient descent:** $`(1,1)-0.1(2,200)=(0.8,\,-19)`$. $`x`$ improves a little and $`y`$ explodes: $`f`$ goes from 101 to $`0.64+36100`$.
- **AdaGrad:** $`A=(4,40000)`$, so both steps are $`0.1`$: $`(0.9,\,0.9)`$, and $`f=0.81+81=81.81`$.

**What it shows:** gradient descent would need $`\alpha<0.01`$ for the sake of $`y`$, and then $`x`$ would crawl. AdaGrad gives each weight its own scale, so one $`\alpha`$ suits both.

### Problem 6
**Start:** average the four numbers.

**(a)** $`\tfrac{1+3+5+7}4=4`$

**(b)** The six batches of size 2:

| Batch | 1, 3 | 1, 5 | 1, 7 | 3, 5 | 3, 7 | 5, 7 |
|---|---|---|---|---|---|---|
| Gradient | 2 | 3 | 4 | 4 | 5 | 6 |

Their average is $`\tfrac{24}6=4`$, the true gradient. So the estimate is **unbiased** ✓

**(c)** Size 2: the variance is $`\tfrac{4+1+0+0+1+4}6=\tfrac53\approx1.67`$. Size 1: $`\tfrac{9+1+1+9}4=5`$.

Doubling the batch cut the variance to a third. For a large data set doubling it would halve the variance. The extra gain here comes from drawing without replacement from only four examples.

## Challenge

### Problem 7
**Start:** $`f'(x)=4x`$, so $`\alpha f'(x)=0.4x`$. Use $`x_{k+1}=x_k-0.4x_k+\beta(x_k-x_{k-1})`$.

**(a)** $`x_1=0.6`$. Then $`x_2=0.6-0.24+\beta(0.6-1)=0.36-0.4\beta=0.2`$, so $`\boldsymbol{\beta=0.4}`$.

**(b)** $`x_3=0.2-0.08+0.4(0.2-0.6)=0.12-0.16=\mathbf{-0.04}`$. The ball has rolled past the minimum at 0. It will come back.

**(c)** $`0.6^2=\mathbf{0.36}`$. Momentum got closer in the same number of steps.

### Problem 8
**Start:** find $`F`$ and $`A`$ after $`t`$ steps by adding a geometric series.

```math
F=(1-\rho_f)g\left(1+\rho_f+\dots+\rho_f^{t-1}\right)=(1-\rho_f^t)\,g,\qquad A=(1-\rho^t)\,g^2
```

Then

```math
\text{step}=\alpha\frac{\sqrt{1-\rho^t}}{1-\rho_f^t}\cdot\frac{(1-\rho_f^t)\,g}{\sqrt{1-\rho^t}\,|g|}=\alpha\,\frac g{|g|}
```

Everything cancels: the size is **exactly $`\alpha`$ at every step**. $`\blacksquare`$ (Ignoring the tiny $`\epsilon`$.)

**RMSProp** has no correction: the step is $`\dfrac{\alpha g}{\sqrt{1-\rho^t}\,|g|}`$. It starts at $`\alpha/\sqrt{1-\rho}`$ and falls towards $`\alpha`$. For $`\rho=0.9`$: $`3.16\alpha,\;2.29\alpha,\;1.92\alpha,\dots`$

**AdaGrad**, for comparison, gives $`\alpha/\sqrt t`$, which falls to 0.

### Problem 9
**Start:** show that $`\mathbf{v}`$ is the last move.

From $`\mathbf{w}_{k}=\mathbf{w}_{k-1}+\mathbf{v}_{k}`$ we get $`\mathbf{v}_{k}=\mathbf{w}_{k}-\mathbf{w}_{k-1}`$. Put this into the next update:

```math
\mathbf{w}_{k+1}=\mathbf{w}_k+\mathbf{v}_{k+1}=\mathbf{w}_k+\beta\mathbf{v}_k-\alpha\mathbf{g}_k=\mathbf{w}_k-\alpha\mathbf{g}_k+\beta(\mathbf{w}_k-\mathbf{w}_{k-1})
```

which is the second form. At the start $`\mathbf{v}=\mathbf{0}`$ corresponds to having no previous move. $`\blacksquare`$

### Problem 10
**Start:** $`\dot{\mathbf{v}}\approx\dfrac{\mathbf{v}_{k+1}-\mathbf{v}_k}{\Delta t}`$ and $`\mathbf{x}_{k+1}=\mathbf{x}_k+\Delta t\,\mathbf{v}_{k+1}`$.

The first equation gives

```math
\mathbf{v}_{k+1}=\left(1-\frac{\gamma\Delta t}m\right)\mathbf{v}_k-\frac{\Delta t}m\nabla U(\mathbf{x}_k)
```

Now measure the movement per step, $`\mathbf{u}_k=\Delta t\,\mathbf{v}_k`$, and multiply by $`\Delta t`$:

```math
\mathbf{u}_{k+1}=\underbrace{\left(1-\frac{\gamma\Delta t}m\right)}_{\beta}\mathbf{u}_k-\underbrace{\frac{\Delta t^2}m}_{\alpha}\nabla U(\mathbf{x}_k),\qquad\mathbf{x}_{k+1}=\mathbf{x}_k+\mathbf{u}_{k+1}
```

That is 3.2 exactly. $`\blacksquare`$ A heavy ball (large $`m`$) has a small $`\alpha`$ and a $`\beta`$ close to 1: it reacts slowly and remembers long.

### Problem 11
**Start:** Adam's first step has size $`\alpha`$, whatever the size of the gradient.

**Method 1:** the gradient is $`\lambda w`$, which is $`0.2`$ or $`0.002`$. Adam turns either into a step of $`\alpha=\mathbf{0.01}`$. The value of $`\lambda`$ makes **no difference**.

**Method 2:** the data gradient is 0, so Adam does nothing. Then $`w`$ shrinks by $`\alpha\lambda w=0.01\cdot0.1\cdot2=\mathbf{0.002}`$, or by $`\mathbf{0.00002}`$ for $`\lambda=0.001`$.

Only **AdamW** respects $`\lambda`$. In method 1, the division by $`\sqrt A`$ cancels it. For a weight with large data gradients, method 1 has the opposite fault: the decay is divided by a large number and nearly disappears.
