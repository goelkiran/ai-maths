# Unit 3: Vector spaces, basis and rank

**You need first:** [Unit 1](U01_Linear_Systems.md) (RREF, pivots, null space). [Unit 2](U02_Matrices_Determinants.md) helps, but only for one link.
**After this unit you can:** test whether a set is a subspace, throw out redundant vectors, and read four facts about a matrix from one elimination.
**Time:** about 2½ hours with the practice.

## 1. Why this exists

A screen has only three kinds of light: red, green and blue. From those it makes every colour you see.

Suppose someone adds a fourth lamp, a yellow one. On a screen, yellow is just red and green together. So the new lamp adds cost, but no new colour.

This unit turns that into maths:
- **Span:** everything you can make.
- **Independent:** no lamp can be replaced by a mix of the others.
- **Basis:** an independent set that makes everything, so nothing is missing and nothing is wasted.
- **Dimension:** how many lamps a basis needs.

In machine learning the lamps are features. A feature that is a mix of others is the yellow lamp.

## 2. The idea, with arrows

![Left: two arrows in different directions reach any point. Right: two arrows on the same line reach only that line](../figures/U03.svg)

*Two arrows reach the whole plane only if they point along different lines.*

With $`(1,0)`$ and $`(0,1)`$ you can reach every point of the plane. Adding $`(2,3)`$ as a third arrow gives you nothing new, because $`(2,3)=2(1,0)+3(0,1)`$. On the right, the orange arrow is just three times the blue one, so two arrows do the work of one.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`V,\;W`$ | "V, W" | a vector space, and a smaller one inside it | **v**ector space, and the next letter |
| $`\mathbf{0}`$ | "the zero vector" | the arrow that goes nowhere | bold, because it is a list of zeros |
| $`\mathbf{v}_1,\dots,\mathbf{v}_k`$ | "v one to v k" | some vectors | **v**ector |
| $`c_1,\dots,c_k`$ | "c one to c k" | how much you take of each | **c**oefficient |
| $`\mathbf{b}_i`$ | "b i" | the vectors of a basis | **b**asis |
| $`\lambda,\;\mu,\;\psi`$ | "lambda, mu, psi" | ordinary numbers that multiply vectors | Greek letters keep them apart from the vectors |
| $`\dim V`$ | "the dimension of V" | how many vectors a basis needs | **dim**ension |
| $`r`$ | "the rank" | how many independent directions come out of a matrix | **r**ank |
| $`\in`$ | "is in" | is a member of | a form of the Greek letter epsilon |

**Watch out:** in the physics scenario $`T`$, $`L`$, $`g`$ and $`m`$ are a time, a length, gravity and a mass, not matrices.

</details>

### 3.1 Vector space

A **vector space** is a set where you can add any two members and multiply any member by a number, and the result always stays in the set. The usual rules of arithmetic must also hold: order and grouping don't matter in addition, there is a zero, everything has a negative, and $`\lambda(\mathbf{x}+\mathbf{y})=\lambda\mathbf{x}+\lambda\mathbf{y}`$, $`(\lambda+\mu)\mathbf{x}=\lambda\mathbf{x}+\mu\mathbf{x}`$, $`\lambda(\mu\mathbf{x})=(\lambda\mu)\mathbf{x}`$, $`1\mathbf{x}=\mathbf{x}`$.

"Vector" doesn't have to mean a column of numbers. All $`m\times n`$ matrices form a vector space too.

> **Say it:** A vector space is a world you can't leave by adding and stretching.

<details><summary>Story: the word vector, and some graffiti on a bridge</summary>

*Vector* is Latin for "carrier": it carries you from one point to another. William Rowan Hamilton gave the word its mathematical meaning. For years he had tried to multiply triples of numbers. On a walk along a canal in Dublin in 1843 he saw that it needs four numbers and not three, and he cut the formula into the stone of Brougham Bridge with his pocket knife. He called such a number a *quaternion*, and its three-dimensional part the *vector*.

The carving has faded, but people still walk there every year. And quaternions are still at work: computer graphics and spacecraft use them to describe rotations.

