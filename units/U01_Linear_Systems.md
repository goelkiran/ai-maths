# Unit 1: Linear systems and elimination

**You need first:** solving two equations in two unknowns by hand.
**After this unit you can:** take any system $`A\mathbf{x}=\mathbf{b}`$, say whether it has no solution, one, or infinitely many, and write down all of them.
**Time:** about 2 hours with the practice.

## 1. Why this exists

A data centre runs three kinds of job: small, medium and large. Each kind needs a fixed amount of four resources, and the day's supply must be used up exactly. How many jobs of each kind should it run?

```math
\begin{aligned}
x_1+2x_2+x_3&=7 &&\text{(GPU hours)}\\
2x_1+x_2+x_3&=8 &&\text{(memory)}\\
x_1+x_2+2x_3&=9 &&\text{(storage)}\\
3x_1+x_2+2x_3&=13 &&\text{(network)}
\end{aligned}
```

The answer is $`x_1=2,\;x_2=1,\;x_3=3`$. Checking it is easy. The real questions are how to *find* it, how to know there isn't a second answer, and what to do when there is no answer at all.

With 3 unknowns you can manage by trial. With 3 million you need a method that never depends on luck. That method is **elimination**.

## 2. The idea, with two lines

Take $`x+y=2`$ and add a second equation. Only three things can happen.

![Three pairs of lines: crossing at one point, parallel, and lying on top of each other](../figures/U01.svg)

*The line x + y = 2 (blue) with a second line (orange). They cross once, never meet, or are the same line.*

| Second equation | What it adds | Solutions |
|---|---|---|
| $`2x+3y=5`$ | new information | exactly one: $`(1,1)`$ |
| $`2x+2y=10`$ | a contradiction: it says $`x+y=5`$ | none |
| $`2x+2y=4`$ | nothing new: it is the first one doubled | infinitely many |

<!-- live:lines -->

So what counts is not how many equations you have. It is **how many give new information, and whether any contradict**. That count will be called the *rank*.

**A second way to look at it.** The same system can be read by columns:

```math
x\begin{bmatrix}1\\2\end{bmatrix}+y\begin{bmatrix}1\\3\end{bmatrix}=\begin{bmatrix}2\\5\end{bmatrix}
```

Now the question is: *which mix of the columns of $`A`$ makes $`\mathbf{b}`$?* Rows are planes that meet; columns are arrows that you add together. Most of machine learning uses the column view, so get used to switching.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`A`$ | "A" | the table of coefficients: one row per equation, one column per unknown | only habit; capitals are kept for matrices |
| $`\mathbf{x}`$ | "x" | the list of unknowns | Descartes used the last letters of the alphabet for unknowns in 1637, and it stuck |
| $`\mathbf{b}`$ | "b" | the right-hand side: what must come out | only habit |
| $`m,\;n`$ | "m, n" | how many equations, how many unknowns | **n**umber, and the letter before it |
| $`\mathbb{R}^n`$ | "R n" | all lists of $`n`$ ordinary numbers | **r**eal numbers |
| $`\in`$ | "is in" | belongs to | a form of the Greek letter epsilon |
| $`[A\mid\mathbf{b}]`$ | "A with b attached" | the whole system in one table | the bar replaces the equals signs |
| $`r`$ | "the rank" | how many equations say something new | **r**ank |
| $`\lambda`$ | "lambda" | a number you may choose, here between 0 and 1 | a Greek letter, so that it isn't mixed up with the unknowns |
| $`I`$ | "the identity" | the matrix that changes nothing | **i**dentity |
| $`A^{-1}`$ | "A inverse" | the matrix that undoes $`A`$ | like $`5^{-1}=\tfrac15`$, which undoes a multiplication by 5 |

**Bold small letters are lists of numbers, capitals are tables.** A plain $`x_2`$ is one number: the second entry of the list $`\mathbf{x}`$.

