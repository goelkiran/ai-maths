# How to read maths

Most people who say "I can't read maths" were never shown how. This page takes about 15 minutes. Come back to it whenever a formula looks like a wall.

## 1. Read the meaning, not the symbols

Nobody reads a sentence letter by letter. Formulas work the same way. Take

```math
H(\mathbf{p})=-\sum_ip_i\ln p_i
```

You *could* read it as "H of p equals minus the sum over i of p i times the natural log of p i". That is correct, and it tells you nothing. A maths teacher says:

> **Say it:** Entropy is the average surprise.

That is the goal for every formula: one sentence that says what it *does*. In the units you find these sentences next to a blue line. Try to make your own before you read ours.

## 2. Five steps for a formula you have never seen

1. **What comes out?** Look at the left side. Is it a number, a list or a table?
2. **What goes in?** Find the letters that the result depends on, and look each one up once.
3. **What is the last thing that happens?** An outermost sum, a fraction, a root? That is the skeleton. In the entropy formula it is "add up".
4. **Work from the inside out.** Give every piece a short name in plain words: *surprise*, then *weighted by how often*, then *summed*.
5. **Test it.** Put in an extreme case: zero, one, or everything equal. If one outcome is certain, the entropy should be 0. Is it?

Then say the whole thing in one sentence. If you can't, go back to step 4 for the piece that stops you.

## 3. Let us do one together

```math
\mathop{\mathrm{proj}}_{\mathbf{v}}\mathbf{u}=\frac{\mathbf{u}^T\mathbf{v}}{\mathbf{v}^T\mathbf{v}}\,\mathbf{v}
```

| Step | Answer |
|---|---|
| What comes out? | an arrow, because there is a bold $`\mathbf{v}`$ at the end and everything in front of it is a number |
| What goes in? | two arrows, $`\mathbf{u}`$ and $`\mathbf{v}`$ |
| The last thing that happens? | stretch $`\mathbf{v}`$ by a number |
| The pieces | the top says how much $`\mathbf{u}`$ goes along with $`\mathbf{v}`$; the bottom removes the length of $`\mathbf{v}`$ |
| A test | if $`\mathbf{u}=\mathbf{v}`$, the fraction is 1 and you get $`\mathbf{v}`$ back. A thing is its own shadow ✓ |

> **Say it:** The shadow of u on the line of v.

## 4. What the shape of a letter tells you

| You see | It usually means | Example |
|---|---|---|
| plain small letter | one number | $`x`$, $`n`$, $`\lambda`$ |
| **bold** small letter | a list of numbers (a vector) | $`\mathbf{x}`$, $`\mathbf{w}`$ |
| capital letter | a table (a matrix), or a random quantity | $`A`$, $`X`$ |
| $`i,\;j,\;k`$ as a small index | a counter: "which one?" | $`x_i`$, $`a_{ij}`$ |
| curly capital | something special, named after a person or an idea | $`\mathcal L`$ |
| double-struck capital | a set of numbers | $`\mathbb{R}`$, all real numbers |
| upright word | a function with a name | $`\ln`$, $`\max`$, $`\det`$ |

Handwriting has no bold, so on paper people underline a vector or draw a small arrow above it.

**Little marks on a letter:**

| Mark | Say | Usually means |
|---|---|---|
| $`\hat x`$ | "x hat" | estimated, or corrected |
| $`\bar x`$ | "x bar" | the average |
| $`\tilde x`$ | "x tilde" | nearly $`x`$, or another version of it |
| $`x^*`$ | "x star" | the best one |
| $`\dot x`$ | "x dot" | how fast $`x`$ changes in time |
| $`f'`$ | "f prime" | the slope of $`f`$ |
| $`A^T`$ | "A transpose" | rows and columns exchanged |

## 5. The signs that frighten people

| Sign | Say | Read it as |
|---|---|---|
| $`\sum_{i=1}^n`$ | "the sum over i" | a loop that adds: start at 1, stop at $`n`$ |
| $`\prod_{i=1}^n`$ | "the product over i" | a loop that multiplies |
| $`\int_a^b f(x)\,dx`$ | "the integral from a to b" | add up thin strips: an area |
| $`\dfrac{df}{dx}`$ | "d f by d x" | how fast $`f`$ reacts to $`x`$ |
| $`\dfrac{\partial f}{\partial x}`$ | "partial f by partial x" | the same, while all other inputs stand still |
| $`\nabla f`$ | "the gradient of f" | all these slopes in one arrow; it points steepest uphill |
| $`E[X]`$ | "the expected value of X" | the average after very many tries |
| $`P(A\mid B)`$ | "the probability of A, given B" | how likely $`A`$ is once you know $`B`$ |
| $`\max_x f(x)`$ | "the maximum over x" | the largest *value* |
| $`\arg\max_x f(x)`$ | "arg max" | the *place* where it is largest |
| $`\Vert\mathbf{x}\Vert`$ | "the norm of x" | how long the arrow is |
| $`\in,\;\subset`$ | "is in", "is part of" | a member of a set; a set inside a set |
| $`\approx,\;\propto`$ | "about", "is proportional to" | nearly equal; doubles when the other one doubles |
| $`\Longrightarrow,\;\iff`$ | "therefore", "exactly when" | a one-way road; a road in both directions |
| $`\blacksquare`$ | – | the proof is finished |