Sources: [Quaternion](https://en.wikipedia.org/wiki/Quaternion) and [Euclidean vector](https://en.wikipedia.org/wiki/Euclidean_vector), Wikipedia.

</details>

> **Groups, in one line.** A set with one operation is a *group* if it is closed, grouping doesn't matter, there is an identity and everything has an inverse. If order doesn't matter either, it is *Abelian*. The integers with $`+`$ are an Abelian group; $`\{0,1,2,\dots\}`$ with $`+`$ isn't, because 3 has no negative there.

### 3.2 Subspace: a two-line test

> **Say it:** A subspace is a flat piece through the origin: a line, a plane, or one of their higher-dimensional relatives. Mix any two of its members, and you are still on it.

A subset $`W`$ of a vector space is a **subspace** if:

1. $`\mathbf{0}\in W`$, and
2. for all $`\mathbf{x},\mathbf{y}\in W`$ and numbers $`\lambda,\mu`$: $`\;\lambda\mathbf{x}+\mu\mathbf{y}\in W`$.

Check line 1 first. It takes five seconds and settles many questions.

| Set | Subspace? | Reason |
|---|---|---|
| The $`y`$-axis in $`\mathbb{R}^2`$ | yes | passes both lines |
| The line $`x=1`$ | no | $`(0,0)`$ is not on it |
| The square $`-1\le x,y\le1`$ | no | contains $`\mathbf{0}`$, but $`7(\tfrac12,\tfrac12)`$ is outside |
| Solutions of $`A\mathbf{x}=\mathbf{0}`$ | yes | $`A(\lambda\mathbf{x}+\mu\mathbf{y})=\lambda\mathbf{0}+\mu\mathbf{0}=\mathbf{0}`$ |
| Solutions of $`A\mathbf{x}=\mathbf{b}`$, $`\mathbf{b}\ne\mathbf{0}`$ | no | $`A\mathbf{0}=\mathbf{0}\neq\mathbf{b}`$ |

### 3.3 Span and independence

A **linear combination** of $`\mathbf{v}_1,\dots,\mathbf{v}_k`$ is $`c_1\mathbf{v}_1+\dots+c_k\mathbf{v}_k`$. The set of all of them is the **span**, and it is always a subspace.

The vectors are **linearly independent** if

```math
c_1\mathbf{v}_1+\dots+c_k\mathbf{v}_k=\mathbf{0}\quad\text{only when}\quad c_1=\dots=c_k=0.
```

> **Say it:** The vectors are independent if the only way to get back to the origin is not to move at all. No vector can cancel the others.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`c_1\mathbf{v}_1+\dots+c_k\mathbf{v}_k`$ | walk some distance along each vector, one after the other | any mix of them looks like this |
| $`=\mathbf{0}`$ | you end where you began | a round trip |
| only when all $`c_j=0`$ | the only round trip is not to leave | otherwise one of the walks could be replaced by the others |

</details>

Otherwise they are **dependent**.

**Dependent means one is a mix of the others.** If some $`c_j\neq0`$, divide by it: $`\mathbf{v}_j=-\sum_{i\ne j}\frac{c_i}{c_j}\mathbf{v}_i`$. Going the other way, if $`\mathbf{v}_j`$ is a mix of the others, move it across and you have a combination equal to $`\mathbf{0}`$ in which $`\mathbf{v}_j`$ has coefficient $`-1`$. $`\blacksquare`$

It says *some* vector is redundant, not *every* vector. In $`\{(1,0),(2,0),(0,1)\}`$, the vector $`(0,1)`$ is not a mix of the other two, yet the set is dependent.

Two quick results:
- Any set containing $`\mathbf{0}`$ is dependent. (Give $`\mathbf{0}`$ the coefficient 1.)
- More than $`n`$ vectors in $`\mathbb{R}^n`$ are always dependent. (At most $`n`$ pivots, so some column has none.)

### 3.4 The test

Put the vectors in as **columns** of $`A`$ and reduce.

- Every column has a pivot: **independent**.
- Some column has no pivot: **dependent**, and that column is a mix of the pivot columns to its left.

**Why.** $`c_1\mathbf{v}_1+\dots+c_k\mathbf{v}_k`$ is exactly $`A\mathbf{c}`$. So independence says $`A\mathbf{c}=\mathbf{0}`$ has only $`\mathbf{c}=\mathbf{0}`$, which by Unit 1 means no free variables. $`\blacksquare`$

**Why the mix can be read off.** Row moves never change the solutions of $`A\mathbf{c}=\mathbf{0}`$. So any relation between the columns of the RREF also holds between the original columns. For a square matrix you can use $`\det A\neq0`$ instead.

### 3.5 Basis and dimension

> **Say it:** A basis is a complete set of directions without a spare. Complete: you can reach everything. No spare: each place has exactly one address.

A **basis** of $`V`$ is an independent set that spans $`V`$. These say the same thing:
- it is a *smallest* spanning set: remove one vector and something can't be reached;
- it is a *largest* independent set: add one vector and it becomes dependent;
- every $`\mathbf{v}\in V`$ is a mix of the basis vectors **in exactly one way**.

**Why only one way.** If $`\mathbf{v}=\sum\lambda_i\mathbf{b}_i=\sum\psi_i\mathbf{b}_i`$, subtract: $`\sum(\lambda_i-\psi_i)\mathbf{b}_i=\mathbf{0}`$. Independence forces $`\lambda_i=\psi_i`$ for every $`i`$. $`\blacksquare`$

A space has many bases, but they all have the **same number** of vectors. That number is the **dimension**.

<details><summary>Why two bases have the same size (proof)</summary>

**Why the same number.** Let $`\mathbf{b}_1,\dots,\mathbf{b}_k`$ be a basis and take $`m>k`$ vectors. Each is a mix of the $`\mathbf{b}`$'s, so its coordinates form a column of $`k`$ numbers. That gives a $`k\times m`$ matrix with more columns than rows, so some column has no pivot and the $`m`$ vectors are dependent. So no independent set is bigger than $`k`$. Two bases can therefore never differ in size. $`\blacksquare`$

</details>

Dimension is **not** the number of entries. The span of $`(0,1)`$ consists of vectors with two entries, but its dimension is 1.

### 3.6 One elimination, four answers

Let $`A`$ be $`m\times n`$ with rank $`r`$. Reduce it once:

| Space | What it is | Basis | Dimension |
|---|---|---|---|
| Column space | all $`A\mathbf{x}`$ | pivot columns **of the original $`A`$** | $`r`$ |
| Row space | span of the rows | non-zero rows of the RREF | $`r`$ |
| Null space | all $`\mathbf{x}`$ with $`A\mathbf{x}=\mathbf{0}`$ | one vector per free variable | $`n-r`$ |

The fourth answer is the rank itself. Two facts follow straight away:

```math
\boxed{\;\mathop{\mathrm{rank}}(A)=\mathop{\mathrm{rank}}(A^T)\;}\qquad\boxed{\;\mathop{\mathrm{rank}}(A)+\dim(\text{null space})=n\;}
```

> **Say it:** Left: a table has as many independent rows as independent columns, even if it is very wide or very tall. Right: every input direction has one of two fates. It survives, or it is crushed to zero. The two counts add up to all directions.

<details open><summary>Piece by piece</summary>

| Piece | In plain words |
|---|---|
| $`\mathop{\mathrm{rank}}(A)`$ | directions that survive |
| $`\dim(\text{null space})`$ | directions that $`A`$ sends to zero |
| $`n`$ | all input directions: the number of columns |

</details>

<details><summary>Why (proof)</summary>

**Why.** Every pivot sits in one row and one column, so both counts give $`r`$. And every column is either a pivot column ($`r`$ of them) or a free one ($`n-r`$). $`\blacksquare`$

</details>

The second is the **rank–nullity theorem**. In words: inputs = what survives + what is lost.

**Why original columns?** Row moves change the column space. They keep the *relations* between columns, so the RREF tells you *which* columns to take, but you must take them from $`A`$. The row space is different: row moves only mix rows, so it doesn't change, and you can use the RREF rows directly.

### 3.7 Mixing independent vectors

Start with independent $`\mathbf{b}_1,\dots,\mathbf{b}_k`$ and make new vectors $`\mathbf{x}_j=B\boldsymbol\lambda_j`$. Are the $`\mathbf{x}_j`$ independent? **Exactly when the coordinate columns $`\boldsymbol\lambda_j`$ are.** The $`\mathbf{b}`$'s drop out, because $`\sum\psi_j\mathbf{x}_j=B\left(\sum\psi_j\boldsymbol\lambda_j\right)=\mathbf{0}`$ forces $`\sum\psi_j\boldsymbol\lambda_j=\mathbf{0}`$.

Starting from independent vectors does not guarantee independent results.

## 4. Worked example

Find a basis of the space $`U`$ spanned by

```math
\mathbf{x}_1=\begin{bmatrix}1\\0\\2\\-1\\1\end{bmatrix},\;\mathbf{x}_2=\begin{bmatrix}2\\1\\3\\0\\1\end{bmatrix},\;\mathbf{x}_3=\begin{bmatrix}1\\-1\\3\\-3\\2\end{bmatrix},\;\mathbf{x}_4=\begin{bmatrix}0\\1\\1\\1\\0\end{bmatrix}.
```

**Step 1.** Put them in as columns. $`R_3-2R_1`$, $`R_4+R_1`$, $`R_5-R_1`$:

```math
\begin{bmatrix}1&2&1&0\\0&1&-1&1\\2&3&3&1\\-1&0&-3&1\\1&1&2&0\end{bmatrix}\to\begin{bmatrix}1&2&1&0\\0&1&-1&1\\0&-1&1&1\\0&2&-2&1\\0&-1&1&0\end{bmatrix}
```

**Step 2.** $`R_3+R_2`$, $`R_4-2R_2`$, $`R_5+R_2`$. Then use the third row to clear the rest of column 4:

```math
\begin{bmatrix}1&2&1&0\\0&1&-1&1\\0&0&0&2\\0&0&0&-1\\0&0&0&1\end{bmatrix}\to\text{RREF}\begin{bmatrix}1&0&3&0\\0&1&-1&0\\0&0&0&1\\0&0&0&0\\0&0&0&0\end{bmatrix}
```

**Step 3: read off everything.**
- Pivots are in columns 1, 2, 4. The four vectors are **dependent**.
- **Basis of $`U`$:** $`\{\mathbf{x}_1,\mathbf{x}_2,\mathbf{x}_4\}`$, the original vectors. $`\dim U=3`$.
- **The redundant one:** column 3 of the RREF is 3 times column 1 minus column 2, so $`\mathbf{x}_3=3\mathbf{x}_1-\mathbf{x}_2`$.
- **Null space:** $`\{t(-3,1,1,0)\}`$, dimension $`4-3=1`$ ✓

**Always check** the relation on the original numbers: $`3(1)-2=1`$, $`\;3(0)-1=-1`$, $`\;3(2)-3=3`$, $`\;3(-1)-0=-3`$, $`\;3(1)-1=2`$ ✓

<details><summary>The same thing in NumPy</summary>

```python
import numpy as np

x1, x2 = [1, 0, 2, -1, 1], [2, 1, 3, 0, 1]
x3, x4 = [1, -1, 3, -3, 2], [0, 1, 1, 1, 0]
rank = np.linalg.matrix_rank

A = np.column_stack([x1, x2, x3, x4])
print(rank(A), rank(A.T))                        # 3 3
print(rank(np.column_stack([x1, x2, x4])))       # 3   so these three are a basis
c, *_ = np.linalg.lstsq(np.column_stack([x1, x2]), np.array(x3), rcond=None)
print(np.round(c, 6).tolist())                   # [3.0, -1.0]
```

</details>

## 5. Scenarios

### Physics: which formulas are even possible?

How can the swing time $`T`$ of a pendulum depend on its length $`L`$, on gravity $`g`$ and on its mass $`m`$? Look for a combination $`T^aL^bg^cm^d`$ without units. Write the powers of kilogram, metre and second for each quantity as a column:

```math
\begin{array}{c|cccc}&T&L&g&m\\\hline\text{kg}&0&0&0&1\\\text{m}&0&1&1&0\\\text{s}&1&0&-2&0\end{array}
```

"Without units" means that this matrix times $`(a,b,c,d)`$ is $`\mathbf{0}`$. So you want its **null space**. The rank is 3 and there are 4 columns, so the dimension is $`4-3=1`$: there is only *one* such combination, up to powers.

```math
(a,b,c,d)=(2,-1,1,0)\quad\Longrightarrow\quad\frac{T^2g}{L}=\text{constant}\quad\Longrightarrow\quad T=C\sqrt{\frac Lg}
```

The power of $`m`$ is 0. So the mass can't matter, and you found that without solving any equation of motion. Experiments or calculus give the constant: $`C=2\pi`$ for small swings.

<details><summary>Story: reading a secret from a photograph</summary>

After the first nuclear test in 1945, the energy of the explosion was a secret. Later, photographs of the fireball were released, with the time and the scale on them. The British physicist Geoffrey Taylor asked the question of this section: how can the radius $`R`$ depend on the energy $`E`$, the time $`t`$ and the density $`\rho`$ of the air? Only one combination has no units left over, $`\tfrac{R^5\rho}{Et^2}`$. So a photograph is enough to work out the energy. His published result was about 22 kilotonnes of TNT.

Behind it is a null space with a single dimension, just as for the pendulum.

Source: [Nuclear weapon yield, Wikipedia](https://en.wikipedia.org/wiki/Nuclear_weapon_yield).

</details>

### AI/ML: LoRA, or fine-tuning with a thin matrix

A layer of a language model has a weight matrix $`W`$ of size $`4096\times4096`$, almost 16.8 million numbers. To fine-tune it, you would have to store a change $`\Delta W`$ of the same size. LoRA (*low-rank adaptation*) stores a product instead:

```math
\underbrace{\Delta W}_{4096\times4096}=\underbrace{B}_{4096\times8}\;\underbrace{A}_{8\times4096}
```

- **Numbers to train:** $`2\cdot4096\cdot8=65\,536`$. That is 256 times fewer.
- **Price:** every column of $`BA`$ is a mix of the 8 columns of $`B`$, so $`\mathop{\mathrm{rank}}(\Delta W)\le8`$. The change can push outputs only within an 8-dimensional space.
- **Why it works anyway:** adapting a trained model to one task seems to need only a few directions.

### AI/ML: redundant features

A table has height in centimetres, height in inches and weight. One column is a multiple of another, so the rank is 2, not 3. A linear model on this table has infinitely many equally good weight vectors: you can move weight from one height column to the other without changing a single prediction. The predictions are fine, but *reading meaning into the weights* is not.

### Where this comes back

- **PCA** ([Unit 13](U13_PCA.md)) finds the $`k`$-dimensional subspace that keeps the most variance.
- **The SVD** ([Unit 6](U06_SVD.md)) gives a neat basis for the row, column and null spaces all at once.
- **Autoencoders:** with linear layers and a bottleneck of width $`k`$, every output lies in a space of dimension at most $`k`$.

## 6. Mistakes to avoid

1. Giving the pivot columns of the **RREF** as the basis of the column space. Take them from $`A`$.
2. "Three independent vectors in $`\mathbb{R}^4`$, so they are a basis of $`\mathbb{R}^4`$." You need four. They are a basis of their own span only.
3. Checking closure with one example. One example can only *disprove* it. To prove it you need general $`\mathbf{x},\mathbf{y},\lambda,\mu`$.
4. Forgetting to check that $`\mathbf{0}`$ is in the set.
5. Testing vectors in pairs. $`(1,0),(0,1),(1,1)`$ are fine two at a time but dependent together.
6. Mixing up rows and columns. For the rank it makes no difference. To find *which* vectors to keep, the vectors must be the columns.
7. Saying that dependent means "every vector is a mix of the others". It only promises that *some* vector is.

## 7. Formula card

| | |
|---|---|
| Subspace test | $`\mathbf{0}\in W`$, and $`\lambda\mathbf{x}+\mu\mathbf{y}\in W`$ |
| Independent | $`A\mathbf{c}=\mathbf{0}`$ only for $`\mathbf{c}=\mathbf{0}`$; a pivot in every column |
| Basis | independent **and** spans; coordinates are unique |
| Dimension | number of vectors in any basis |
| Column space basis | pivot columns of the **original** $`A`$ |
| Row space basis | non-zero rows of the RREF |
| Null space basis | one vector per free variable |
| Rank–nullity | $`r+\dim(\text{null space})=n`$ (columns) |
| Row rank = column rank | $`\mathop{\mathrm{rank}}(A)=\mathop{\mathrm{rank}}(A^T)\le\min(m,n)`$ |
| Too many vectors | more than $`n`$ in $`\mathbb{R}^n`$: always dependent |

**Blank-page test.** Without looking, write: the subspace test; the definition of independence and why it means "no free variables"; why coordinates are unique; the table of three spaces; rank–nullity and why it is true.

## 8. Practice

Work on paper, then open the [solutions](U03_Vector_Spaces_Rank_Solutions.md).

### Easy
1. Independent or dependent? If dependent, give the relation. $`\mathbf{v}_1=(1,2,1),\;\mathbf{v}_2=(3,1,-2),\;\mathbf{v}_3=(5,5,0)`$
2. The same question for $`\mathbf{u}_1=(1,0,2,-1),\;\mathbf{u}_2=(0,1,1,3),\;\mathbf{u}_3=(1,1,0,1)`$.
3. Which of these are subspaces of $`\mathbb{R}^3`$? For each one that is, give a basis and the dimension. (a) all $`(a,b,c)`$ with $`c=2a-b`$; (b) all $`(a,b,c)`$ with $`a+b=c+2`$; (c) all $`(a,b,c)`$ with $`a^2=b^2`$.

### Medium
4. Find the dimension of the space spanned by $`(1,0,1,2,1)`$, $`(2,1,0,3,1)`$, $`(0,1,-2,-1,-1)`$, $`(1,1,1,1,0)`$.
5. $`\mathbf{b}_1,\mathbf{b}_2,\mathbf{b}_3`$ are independent. (a) Are $`\mathbf{b}_1+\mathbf{b}_2,\;\mathbf{b}_2+\mathbf{b}_3,\;\mathbf{b}_3+\mathbf{b}_1`$ independent? (b) Are $`\mathbf{b}_1-\mathbf{b}_2,\;\mathbf{b}_2-\mathbf{b}_3,\;\mathbf{b}_3-\mathbf{b}_1`$?
6. Find a basis for the column space, row space and null space of this matrix, and check rank–nullity.
   ```math
   A=\begin{bmatrix}1&2&0&1\\2&4&1&1\\3&6&1&2\end{bmatrix}
   ```

### Challenge
7. Let $`M`$ be the set of symmetric $`2\times2`$ matrices whose trace (sum of the diagonal) is 0. (i) Prove that $`M`$ is a subspace of all $`2\times2`$ matrices. (ii) Find a basis and the dimension. (iii) Are $`\begin{bmatrix}1&0\\0&-1\end{bmatrix},\begin{bmatrix}0&1\\1&0\end{bmatrix},\begin{bmatrix}2&-3\\-3&-2\end{bmatrix}`$ independent?
8. You only know that $`p`$, $`q`$ and $`s`$ are not zero. The stars are unknown.
   ```math
   \begin{bmatrix}0&p&*&*&*\\0&0&q&*&*\\0&0&0&0&s\end{bmatrix}\mathbf{x}=\mathbf{b}
   ```
   (a) For which $`\mathbf{b}`$ is there a solution? (b) What is the dimension of the null space? (c) Which variables are free?
9. **LoRA (AI).** (a) Show that the sum of two LoRA updates of rank at most 4 has rank at most 8. (b) Can *every* $`512\times512`$ matrix of rank 4 be written as $`BA`$ with $`B`$ of size $`512\times4`$ and $`A`$ of size $`4\times512`$?
10. **Air resistance (physics).** The drag force $`F`$ on a car may depend on the air density $`\rho`$ (kg/m³), the speed $`v`$ (m/s) and the front area $`S`$ (m²). Use a null space to find the formula, up to a constant. By what factor does the force grow when the speed doubles?

## 9. Read more

- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** sections 2.4 to 2.6 (vector spaces, independence, basis and rank).
- **Strang, *Introduction to Linear Algebra*:** the chapter on vector spaces and the four fundamental subspaces.
- **Hoffman & Kunze, *Linear Algebra*:** vector spaces, bases and coordinates, with full proofs.
- **Hu et al. (2021), "LoRA: Low-Rank Adaptation of Large Language Models".**