**Watch out:** in [Unit 5](U05_Eigenvalues.md) $`\lambda`$ is an eigenvalue, and in [Unit 12](U12_Constrained_Optimisation.md) it is a price. Here it is only a mixing weight.

</details>

### 3.1 Notation

With $`m`$ equations and $`n`$ unknowns, write $`A\mathbf{x}=\mathbf{b}`$, where $`A\in\mathbb{R}^{m\times n}`$, $`\mathbf{x}\in\mathbb{R}^{n}`$, $`\mathbf{b}\in\mathbb{R}^{m}`$. The **augmented matrix** $`[A\mid\mathbf{b}]`$ is the same thing with the letters left out.

> **Say it:** $`A\mathbf{x}=\mathbf{b}`$ asks one question: which amounts $`\mathbf{x}`$ make the columns of $`A`$ add up to $`\mathbf{b}`$?

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`A\in\mathbb{R}^{m\times n}`$ | a table of real numbers with $`m`$ rows and $`n`$ columns | rows always come first |
| $`A\mathbf{x}`$ | take $`x_1`$ of column 1, $`x_2`$ of column 2, and so on, and add | this one expression replaces all the left-hand sides |
| $`=\mathbf{b}`$ | it must hit this target exactly | all equations have to hold at the same time |

</details>

<details><summary>Story: older than Gauss</summary>

The method is called *Gaussian* elimination, but Carl Friedrich Gauss didn't invent it. It is in the Chinese book *The Nine Chapters on the Mathematical Art*, about two thousand years old, in a chapter called "Rectangular Arrays". Much later Isaac Newton complained that the algebra books he knew had no lesson on solving several equations at once, and he wrote one. Gauss contributed a compact notation in 1810. The people who calculated for a living adopted it, and his name stayed.

So when you write a system as a bare rectangle of numbers, you do something that is far older than the equals sign.

