# Unit 8 solutions: Gradients, the chain rule and backpropagation

Back to the [unit](U08_Gradients_Backprop.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** hold $`y`$ constant for the first entry and $`x`$ for the second.

**(a)** $`\nabla f=\big[\,2(2x+y^3)\cdot2,\;\;2(2x+y^3)\cdot3y^2\,\big]=\big[\,4(2x+y^3),\;\;6y^2(2x+y^3)\,\big]`$

**(b)** $`\nabla f=[\,2x,\;4y\,]`$, which at $`(2,1)`$ is $`[\,4,\;4\,]`$. This is the arrow in the picture.

### Problem 2
**Start:** two outputs and two inputs, so the Jacobian is $`2\times2`$, with one row per output.

```math
J=\begin{bmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{bmatrix},\qquad\det J=r\cos^2\theta+r\sin^2\theta=r
```

The second column is what an error in $`\theta`$ does to the position, and its length is $`r`$. So an error of 0.01 rad means 1 m at a distance of 100 m, but 10 m at 1000 m.

The determinant $`r`$ is the same factor that appears when you integrate in polar coordinates: $`dx\,dy=r\,dr\,d\theta`$.

### Problem 3
**Start:** $`t`$ reaches $`z`$ through $`x`$ and through $`y`$, so there are two terms.

- $`\dfrac{\partial z}{\partial x}=2x`$, $`\qquad\dfrac{\partial z}{\partial y}=2y`$
- $`\dfrac{dx}{dt}=e^t(\cos t-\sin t)`$, $`\qquad\dfrac{dy}{dt}=e^t(\sin t+\cos t)`$

```math
\frac{dz}{dt}=2e^{2t}\left[\cos t(\cos t-\sin t)+\sin t(\sin t+\cos t)\right]=2e^{2t}(\cos^2t+\sin^2t)=\boxed{2e^{2t}}
```

**Check:** substitute first: $`z=e^{2t}(\cos^2t+\sin^2t)=e^{2t}`$, so $`z'=2e^{2t}`$ ✓

## Medium

### Problem 4
**Start:** use the identity for $`\Vert A\mathbf{x}-\mathbf{b}\Vert ^2`$, and treat each term separately.

**(i)** $`\nabla L=2(X\mathbf{w}-\mathbf{y})^TX+2\lambda\mathbf{w}^T`$. Set it to zero and transpose:

```math
(X^TX+\lambda I)\,\mathbf{w}=X^T\mathbf{y}
```

By [Unit 4](U04_Norms_Orthogonality.md), problem 8, this has exactly one solution for $`\lambda>0`$.

**(ii)** The first term is $`\Vert M\mathbf{x}\Vert ^2`$ with $`M=A^T`$, so its gradient is $`2\mathbf{x}^TM^TM=2\mathbf{x}^TAA^T`$. The second is a square, so the chain rule gives $`2(\mathbf{b}^T\mathbf{x})\mathbf{b}^T`$.

```math
\nabla g=2\mathbf{x}^TAA^T+2(\mathbf{b}^T\mathbf{x})\,\mathbf{b}^T
```

**Watch the order:** it is $`AA^T`$, not $`A^TA`$.

### Problem 5
**Start:** one output and two inputs, so the Jacobian is $`1\times2`$.

**(a)** $`J=\left[\dfrac x{\sqrt{x^2+y^2}},\;\dfrac y{\sqrt{x^2+y^2}}\right]`$, which at $`(3,4)`$ is $`[\,0.6,\;0.8\,]`$.

**(b)** $`h\approx5+0.6\cdot0.1+0.8\cdot0=\mathbf{5.06}`$. Exactly: $`\sqrt{9.61+16}=5.0606`$ ✓

**(c)** Perpendicular to the gradient: along $`\pm(0.8,-0.6)`$. That is a circle around the beacon. One distance sensor can't tell where on the circle the robot is, which is why it needs several beacons.

### Problem 6
**Start:** forward pass first, storing every value.

**Forward:** $`z=0.5\cdot2+0=1`$, $`\;a=1`$, $`\;\hat y=3`$, $`\;L=(3-2)^2=1`$.

**Backward:**

| Quantity | Calculation | Value |
|---|---|---|
| $`\partial L/\partial\hat y`$ | $`2(\hat y-y)`$ | 2 |
| $`\partial L/\partial w_2`$ | $`2\cdot a`$ | **2** |
| $`\partial L/\partial a`$ | $`2\cdot w_2`$ | 6 |
| $`\partial L/\partial z`$ | $`6\cdot1`$ (ReLU slope, since $`z>0`$) | 6 |
| $`\partial L/\partial w_1`$ | $`6\cdot x`$ | **12** |
| $`\partial L/\partial b`$ | $`6\cdot1`$ | **6** |

**Notice:** 6 was computed once and used for both $`w_1`$ and $`b`$. That reuse is the whole point. Also, if $`z`$ had been negative, the ReLU slope would be 0 and neither $`w_1`$ nor $`b`$ would learn anything from this example (a "dead" neuron).

## Challenge

### Problem 7
**Start:** quotient rule, with $`\partial S/\partial z_j=e^{z_j}`$.

**(a)** If $`i=j`$: $`\dfrac{e^{z_i}S-e^{z_i}e^{z_i}}{S^2}=p_i-p_i^2=p_i(1-p_i)`$.

If $`i\neq j`$: $`\dfrac{0\cdot S-e^{z_i}e^{z_j}}{S^2}=-p_ip_j`$.

Both are $`p_i(\delta_{ij}-p_j)`$. $`\blacksquare`$

**(b)** $`J=\mathop{\mathrm{diag}}(\mathbf{p})-\mathbf{p}\mathbf{p}^T`$. Row $`i`$ adds up to $`p_i-p_i\sum_jp_j=p_i-p_i=0`$. Reason: adding the same number to all scores changes no probability.

**(c)** $`\dfrac{\partial L}{\partial z_j}=-\dfrac1{p_c}\cdot p_c(\delta_{cj}-p_j)=p_j-\delta_{cj}`$. $`\blacksquare`$

The factor $`p_c`$ cancels. That is why softmax and the logarithm belong together: the gradient stays useful even if $`p_c`$ is tiny.

### Problem 8
**Start:** one weight, $`W_{ab}`$, and all the routes from it to $`L`$.

$`Y_{ij}=\sum_kX_{ik}W_{kj}`$. So $`W_{ab}`$ appears only in column $`b`$ of $`Y`$, and $`\partial Y_{ib}/\partial W_{ab}=X_{ia}`$. Add the routes:

```math
\frac{\partial L}{\partial W_{ab}}=\sum_iG_{ib}X_{ia}=\sum_i(X^T)_{ai}G_{ib}=(X^TG)_{ab}.
```

In the same way $`\dfrac{\partial L}{\partial X_{ab}}=\sum_jG_{aj}W_{bj}=(GW^T)_{ab}`$. $`\blacksquare`$

**From the shapes:** the answer for $`W`$ must be $`d\times m`$. You have $`X`$ ($`n\times d`$) and $`G`$ ($`n\times m`$). The only product that fits is $`X^TG`$. For $`X`$ ($`n\times d`$), only $`GW^T`$ fits. Shapes don't prove the formula, but they tell you quickly how to write it.

These two lines are all that a linear layer does in backpropagation.

### Problem 9
**Start:** $`S_{ij}`$ is row $`i`$ of $`Q`$ times row $`j`$ of $`K`$.

**(a)** $`(n\times n)\times(n\times d)`$.

**(b)** $`S_{ij}`$ depends only on the $`d`$ entries in row $`i`$ of $`Q`$. So at most $`n^2d`$ entries are non-zero, out of $`n^3d`$. For $`n=4`$, $`d=3`$: at most **48 of 192**.

**(c)** $`1000^3\cdot64=6.4\times10^{10}`$ numbers, about 256 GB in 32-bit format, and 99.9% of them zeros. Backpropagation never needs this object. It needs only its product with the incoming gradient $`G`$, and by problem 8 that is simply $`GK`$, a $`1000\times64`$ matrix.

**General lesson:** backpropagation computes vector–Jacobian products. It never stores Jacobians.

### Problem 10
**Start:** write $`V=(x^2+y^2+z^2)^{-1/2}`$ and use the chain rule.

```math
\frac{\partial V}{\partial x}=-\tfrac12(x^2+y^2+z^2)^{-3/2}\cdot2x=-\frac x{r^3}
```

and the same for $`y`$ and $`z`$. So

```math
\mathbf{E}=-\nabla V=\frac{(x,y,z)}{r^3}
```

It is a positive multiple of the position vector, so it points away from the origin. Its length is $`r/r^3=1/r^2`$. $`\blacksquare`$

At $`(1,2,2)`$: $`r=3`$, $`\mathbf{E}=\tfrac1{27}(1,2,2)`$, with length $`\tfrac19`$ ✓

The famous inverse-square law is the derivative of a $`1/r`$ potential. Gravity works the same way.
