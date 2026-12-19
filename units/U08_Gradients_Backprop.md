# Unit 8: Gradients, the chain rule and backpropagation

**You need first:** the chain rule from [Unit 7](U07_Limits_Derivatives.md) and matrix shapes from [Unit 2](U02_Matrices_Determinants.md).
**After this unit you can:** find the gradient of a function of many variables, write a Jacobian, use the standard matrix identities, and run backpropagation by hand.
**Time:** about 3 hours with the practice.

## 1. Why this exists

Unit 7 handled one input and one output. A small neural network has thousands of weights, and its loss depends on all of them. You need the slope for **every** weight at once, and you need it cheaply, because training repeats the calculation millions of times.

Two ideas do the job. The **gradient** collects all the slopes. **Backpropagation** computes them in one backward pass.

## 2. The idea: the steepest way up

![Contour ellipses of a bowl-shaped function with the gradient arrow at (2,1) perpendicular to the contour](../figures/U08.svg)

*Each ellipse joins points with the same value of f. The gradient points straight across the contours. Going the opposite way (blue) decreases f fastest.*

Stand on a hillside. One direction is steepest up, the opposite is steepest down, and at right angles to both you stay level. The gradient is the arrow pointing steepest up, and its length says how steep it is.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`\partial`$ | "partial", or simply "d" | a derivative in which only one input moves | a rounded d, for **d**ifference |
| $`\nabla f`$ | "the gradient of f", "nabla f", "del f" | all the slopes of $`f`$ in one list | named after a harp (see the story below) |
| $`\boldsymbol\delta`$ | "delta" | a small step, with a direction | a Greek d, for **d**ifference |
| $`J`$ | "the Jacobian" | a table of slopes: one row for each output, one column for each input | Carl Gustav **J**acobi |
| $`\mathbf{f}:\mathbb{R}^n\to\mathbb{R}^m`$ | "f takes n numbers and gives back m numbers" | what goes in and what comes out | the arrow shows the way |
| $`\theta`$ | "theta" | the weights of a model | only habit for "all the parameters" |
| $`L`$ | "L" | the loss | **l**oss |
| $`\mathbf{p},\;\mathbf{y}`$ | "p, y" | what the model says, and the truth | **p**rediction; $`y`$ is the usual output letter |

**Watch out:** $`L`$ was a triangular matrix in [Unit 2](U02_Matrices_Determinants.md). In the physics scenario $`U`$ is an energy, and $`V`$ a voltage. And $`\mathbf{f}_i`$ is layer $`i`$ of a network, not a partial derivative.

</details>

### 3.1 Partial derivatives and the gradient

For $`f(x_1,\dots,x_n)`$, the **partial derivative** $`\dfrac{\partial f}{\partial x_i}`$ is the ordinary derivative in $`x_i`$ with every other variable held constant. Collect them all:

```math
\nabla_{\mathbf{x}}f=\frac{df}{d\mathbf{x}}=\begin{bmatrix}\dfrac{\partial f}{\partial x_1}&\cdots&\dfrac{\partial f}{\partial x_n}\end{bmatrix}\in\mathbb{R}^{1\times n}
```

