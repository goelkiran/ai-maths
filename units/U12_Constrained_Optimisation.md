# Unit 12: Constraints, Lagrange multipliers, duality and KKT

**You need first:** gradients from [Unit 8](U08_Gradients_Backprop.md), minima from [Unit 9](U09_Taylor_Hessian.md), convexity from [Unit 10](U10_Gradient_Descent_Convexity.md).
**After this unit you can:** solve a minimum problem with equality or inequality constraints, write its dual, and use the KKT conditions.
**Time:** about 3½ hours with the practice. This is the hardest unit so far. Split it over two days.

## 1. Why this exists

Real problems come with rules. Build as much as possible, *but* stay inside the budget. Find the widest margin between two classes, *but* keep every point on its own side. At the best allowed point the slope is usually **not** zero: the function would like to go further, and a rule is in the way. So $`\nabla f=\mathbf{0}`$ no longer finds it.

Lagrange's idea is to give every rule a price, and then solve a problem without rules.

## 2. The idea: the slope is held by a wall

![A wedge-shaped allowed region, with a circle around the origin touching it at one point](../figures/U12.svg)

*Find the allowed point nearest to the tower. Circles join points at equal distance. The best point is where a circle just touches the region. There, downhill (blue) points straight into the wall.*

At the best point you can't go lower without crossing the wall. So the downhill direction must point straight into the wall, with nothing left over *along* it. If there were a part along the wall, you could slide that way and improve. In symbols: $`\nabla f`$ and the gradient of the constraint lie on the same line.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`\min,\;\max`$ | "minimise, maximise" | find the smallest or the largest value | **min**imum, **max**imum |
| s.t. | "subject to" | here come the rules | short for **s**ubject **t**o |
| $`g_i,\;h_j`$ | "g i, h j" | the rules: "at most 0" and "exactly 0" | the letters after $`f`$ |
| $`\mathcal L`$ | "the Lagrangian" | the goal plus the priced rules | Joseph-Louis **L**agrange; the curly letter keeps it apart from a loss $`L`$ |
| $`\lambda_i`$ | "lambda i" | the price of an inequality, never negative | the usual letter for a multiplier |
| $`\nu_j`$ | "nu j" | the price of an equality, any sign | only habit; it looks like a v, but it is a Greek n |
| $`\mathbf{x}^*`$ | "x star" | the best point | the star marks the winner |
| $`D(\boldsymbol\lambda,\boldsymbol\nu)`$ | "the dual function" | the best you can do at fixed prices | **d**ual |
| $`\tilde{\mathbf{x}}`$ | "x tilde" | some allowed point, not necessarily the best | the wave means "another one" |
| $`\Longrightarrow`$ | "therefore" | the right side follows from the left | an arrow of reasoning |

**Watch out:** $`\lambda`$ was an eigenvalue in [Unit 5](U05_Eigenvalues.md). In PCA ([Unit 13](U13_PCA.md)) it is both at once.

</details>

### 3.1 Equality constraints: Lagrange multipliers

To minimise or maximise $`f(\mathbf{x})`$ subject to $`h(\mathbf{x})=0`$, form the **Lagrangian** and find where all its slopes vanish:

```math
\mathcal L(\mathbf{x},\nu)=f(\mathbf{x})+\nu\,h(\mathbf{x}),\qquad\nabla_{\mathbf{x}}\mathcal L=\mathbf{0},\qquad h(\mathbf{x})=0
```

> **Say it:** Put a price on breaking the rule, and add it to what you want to minimise. With the right price, nobody wants to break the rule any more, and you can forget that it was a rule.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`f(\mathbf{x})`$ | what you really want | the goal hasn't changed |
| $`h(\mathbf{x})`$ | by how much the rule is broken | 0 when you keep it |
| $`\nu`$ | the price for each unit of breaking it | an unknown, found together with $`\mathbf{x}`$ |
| $`\nabla_{\mathbf{x}}\mathcal L=\mathbf{0}`$ | at the right price there is nothing left to gain in any direction | the pull of the goal and the push of the rule cancel |

</details>

