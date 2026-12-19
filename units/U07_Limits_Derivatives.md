# Unit 7: Limits, continuity and derivatives

**You need first:** ordinary school algebra, and the graphs of $`x^2`$, $`e^x`$, $`\ln x`$ and $`\sin x`$.
**After this unit you can:** evaluate limits, test continuity and differentiability at a join, and differentiate any formula built from standard pieces.
**Time:** about 2 hours with the practice.

## 1. Why this exists

Training a model means changing its weights to make the error smaller. To do that you must know, for each weight: *if I nudge this a little, does the error go up or down, and how fast?* The derivative is the answer to that question.

Limits come first, because "a little" has to be made precise.

## 2. The idea: zoom in until the curve looks straight

![The curve y = x squared with a chord from x=1 to x=2.5 and the tangent line at x=1](../figures/U07.svg)

*As Q slides towards P, the dashed chord turns into the tangent. Its slope approaches 2.*

For $`f(x)=x^2`$ at $`x=1`$, the slope of the chord over a step $`h`$ is

```math
\frac{(1+h)^2-1^2}{h}=\frac{2h+h^2}{h}=2+h.
```

<!-- live:chord -->

You can't put $`h=0`$ into the fraction, because that is $`0/0`$. But you can see where $`2+h`$ is heading: to 2. That "where is it heading" is the limit.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`\lim_{x\to c}`$ | "the limit as x goes to c" | where a value is heading | **lim**it |
| $`x\to c^-,\;c^+`$ | "from the left, from the right" | coming from smaller or from larger numbers | minus is the smaller side |
| $`h`$ | "h" | a small step | only habit; many books write $`\Delta x`$ |
| $`f'(x)`$ | "f prime of x" | the slope of $`f`$ at $`x`$ | the prime says "derived from $`f`$" |
| $`\dfrac{df}{dx}`$ | "d f by d x" | the same slope | Leibniz: $`d`$ for a tiny **d**ifference |
| $`e`$ | "e" | the number 2.718… | Euler's letter for it |
| $`\ln`$ | "log" | the natural logarithm | Latin *logarithmus naturalis* |
| $`\sigma(x)`$ | "sigma of x", "the sigmoid" | an S-shaped curve from 0 to 1 | a Greek s, for **s**igmoid, "S-shaped" |
| $`\infty`$ | "infinity" | without end | not a number, only a direction |

**Watch out:** $`\sigma`$ is the sigmoid function here. In [Unit 6](U06_SVD.md) it is a singular value, and in [Unit P1](P01_Probability_Basics.md) a standard deviation. If there are brackets behind it, $`\sigma(x)`$, it is usually the sigmoid.

</details>

### 3.1 Limit

$`\lim_{x\to c}f(x)=L`$ means: $`f(x)`$ gets as close to $`L`$ as you like when $`x`$ is close enough to $`c`$, **but not equal to $`c`$**.

> **Say it:** The limit is where the function is heading. Whether it ever arrives there is a different question.

- The value $`f(c)`$ plays **no part**. It may be different, or not exist at all.
- The limit exists only if both sides agree: $`\lim_{x\to c^-}f(x)=\lim_{x\to c^+}f(x)`$.
- $`f`$ must be defined at points arbitrarily close to $`c`$, otherwise there is nothing to approach with.

When you get $`0/0`$: simplify first (factor and cancel), then substitute.

### 3.2 Continuity

> **Say it:** Continuous means no surprise: the function arrives exactly where it was heading.

$`f`$ is **continuous** at $`c`$ if $`\lim_{x\to c}f(x)=f(c)`$. That is three checks in one:

1. $`f(c)`$ is defined;
2. the limit exists (left = right);
3. the two are equal.