> **Say it:** For each input, ask: if I nudge only this one, how fast does the output change? The gradient is the list of all the answers.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\dfrac{\partial f}{\partial x_i}`$ | nudge $`x_i`$ and hold everything else still | the curly $`\partial`$ warns you that there are other inputs |
| $`[\;\cdots\;]`$ | all these slopes side by side | together they form an arrow |
| $`\in\mathbb{R}^{1\times n}`$ | one row, $`n`$ entries | one slope for each input |

</details>

<details><summary>Story: the harp in the formula</summary>

The sign ∇ is an upside-down Greek Delta. It had no good name until 1870, when the scholar William Robertson Smith, in a letter to the physicist Peter Guthrie Tait, suggested *nabla*. That is the Greek word for an ancient harp of about this shape. Tait and James Clerk Maxwell loved the joke and used it in their letters for years. Maxwell even dedicated a comic poem to the "Chief Musician upon Nabla", meaning Tait.

Maxwell was shy of using the word in serious papers, but it survived. Think of a harp: many strings side by side, one for each input, and every string with its own tension.

Source: [Nabla symbol, Wikipedia](https://en.wikipedia.org/wiki/Nabla_symbol).

</details>

> **Row or column?** This unit writes the gradient as a **row**, because then the chain rule is plain matrix multiplication. Many books, and PyTorch, store it in the same shape as $`\mathbf{x}`$, a column. Both are correct; one is the transpose of the other. Always write down the shape, so that nobody has to guess.

Example: $`f=x_1x_2^2+x_1^3`$ gives $`\nabla f=\big[\,x_2^2+3x_1^2,\;\;2x_1x_2\,\big]`$.

### 3.2 Why it points steepest up

Take a small step $`\boldsymbol\delta`$. The changes add up:

```math
f(\mathbf{x}+\boldsymbol\delta)\approx f(\mathbf{x})+\nabla f\,\boldsymbol\delta
```

> **Say it:** For a small step, the change of f is the agreement between your step and the gradient. Walk along with it and you climb most. Walk against it and you fall most. Walk across it and nothing changes.

<!-- live:gradient -->

By Cauchy–Schwarz (Unit 4), $`\nabla f\,\boldsymbol\delta`$ is at most $`\Vert \nabla f\Vert \Vert \boldsymbol\delta\Vert `$, and it reaches that exactly when $`\boldsymbol\delta`$ points along the gradient. Along the opposite direction the decrease is largest. At a right angle to the gradient the change is 0, so you are moving along a contour. $`\blacksquare`$

### 3.3 Jacobian: many outputs

If $`\mathbf{f}:\mathbb{R}^n\to\mathbb{R}^m`$ has several outputs, give each output its own row:

```math
J=\frac{d\mathbf{f}}{d\mathbf{x}}=\begin{bmatrix}\dfrac{\partial f_1}{\partial x_1}&\cdots&\dfrac{\partial f_1}{\partial x_n}\\\vdots&&\vdots\\\dfrac{\partial f_m}{\partial x_1}&\cdots&\dfrac{\partial f_m}{\partial x_n}\end{bmatrix}\in\mathbb{R}^{m\times n}
```

> **Say it:** The Jacobian answers every question of the form "if I nudge input j, what happens to output i?" in one table.

**Shape rule: outputs × inputs.** A gradient is the case $`m=1`$. For $`\mathbf{f}(\mathbf{x})=A\mathbf{x}`$ the Jacobian is simply $`A`$, because $`\partial f_i/\partial x_j=A_{ij}`$.

### 3.4 The chain rule with several variables

If $`f`$ depends on $`x_1,x_2`$ and each of those depends on $`t`$, then $`t`$ reaches $`f`$ by two routes. **Multiply along each route and add the routes:**

```math
\frac{df}{dt}=\frac{\partial f}{\partial x_1}\frac{dx_1}{dt}+\frac{\partial f}{\partial x_2}\frac{dx_2}{dt}
```

> **Say it:** A change in t reaches f along two roads. Along each road the rates multiply. At the end, the roads add up.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\dfrac{dx_1}{dt}`$ | how fast $`t`$ moves $`x_1`$ | the first part of road 1 |
| $`\dfrac{\partial f}{\partial x_1}`$ | how fast $`x_1`$ moves $`f`$ | the second part of road 1 |
| the product | the effect along the whole road | gears in a row: rates multiply |
| the sum | both roads together | both effects arrive at the same time |

</details>

In matrix form this is a product of Jacobians:

```math
\frac{d\mathbf{f}}{d\mathbf{t}}=\underbrace{\frac{d\mathbf{f}}{d\mathbf{x}}}_{m\times n}\;\underbrace{\frac{d\mathbf{x}}{d\mathbf{t}}}_{n\times p}
```

The shapes must fit, and the order matters.

### 3.5 Identities worth memorising

With gradients of vectors as rows:

| Function | Derivative |
|---|---|
| $`\mathbf{a}^T\mathbf{x}`$ or $`\mathbf{x}^T\mathbf{a}`$ | $`\mathbf{a}^T`$ |
| $`A\mathbf{x}`$ | $`A`$ |
| $`\mathbf{x}^TB\mathbf{x}`$ | $`\mathbf{x}^T(B+B^T)`$, which is $`2\mathbf{x}^TB`$ if $`B`$ is symmetric |
| $`\Vert A\mathbf{x}-\mathbf{b}\Vert ^2`$ | $`2(A\mathbf{x}-\mathbf{b})^TA`$ |
| $`\mathbf{a}^TX\mathbf{b}`$ (with respect to the matrix $`X`$) | $`\mathbf{a}\mathbf{b}^T`$ |
| $`\mathop{\mathrm{tr}}(AX)`$ (with respect to $`X`$) | $`A^T`$ |

