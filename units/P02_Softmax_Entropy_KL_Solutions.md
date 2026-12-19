# Unit P2 solutions: Softmax, entropy, cross-entropy and KL divergence

Back to the [unit](P02_Softmax_Entropy_KL.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** $`e^{\ln a}=a`$.

The exponentials are $`1,2,5`$ with the sum 8, so the probabilities are $`\left(\tfrac18,\tfrac28,\tfrac58\right)`$.

**Adding 10 changes nothing.** Every exponential is multiplied by $`e^{10}`$, and so is the sum.

### Problem 2
**Start:** $`-\log_2`$ of $`\tfrac12,\tfrac14,\tfrac18`$ is $`1,2,3`$.

```math
H=\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot3=\mathbf{1.75}\text{ bits},\qquad H_{\text{uniform}}=\log_24=\mathbf{2}\text{ bits}
```

**Questions:** "Is it the first?" If not: "Is it the second?" If not: "Is it the third?" You need 1, 2, 3 or 3 questions with those probabilities, on average 1.75. Frequent outcomes get short answers. File compression works the same way.

### Problem 3
**Start:** $`L=-\ln q_c`$.

| $`q_c`$ | Loss |
|---|---|
| 0.5 | 0.693 |
| 0.1 | 2.303 |
| 0.01 | 4.605 |

Each further factor of 10 costs another $`\ln10\approx\mathbf{2.303}`$. Being confidently wrong is expensive, and the price has no upper limit.

## Medium

### Problem 4
**Start:** write out the two terms each time.

```math
D_{\mathrm{KL}}(\mathbf{p}\Vert \mathbf{q})=0.5\ln\tfrac{0.5}{0.9}+0.5\ln\tfrac{0.5}{0.1}=-0.294+0.805=\mathbf{0.511}
```

```math
D_{\mathrm{KL}}(\mathbf{q}\Vert \mathbf{p})=0.9\ln\tfrac{0.9}{0.5}+0.1\ln\tfrac{0.1}{0.5}=0.529-0.161=\mathbf{0.368}
```

They differ. Expecting a loaded coin when it is fair costs more than the other way round, because you meet the "unlikely" side half of the time.

### Problem 5
**Start:** divide the top and the bottom by $`e^{z_1}`$.

```math
p_1=\frac{e^{z_1}}{e^{z_1}+e^{z_2}}=\frac1{1+e^{z_2-z_1}}=\sigma(z_1-z_2).\qquad\blacksquare
```

So logistic regression is a softmax with two classes, where one score is fixed at 0.

### Problem 6
**Start:** average the surprises, not the probabilities.

The product of the probabilities is $`0.5\cdot0.25\cdot0.1\cdot0.8=0.01`$. So the average loss is $`-\tfrac14\ln0.01=\tfrac{4.605}4=\mathbf{1.151}`$.

```math
\text{perplexity}=e^{1.151}=0.01^{-1/4}=\sqrt{10}\approx\mathbf{3.16}
```

The probabilities belong to steps that must *all* go right, so they multiply. Averaging them (0.41) would hide the weak word: a single probability of 0 makes the whole sentence impossible, and only the product shows that.

## Challenge

### Problem 7
**Start:** put $`E=0`$ and $`E=\Delta E`$ into the Boltzmann formula.

**(a)**

```math
p_{\text{up}}=\frac{e^{-\Delta E/kT}}{1+e^{-\Delta E/kT}}=\sigma\!\left(-\frac{\Delta E}{kT}\right)
```

**(b)** $`\sigma(-1)\approx\mathbf{0.269}`$

**(c)** $`T\to0`$: the exponent goes to $`-\infty`$ and $`p_{\text{up}}\to\mathbf{0}`$. $`T\to\infty`$: the exponent goes to 0 and $`p_{\text{up}}\to\mathbf{\tfrac12}`$. Heating alone never gets **more than half** into the upper state. A laser needs more than half, and that is why it must be "pumped" in some other way.

### Problem 8
**Start:** take $`q_i=\tfrac1n`$ for all $`i`$.

```math
0\le D_{\mathrm{KL}}(\mathbf{p}\Vert \mathbf{q})=\sum_ip_i\ln(n\,p_i)=\ln n\sum_ip_i+\sum_ip_i\ln p_i=\ln n-H(\mathbf{p})
```

So $`H(\mathbf{p})\le\ln n`$. Equality holds only for $`\mathbf{p}=\mathbf{q}`$, the uniform distribution. $`\blacksquare`$

### Problem 9
**Start:** the largest number in double precision is about $`1.8\cdot10^{308}`$, and $`e^{1000}\approx10^{434}`$.

Both exponentials overflow to infinity, and $`\infty/\infty`$ is `nan`. Subtract the maximum first: the scores become $`(-1,0)`$.

```math
\left(\frac{e^{-1}}{e^{-1}+1},\;\frac1{e^{-1}+1}\right)\approx\mathbf{(0.269,\;0.731)}
```

The same as for the scores $`(0,1)`$, because only differences count.

### Problem 10
**Start:** $`D_{\mathrm{KL}}=E\left[\ln q(x)-\ln p(x)\right]`$, where $`x`$ follows $`q`$.

The logarithms of the two densities are

```math
\ln q=-\tfrac12\ln(2\pi)-\tfrac12\ln\sigma^2-\frac{(x-\mu)^2}{2\sigma^2},\qquad\ln p=-\tfrac12\ln(2\pi)-\frac{x^2}2
```

Take expected values under $`q`$: $`E[(x-\mu)^2]=\sigma^2`$ and $`E[x^2]=\mu^2+\sigma^2`$ (Unit P1). So

```math
D_{\mathrm{KL}}=-\tfrac12\ln\sigma^2-\tfrac12+\tfrac12(\mu^2+\sigma^2)=\tfrac12\left(\mu^2+\sigma^2-1-\ln\sigma^2\right).\qquad\blacksquare
```

For $`\mu=1`$, $`\sigma=0.5`$: $`\tfrac12(1+0.25-1+1.386)=\mathbf{0.818}`$.

It is 0 only for $`\mu=0`$, $`\sigma=1`$. The function $`s-1-\ln s`$ is 0 only at $`s=1`$. So the penalty pulls every code towards the standard Gaussian.

### Problem 11
**Start:** cross-entropy = entropy of the target + KL divergence, and only the KL part can be changed.

**(a)** The best prediction is the target itself, $`(0.9,0.05,0.05)`$. The loss there is its entropy:

```math
-0.9\ln0.9-2\cdot0.05\ln0.05=0.095+0.300=\mathbf{0.394}
```

It isn't 0, and that is fine.

**(b)** With the hard target, the loss $`-\ln q_1`$ is 0 only for $`q_1=1`$, and a softmax reaches that only with an **infinite** difference between the scores. So the scores keep growing and the model becomes overconfident. With the smoothed target, the best difference is finite: $`\ln\tfrac{0.9}{0.05}\approx2.89`$. Training can come to rest there.