Source: [Gaussian elimination, Wikipedia](https://en.wikipedia.org/wiki/Gaussian_elimination).

</details>

### 3.2 Three moves that never change the answer

1. Swap two rows.
2. Multiply a row by a **non-zero** number.
3. Add a multiple of one row to another.

<details><summary>Why the solutions stay the same (proof)</summary>

If $`\mathbf{x}`$ satisfies the old equations, it satisfies the new ones, because each new row is built from the old rows. And each move can be undone: swap back, divide by the number, subtract the multiple. So any solution of the new system also satisfies the old one. The two solution sets are therefore equal. $`\blacksquare`$

</details>

This also shows why the multiplier must not be zero. Multiplying by 0 turns the row into $`0=0`$. That information is lost and can't be recovered.

### 3.3 Where elimination stops

**Row echelon form (REF):**
- rows of all zeros are at the bottom;
- the first non-zero entry of each row, its **pivot**, is further right than the pivot above it.

**Reduced row echelon form (RREF):** also, every pivot is 1 and is the only non-zero entry in its column.

A matrix has many REFs but exactly **one** RREF. The pivot *positions* are the same in all of them.

> **Books define REF differently.** Some require every pivot to be 1. Others allow any non-zero pivot, as this unit does. Making the pivots 1 satisfies both.

Columns with a pivot are **pivot columns**, and their variables are **basic**. The other variables are **free**: you choose their values.

### 3.4 The test for how many solutions

The **rank** $`r`$ is the number of pivots, which equals the number of non-zero rows in REF.

Suppose $`[A\mid\mathbf{b}]`$ is in REF. Trouble only comes from a row like $`[\,0\;\;0\;\cdots\;0\mid c\,]`$ with $`c\neq0`$, because it says $`0=c`$. Such a row adds a pivot in the last column, so the augmented matrix has one more pivot than $`A`$. That gives:

| Compare | Solutions |
|---|---|
| $`\mathop{\mathrm{rank}}(A)<\mathop{\mathrm{rank}}[A\mid\mathbf{b}]`$ | none |
| $`\mathop{\mathrm{rank}}(A)=\mathop{\mathrm{rank}}[A\mid\mathbf{b}]=n`$ | exactly one |
| $`\mathop{\mathrm{rank}}(A)=\mathop{\mathrm{rank}}[A\mid\mathbf{b}]<n`$ | infinitely many, with $`n-r`$ free variables |

> **Say it:** Compare two counts: how much the equations really say, without and with the right-hand side. If the right-hand side adds something new, it contradicts the rest, and there is no solution.

<details open><summary>Piece by piece</summary>

| Piece | In plain words |
|---|---|
| $`\mathop{\mathrm{rank}}(A)`$ | how many of the left-hand sides are really different |
| $`\mathop{\mathrm{rank}}[A\mid\mathbf{b}]`$ | the same count once the targets are included |
| the first is smaller | the equations agree on the left and disagree on the right: a contradiction |
| both equal $`n`$ | every unknown is pinned down |
| both below $`n`$ | no contradiction, but $`n-r`$ unknowns are left for you to choose |

</details>

Compare the rank with $`n`$, the number of **unknowns**, not with the number of equations.

### 3.5 Why there can never be exactly two solutions

> **Say it:** If two different answers work, then so does every point on the straight line between them. So "exactly two" is impossible: it is none, one or infinitely many.

<details><summary>Why (proof)</summary>

Suppose $`\mathbf{x}\neq\mathbf{y}`$ both solve the system: $`A\mathbf{x}=\mathbf{b}`$ and $`A\mathbf{y}=\mathbf{b}`$. For any $`\lambda`$ between 0 and 1, let $`\mathbf{z}=\lambda\mathbf{x}+(1-\lambda)\mathbf{y}`$, a point on the segment joining them (a **convex combination**). Then

```math
A\mathbf{z}=\lambda A\mathbf{x}+(1-\lambda)A\mathbf{y}=\lambda\mathbf{b}+(1-\lambda)\mathbf{b}=\mathbf{b}.
```

So every point on the segment is a solution too. Two solutions force infinitely many. $`\blacksquare`$

The two weights must add to 1. That is what brings back exactly one $`\mathbf{b}`$.

</details>

### 3.6 The shape of every solution set

Let $`\mathbf{x}_p`$ be any one solution of $`A\mathbf{x}=\mathbf{b}`$ (a **particular solution**). Then

```math
\boxed{\;\text{all solutions}=\{\,\mathbf{x}_p+\mathbf{y}\;:\;A\mathbf{y}=\mathbf{0}\,\}\;}
```

> **Say it:** Find one solution. Every other solution is that one plus a move that changes nothing on the right-hand side.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{x}_p`$ | any one solution, it doesn't matter which | somewhere to start |
| $`A\mathbf{y}=\mathbf{0}`$ | a move that the equations can't notice | adding it keeps every equation true |
| $`\{\ldots:\ldots\}`$ | "the collection of all … such that …" | the colon separates *what* you collect from the *condition* |

</details>

**Adding $`\mathbf{y}`$ keeps you in the set:** $`A(\mathbf{x}_p+\mathbf{y})=\mathbf{b}+\mathbf{0}=\mathbf{b}`$.

**Nothing is missed:** if $`\mathbf{x}`$ is any solution, then $`A(\mathbf{x}-\mathbf{x}_p)=\mathbf{b}-\mathbf{b}=\mathbf{0}`$. So $`\mathbf{x}`$ is $`\mathbf{x}_p`$ plus something that $`A`$ sends to zero. $`\blacksquare`$

In pictures, the solutions of $`A\mathbf{y}=\mathbf{0}`$ form a line or plane through the origin (the **null space**), and $`\mathbf{x}_p`$ slides it away from the origin.

### 3.7 The recipe

1. Write $`[A\mid\mathbf{b}]`$ and reduce it to RREF.
2. If a row says $`0=c`$ with $`c\ne0`$, stop: there is no solution.
3. **Particular solution:** set all free variables to 0 and read off the basic ones.
4. **Null space:** once for each free variable, set it to 1, the other free ones to 0 and the right-hand side to $`\mathbf{0}`$, then solve.
5. General solution = particular + any combination of the null-space vectors.

Some books put $`-1`$ in the free position in step 4. That gives the same vectors with opposite signs, so both are correct.

### 3.8 A free extra: the inverse

If $`A`$ is square with $`n`$ pivots, its RREF is $`I`$. Do the same moves on $`[A\mid I]`$ and you get $`[I\mid A^{-1}]`$. This works because column $`i`$ of the right half is the solution of $`A\mathbf{x}=\mathbf{e}_i`$, which is column $`i`$ of $`A^{-1}`$. For example:

```math
\left[\begin{array}{rr|rr}2&1&1&0\\5&3&0&1\end{array}\right]\;\longrightarrow\;\left[\begin{array}{rr|rr}1&0&3&-1\\0&1&-5&2\end{array}\right]
```

To solve one system, don't compute $`A^{-1}`$. Eliminating on $`[A\mid\mathbf{b}]`$ is less work and loses less accuracy.

## 4. Worked example

For which $`a`$ can this be solved, and what are all the solutions?

```math
\left[\begin{array}{rrrrr|r}1&2&1&0&2&3\\2&4&1&1&7&3\\1&2&2&1&3&4\\3&6&2&1&9&a\end{array}\right]
```

**Step 1.** Clear column 1 with $`R_2-2R_1`$, $`R_3-R_1`$ and $`R_4-3R_1`$:

```math
\left[\begin{array}{rrrrr|r}1&2&1&0&2&3\\0&0&-1&1&3&-3\\0&0&1&1&1&1\\0&0&-1&1&3&a-9\end{array}\right]
```

Column 2 has no pivot: below row 1 it is all zeros. So $`x_2`$ will be free.

**Step 2.** $`R_3+R_2`$ and $`R_4-R_2`$. Then $`-R_2`$ and $`\tfrac12R_3`$:

```math
\left[\begin{array}{rrrrr|r}1&2&1&0&2&3\\0&0&1&-1&-3&3\\0&0&0&1&2&-1\\0&0&0&0&0&a-6\end{array}\right]\qquad\text{(REF)}
```

**Step 3: can it be solved?** The last row says $`0=a-6`$. If $`a\neq6`$ the ranks are 3 and 4, so there is no solution. Take $`a=6`$: both ranks are 3 and $`n=5`$, so there are $`5-3=2`$ free variables, $`x_2`$ and $`x_5`$.

**Step 4.** Clear above the pivots: $`R_2+R_3`$, then $`R_1-R_2`$:

```math
\left[\begin{array}{rrrrr|r}1&2&0&0&3&1\\0&0&1&0&-1&2\\0&0&0&1&2&-1\end{array}\right]\qquad\text{(RREF)}
```

**Step 5.** Read off:
- $`x_2=x_5=0`$ gives $`\mathbf{x}_p=(1,0,2,-1,0)`$.
- $`x_2=1,\;x_5=0`$, right side $`\mathbf{0}`$, gives $`(-2,1,0,0,0)`$.
- $`x_2=0,\;x_5=1`$, right side $`\mathbf{0}`$, gives $`(-3,0,1,-2,1)`$.

```math
\mathbf{x}=\begin{bmatrix}1\\0\\2\\-1\\0\end{bmatrix}+s\begin{bmatrix}-2\\1\\0\\0\\0\end{bmatrix}+t\begin{bmatrix}-3\\0\\1\\-2\\1\end{bmatrix},\qquad s,t\in\mathbb{R}
```

**Always check:** put $`\mathbf{x}_p`$ into an original equation. The second gives $`2(1)+0+1(2)+1(-1)+0=3`$ ✓

<details><summary>The same thing in NumPy</summary>

```python
import numpy as np

A = np.array([[1, 2, 1, 0, 2],
              [2, 4, 1, 1, 7],
              [1, 2, 2, 1, 3],
              [3, 6, 2, 1, 9]], float)
rank = np.linalg.matrix_rank

for a in (6, 0):
    b = np.array([3, 3, 4, a], float)
    print(a, rank(A), rank(np.column_stack([A, b])))   # 6 3 3   then   0 3 4

xp = np.array([1, 0, 2, -1, 0])
N  = np.array([[-2, 1, 0, 0, 0], [-3, 0, 1, -2, 1]]).T
print(A @ xp)                # [3. 3. 4. 6.]
print(np.allclose(A @ N, 0)) # True
```

</details>

`np.linalg.solve(A, b)` only works for a square $`A`$ of full rank. For anything else, check the ranks first.

## 5. Scenarios

### Physics: currents in a circuit

Two batteries and three resistors form two loops. Current $`I_1`$ flows through 2 Ω and splits into $`I_2`$ (through 4 Ω) and $`I_3`$ (through 3 Ω). Kirchhoff's rules give one equation for the junction and one for each loop:

```math
I_1-I_2-I_3=0,\qquad2I_1+4I_2=10,\qquad-4I_2+3I_3=2
```

```math
\left[\begin{array}{rrr|r}1&-1&-1&0\\2&4&0&10\\0&-4&3&2\end{array}\right]\;\longrightarrow\;I_1=3\text{ A},\quad I_2=1\text{ A},\quad I_3=2\text{ A}
```

Three pivots, three unknowns, one answer. That is what you expect from a real circuit: the currents aren't a matter of choice.

**Now count the equations.** The second junction gives $`I_2+I_3-I_1=0`$. That is the first equation times $`-1`$, so it adds no pivot. This is why textbooks tell you to skip one junction: it isn't wrong, it is *redundant*. Rank makes "redundant" precise.

### AI/ML: fitting a line

Fit $`y=wx+b`$ to three points. Each point is one equation in the two unknowns $`w`$ and $`b`$.

| Data | Ranks of $`A`$ and $`[A\mid\mathbf{y}]`$ | What happens |
|---|---|---|
| $`(0,1),(1,3),(2,5)`$ | 2 and 2 | exactly one line: $`y=2x+1`$ |
| $`(0,1),(1,3),(2,6)`$ | 2 and 3 | no line passes through all three |

Real data has noise, so it is nearly always the second case. Then you stop asking for a solution and ask for the **least error** instead. For the second data set that gives $`y=2.5x+0.83`$ ([Unit 4](U04_Norms_Orthogonality.md) shows how).

**The opposite case matters more today.** A large network has more weights than data points. With 2 points and the 3 weights of $`y=ax^2+wx+b`$, there is a free variable and infinitely many perfect fits. All of them have zero training error, and most are useless on new data. So for large models the question is not *whether* a perfect fit exists, but *which one* the training picks.

### Where this comes back

- **Independence, basis and rank** ([Unit 3](U03_Vector_Spaces_Rank.md)) are this same elimination with new names.
- **Eigenvectors** ([Unit 5](U05_Eigenvalues.md)) are null-space vectors of $`A-\lambda I`$.
- **Kalman filters** in robotics contain $`S^{-1}`$. Good code solves a linear system there instead of forming the inverse.

## 6. Mistakes to avoid

1. **Proving a general claim with one example.** A correct $`3\times3`$ calculation says nothing about $`n\times n`$. Use a general entry $`c_{ij}`$ (problem 9).
2. **Using an inverse that nobody promised you.** Before you write $`B^{-1}`$, ask why it exists.
3. Comparing the rank with the number of equations instead of the number of unknowns.
4. Saying "4 equations, 3 unknowns, so no solution". The data-centre example has exactly that shape and has a solution.
5. Forgetting to apply a row move to the right-hand side as well.
6. Doing two row moves at once when each uses the other's old row.
7. Dividing by a letter such as $`k-5`$ without treating $`k=5`$ separately.

## 7. Formula card

| | |
|---|---|
| Allowed moves | swap; multiply by $`k\ne0`$; add a multiple of another row |
| Rank $`r`$ | number of pivots = non-zero rows in REF |
| No solution | $`\mathop{\mathrm{rank}}(A)<\mathop{\mathrm{rank}}[A\mid\mathbf{b}]`$ |
| One solution | both ranks equal $`n`$ |
| Infinitely many | ranks equal and less than $`n`$ |
| Free variables | $`n-r`$ |
| All solutions | $`\mathbf{x}_p+\text{null space of }A`$ |
| Never exactly two | $`\lambda\mathbf{x}+(1-\lambda)\mathbf{y}`$ is also a solution |
| Inverse | $`[A\mid I]\to[I\mid A^{-1}]`$, only with $`n`$ pivots |
| Cost of elimination | about $`n^3/3`$ multiplications for $`n\times n`$ |

**Blank-page test.** Without looking, write: the three moves and why they are safe; the rank table; the "never two" proof; the five-step recipe.

## 8. Practice

Work on paper, then open the [solutions](U01_Linear_Systems_Solutions.md).

### Easy
Say how many solutions each system has, and find them all.

1. $`x+y+z=4,\quad 2x+3y+z=9,\quad x-y+2z=1`$
2. $`x+y+z=3,\quad 2x+2y+2z=6,\quad x-2y+z=0`$
3. $`x-3y+2z=4,\quad 2x-6y+4z=8,\quad -x+3y-2z=-4`$

### Medium
4. For which $`k`$ and $`c`$ does this system have no solution, one, or infinitely many? Solve the infinite case.
   ```math
   x+y+z=2,\qquad x+2y+3z=5,\qquad x+3y+kz=c
   ```
5. Find the null space and its dimension for each matrix.
   ```math
   \text{(a)}\;\begin{bmatrix}1&1&2\\1&3&-4\end{bmatrix}\qquad\text{(b)}\;\begin{bmatrix}1&-2&4\\2&-4&8\\-3&6&-12\end{bmatrix}
   ```
6. An $`n\times n`$ matrix has full rank and is already in REF. Count the multiplications, divisions and subtractions needed to reach RREF. Which part of elimination is the expensive one?

### Challenge
7. $`A=[C_1\;C_2\;C_3\;C_4]`$ has columns in $`\mathbb{R}^4`$ and rank 2, with $`C_3=2C_1-C_2`$ and $`C_4=C_1+C_2`$. One solution of $`A\mathbf{x}=\mathbf{b}`$ is $`(3,1,0,0)`$. (i) Find the general solution. (ii) Find $`\mathbf{b}`$ if $`A`$ is its own RREF.
8. **Pruning (AI).** A large weight matrix is pruned until exactly three non-zero entries are left. What ranks are possible? Describe where the entries must sit for each rank.
9. **Causal masks (AI).** In a language model, position $`i`$ may only use positions $`j\le i`$. So each layer's mixing matrix is lower triangular. (a) Show that two such layers in a row are still causal: if $`A`$ and $`B`$ are lower triangular, so is $`AB`$. (b) Prove or disprove: if $`A`$ and $`AB`$ are lower triangular, then $`B`$ is too.
10. **Heat in a rod (physics).** A metal rod is held at 0° at the left end and 100° at the right end. Three points in between have temperatures $`T_1,T_2,T_3`$. When nothing changes any more, each is the average of its two neighbours. (a) Write the system and solve it. (b) Now insulate both ends, so that $`T_1=T_2`$ and $`T_3=T_2`$ replace the first and last equations. How many solutions are there, and what does that mean?

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 2.1 to 2.3 (systems of equations, matrices, solving).
- **Strang, *Introduction to Linear Algebra*:** the chapters on elimination and on the complete solution of $`A\mathbf{x}=\mathbf{b}`$. The best source for the row and column pictures.
- **Kreyszig, *Advanced Engineering Mathematics*:** Gauss elimination, with circuit examples.
- **Hoffman & Kunze, *Linear Algebra*:** a rigorous treatment of row equivalence.
