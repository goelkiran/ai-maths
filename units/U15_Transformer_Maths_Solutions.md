# Unit 15 solutions: The maths of a transformer

Back to the [unit](U15_Transformer_Maths.md). Try each problem on paper first. If you get stuck, read only the first line of the solution, then go back.

## Easy

### Problem 1
**Start:** $`d_k=\tfrac{512}8=64`$.

| Object | Shape |
|---|---|
| $`X`$ | $`10\times512`$ |
| $`Q`$ for one head | $`10\times64`$ |
| $`QK^T`$ for one head | $`(10\times64)(64\times10)=10\times10`$ |
| Output of one head | $`(10\times10)(10\times64)=10\times64`$ |
| Output of the layer | 8 heads side by side: $`10\times512`$, then $`\times W_O`$: $`10\times512`$ |

The table of scores depends on $`n`$ only, not on $`d`$.

### Problem 2
**Start:** the second word may look at words 1 and 2 only.

The scores become $`(1,2,-\infty)`$, with the exponentials $`e,\;e^2,\;0`$:

```math
\mathbf{w}=\left(\frac1{1+e},\;\frac e{1+e},\;0\right)\approx\mathbf{(0.269,\;0.731,\;0)}
```

With 0 instead of $`-\infty`$, the exponentials would be $`2.718,\;7.389,\;1`$, and the hidden word would get $`\tfrac1{11.107}\approx0.09`$ of the attention. The model could peek at the answer: brilliant in training, useless afterwards.

### Problem 3
**Start:** mean 5, variance $`\tfrac{9+1+1+9}4=5`$.

```math
\mathop{\mathrm{LN}}(\mathbf{x})=\tfrac1{\sqrt5}(-3,-1,1,3)\approx(-1.342,\,-0.447,\,0.447,\,1.342)
```

$`10\mathbf{x}+3`$ has the mean 53 and the standard deviation $`10\sqrt5`$, and gives **exactly the same result**. Layer normalisation ignores shifts and positive scaling. Only the pattern counts.

## Medium

### Problem 4
**Start:** count one layer, then multiply by 12.

| Part of one layer | Weights |
|---|---|
| $`W_Q,W_K,W_V,W_O`$ | $`4d^2`$ |
| their biases | $`4d`$ |
| $`W_1`$, $`W_2`$ ($`d\to4d\to d`$) | $`8d^2`$ |
| their biases | $`4d+d=5d`$ |
| two normalisations | $`4d`$ |
| **Sum** | $`12d^2+13d`$ |

With $`d=768`$: $`7\,077\,888+9984=7\,087\,872`$. Twelve layers: $`85\,054\,464`$.

Add $`50\,257\cdot768=38\,597\,376`$, $`1024\cdot768=786\,432`$ and the last normalisation, $`2\cdot768=1536`$:

```math
\mathbf{124\,439\,808}
```

The output matrix costs nothing, because it is shared.

### Problem 5
**Start:** shuffling the rows of $`X`$ means multiplying by a permutation matrix: $`X'=PX`$, with $`P^TP=I`$.

Then $`Q'=PQ`$, $`K'=PK`$, $`V'=PV`$, and the scores are

```math
Q'K'^T=PQK^TP^T
```

The table has its rows and columns shuffled in the same way. The softmax works along each row, and a shuffled row has the same sum. So $`W'=PWP^T`$, and

```math
W'V'=PWP^TPV=PWV
```

The outputs are the old ones, shuffled. $`\blacksquare`$

**Meaning:** without positions, *dog* gets the same vector in "dog bites man" and in "man bites dog". Such a model sees a bag of words. (A causal mask breaks this symmetry a little, because it tells earlier from later.)

### Problem 6
**Start:** by 3.2 the score is $`\mathbf{q}^TR\big((n-m)\theta\big)\mathbf{k}`$.

The distance is $`1-3=-2`$ positions, or $`-60°`$. For $`\mathbf{q}=\mathbf{k}=(1,0)`$ the score is $`\cos60°=\mathbf{0.5}`$.

At positions 8 and 6 the distance is the same, so it is **0.5** again. At equal positions it is $`\cos0°=\mathbf1`$, the ordinary dot product.

Directly: $`\mathbf{q}`$ is turned to 90° and $`\mathbf{k}`$ to 30°. The angle between them is 60° ✓

## Challenge

### Problem 7
**Start:** the scaled scores $`1,\;0.5,\;1.5`$ become $`10,\;5,\;15`$.

Relative to the largest: $`e^{-5}=0.0067`$, $`e^{-10}=0.00005`$, $`1`$. So

```math
\mathbf{w}\approx(0.0067,\;0.00005,\;0.9933)
```

"sat" now looks almost only at itself. With $`\partial\mathbf{o}/\partial s_j=w_j(\mathbf{v}_j-\mathbf{o})`$:

- for the two small weights, the factor $`w_j`$ is nearly 0;
- for the large one, $`\mathbf{v}_j-\mathbf{o}`$ is nearly $`\mathbf{0}`$.

So **all gradients almost vanish**, and the head can no longer learn where to look. Large scores appear by themselves when $`d_k`$ is large, because their standard deviation is $`\sqrt{d_k}`$. Dividing by $`\sqrt{d_k}`$ prevents exactly this.

### Problem 8
**Start:** the chain rule multiplies one factor per layer: $`\epsilon`$ without a residual, $`1+\epsilon`$ with it.

**(a)** Without: $`0.1^{10}=10^{-10}`$. With: $`1.1^{10}\approx\mathbf{2.59}`$.

**(b)** Without: again $`10^{-10}`$. With: $`0.9^{10}\approx\mathbf{0.35}`$. Still a healthy size.

**(c)** Compound interest, or exponential growth and decay: $`(1+\epsilon)^N\approx e^{\epsilon N}`$. Many small pushes add up in the exponent. If $`|\epsilon|`$ is about $`\tfrac1N`$, the result stays near 1. So very deep models start with blocks that contribute only a little.

### Problem 9
**Start:** from [Unit 8](U08_Gradients_Backprop.md), problem 7: $`\dfrac{\partial w_i}{\partial s_j}=w_i(\delta_{ij}-w_j)`$.

```math
\frac{\partial\mathbf{o}}{\partial s_j}=\sum_iw_i(\delta_{ij}-w_j)\mathbf{v}_i=w_j\mathbf{v}_j-w_j\sum_iw_i\mathbf{v}_i=w_j(\mathbf{v}_j-\mathbf{o}).\qquad\blacksquare
```

It is $`\mathbf{0}`$ if $`w_j=0`$ (a masked or ignored word) or if $`\mathbf{v}_j=\mathbf{o}`$ (the word gets all the attention, or says just what the average already says).

**Worked example, first score:** $`0.307\left[(1,0,1,0)-(0.814,0.693,0.307,0.186)\right]\approx(0.057,\,-0.213,\,0.213,\,-0.057)`$. A tiny change of the score confirms it. The entries add up to 0 here, because all values have the same sum.

### Problem 10
**(a) Start:** the table has $`n^2`$ entries.

$`100^2=\mathbf{10\,000}`$ times as many, for a text that is 100 times as long.

**(b)** Two matrices ($`K`$ and $`V`$) of $`n\times d`$ numbers in each layer:

```math
2\cdot32\cdot8192\cdot4096\cdot2\text{ bytes}=4\,294\,967\,296\text{ bytes}=\mathbf{4\text{ GiB}}
```

That is for *one* conversation. It, and not the weights, often limits how many users one machine can serve.

**(c)** A quarter of the keys and values: **1 GiB**. This is called *grouped-query attention*.