In the last two, the answer has the same shape as $`X`$.

**Why $`\mathbf{x}^TB\mathbf{x}`$ gives $`\mathbf{x}^T(B+B^T)`$.** Write it as $`\sum_i\sum_jB_{ij}x_ix_j`$. The variable $`x_k`$ appears in two places: as $`x_i`$ with $`i=k`$, giving $`\sum_jB_{kj}x_j=(B\mathbf{x})_k`$, and as $`x_j`$ with $`j=k`$, giving $`\sum_iB_{ik}x_i=(B^T\mathbf{x})_k`$. Add them: $`(B+B^T)\mathbf{x}`$, which as a row is $`\mathbf{x}^T(B+B^T)`$. $`\blacksquare`$

### 3.6 A matrix with respect to a matrix

If $`K`$ is $`p\times p`$ and $`B`$ is $`m\times n`$, then $`\dfrac{\partial K}{\partial B}`$ needs one number for **each entry of $`K`$ and each entry of $`B`$**. So it has four indices and shape $`(p\times p)\times(m\times n)`$. It can't be a single ordinary matrix.

<details><summary>The entry-by-entry method, with an example</summary>

The reliable method is to do it entry by entry. For $`K=BB^T`$:

```math
K_{pq}=\sum_lB_{pl}B_{ql}\quad\Longrightarrow\quad\frac{\partial K_{pq}}{\partial B_{ij}}=\begin{cases}B_{qj}&i=p\neq q\\B_{pj}&i=q\neq p\\2B_{pj}&i=p=q\\0&\text{otherwise}\end{cases}
```

**Read it as a picture.** $`K_{pq}`$ is row $`p`$ of $`B`$ times row $`q`$ of $`B`$. So $`\dfrac{\partial K_{pq}}{\partial B}`$ is a matrix shaped like $`B`$, all zeros, except that row $`p`$ holds a copy of row $`q`$, and row $`q`$ holds a copy of row $`p`$. For $`p=q`$ the two copies add up to twice the row.

For $`K=A^TA`$ it is the same with **columns** in place of rows.

**Reshaping.** Software flattens $`K`$ into a vector of $`p^2`$ numbers and $`B`$ into a vector of $`mn`$ numbers. The four-index object then becomes an ordinary $`p^2\times mn`$ Jacobian, and the chain rule is ordinary matrix multiplication again.

</details>

### 3.7 Backpropagation

Break a formula into small steps, each with an easy derivative. Then:

1. **Forward:** compute and store every intermediate value.
2. **Backward:** start from $`\dfrac{\partial f}{\partial f}=1`$ and move towards the inputs. For each variable,

```math
\frac{\partial f}{\partial x_i}=\sum_{\text{every }x_j\text{ that uses }x_i}\frac{\partial f}{\partial x_j}\,\frac{\partial x_j}{\partial x_i}
```

> **Say it:** How much am I to blame for the final error? Ask everybody who used my value how much *they* are to blame, multiply by how strongly I influenced each of them, and add it all up.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| every $`x_j`$ that uses $`x_i`$ | all the places my value went to | each of them is a road to the result |
| $`\dfrac{\partial f}{\partial x_j}`$ | their share of the blame | already known, because we walk backwards |
| $`\dfrac{\partial x_j}{\partial x_i}`$ | how strongly I influenced them | an easy local derivative |

</details>

<details><summary>Story: invented more than once</summary>

The backward trick was found more than once, by people who were looking at different things. In 1970 the Finnish student Seppo Linnainmaa described it in his master's thesis, for long calculations in general. Neural networks weren't mentioned. In the 1980s David Rumelhart found the idea independently for networks, and the paper with Geoffrey Hinton and Ronald Williams in 1986 made it famous.

A good way to remember what it does: it is bookkeeping for errors, run from the last line of the account to the first.