The first condition says $`\nabla f=-\nu\nabla h`$: the two gradients are parallel. $`\nu`$ may have **any sign**. (Some books write $`f-\nu h`$. Only the sign of $`\nu`$ changes.) This needs $`\nabla h\neq\mathbf{0}`$ at the point.

The solutions are **candidates**. Compare the values of $`f`$, and check whether $`f`$ can run off to $`\pm\infty`$ along the constraint.

### 3.2 Inequality constraints: the standard form

Always rewrite the problem like this first:

```math
\min f(\mathbf{x})\quad\text{subject to}\quad g_i(\mathbf{x})\le0,\qquad h_j(\mathbf{x})=0
```

- For a maximum, minimise $`-f`$.
- For $`g\ge0`$, use $`-g\le0`$. **Most sign errors start here.**

```math
\mathcal L(\mathbf{x},\boldsymbol\lambda,\boldsymbol\nu)=f(\mathbf{x})+\sum\lambda_ig_i(\mathbf{x})+\sum\nu_jh_j(\mathbf{x}),\qquad\lambda_i\ge0
```

> **Say it:** The goal, plus a fine for every rule that is broken.

**Why $`\lambda\ge0`$.** It is a price for breaking a rule. A violation ($`g>0`$) must make things worse, so the price can't be negative.

### 3.3 The KKT conditions

At the best point $`\mathbf{x}^*`$ there are multipliers with

> **Say it:** At the best point all forces balance, all rules are kept, no price is negative, and you only pay for the rules that really stop you.

| Condition | Formula | In words |
|---|---|---|
| Stationarity | $`\nabla f+\sum\lambda_i\nabla g_i+\sum\nu_j\nabla h_j=\mathbf{0}`$ | the forces balance |
| Primal feasibility | $`g_i\le0`$, $`\;h_j=0`$ | the rules are kept |
| Dual feasibility | $`\lambda_i\ge0`$ | no negative prices |
| Complementary slackness | $`\lambda_ig_i=0`$ | a rule that isn't tight costs nothing |

<!-- live:wall -->

<details><summary>Story: the student who was first</summary>

These conditions became famous in 1951, when Harold Kuhn and Albert Tucker published them. For years they were called the *Kuhn–Tucker* conditions. Later it turned out that a student in Chicago had already stated them in his master's thesis in 1939. William Karush never published the work in a journal, and hardly anybody noticed. Since then a K has been added in front: KKT.

Karush worked on the Manhattan Project during the war, signed the petition against using the bomb without warning, and later was active for peace. Keep his name in mind when you think that nobody will ever read your thesis.

