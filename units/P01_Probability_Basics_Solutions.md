# Unit P1 solutions: Random variables, mean, variance and covariance

Back to the [unit](P01_Probability_Basics.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** add a row for $`x\,P(x)`$ and a row for $`x^2P(x)`$.

| $`x`$ | 0 | 1 | 2 | 3 | 4 | Sum |
|---|---|---|---|---|---|---|
| $`P(x)`$ | 0.50 | 0.25 | 0.15 | 0.07 | 0.03 | **1.00** |
| $`x\,P(x)`$ | 0 | 0.25 | 0.30 | 0.21 | 0.12 | **0.88** |
| $`x^2P(x)`$ | 0 | 0.25 | 0.60 | 0.63 | 0.48 | **1.96** |

**(a)** No value is negative and the sum is 1, so it is **valid**.

**(b)** $`\mu=\mathbf{0.88}`$

**(c)** $`\sigma^2=1.96-0.88^2=1.96-0.7744=\mathbf{1.1856}`$, so $`\sigma\approx1.09`$.

**(d)** Over many calls there is a little less than one repeat per call. The spread is larger than the mean: half the calls need no repeat at all, while a few need three or four.

### Problem 2
**Start:** there are 8 equally likely outcomes. Count those with $`x`$ heads.

| $`x`$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $`p(x)`$ | $`\tfrac18`$ | $`\tfrac38`$ | $`\tfrac38`$ | $`\tfrac18`$ |

```math
\mu=\tfrac{0+3+6+3}8=\mathbf{1.5},\qquad E[X^2]=\tfrac{0+3+12+9}8=3,\qquad\sigma^2=3-2.25=\mathbf{0.75}
```

*Faster:* $`X`$ is the sum of three independent Bernoulli variables with $`p=\tfrac12`$. The means add up to $`3\cdot\tfrac12`$ and the variances to $`3\cdot\tfrac14`$ ✓

### Problem 3
**Start:** check the sign first, then the area.

- **(a) Valid.** $`\int_0^12x\,dx=1`$. Near $`x=1`$ the density is close to 2, and that is fine.
- **(b) Not valid.** The area is $`\tfrac{3-1}2=1`$, but $`f`$ is **negative** on $`[-1,0)`$. The total alone isn't enough.
- **(c) Valid.** $`3\cdot\tfrac13=1`$.
- **(d) Not valid.** $`\int_0^1x^2dx=\tfrac13`$. Multiplying by 3 would fix it.

## Medium

### Problem 4
**Start:** the total is $`T=2X+5`$.

```math
E[T]=2(0.88)+5=\mathbf{6.76}\text{ s},\qquad\mathop{\mathrm{Var}}(T)=2^2(1.1856)=\mathbf{4.7424}
```

```math
\sigma_T=2\sigma_X\approx\mathbf{2.18}\text{ s}
```

The fixed 5 seconds move the mean and do nothing to the spread.

### Problem 5
**Start:** use "total area is 1" to find $`c`$.

```math
\int_0^2(2x-x^2)\,dx=\left[x^2-\tfrac{x^3}3\right]_0^2=4-\tfrac83=\tfrac43\quad\Longrightarrow\quad\boldsymbol{c=\tfrac34}
```

**Mean:** the curve is symmetric about 1, so $`\mu=\mathbf{1}`$.

**Variance:** $`E[X^2]=\tfrac34\int_0^2(2x^3-x^4)\,dx=\tfrac34\left(8-\tfrac{32}5\right)=1.2`$, so $`\sigma^2=1.2-1=\mathbf{0.2}`$.

**Probability:** $`P(X\le\tfrac12)=\tfrac34\left[x^2-\tfrac{x^3}3\right]_0^{1/2}=\tfrac34\left(\tfrac14-\tfrac1{24}\right)=\tfrac5{32}\approx\mathbf{0.156}`$

### Problem 6
**Start:** the means are 4 and 5. Centre the data.

Centred: $`(-3,-3),(-1,-2),(0,2),(4,3)`$.

```math
\mathop{\mathrm{Var}}(x)=\tfrac{9+1+0+16}4=6.5,\quad\mathop{\mathrm{Var}}(y)=\tfrac{9+4+4+9}4=6.5,\quad\mathop{\mathrm{cov}}=\tfrac{9+2+0+12}4=5.75
```

```math
\Sigma=\begin{bmatrix}6.5&5.75\\5.75&6.5\end{bmatrix},\qquad\rho=\tfrac{5.75}{\sqrt{6.5}\sqrt{6.5}}\approx\mathbf{0.885}
```

This matrix returns in Unit 13, problem 1.

### Problem 7
**Start:** $`\mathop{\mathrm{Cov}}(X,Y)=E[XY]-E[X]E[Y]`$, and $`XY=X^3`$.

$`E[X]=0`$ and $`E[X^3]=\tfrac{-1+0+1}3=0`$. So $`\mathop{\mathrm{Cov}}(X,Y)=\mathbf{0}`$.

**They are not independent.** If you know $`X`$, you know $`Y`$ exactly. In numbers: $`P(X=0,Y=0)=\tfrac13`$, but $`P(X=0)P(Y=0)=\tfrac19`$.

The relationship is a perfect parabola. Covariance looks for a straight line and sees nothing. PCA has the same blind spot.

## Challenge

### Problem 8
**Start:** independent, so the variances add: $`V(w)=4w^2+1\cdot(1-w)^2`$.

$`V'(w)=8w-2(1-w)=10w-2=0`$ gives $`\boldsymbol{w=0.2}`$. $`V''=10>0`$, so it is the minimum.

```math
V=4(0.04)+0.64=\mathbf{0.8}
```

- The better sensor gets the larger weight, 0.8.
- The combined variance, 0.8, is smaller than the variance of **either** sensor. Even a poor sensor helps.
- In general each weight is proportional to $`1/\sigma^2`$. The same step is at the heart of the Kalman filter.

### Problem 9
**Start:** Bayes' rule with $`P(\text{open})=0.5`$.

```math
P(\text{open}\mid z)=\frac{0.6\cdot0.5}{0.6\cdot0.5+0.3\cdot0.5}=\frac{0.30}{0.45}=\mathbf{\tfrac23}
```

For the second reading, start from the **new** belief:

```math
\frac{0.6\cdot\tfrac23}{0.6\cdot\tfrac23+0.3\cdot\tfrac13}=\frac{0.4}{0.5}=\mathbf{0.8}
```

*Faster with odds:* each "open" reading multiplies the odds by $`\tfrac{0.6}{0.3}=2`$. The odds go $`1:1\to2:1\to4:1`$, and $`4:1`$ is 0.8 ✓

### Problem 10
**Start:** $`\mu`$ and $`\sigma`$ are constants. Use linearity.

**(a)** $`E[X]=\mu+\sigma\cdot0=\boldsymbol\mu`$ and $`\mathop{\mathrm{Var}}(X)=\sigma^2\cdot1=\boldsymbol{\sigma^2}`$.

This is why a VAE can sample a standard $`\varepsilon`$ and then shift and scale it. The randomness sits in $`\varepsilon`$, so gradients can pass through $`\mu`$ and $`\sigma`$.

**(b)** Turn the variance formula round: $`E[X^2]=\mathop{\mathrm{Var}}(X)+\mu^2=\boldsymbol{\sigma^2+\mu^2}`$.

**(c)** The mean of $`\mathbf{b}^T\mathbf{x}`$ is $`\mathbf{b}^T\boldsymbol\mu`$. A number equals its own transpose, so

```math
\left(\mathbf{b}^T(\mathbf{x}-\boldsymbol\mu)\right)^2=\mathbf{b}^T(\mathbf{x}-\boldsymbol\mu)\,(\mathbf{x}-\boldsymbol\mu)^T\mathbf{b}
```

Take the expected value. $`\mathbf{b}`$ is constant and comes out on both sides:

```math
\mathop{\mathrm{Var}}(\mathbf{b}^T\mathbf{x})=\mathbf{b}^T\,E\left[(\mathbf{x}-\boldsymbol\mu)(\mathbf{x}-\boldsymbol\mu)^T\right]\mathbf{b}=\mathbf{b}^T\Sigma\mathbf{b}\qquad\blacksquare
```

With $`\mathbf{b}=(1,1)`$ this is the rule $`\mathop{\mathrm{Var}}(X+Y)=\mathop{\mathrm{Var}}X+\mathop{\mathrm{Var}}Y+2\mathop{\mathrm{Cov}}(X,Y)`$.