**A sum is only a loop.** If you can read code, you can read $`\sum`$:

```python
total = 0
for i in range(n):          # i = 1 ... n in the formula
    total += p[i] * x[i]    # what stands behind the sum sign
```

## 6. The Greek letters you will meet

| Letter | Name | Where you meet it |
|---|---|---|
| $`\alpha`$ | alpha | learning rate; weight of a data point in an SVM |
| $`\beta`$ | beta | how much momentum is kept |
| $`\gamma`$ | gamma | a decay or a scale |
| $`\delta,\;\Delta`$ | delta | a small step; a change |
| $`\epsilon,\;\varepsilon`$ | epsilon | something tiny; random noise |
| $`\theta`$ | theta | an angle; all the weights of a model |
| $`\kappa`$ | kappa | how stretched a problem is |
| $`\lambda,\;\Lambda`$ | lambda | eigenvalue; price of a rule; a diagonal table of eigenvalues |
| $`\mu`$ | mu | mean |
| $`\nu`$ | nu | price of an equality (it looks like a v) |
| $`\xi`$ | xi | how far a rule is broken |
| $`\rho`$ | rho | correlation; how slowly a memory fades |
| $`\sigma,\;\Sigma`$ | sigma | standard deviation, singular value or sigmoid; covariance matrix or sum |
| $`\phi`$ | phi | a feature map; an activation function |
| $`\omega,\;\Omega`$ | omega | an angle or a frequency; everything that can happen |

Many of them are ordinary letters in disguise: $`\mu`$ is an m (**m**ean), $`\sigma`$ is an s (**s**tandard deviation), $`\Sigma`$ is a capital S (**s**um), $`\delta`$ is a d (**d**ifference).

## 7. Why the same letter means different things

There are more ideas than letters. So every field reuses them, and nobody asked the other fields first.

| Letter | Meanings in these units |
|---|---|
| $`H`$ | entropy ([Unit P2](units/P02_Softmax_Entropy_KL.md)); Hessian matrix ([Unit 9](units/U09_Taylor_Hessian.md)) |
| $`L`$ | loss ([Unit 8](units/U08_Gradients_Backprop.md)); lower triangular matrix ([Unit 2](units/U02_Matrices_Determinants.md)) |
| $`\lambda`$ | eigenvalue ([Unit 5](units/U05_Eigenvalues.md)); price of a rule ([Unit 12](units/U12_Constrained_Optimisation.md)) |
| $`\sigma`$ | singular value ([Unit 6](units/U06_SVD.md)); sigmoid ([Unit 7](units/U07_Limits_Derivatives.md)); standard deviation ([Unit P1](units/P01_Probability_Basics.md)) |
| $`Q`$ | orthogonal matrix ([Unit 4](units/U04_Norms_Orthogonality.md)); queries ([Unit 15](units/U15_Transformer_Maths.md)) |
| $`K`$ | kernel ([Unit 14](units/U14_SVM_Kernels.md)); keys ([Unit 15](units/U15_Transformer_Maths.md)) |
| $`V`$ | singular vectors ([Unit 6](units/U06_SVD.md)); values ([Unit 15](units/U15_Transformer_Maths.md)) |

A letter is like a first name. You know which one is meant because you know who is in the room. That is why every unit opens section 3 with a list of its symbols.

## 8. How to read a proof

- **First read only the claim.** Say it in your own words, and try it with easy numbers.
- **Ask "what if it were false?"** That often shows what the proof has to prevent.
- **Look for the one clever step.** Nearly every proof in these units has exactly one. The rest is tidying up.
- **Close the page and rebuild it** from that step. If you can, you own it.

Skipping a proof on the first visit is fine. In these units most of them are folded away for that reason.

## 9. Habits that help

1. **Keep a pencil in your hand.** Write the shapes under matrices: $`m\times n`$ times $`n\times p`$.
2. **Read a matrix product from right to left.** The matrix next to the vector acts first.
3. **Replace letters by small numbers** when you are stuck.
4. **Read slowly.** One line of maths can hold as much as a page of text. Five minutes for a line is normal, also for professionals.
5. **End with a sentence.** Close your eyes and say what the formula does. If that works tomorrow as well, you have learned it.