| Function near 0 | Limit at 0 | Value at 0 | Continuous? |
|---|---|---|---|
| 1 for $`x\le0`$, 2 for $`x>0`$ | none: 1 and 2 disagree | 1 | no |
| 1 for $`x\neq0`$, 2 at $`x=0`$ | 1 | 2 | no |
| $`\lvert x\rvert`$ | 0 | 0 | yes |

### 3.3 Derivative

```math
f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}
```

> **Say it:** The derivative is the slope you see when you zoom in until the curve looks straight. How much does the output move, compared with a tiny move of the input?

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`f(x+h)-f(x)`$ | how much the output changed | the rise |
| $`h`$ underneath | how much you moved the input | the run; the fraction is "rise over run" |
| $`\lim_{h\to0}`$ | make the step smaller and smaller, and see where the fraction is heading | so that the slope belongs to one point and not to a stretch |

</details>

<details><summary>Story: ghosts of departed quantities</summary>

Calculus worked for about 150 years before anybody could explain properly why. Leibniz wrote $`d`$ for a tiny *differentia*, a difference. These differences were treated as non-zero when people divided by them, and as zero when they wanted to get rid of them. In 1734 the philosopher George Berkeley made fun of that. What are these vanishing increments? "May we not call them the ghosts of departed quantities?"

He had a point. The answer was the *limit*, made precise in the 19th century: $`h`$ is never 0, you only ask where the fraction is heading. The words "but not equal to $`c`$" in 3.1 are the reply to Berkeley.

