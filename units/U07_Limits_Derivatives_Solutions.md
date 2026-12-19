# Unit 7 solutions: Limits, continuity and derivatives

Back to the [unit](U07_Limits_Derivatives.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**(a) Start:** factor the top: $`\dfrac{(x-2)(x+2)}{x-2}=x+2`$, which is allowed because $`x\neq2`$ on the way to the limit.

So the limit is **4**, although the fraction has no value at $`x=2`$.

**(b) Start:** look at each side.

- From the left: $`x^2+1\to5`$.
- From the right: $`3x-1\to5`$.

Both sides agree, so the limit is **5**. **Not continuous at 2,** because $`f(2)=7\neq5`$. Changing that one value to 5 would repair it.

### Problem 2
**Start:** compare the two one-sided limits at the join.

**At 2:** left $`2k+2`$, right $`4+4=8`$, value $`f(2)=8`$. So $`2k+2=8`$ and $`k=\mathbf3`$.

**At 4:** left $`16+4=20`$, right $`18`$. They disagree, so $`f`$ is **not continuous at 4**, whatever $`k`$ is.

### Problem 3
**(a) Start:** the derivative of the top is $`2x`$ and of the bottom is 1.

```math
f'(x)=\frac{2x(x+3)-(x^2+1)}{(x+3)^2},\qquad f'(1)=\frac{8-2}{16}=\mathbf{\frac38}
```

**(b) Start:** outside: fifth power. Inside: $`2x^2-1`$.

```math
g'(x)=5(2x^2-1)^4\cdot4x,\qquad g'(1)=5\cdot1\cdot4=\mathbf{20}
```

## Medium

### Problem 4
**Start:** two conditions, continuity first.

- **Continuous at 1:** $`m+c=\tfrac12`$.
- **Slopes match:** the left slope is $`x=1`$, the right slope is $`m`$. So $`m=1`$.

Then $`c=-\tfrac12`$. The line is $`x-\tfrac12`$.

**Outliers:** the slope of $`\tfrac12x^2`$ grows with the error, so an error of 100 pulls 100 times harder than an error of 1. With Huber, the pull never exceeds 1. One wrong label can't dominate the training.

### Problem 5
**Start:** name the rule before you differentiate.

| | Rule | Answer |
|---|---|---|
| (a) | product | $`2x\ln x+x`$ |
| (b) | quotient | $`\dfrac{e^xx^2-2xe^x}{x^4}=\dfrac{e^x(x-2)}{x^3}`$ |
| (c) | chain | $`10(5x-4)^9\cdot5=50(5x-4)^9`$ |
| (d) | chain | $`\dfrac3{3x+1}`$ |
| (e) | product and chain | $`e^{-x^2}+x\cdot e^{-x^2}(-2x)=(1-2x^2)\,e^{-x^2}`$ |

### Problem 6
**Start:** multiply top and bottom by $`\sqrt{x+h}+\sqrt x`$.

```math
\frac{\sqrt{x+h}-\sqrt x}h\cdot\frac{\sqrt{x+h}+\sqrt x}{\sqrt{x+h}+\sqrt x}=\frac{(x+h)-x}{h\,(\sqrt{x+h}+\sqrt x)}=\frac1{\sqrt{x+h}+\sqrt x}\;\to\;\frac1{2\sqrt x}
```

This needs $`x>0`$. At $`x=0`$ the slope grows without limit, so there is no derivative there.

## Challenge

### Problem 7
**Start:** $`x`$ is in the base and in the exponent, so take logs: $`\ln y=x\ln(x^2+1)`$.

Differentiate both sides, using the product rule on the right:

```math
\frac{y'}y=\ln(x^2+1)+x\cdot\frac{2x}{x^2+1}
```

```math
y'=(x^2+1)^x\left[\ln(x^2+1)+\frac{2x^2}{x^2+1}\right]
```

### Problem 8
**Start:** look at each side of 0 separately.

**(a) Yes.** Left limit 0, right limit 0, value 0.

**(b) No.** The left slope is 0 and the right slope is 1.

**(c) Yes.** $`r(x)^2`$ is 0 for $`x\le0`$ and $`x^2`$ for $`x>0`$. The left slope is 0. On the right, $`\dfrac{h^2-0}h=h\to0`$. They agree, so the derivative at 0 is **0**. Squaring has smoothed the corner.

### Problem 9
**Start:** call the top $`s=e^x-e^{-x}`$ and the bottom $`c=e^x+e^{-x}`$. Notice that $`s'=c`$ and $`c'=s`$.

```math
\left(\frac sc\right)'=\frac{s'c-sc'}{c^2}=\frac{c^2-s^2}{c^2}=1-\tanh^2x.\qquad\blacksquare
```

Since $`\tanh^2x\ge0`$, the slope is never more than **1**, and it reaches 1 at $`x=0`$. That is four times the sigmoid's best slope, one reason tanh often trained better than sigmoid before ReLU.

### Problem 10
**Start:** put in $`t=5`$: $`70=20+70e^{-5k}`$.

**(a)** $`e^{-5k}=\tfrac57`$, so $`k=\tfrac15\ln\tfrac75\approx\mathbf{0.0673}`$ per minute.

**(b)** $`T'(t)=-70k\,e^{-kt}`$, so $`T'(0)=-70k\approx\mathbf{-4.7}`$ degrees per minute.

**(c)** $`T-20=70e^{-kt}`$. Multiply by $`-k`$ and you have exactly $`T'`$. $`\blacksquare`$

**Meaning:** the bigger the difference from the room, the faster the cooling. Near room temperature it almost stops. This is *Newton's law of cooling*.

### Problem 11
**Start:** product rule, with $`\sigma'=\sigma(1-\sigma)`$.

**(a)** $`f'(x)=\sigma(x)+x\,\sigma(x)\big(1-\sigma(x)\big)`$, and $`f'(0)=\sigma(0)+0=\mathbf{\tfrac12}`$.

**(b)** As $`x\to\infty`$, $`\sigma\to1`$ very quickly, so $`f`$ behaves like $`x`$ and $`f'\to1`$. As $`x\to-\infty`$, $`\sigma`$ falls like $`e^x`$, which beats the growth of $`|x|`$, so $`f\to0`$ and $`f'\to0`$. For large inputs it looks just like ReLU.

**(c)** It has no corner, and its slope isn't exactly 0 for moderately negative inputs. So a unit that gets negative inputs still receives a small signal and can recover, while a ReLU unit may be "dead".