Sources: [Backpropagation, Wikipedia](https://en.wikipedia.org/wiki/Backpropagation); [Seppo Linnainmaa, Wikipedia](https://en.wikipedia.org/wiki/Seppo_Linnainmaa).

</details>

That is 3.4 again: multiply along a route, add over the routes.

**Why go backwards?** Each $`\partial f/\partial x_j`$ is worked out once and reused by everything before it. One backward pass gives the slope for *all* inputs, at roughly the cost of one forward pass. Going forwards would need a separate pass for each input, which is hopeless with a million weights.

For a network with layers $`\mathbf{f}_i`$ and loss $`L`$, the same idea reads

```math
\frac{\partial L}{\partial\theta_{i}}=\frac{\partial L}{\partial\mathbf{f}_K}\,\frac{\partial\mathbf{f}_K}{\partial\mathbf{f}_{K-1}}\cdots\frac{\partial\mathbf{f}_{i+2}}{\partial\mathbf{f}_{i+1}}\,\frac{\partial\mathbf{f}_{i+1}}{\partial\theta_i}
```

and everything except the last factor was already computed for the later layers.

> **Say it:** To see what a weight in an early layer did to the loss, follow its effect through every later layer and multiply the effects.

## 4. Worked example

Find $`f'(x)`$ at $`x=1`$ for

```math
f(x)=\left(x^2+e^{-x^2}\right)^2+\ln\left(x^2+e^{-x^2}\right).
```

**Step 1: break it up and go forwards** with $`x=1`$.

| Step | Value at $`x=1`$ | Local derivative |
|---|---|---|
| $`a=x^2`$ | 1 | $`da/dx=2x=2`$ |
| $`b=e^{-a}`$ | 0.3679 | $`db/da=-b=-0.3679`$ |
| $`c=a+b`$ | 1.3679 | $`dc/da=1`$, $`\;dc/db=1`$ |
| $`d=c^2`$ | 1.8711 | $`dd/dc=2c=2.7358`$ |
| $`e=\ln c`$ | 0.3133 | $`de/dc=1/c=0.7311`$ |
| $`f=d+e`$ | 2.1844 | $`1`$ and $`1`$ |

**Step 2: go backwards.**

- $`\dfrac{\partial f}{\partial c}=1\cdot2.7358+1\cdot0.7311=3.4668`$ (two routes: through $`d`$ and through $`e`$)
- $`\dfrac{\partial f}{\partial b}=3.4668\cdot1=3.4668`$
- $`\dfrac{\partial f}{\partial a}=\dfrac{\partial f}{\partial b}\cdot(-0.3679)+\dfrac{\partial f}{\partial c}\cdot1=-1.2754+3.4668=2.1915`$ (two routes: $`a`$ feeds both $`b`$ and $`c`$)
- $`\dfrac{\partial f}{\partial x}=2.1915\cdot2=\mathbf{4.383}`$

**In symbols:** $`f'(x)=2x\,(1-e^{-x^2})\left(2c+\dfrac1c\right)`$ with $`c=x^2+e^{-x^2}`$.

<details><summary>The same thing in Python</summary>

```python
import math

def f_and_slope(x):
    a = x * x; b = math.exp(-a); c = a + b                 # forward
    f = c * c + math.log(c)
    dc = 2 * c + 1 / c                                     # backward
    db = dc
    da = db * (-b) + dc
    return f, da * 2 * x

f, g = f_and_slope(1.0)
h = 1e-6
check = (f_and_slope(1 + h)[0] - f_and_slope(1 - h)[0]) / (2 * h)
print(round(f, 4), round(g, 4), round(check, 4))           # 2.1844 4.3829 4.3829
```

</details>

## 5. Scenarios

### Physics: force is a downhill gradient

A ball in a bowl with height (potential energy) $`U(x,y)=x^2+2y^2`$ feels the force

```math
\mathbf{F}=-\nabla U=-(2x,\,4y)
```

At $`(2,1)`$ that is $`(-4,-4)`$: the blue arrow in the picture. **Nature runs steepest descent.** The force always points where the potential energy falls fastest, and it is zero only where the ground is level. Gravity, springs and electric fields all work this way. For electricity, $`\mathbf{E}=-\nabla V`$: the field points from high to low voltage and crosses the lines of equal voltage at right angles.

Training a network copies this: replace "potential energy" by "loss" and "position" by "weights".

### AI/ML: the gradient of a regression

For $`L(\mathbf{w})=\Vert X\mathbf{w}-\mathbf{y}\Vert ^2`$ the identity table gives $`\nabla L=2(X\mathbf{w}-\mathbf{y})^TX`$. Set it to zero and transpose:

```math
X^TX\mathbf{w}=X^T\mathbf{y}
```

These are the normal equations of [Unit 4](U04_Norms_Orthogonality.md). There they came from dropping a perpendicular, here from calculus.

### AI/ML: the most common gradient of all

The last layer of a classifier, and of every language model, turns scores $`\mathbf{z}`$ (*logits*) into probabilities with the **softmax**, $`p_i=\dfrac{e^{z_i}}{\sum_je^{z_j}}`$. The loss is $`L=-\ln p_{\text{right}}`$. After some work (problem 7), the gradient is

```math
\frac{\partial L}{\partial\mathbf{z}}=\mathbf{p}-\mathbf{y}
```

where $`\mathbf{y}`$ is 1 at the right answer and 0 elsewhere. For scores $`(2,1,0)`$ with the second class correct:

```math
\mathbf{p}\approx(0.665,\,0.245,\,0.090),\qquad\mathbf{p}-\mathbf{y}\approx(0.665,\,-0.755,\,0.090)
```

A step against the gradient raises the second score and lowers the others, each in proportion to how wrong it was. The gradient is simply "what you said minus the truth".

### Where this comes back

- **Every `loss.backward()` call** does section 3.7.
- **Normalising flows** need the determinant of a Jacobian.
- **The extended Kalman filter** in robotics replaces a curved motion model by its Jacobian (problem 5).
- **Maxima and minima** ([Unit 9](U09_Taylor_Hessian.md)), **gradient descent** ([Unit 10](U10_Gradient_Descent_Convexity.md)) and **Lagrange multipliers** ([Unit 12](U12_Constrained_Optimisation.md)) all start from $`\nabla f`$.

## 6. Mistakes to avoid

1. **Treating a matrix and its transpose as equal.** $`d(BB^T)=(dB)B^T+B(dB)^T`$. The two terms are transposes of each other, so you can't add them up to $`2B(dB)^T`$ unless that product is symmetric.
2. **An answer with the wrong shape.** Count first. If $`K`$ has 4 entries and $`B`$ has 6, the derivative needs 24 numbers. A $`2\times3`$ matrix can't be right.
3. **Multiplying routes that should be added.** If $`c`$ feeds both $`d`$ and $`e`$, its gradient is a *sum* of two products.
4. Forgetting a route in the chain rule. If a variable is used twice, there are two terms.
5. Writing $`\nabla(\mathbf{x}^TB\mathbf{x})=2\mathbf{x}^TB`$ when $`B`$ isn't symmetric.
6. Letting the other variables change while you take a partial derivative.
7. Multiplying Jacobians in the wrong order. Check the shapes.

## 7. Formula card

| | |
|---|---|
| Gradient | row of partial derivatives, $`1\times n`$; points steepest up |
| Small step | $`f(\mathbf{x}+\boldsymbol\delta)\approx f(\mathbf{x})+\nabla f\,\boldsymbol\delta`$ |
| Jacobian | outputs × inputs, $`m\times n`$ |
| Chain rule | multiply along a route, add the routes; Jacobians multiply |
| $`\mathbf{a}^T\mathbf{x}`$, $`A\mathbf{x}`$ | $`\mathbf{a}^T`$, $`\;A`$ |
| $`\mathbf{x}^TB\mathbf{x}`$ | $`\mathbf{x}^T(B+B^T)`$ |
| $`\Vert A\mathbf{x}-\mathbf{b}\Vert ^2`$ | $`2(A\mathbf{x}-\mathbf{b})^TA`$ |
| $`\mathbf{a}^TX\mathbf{b}`$, $`\;\mathop{\mathrm{tr}}(AX)`$ | $`\mathbf{a}\mathbf{b}^T`$, $`\;A^T`$ |
| Matrix by matrix | four indices; work entry by entry |
| Backprop | forward: store values; backward: sum over users of (their gradient × local derivative) |

**Blank-page test.** Without looking, write: the shape of a Jacobian; why the gradient is the steepest direction; the six identities; the derivation of $`\mathbf{x}^T(B+B^T)`$; the backward rule and why going backwards is cheap.

## 8. Practice

Work on paper, then open the [solutions](U08_Gradients_Backprop_Solutions.md).

### Easy
1. Find the gradient of (a) $`f(x,y)=(2x+y^3)^2`$ and (b) $`f(x,y)=x^2+2y^2`$ at $`(2,1)`$.
2. **Polar coordinates (physics).** A radar gives distance $`r`$ and angle $`\theta`$. The position is $`\mathbf{f}(r,\theta)=\begin{bmatrix}r\cos\theta\\r\sin\theta\end{bmatrix}`$. Find the Jacobian and its determinant. Why is the same error in $`\theta`$ worse for distant objects?
3. $`z=x^2+y^2`$ with $`x=e^t\cos t`$ and $`y=e^t\sin t`$. Find $`\dfrac{dz}{dt}`$ by the chain rule, then check it by substituting first.

### Medium
4. Find the gradients. (i) Ridge regression: $`L(\mathbf{w})=\Vert X\mathbf{w}-\mathbf{y}\Vert ^2+\lambda\Vert \mathbf{w}\Vert ^2`$ with respect to $`\mathbf{w}`$. Then set it to zero. (ii) $`g(\mathbf{x})=\Vert A^T\mathbf{x}\Vert ^2+(\mathbf{b}^T\mathbf{x})^2`$ with respect to $`\mathbf{x}`$.
5. **A robot's distance sensor.** A beacon is at the origin, and the sensor reports $`h(x,y)=\sqrt{x^2+y^2}`$. (a) Find the Jacobian at $`(3,4)`$. (b) Use it to estimate the reading at $`(3.1,4)`$ and compare with the exact value. (c) In which direction can the robot move without the reading changing (to first order)?
6. A tiny network: $`z=w_1x+b`$, $`\;a=\mathop{\mathrm{ReLU}}(z)`$, $`\;\hat y=w_2a`$, $`\;L=(\hat y-y)^2`$. With $`x=2,\;y=2,\;w_1=0.5,\;b=0,\;w_2=3`$, find $`\dfrac{\partial L}{\partial w_1},\dfrac{\partial L}{\partial w_2},\dfrac{\partial L}{\partial b}`$ by backpropagation.

### Challenge
7. **Softmax (AI).** Let $`p_i=e^{z_i}/S`$ with $`S=\sum_je^{z_j}`$. (a) Show that $`\dfrac{\partial p_i}{\partial z_j}=p_i(\delta_{ij}-p_j)`$, where $`\delta_{ij}`$ is 1 if $`i=j`$ and 0 otherwise. (b) Write the Jacobian as a matrix. Why does every row add up to 0? (c) For $`L=-\ln p_c`$, show that $`\dfrac{\partial L}{\partial z_j}=p_j-\delta_{jc}`$.
8. **Backpropagation through a layer (AI).** $`Y=XW`$ with $`X\in\mathbb{R}^{n\times d}`$ and $`W\in\mathbb{R}^{d\times m}`$. The loss $`L`$ depends on $`Y`$, and you already know $`G`$ with $`G_{ij}=\partial L/\partial Y_{ij}`$. Store every gradient in the shape of its variable. Show that $`\dfrac{\partial L}{\partial W}=X^TG`$ and $`\dfrac{\partial L}{\partial X}=GW^T`$. How can you find these just from the shapes?
9. **Attention scores (AI).** $`S=QK^T`$ with $`Q,K\in\mathbb{R}^{n\times d}`$. (a) What is the shape of $`\partial S/\partial Q`$ as a four-index object? (b) How many entries can be non-zero? Give numbers for $`n=4`$, $`d=3`$. (c) For $`n=1000`$ and $`d=64`$, how many numbers would the full object have? Why does no software ever build it?
10. **The field of a point charge (physics).** $`V(x,y,z)=\dfrac1r`$ with $`r=\sqrt{x^2+y^2+z^2}`$. Find $`\mathbf{E}=-\nabla V`$. Show that it points away from the origin and has length $`1/r^2`$. Evaluate it at $`(1,2,2)`$.

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 5.2 to 5.6 (partial derivatives, Jacobians, matrix gradients, identities, backpropagation). It uses the same row convention as this unit.
- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** computational graphs and backpropagation.
- **Kreyszig, *Advanced Engineering Mathematics*:** gradient fields, potentials and their use in physics.