Sources: [The Analyst](https://en.wikipedia.org/wiki/The_Analyst) and [Leibniz's notation](https://en.wikipedia.org/wiki/Leibniz%27s_notation), Wikipedia.

</details>

It is the slope of the tangent, and the rate at which $`f`$ changes. Other ways to write it: $`\dfrac{df}{dx}`$, $`\dfrac{d}{dx}f(x)`$.

For small $`h`$ this gives the most useful approximation in machine learning:

```math
f(x+h)\approx f(x)+f'(x)\,h
```

> **Say it:** New value ≈ old value + slope × step. If you know where you are and how steep it is, you can guess what comes next.

**Differentiable implies continuous.** $`f(x+h)-f(x)=\dfrac{f(x+h)-f(x)}h\cdot h\to f'(x)\cdot0=0`$. $`\blacksquare`$

**The reverse is false.** $`|x|`$ is continuous at 0, but its slope is $`-1`$ on the left and $`+1`$ on the right, so there is no derivative there. ReLU has the same kind of corner.

### 3.4 Derivatives to know by heart

| $`f(x)`$ | $`f'(x)`$ | | $`f(x)`$ | $`f'(x)`$ |
|---|---|---|---|---|
| $`c`$ | $`0`$ | | $`\sin x`$ | $`\cos x`$ |
| $`x^n`$ | $`nx^{n-1}`$ | | $`\cos x`$ | $`-\sin x`$ |
| $`e^x`$ | $`e^x`$ | | $`\tan x`$ | $`1/\cos^2x`$ |
| $`\ln x`$ | $`1/x`$ | | $`\sqrt x`$ | $`\dfrac1{2\sqrt x}`$ |

**Why $`(x^n)'=nx^{n-1}`$.** Expand: $`(x+h)^n=x^n+nx^{n-1}h+(\text{terms with }h^2\text{ or higher})`$. Subtract $`x^n`$, divide by $`h`$, and let $`h\to0`$. Only $`nx^{n-1}`$ is left. $`\blacksquare`$

### 3.5 The rules

| Rule | Formula |
|---|---|
| Sum, constant | $`(af+bg)'=af'+bg'`$ |
| Product | $`(fg)'=f'g+fg'`$ |
| Quotient | $`\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}`$ |
| **Chain** | $`\big(g(f(x))\big)'=g'(f(x))\cdot f'(x)`$ |

> **Say it:** Product rule: two things change at the same time. Count the change of the first while the second stands still, then the other way round, and add.

> **Say it:** Chain rule: one gear drives the next. If the first turns the second 3 times as fast, and the second turns the third 2 times as fast, then the third turns 6 times as fast. Rates multiply.

<details><summary>Why the product rule holds (proof)</summary>

**Why the product rule.** Add and subtract $`f(x)g(x+h)`$ in the top line:

```math
\frac{f(x+h)g(x+h)-f(x)g(x)}h=\frac{f(x+h)-f(x)}h\,g(x+h)+f(x)\,\frac{g(x+h)-g(x)}h
```

As $`h\to0`$, the right side becomes $`f'g+fg'`$. $`\blacksquare`$

</details>

**Why the chain rule.** A step $`h`$ in $`x`$ moves $`f`$ by about $`f'(x)h`$. That in turn moves $`g`$ by about $`g'(f(x))\cdot f'(x)h`$. The rates multiply. (This is the idea, not a full proof.)

The chain rule matters most, because a neural network is functions inside functions. Work **from the outside in**, and keep the inside unchanged until you reach it:

```math
\frac{d}{dx}\sin^2(3x+2)=\underbrace{2\sin(3x+2)}_{\text{square}}\cdot\underbrace{\cos(3x+2)}_{\text{sine}}\cdot\underbrace{3}_{\text{inside}}
```

### 3.6 Logarithmic differentiation

When $`x`$ is in both the base and the exponent, $`y=u(x)^{v(x)}`$ with $`u>0`$, take logs first:

```math
\ln y=v\ln u\quad\Longrightarrow\quad\frac{y'}y=v'\ln u+v\frac{u'}u\quad\Longrightarrow\quad y'=u^v\left(v'\ln u+v\frac{u'}u\right)
```

It also turns long products and quotients into sums.

## 4. Worked examples

**A. From the definition.** Find the derivative of $`f(x)=\dfrac1x`$.

```math
\frac{\frac1{x+h}-\frac1x}{h}=\frac{x-(x+h)}{h\,x(x+h)}=\frac{-1}{x(x+h)}\;\xrightarrow{h\to0}\;-\frac1{x^2}
```

This agrees with the power rule for $`n=-1`$ ✓

**B. The sigmoid.** $`\sigma(x)=\dfrac1{1+e^{-x}}`$ is the function behind logistic regression. Write it as $`(1+e^{-x})^{-1}`$ and use the chain rule twice:

```math
\sigma'(x)=-(1+e^{-x})^{-2}\cdot(-e^{-x})=\frac{e^{-x}}{(1+e^{-x})^2}
```

Now split it into two factors: $`\dfrac1{1+e^{-x}}\cdot\dfrac{e^{-x}}{1+e^{-x}}`$. The second is $`1-\sigma(x)`$. So

```math
\boxed{\;\sigma'(x)=\sigma(x)\,\big(1-\sigma(x)\big)\;}
```

> **Say it:** The sigmoid changes fastest when it is undecided, at one half. The surer it is, in either direction, the less it moves.

<details><summary>Story: a curve for counting people</summary>

The sigmoid is much older than neural networks. The Belgian mathematician Pierre François Verhulst found it around 1838, when he asked how a population grows if there isn't room for everybody: fast at first, then slower, and finally hardly at all. He called the curve *logistic*, without explaining the name.

That is where *logistic regression* has its name from. It has nothing to do with transport. And the formula $`\sigma(1-\sigma)`$ is Verhulst's idea exactly: growth = (how many there are) × (how much room is left).

Source: [Logistic function, Wikipedia](https://en.wikipedia.org/wiki/Logistic_function).

</details>

**What this tells you:** the largest possible slope is $`\tfrac14`$, at $`x=0`$. Pass a gradient back through ten sigmoids and it can shrink by a factor of $`4^{10}`$, about a million. That is the vanishing-gradient problem in one line.

<details><summary>The same thing in Python</summary>

The last line of checking in any gradient code is to compare with a tiny step:

```python
import math

def slope(f, x, h=1e-5):                    # central difference
    return (f(x + h) - f(x - h)) / (2 * h)

sig = lambda x: 1 / (1 + math.exp(-x))
print(round(slope(sig, 0), 6), sig(0) * (1 - sig(0)))            # 0.25 0.25
print(round(slope(lambda x: 1 / x, 2), 6))                       # -0.25
print([round(((1 + h)**2 - 1) / h, 4) for h in (1.5, 0.1, 0.01)])  # [3.5, 2.1, 2.01]
```

</details>

## 5. Scenarios

### Physics: position, speed, cooling

A stone falls $`s(t)=4.9t^2`$ metres in $`t`$ seconds. How fast is it at $`t=2`$?

```math
s'(t)=9.8t,\qquad s'(2)=19.6\text{ m/s}
```

The average speed from 2 s to 2.1 s is $`\tfrac{4.9(2.1^2-2^2)}{0.1}=20.09`$ m/s. Make the interval shorter, and it approaches 19.6. "Speed at one moment" *is* a limit. A second derivative gives the acceleration, $`s''=9.8`$ m/s².

**Cooling.** A processor is at 90° when you switch the computer off, in a room at 20°: $`T(t)=20+70e^{-0.07t}`$, with $`t`$ in minutes.

```math
T'(t)=-4.9e^{-0.07t}=-0.07\,(T-20)
```

It loses 4.9° per minute at first, and only about 2.4° per minute after 10 minutes. Notice the last form: *the rate is proportional to the temperature difference*. The same equation describes radioactive decay, a discharging capacitor and the fading averages in Adam ([Unit 11](U11_Optimisers.md)).

### AI/ML: why activation functions matter

During training, the error signal travels backwards and is multiplied by the slope of the activation function in every layer.

| Activation | Slope | Largest slope | After 10 layers, at best |
|---|---|---|---|
| sigmoid | $`\sigma(1-\sigma)`$ | 0.25 | $`0.25^{10}\approx0.000001`$ |
| tanh | $`1-\tanh^2x`$ | 1 | 1, but only if every input is exactly 0 |
| ReLU | 0 or 1 | 1 | 1 wherever the units are active |

A network with ten sigmoid layers hardly trains its first layer, because the signal is gone before it arrives. That single table explains why deep learning moved to ReLU and its smooth relatives (GELU, SiLU), which are used in today's transformers.

### AI/ML: is my gradient code right?

Nudge one weight by $`h=10^{-5}`$ and compare: $`\dfrac{L(w+h)-L(w-h)}{2h}`$ should agree with the derivative from your formula. This is the definition of the derivative, used as a test. It is called **gradient checking**.

### Where this comes back

- **Gradients and backpropagation** ([Unit 8](U08_Gradients_Backprop.md)) are the chain rule, organised well.
- **Taylor series** ([Unit 9](U09_Taylor_Hessian.md)) improve $`f(x+h)\approx f(x)+f'(x)h`$ with more terms.

## 6. Mistakes to avoid

1. Using $`f(c)`$ as the limit. Cover up the value at $`c`$ and look only at the neighbours.
2. Writing $`(fg)'=f'g'`$. It isn't.
3. In the quotient rule, getting the order wrong. The top starts with the derivative of the **top**.
4. Forgetting the inside derivative: $`\frac{d}{dx}(5x-4)^{10}`$ is $`50(5x-4)^9`$, not $`10(5x-4)^9`$.
5. Using the power rule on $`a^x`$ or $`x^x`$. The power rule needs a constant exponent.
6. Matching only the slopes at a join. Check continuity **first**: without it there is no derivative.
7. Mixing up $`\sin^2x=(\sin x)^2`$ and $`\sin(x^2)`$.
8. Using degrees. The derivatives of $`\sin`$ and $`\cos`$ in the table hold only in **radians**.

## 7. Formula card

| | |
|---|---|
| Limit | where $`f(x)`$ is heading; ignore $`f(c)`$; left = right |
| Continuous at $`c`$ | $`\lim_{x\to c}f(x)=f(c)`$ |
| Derivative | $`\lim_{h\to0}\dfrac{f(x+h)-f(x)}h`$ |
| Small step | $`f(x+h)\approx f(x)+f'(x)h`$ |
| Differentiable | implies continuous, not the other way round |
| Product | $`f'g+fg'`$ |
| Quotient | $`(f'g-fg')/g^2`$ |
| Chain | outside derivative × inside derivative |
| $`u^v`$ | take logs first |
| Sigmoid | $`\sigma'=\sigma(1-\sigma)\le\tfrac14`$ |

**Blank-page test.** Without looking, write: the three continuity checks; the definition of the derivative; the eight standard derivatives; why the product rule is true; the derivation of $`\sigma'`$.

## 8. Practice

Work on paper, then open the [solutions](U07_Limits_Derivatives_Solutions.md).

### Easy
1. Find the limits. (a) $`\lim_{x\to2}\dfrac{x^2-4}{x-2}`$ (b) $`\lim_{x\to2}f(x)`$ for $`f(x)=x^2+1`$ if $`x<2`$, $`f(2)=7`$, and $`f(x)=3x-1`$ if $`x>2`$. Is $`f`$ continuous at 2?
2. $`f(x)=kx+2`$ for $`x<2`$, $`\;x^2+4`$ for $`2\le x<4`$, and $`18`$ for $`x\ge4`$. Find $`k`$ so that $`f`$ is continuous at 2. Is $`f`$ continuous at 4?
3. Find (a) $`f'(1)`$ for $`f(x)=\dfrac{x^2+1}{x+3}`$ and (b) $`g'(1)`$ for $`g(x)=(2x^2-1)^5`$.

### Medium
4. **The Huber loss (AI).** For small errors it is $`\tfrac12x^2`$, and for $`x>1`$ it continues as a straight line $`mx+c`$. Find $`m`$ and $`c`$ so that the join at $`x=1`$ is differentiable. Why is this loss less sensitive to outliers than $`\tfrac12x^2`$?
5. Differentiate: (a) $`x^2\ln x`$ (b) $`\dfrac{e^x}{x^2}`$ (c) $`(5x-4)^{10}`$ (d) $`\ln(3x+1)`$ (e) $`x\,e^{-x^2}`$
6. Find the derivative of $`\sqrt x`$ from the definition.

### Challenge
7. Differentiate $`y=(x^2+1)^x`$.
8. Let $`r(x)=\max(0,x)`$ (ReLU). (a) Is it continuous at 0? (b) Is it differentiable at 0? (c) Is $`r(x)^2`$ differentiable at 0?
9. Show that $`\tanh x=\dfrac{e^x-e^{-x}}{e^x+e^{-x}}`$ has derivative $`1-\tanh^2x`$. What is its largest slope?
10. **A cooling processor (physics).** $`T(t)=20+70e^{-kt}`$, and after 5 minutes the processor is at 70°. (a) Find $`k`$. (b) How fast does it cool at the start? (c) Show that $`T'=-k(T-20)`$ at every moment, and say what that means.
11. **A modern activation (AI).** SiLU is $`f(x)=x\,\sigma(x)`$, where $`\sigma`$ is the sigmoid. (a) Find $`f'(x)`$ and $`f'(0)`$. (b) What do $`f`$ and $`f'`$ approach as $`x\to\infty`$ and as $`x\to-\infty`$? (c) Name one advantage over ReLU.

## 9. Read more

- **Thomas & Finney, *Calculus and Analytic Geometry*:** limits, continuity, derivatives and the chain rule, with a huge choice of exercises.
- **Kreyszig, *Advanced Engineering Mathematics*:** cooling, decay and circuits as first-order differential equations.
- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** section 5.1 (functions of one variable).