Sources: [Karush–Kuhn–Tucker conditions](https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions) and [William Karush](https://en.wikipedia.org/wiki/William_Karush), Wikipedia.

</details>

**When they are enough.** If $`f`$ and all $`g_i`$ are convex and the $`h_j`$ are linear, then any point that satisfies KKT is a global minimum. They are also *necessary* when Slater's condition (3.5) holds.

**Recipe.** For each inequality there are two cases: **not tight** ($`\lambda_i=0`$) or **tight** ($`g_i=0`$). With $`m`$ inequalities there are up to $`2^m`$ cases. For each case, solve the equations, then reject it if some $`g_i>0`$ or some $`\lambda_i<0`$. For a convex problem, stop at the first case that passes.

### 3.4 The dual problem

Fix the prices $`\boldsymbol\lambda,\boldsymbol\nu`$ and let $`\mathbf{x}`$ move freely:

```math
D(\boldsymbol\lambda,\boldsymbol\nu)=\min_{\mathbf{x}}\mathcal L(\mathbf{x},\boldsymbol\lambda,\boldsymbol\nu)\qquad\qquad\text{dual problem: }\max_{\boldsymbol\lambda\ge0,\;\boldsymbol\nu}D(\boldsymbol\lambda,\boldsymbol\nu)
```

> **Say it:** Two players. You choose x to make the total small, and your opponent sets the prices to make it large. The dual problem asks for the opponent's best prices.

<details><summary>Weak duality: every dual value is a lower bound (proof)</summary>

**Weak duality: every dual value is a lower bound.** Let $`\tilde{\mathbf{x}}`$ be any allowed point. Then

```math
D(\boldsymbol\lambda,\boldsymbol\nu)\le\mathcal L(\tilde{\mathbf{x}},\boldsymbol\lambda,\boldsymbol\nu)=f(\tilde{\mathbf{x}})+\underbrace{\sum\lambda_ig_i(\tilde{\mathbf{x}})}_{\le0}+\underbrace{\sum\nu_jh_j(\tilde{\mathbf{x}})}_{=0}\le f(\tilde{\mathbf{x}}).\qquad\blacksquare
```

This holds for **every** problem, convex or not. It gives a quick check: if a dual value and an allowed $`f`$ value are equal, both are optimal.

</details>

**$`D`$ is always concave,** because for each fixed $`\mathbf{x}`$ the Lagrangian is a straight-line function of $`(\boldsymbol\lambda,\boldsymbol\nu)`$, and the minimum of straight lines is concave. So the dual is a well-behaved problem even when the original isn't.

### 3.5 Strong duality

> **Say it:** Pushing down from above and up from below, the two players meet at the same number. That happens if the problem is a proper bowl and the rules leave some room.

The two best values are **equal** if

1. $`f`$ and all $`g_i`$ are convex, and all $`h_j`$ are linear, and
2. (**Slater's condition**) some point satisfies every inequality strictly, $`g_i<0`$, and every $`h_j=0`$.

For inequalities that are already linear, the strict part isn't needed. So for linear and quadratic programs with linear constraints it is enough that an allowed point exists.

### 3.6 Two duals to know

**Linear program:** $`\min\mathbf{c}^T\mathbf{x}`$ subject to $`A\mathbf{x}\le\mathbf{b}`$.

```math
\mathcal L=(\mathbf{c}+A^T\boldsymbol\lambda)^T\mathbf{x}-\boldsymbol\lambda^T\mathbf{b}
```

This is a straight line in $`\mathbf{x}`$. If its slope isn't zero, it runs down to $`-\infty`$. So

```math
D(\boldsymbol\lambda)=\begin{cases}-\boldsymbol\lambda^T\mathbf{b}&\text{if }\mathbf{c}+A^T\boldsymbol\lambda=\mathbf{0}\\-\infty&\text{otherwise}\end{cases}\qquad\Longrightarrow\qquad\max_{\boldsymbol\lambda\ge0}-\boldsymbol\lambda^T\mathbf{b}\;\text{ s.t. }\;\mathbf{c}+A^T\boldsymbol\lambda=\mathbf{0}
```

**Quadratic program:** $`\min\tfrac12\mathbf{x}^TQ\mathbf{x}+\mathbf{c}^T\mathbf{x}`$ subject to $`A\mathbf{x}\le\mathbf{b}`$, with $`Q`$ positive definite. Setting the slope to zero gives $`\mathbf{x}=-Q^{-1}(\mathbf{c}+A^T\boldsymbol\lambda)`$, and

```math
D(\boldsymbol\lambda)=-\tfrac12(\mathbf{c}+A^T\boldsymbol\lambda)^TQ^{-1}(\mathbf{c}+A^T\boldsymbol\lambda)-\boldsymbol\lambda^T\mathbf{b}
```

**When to use the dual:** it has one variable per *constraint* instead of one per *unknown*. Solve whichever is smaller.

### 3.7 Two variables: the corner-point method

For a linear objective in two variables, draw the allowed region. If there is a best value, it occurs at a **corner**. So list the corners and compare. If the region is unbounded, also check that the objective can't keep improving in the open direction.

### 3.8 What $`\lambda`$ means

> **Say it:** The multiplier tells you what one more unit of room would be worth.

$`\lambda_i`$ is the **shadow price**: relax the rule from $`g_i\le0`$ to $`g_i\le\epsilon`$, and the best value of $`f`$ drops by about $`\lambda_i\epsilon`$. If $`\lambda_i=0`$, loosening that rule slightly gains nothing.

## 4. Worked example

A signal tower is at $`(0,0)`$. The cost of a receiver at $`(x,y)`$ is the squared distance. The receiver must satisfy $`3x+y\ge10`$ and $`x+y\le6`$. Find the cheapest place.

**Step 1: standard form.** The first rule has the wrong direction, so flip it:

```math
\min x^2+y^2\quad\text{s.t.}\quad g_1=10-3x-y\le0,\qquad g_2=x+y-6\le0
```

**Step 2: Lagrangian and stationarity.**

```math
\mathcal L=x^2+y^2+\lambda_1(10-3x-y)+\lambda_2(x+y-6)
```

```math
2x-3\lambda_1+\lambda_2=0,\qquad2y-\lambda_1+\lambda_2=0
```

**Step 3: the four cases.**

| Tight | Solution | Verdict |
|---|---|---|
| none | $`x=y=0`$ | $`g_1=10>0`$: rejected |
| $`g_1`$ only | $`x=\tfrac32\lambda_1,\;y=\tfrac12\lambda_1`$; $`\;10-5\lambda_1=0`$ gives $`\lambda_1=2`$, point $`(3,1)`$ | $`g_2=-2\le0`$ ✓, $`\lambda_1\ge0`$ ✓: **accepted** |
| $`g_2`$ only | $`x=y=3`$, $`\lambda_2=-6`$ | negative price: rejected |
| both | $`(2,4)`$, $`\lambda_1=-2`$, $`\lambda_2=-10`$ | negative prices: rejected |

**Step 4: conclude.** The problem is convex (a round bowl and linear rules), so the KKT point is the global minimum:

```math
\boxed{(x,y)=(3,1),\quad\text{cost }10}
```

**Step 5: check with the dual.** $`\mathcal L`$ is smallest at $`x=\tfrac{3\lambda_1-\lambda_2}2`$, $`y=\tfrac{\lambda_1-\lambda_2}2`$, which gives

```math
D(\lambda_1,\lambda_2)=10\lambda_1-6\lambda_2-\tfrac14\left[(3\lambda_1-\lambda_2)^2+(\lambda_1-\lambda_2)^2\right]
```

At $`(2,0)`$: $`20-\tfrac14(36+4)=10`$. Equal to the cost, so both are optimal ✓

**What $`\lambda_1=2`$ tells you:** if the first rule were loosened by 0.1 (to $`3x+y\ge9.9`$), the cost would fall by about 0.2.

<details><summary>The same thing in Python</summary>

```python
from itertools import product
import numpy as np

# minimise x^2 + y^2 subject to G p <= h
G, h = np.array([[-3., -1.], [1., 1.]]), np.array([-10., 6.])

for tight in product([False, True], repeat=2):
    S = [i for i in range(2) if tight[i]]
    n = len(S)                                  # unknowns: x, y and one price per tight rule
    K = np.block([[2 * np.eye(2), G[S].T], [G[S], np.zeros((n, n))]])
    sol = np.linalg.solve(K, np.concatenate([np.zeros(2), h[S]]))
    p, lam = sol[:2], sol[2:]
    ok = np.all(G @ p <= h + 1e-9) and np.all(lam >= 0)
    print(tight, np.round(p, 3).tolist(), np.round(lam, 3).tolist(), "KKT" if ok else "rejected")
```

Exactly one of the four cases prints `KKT`: the point `[3.0, 1.0]` with the price `[2.0]`.

</details>

## 5. Scenarios

### Physics: the multiplier is a force

A ball of weight $`mg`$ hangs on a string of length $`L`$. It comes to rest where its potential energy $`U=mgy`$ is smallest, subject to $`x^2+y^2=L^2`$:

```math
\mathcal L=mgy+\nu(x^2+y^2-L^2),\qquad2\nu x=0,\qquad mg+2\nu y=0
```

So $`x=0`$. Of the two candidates $`y=\pm L`$, the lower one, $`y=-L`$, has the smaller energy. There $`\nu=\dfrac{mg}{2L}`$.

What is $`\nu`$? The term $`\nu\nabla h=\nu(2x,2y)=(0,-mg)`$ balances the gradient of the energy. Its size, $`mg`$, is exactly the **tension in the string**. A constraint pushes back, and the multiplier measures how hard. In mechanics, engineers use Lagrange multipliers for just that: to find the forces in joints and rails.

### AI/ML: where the softmax comes from

You have scores $`z_1,\dots,z_n`$ and want probabilities $`p_i`$. You would like a high average score, but also to stay undecided where the scores don't justify a choice. *Entropy*, $`-\sum p_i\ln p_i`$, measures indecision ([Unit P2](P02_Softmax_Entropy_KL.md)). So maximise

```math
\sum_ip_iz_i-T\sum_ip_i\ln p_i\qquad\text{subject to}\qquad\sum_ip_i=1
```

With the multiplier $`\nu`$, setting the slope for $`p_i`$ to zero gives $`z_i-T(\ln p_i+1)+\nu=0`$. So $`\ln p_i=\tfrac{z_i}T+\text{constant}`$, and the constraint fixes the constant:

```math
\boxed{p_i=\frac{e^{z_i/T}}{\sum_je^{z_j/T}}}
```

That is the **softmax with temperature $`T`$**, used at the end of every language model and inside every attention layer. It isn't an arbitrary choice. It is the solution of a constrained problem. Physicists know the same formula as the **Boltzmann distribution**, with $`z_i=-E_i`$: the same mathematics decides how energy spreads among molecules.

### Where this comes back

- **PCA** ([Unit 13](U13_PCA.md)): maximise $`\mathbf{b}^TS\mathbf{b}`$ subject to $`\Vert \mathbf{b}\Vert =1`$. The multiplier turns out to be the eigenvalue.
- **SVM** ([Unit 14](U14_SVM_Kernels.md)): a quadratic program. Complementary slackness explains support vectors.
- **Weight decay** is the price in "fit the data, but keep the weights small" (problem 10).
- **Fine-tuning with feedback** often improves a reward while limiting how far the model may move from the original, measured by the KL divergence. The penalty factor is a multiplier.

## 6. Mistakes to avoid

1. **Leaving out the $`-\infty`$ case.** For a linear program, $`D(\boldsymbol\lambda)=-\boldsymbol\lambda^T\mathbf{b}`$ holds only when $`\mathbf{c}+A^T\boldsymbol\lambda=\mathbf{0}`$. Otherwise the minimum is $`-\infty`$.
2. **Losing the minus sign** in $`\mathbf{x}=-Q^{-1}(\mathbf{c}+A^T\boldsymbol\lambda)`$.
3. Not converting $`\ge`$ to $`\le`$ before writing $`\mathcal L`$.
4. Accepting a case with a negative $`\lambda`$.
5. Requiring $`\nu\ge0`$ for equality constraints.
6. Assuming that Lagrange's method has found a minimum. It finds stationary points. Compare values and look at infinity (problem 8).
7. Quoting strong duality without checking convexity and Slater's condition. Equality constraints must be **linear**, not just convex.
8. Stopping at the algebra. Ask whether the answer makes sense: can the objective run off to $`-\infty`$?

## 7. Formula card

| | |
|---|---|
| Standard form | $`\min f`$, $`\;g_i\le0`$, $`\;h_j=0`$ |
| Lagrangian | $`f+\sum\lambda_ig_i+\sum\nu_jh_j`$, $`\;\lambda\ge0`$, $`\nu`$ free |
| KKT | stationarity; feasible; $`\lambda\ge0`$; $`\lambda_ig_i=0`$ |
| Cases | each inequality: $`\lambda_i=0`$ or $`g_i=0`$; reject $`g>0`$ or $`\lambda<0`$ |
| Dual | $`\max_{\lambda\ge0,\nu}\min_{\mathbf{x}}\mathcal L`$; always concave |
| Weak duality | dual value $`\le`$ primal value, always |
| Strong duality | convex + linear equalities + Slater |
| LP dual | $`\max-\boldsymbol\lambda^T\mathbf{b}`$, $`\;\mathbf{c}+A^T\boldsymbol\lambda=\mathbf{0}`$, $`\;\boldsymbol\lambda\ge0`$ |
| QP | $`\mathbf{x}=-Q^{-1}(\mathbf{c}+A^T\boldsymbol\lambda)`$ |
| Meaning of $`\lambda`$ | how much the optimum improves per unit of relaxation |

**Blank-page test.** Without looking, write: why the gradients must be parallel; the four KKT conditions in words; the proof of weak duality; the conditions for strong duality; the dual of a linear program, including the $`-\infty`$ case.

## 8. Practice

Work on paper, then open the [solutions](U12_Constrained_Optimisation_Solutions.md).

### Easy
1. **Scheduling.** A cluster runs $`x`$ training jobs (value 4 each) and $`y`$ evaluation jobs (value 3 each). Maximise $`Z=4x+3y`$ subject to $`2x+y\le10`$ (GPU hours), $`x+y\le7`$ (slots) and $`x,y\ge0`$. Use the corner-point method.
2. Minimise $`x^2+y^2`$ subject to $`x+y=2`$.
3. Minimise $`(x-2)^2`$ subject to (a) $`x\le1`$ and (b) $`x\le3`$. Give $`\lambda`$ in each case and say what it means.

### Medium
4. **Fooling a classifier (AI).** You may change an image by a vector $`\boldsymbol\delta`$ with $`\Vert \boldsymbol\delta\Vert ^2\le\varepsilon^2`$. To first order the loss rises by $`\mathbf{g}^T\boldsymbol\delta`$, where $`\mathbf{g}\neq\mathbf{0}`$ is the gradient with respect to the image. Which $`\boldsymbol\delta`$ does the most damage, and how much? What changes if the rule is $`|\delta_i|\le\varepsilon`$ for every pixel?
5. **Nature is economical (physics).** A current of 7 A splits among three parallel resistors of 1 Ω, 2 Ω and 4 Ω. Show that minimising the total heat $`\sum I_k^2R_k`$ subject to $`\sum I_k=7`$ gives the same currents as Ohm's law (the same voltage across each). What does the multiplier mean?
6. For $`\min\tfrac12\Vert \mathbf{x}\Vert ^2`$ subject to $`A\mathbf{x}\le\mathbf{b}`$, derive the dual function. Then use it to confirm that the closest point to the origin with $`x_1+x_2\ge2`$ has $`\tfrac12\Vert \mathbf{x}\Vert ^2=1`$.

### Challenge
7. **The cheapest servers.** You rent $`x_1`$ servers of type 1 at 2 per hour and $`x_2`$ of type 2 at 3 per hour. You need $`x_1+x_2\ge4`$ (processors), $`x_1+2x_2\ge5`$ (memory) and $`x_1\ge0`$. (a) Write it as $`\min\mathbf{c}^T\mathbf{x}`$, $`A\mathbf{x}\le\mathbf{b}`$. (b) Write the Lagrangian and its minimum over $`\mathbf{x}`$. (c) Write the dual problem and solve it. (d) Find the cheapest plan and check strong duality. (e) What do $`\lambda_1`$ and $`\lambda_2`$ mean?
8. Use Lagrange multipliers for $`f=x+2y`$ on (a) the circle $`x^2+y^2=5`$ and (b) the hyperbola $`xy=1`$. Does the method settle the maximum and the minimum in each case?
9. **Water-filling (physics and communication).** You split a power of 3 among three radio channels with noise levels $`n=(1,2,5)`$ to maximise $`\sum\ln\left(1+\tfrac{p_i}{n_i}\right)`$, with $`p_i\ge0`$ and $`\sum p_i=3`$. Use the KKT conditions. Where does the name come from?
10. **Weight budgets (AI).** Without a budget, the best weights would be $`\mathbf{a}`$. With one, you minimise $`\Vert \mathbf{w}-\mathbf{a}\Vert ^2`$. (a) $`\mathbf{a}=(3,4)`$ with the budget $`\Vert \mathbf{w}\Vert ^2\le1`$. Find $`\mathbf{w}`$ and $`\lambda`$, and compare with ridge regression. (b) $`\mathbf{a}=(3,1)`$ with the budget $`|w_1|+|w_2|\le1`$. Show that $`\mathbf{w}=(1,0)`$. What is remarkable about that?

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 7.2 (Lagrange multipliers) and 7.3 (linear and quadratic programs, duality).
- **Boyd & Vandenberghe, *Convex Optimization*:** the standard reference on duality and KKT, including water-filling.
- **Thomas & Finney, *Calculus and Analytic Geometry*:** Lagrange multipliers in two and three variables, with pictures.
- **Aggarwal, *Linear Algebra and Optimization for Machine Learning*:** constrained optimisation and duality for machine learning.
