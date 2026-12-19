# Unit 15: The maths of a transformer

**You need first:** dot products from [Unit 4](U04_Norms_Orthogonality.md), backpropagation from [Unit 8](U08_Gradients_Backprop.md), variance from [Unit P1](P01_Probability_Basics.md) and the softmax from [Unit P2](P02_Softmax_Entropy_KL.md). Units 2, 3 and 11 help.
**After this unit you can:** follow a sentence through a transformer with real numbers, explain every symbol in the attention formula, count its parameters, and say what it costs to run.
**Time:** about 4 hours with the practice. Split it: sections 1 to 4 on day 1, the rest on day 2.

## 1. Why this exists

ChatGPT, Claude, Gemini, image generators and protein models are all built around the same block: the **transformer**. Its papers look forbidding. But it contains nothing that you haven't met in these units: matrix products, dot products, a softmax, averages and the chain rule.

This unit puts the pieces together. The problem it solves: a word's meaning depends on the other words. In "the bank of the river", *bank* must look at *river*. A transformer lets every word collect information from the words that matter to it.

## 2. The idea: every word asks, every word answers

![A three by three grid of attention weights, with the upper right triangle masked, next to the idea of query, key and value](../figures/U15.svg)

*The attention weights of the example in section 4. Each row adds up to 1. A word can't look at later words, because during training it has to predict them.*

Think of a library. Your **query** is what you want to know. Every book has a **key**, the label on its spine. You compare your query with all the labels, and then read the books, their **values**, with more attention to those that match. Attention is a *soft* lookup: not one book, but a weighted average of all.

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`n`$ | "n" | how many words are in the text | **n**umber |
| $`d`$ | "d" | how many numbers describe one word | **d**imension |
| $`h,\;d_k`$ | "h", "d k" | how many heads; the length of a query or key | **h**eads, **k**ey |
| $`E`$ | "E" | the embedding table: one row for each word of the vocabulary | **e**mbedding |
| $`Q,\;K,\;V`$ | "queries, keys, values" | what each word asks; what it offers as a label; what it passes on | **q**uery, **k**ey, **v**alue, words from databases |
| $`W_Q,\;W_K,\;W_V,\;W_O`$ | "the weight matrices" | the learned tables that make queries, keys, values and the output | **w**eights, **o**utput |
| $`\phi`$ | "phi" | the bend in the feed-forward network | as a name for a function |
| $`\odot`$ | "entry by entry" | multiply partner by partner, without adding | looks like a multiplication dot in a ring |
| $`\boldsymbol\gamma,\;\boldsymbol\beta`$ | "gamma, beta" | learned stretch and shift after the normalisation | only habit |
| $`\mathbf{h}`$ | "h" | the hidden vector of a word | **h**idden |
| $`\mathbf{o}`$ | "o" | the output of attention for one word | **o**utput |

**Watch out:** $`V`$ is also the size of the vocabulary in the tables of 3.1 and 3.9. $`h`$ is a number of heads, and bold $`\mathbf{h}`$ is a vector. And $`Q`$ isn't an orthogonal matrix here, as it was in [Unit 4](U04_Norms_Orthogonality.md).

</details>

Notation: $`n`$ words (more exactly *tokens*, pieces of words), vectors of length $`d`$, $`h`$ heads, $`V`$ words in the vocabulary. This unit puts **each word in a row**, as most code does. So $`X`$ is $`n\times d`$.

### 3.1 The whole path

| Step | Formula | Shape | Unit |
|---|---|---|---|
| Embed | look up a row of $`E`$ for each word | $`n\times d`$ | [4](U04_Norms_Orthogonality.md) |
| Add position | 3.2 | $`n\times d`$ | [2](U02_Matrices_Determinants.md) |
| Attention | 3.3 to 3.5 | $`n\times d`$ | [4](U04_Norms_Orthogonality.md), [P1](P01_Probability_Basics.md), [P2](P02_Softmax_Entropy_KL.md) |
| Feed-forward | 3.6 | $`n\times d`$ | [7](U07_Limits_Derivatives.md) |
| Residual and norm | 3.7 | $`n\times d`$ | [5](U05_Eigenvalues.md), [10](U10_Gradient_Descent_Convexity.md) |
| Repeat the last three steps $`N`$ times | | $`n\times d`$ | |
| Scores for the next word | $`HE^T`$ | $`n\times V`$ | [4](U04_Norms_Orthogonality.md) |
| Loss and training | softmax, cross-entropy, AdamW | a number | [P2](P02_Softmax_Entropy_KL.md), [8](U08_Gradients_Backprop.md), [11](U11_Optimisers.md) |

The shape $`n\times d`$ goes in and comes out of every block. That is why you can stack as many as you like.

### 3.2 Position

Without help, attention can't tell "dog bites man" from "man bites dog" (problem 5). Two solutions are common.

**Add a position vector.** The original transformer used sines and cosines of different speeds, like the hands of a clock: the fast hand separates neighbours, the slow hands separate distant places.

**Rotate (RoPE).** Most newer models take the entries of $`\mathbf{q}`$ and $`\mathbf{k}`$ in pairs and rotate each pair by an angle proportional to its position $`m`$, with the rotation matrix $`R(m\theta)`$. The score between positions $`m`$ and $`n`$ is then

```math
(R(m\theta)\mathbf{q})^T(R(n\theta)\mathbf{k})=\mathbf{q}^TR(m\theta)^TR(n\theta)\mathbf{k}=\mathbf{q}^TR\big((n-m)\theta\big)\mathbf{k}
```

because $`R(\alpha)^T=R(-\alpha)`$, and rotations add their angles. So the score depends only on the **distance** $`n-m`$, not on where in the text the pair stands. $`\blacksquare`$

> **Say it:** Turn the query by its own position, and the key by its own. When they meet, only the *difference* of the two turns is left.

### 3.3 Attention

Three learned matrices make queries, keys and values from the same input:

```math
Q=XW_Q,\qquad K=XW_K,\qquad V=XW_V
```

> **Say it:** Every word is translated three times: into a question, into a label and into a message.

```math
\boxed{\mathop{\mathrm{Attention}}(Q,K,V)=\mathop{\mathrm{softmax}}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V}
```

> **Say it:** Every word asks a question, compares it with the label of every word, and takes home a blend of their messages. The better the match, the larger the share.

**Piece by piece**, from the inside out:

1. **$`QK^T`$** holds the dot product of every query with every key: an $`n\times n`$ table of matches ([Unit 4](U04_Norms_Orthogonality.md)).
2. **$`\div\sqrt{d_k}`$** ($`d_k`$ is the length of a query) brings the variance back to about 1, so that the softmax doesn't freeze ([Unit P1](P01_Probability_Basics.md)).
3. **softmax, row by row,** turns each row into weights that are positive and add up to 1.
4. **$`\times V`$** gives each word a weighted average of the values.

<!-- live:attention -->

<details><summary>Story: a title from the Beatles</summary>

The paper of 2017 that introduced the transformer is called "Attention Is All You Need". The title plays on a Beatles song, "All You Need Is Love". It was also a provocation. Until then, attention was an extra part for networks that read a text word by word. Jakob Uszkoreit, one of the eight authors, suspected that you could leave out the rest. Even his father, a well-known computational linguist, didn't believe it.

Why *Transformer*? Because Uszkoreit liked the sound of the word. So don't look for a deep meaning in it. The title is the better memory hook, since it states the idea: no reading in sequence, only attention.

Source: [Attention Is All You Need, Wikipedia](https://en.wikipedia.org/wiki/Attention_Is_All_You_Need); the paper is [arXiv 1706.03762](https://arxiv.org/abs/1706.03762).

</details>

### 3.4 The mask

> **Say it:** No peeking: each word may look at itself and at what came before.

A model that predicts the next word must not see it. So before the softmax, set the scores of all later words to $`-\infty`$. Since $`e^{-\infty}=0`$, they get a weight of exactly 0, and the remaining weights still add up to 1. The weight matrix becomes **lower triangular**, and products of such matrices stay lower triangular ([Unit 1](U01_Linear_Systems.md), problem 9). So nothing leaks through, however many layers you stack.

One pass then trains on $`n`$ predictions at once: each word predicts its successor.

### 3.5 Several heads

One table of weights can follow only one kind of relationship. So split the $`d`$ numbers into $`h`$ parts of length $`d_k=d/h`$, run attention on each part with its own matrices, put the results side by side, and mix them with one more matrix $`W_O`$ ($`d\times d`$).

In code, $`W_Q`$, $`W_K`$, $`W_V`$ and $`W_O`$ are four $`d\times d`$ matrices for all heads together, so a layer has **$`4d^2`$** weights here, whatever the number of heads.

### 3.6 The feed-forward network

After the words have exchanged information, each is processed on its own, with the same small network:

```math
\mathop{\mathrm{FFN}}(\mathbf{x})=W_2\,\phi(W_1\mathbf{x}),\qquad d\to4d\to d
```

> **Say it:** After listening to the others, every word thinks for itself: spread out into many features, switch some of them off, and pull the result together.

$`\phi`$ is a smooth relative of ReLU. That is **$`8d^2`$** weights, twice as many as in attention. Without $`\phi`$, the two matrices would collapse into one.

### 3.7 Residuals and normalisation

> **Say it:** Each layer doesn't replace what the word knows. It only adds a correction.

**Residual connection:** each block *adds* to its input, $`\mathbf{x}\leftarrow\mathbf{x}+F(\mathbf{x})`$. Its Jacobian is $`I+J_F`$. Going back through $`N`$ layers, the gradient is multiplied by

```math
(I+J_N)\cdots(I+J_1)=I+(\text{terms with }J)
```

The lone $`I`$ is a direct route from the loss to every layer. Without it, the product $`J_N\cdots J_1`$ would usually vanish or explode ([Unit 5](U05_Eigenvalues.md)).

**Layer normalisation** rescales each word's vector separately:

```math
\mathop{\mathrm{LN}}(\mathbf{x})=\boldsymbol\gamma\odot\frac{\mathbf{x}-\mu}{\sigma}+\boldsymbol\beta,\qquad\mu,\sigma^2=\text{mean and variance of the }d\text{ entries}
```

> **Say it:** Bring every word's vector to the same centre and the same size, and then let the network choose how much to stretch and shift it.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`\mathbf{x}-\mu`$ | centre the entries around 0 | only the pattern matters, not the overall level |
| $`\div\,\sigma`$ | give them a spread of 1 | no vector can shout louder than the others |
| $`\boldsymbol\gamma\odot\cdots+\boldsymbol\beta`$ | a learned stretch and shift | so that nothing useful is lost for good |

</details>

$`\odot`$ means entry by entry, and $`\boldsymbol\gamma,\boldsymbol\beta`$ are learned. Before $`\boldsymbol\gamma`$ and $`\boldsymbol\beta`$ act, the result always has length $`\sqrt d`$. So no vector can grow out of control. (Many newer models use *RMSNorm*, which skips the mean. Most also normalise *before* each block instead of after it.)

### 3.8 From vectors to words, and back to gradients

The final vector of a word is compared with every row of the embedding matrix: $`\mathbf{z}=E\,\mathbf{h}`$. The word whose embedding fits best gets the highest score. (Using the same $`E`$ at both ends is called *weight tying*.) Then softmax, and the loss $`-\ln p_{\text{right}}`$.

Backwards, the gradient starts as $`\mathbf{p}-\mathbf{y}`$ and passes through every block by the rules of [Unit 8](U08_Gradients_Backprop.md). For one output of attention, $`\mathbf{o}=\sum_iw_i\mathbf{v}_i`$ with $`\mathbf{w}=\mathop{\mathrm{softmax}}(\mathbf{s})`$, there is a pretty result (problem 9):

```math
\frac{\partial\mathbf{o}}{\partial s_j}=w_j\,(\mathbf{v}_j-\mathbf{o})
```

> **Say it:** Listen a little more to word j, and the output moves from where it is towards what word j says.

Raising the score of word $`j`$ pulls the output towards its value, and by more if the word already gets attention.

### 3.9 What it costs

- **Weights:** about $`12d^2`$ per layer, plus $`Vd`$ for the embeddings.
- **Time per layer:** about $`n^2d`$ for the attention tables and $`nd^2`$ for the matrices. The first one hurts for long texts: twice the length, four times the work.
- **Memory while writing:** to avoid repeating work, the model stores $`K`$ and $`V`$ of all earlier words. This *KV cache* grows with $`n`$.

## 4. Worked example

One attention head, a residual, a normalisation, a prediction, a loss and a learning step. The text is "the cat sat", and the next word is "the" (… *the mat*). The vocabulary is just $`\{`$the, cat, sat$`\}`$, with $`d=4`$. To keep the numbers friendly, there is no feed-forward network, and positions are left out.

```math
E=X=\begin{bmatrix}1&0&1&0\\0&1&0&1\\1&1&0&0\end{bmatrix}\begin{matrix}\text{the}\\\text{cat}\\\text{sat}\end{matrix},\qquad W_Q=\mathop{\mathrm{diag}}(2,1,1,1),\qquad W_K=W_V=I
```

**Step 1: the query of "sat".** $`\mathbf{q}=(1,1,0,0)W_Q=(2,1,0,0)`$. Keys and values are the rows of $`X`$.

**Step 2: scores.** $`\mathbf{q}\cdot\mathbf{k}=2,\;1,\;3`$ for the, cat, sat. Divide by $`\sqrt4=2`$: $`\;1,\;0.5,\;1.5`$.

**Step 3: softmax.** $`e^1=2.718`$, $`e^{0.5}=1.649`$, $`e^{1.5}=4.482`$, with the sum $`8.849`$:

```math
\mathbf{w}\approx(0.307,\;0.186,\;0.506)
```

This is the last row of the picture. ("sat" is the last word, so there is nothing to mask.)

**Step 4: the weighted average of the values.**

```math
\begin{aligned}\mathbf{o}&=0.307\,(1,0,1,0)+0.186\,(0,1,0,1)+0.506\,(1,1,0,0)\\&\approx(0.814,\;0.693,\;0.307,\;0.186)\end{aligned}
```

**Step 5: residual.** $`(1,1,0,0)+\mathbf{o}=(1.814,\;1.693,\;0.307,\;0.186)`$.

**Step 6: normalise.** The mean is 1 and the standard deviation is 0.756 (with $`\boldsymbol\gamma=\mathbf{1}`$, $`\boldsymbol\beta=\mathbf{0}`$):

```math
\mathbf{h}\approx(1.077,\;0.917,\;-0.917,\;-1.077)
```

*Check:* $`\Vert \mathbf{h}\Vert ^2=4=d`$ ✓

**Step 7: scores for the next word.** $`E\mathbf{h}=(0.160,\;-0.160,\;1.994)`$, and the softmax gives

```math
\mathbf{p}\approx(0.125,\;0.091,\;0.784)
```

The untrained model bets on "sat" again.

**Step 8: the loss.** The right word is "the": $`L=-\ln0.125=\mathbf{2.077}`$.

**Step 9: learn.** The gradient for the scores is $`\mathbf{p}-\mathbf{y}=(-0.875,\;0.091,\;0.784)`$. The scores are $`E\mathbf{h}`$, so the gradient for the output matrix is the outer product $`(\mathbf{p}-\mathbf{y})\,\mathbf{h}^T`$. One step with $`\alpha=1`$ on this matrix alone changes the scores by $`-(\mathbf{p}-\mathbf{y})\Vert \mathbf{h}\Vert ^2=-4(\mathbf{p}-\mathbf{y})`$:

```math
\mathbf{z}_{\text{new}}\approx(3.659,\;-0.524,\;-1.141),\qquad p_{\text{the}}=\mathbf{0.977}
```

The loss falls from 2.077 to 0.023. A real model does the same for billions of weights, with much smaller steps, on trillions of words.

<details><summary>The same thing in Python</summary>

```python
import numpy as np

def softmax(s):
    e = np.exp(s - s.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

E = X = np.array([[1, 0, 1, 0], [0, 1, 0, 1], [1, 1, 0, 0]], float)    # the, cat, sat
W_Q = np.diag([2., 1, 1, 1])

S = (X @ W_Q) @ X.T / np.sqrt(4)                       # all scores at once
S[np.triu_indices(3, 1)] = -np.inf                     # the mask
W = softmax(S)
print(W.round(3))

H = X + W @ X                                          # residual
H = (H - H.mean(1, keepdims=True)) / H.std(1, keepdims=True)
h = H[2]
p = softmax(E @ h)
print("probabilities", p.round(3), " loss", round(-np.log(p[0]), 3))

y = np.array([1., 0, 0])
E_out = E - 1.0 * np.outer(p - y, h)                   # one learning step
p = softmax(E_out @ h)
print("after a step ", p.round(3), " loss", round(-np.log(p[0]), 3))
```

</details>

## 5. Scenarios

### Physics: particles that choose whom to listen to

In a gas or a galaxy, every particle feels the others: $`n`$ particles, $`n^2`$ pairs, just like the table $`QK^T`$. In physics the law of the force is fixed. In attention the "force law" is learned, and it needn't be symmetric: *it* may look at *cat* without *cat* looking at *it*.

The softmax makes the picture exact. Give word $`j`$ the energy $`E_j=-\mathbf{q}\cdot\mathbf{k}_j`$ at the temperature $`\sqrt{d_k}`$. The attention weights are then the **Boltzmann probabilities** of [Unit P2](P02_Softmax_Entropy_KL.md), and the output is the thermal average of the values.

### Physics: depth as time

A residual block is $`\mathbf{x}_{l+1}=\mathbf{x}_l+F_l(\mathbf{x}_l)`$. Compare it with one time step of a moving particle, $`\mathbf{x}(t+\Delta t)=\mathbf{x}(t)+\Delta t\,\mathbf{v}`$. So a deep network moves each word's vector along a path, one small push per layer. This view explains why you can often delete a middle layer of a trained model without disaster: one small push is missing, but the path stays almost the same.

### Waves: positions as clock hands

Sines of different speeds describe a position just as the hands of a clock describe a time. The second hand alone can't tell 10:15:07 from 11:15:07, and the hour hand can't separate neighbouring seconds. Together they can. With RoPE, turning *both* clocks forward by the same amount changes no score, because only the angle *between* the hands counts.

### AI/ML: how big is GPT-2?

Take $`d=768`$, 12 layers, $`V=50\,257`$ words and 1024 positions.

| Part | Formula | Weights |
|---|---|---|
| Attention and feed-forward | $`12\cdot12d^2`$ | 84 934 656 |
| Word embeddings | $`Vd`$ | 38 597 376 |
| Position embeddings | $`1024d`$ | 786 432 |
| Biases and normalisation | problem 4 | 121 344 |
| **Total** | | **124 439 808** |

That is the true size of the smallest GPT-2, down to the last weight. You can now read the description of any transformer and work out its size on the back of an envelope.

### AI/ML: fine-tuning and images

- **LoRA** ([Unit 3](U03_Vector_Spaces_Rank.md)) adds thin matrices to $`W_Q`$ and $`W_V`$ and trains only those.
- **Vision transformers** cut a picture into squares and treat each square as a word. The rest is identical.

## 6. Mistakes to avoid

1. Applying the softmax to columns. It goes along each **row**: every query spreads 100% of its attention.
2. Forgetting $`\sqrt{d_k}`$, or dividing by $`d_k`$. And $`d_k`$ is the length *per head*, not $`d`$.
3. Setting masked scores to 0 instead of $`-\infty`$. $`e^0=1`$ is a real weight.
4. Masking after the softmax. The rows then no longer add up to 1.
5. Thinking that more heads mean more weights. The $`d`$ numbers are only divided differently.
6. Reading attention weights as an explanation. They show where a head looked, not why the model decided as it did.
7. Believing that attention knows the order of the words. Only the position information does.
8. Confusing layer normalisation with batch normalisation. Layer norm uses one word at a time and never looks at other examples.
9. Forgetting that only the last position predicts something new when the model writes text. During training all positions predict.

## 7. Formula card

| | |
|---|---|
| Queries, keys, values | $`Q=XW_Q`$, $`\;K=XW_K`$, $`\;V=XW_V`$ |
| Attention | $`\mathop{\mathrm{softmax}}\left(QK^T/\sqrt{d_k}\right)V`$, along each row |
| Mask | scores of later words $`=-\infty`$ before the softmax |
| Heads | $`d_k=d/h`$; put side by side, then $`\times W_O`$ |
| Feed-forward | $`W_2\,\phi(W_1\mathbf{x})`$, $`\;d\to4d\to d`$ |
| Residual | $`\mathbf{x}+F(\mathbf{x})`$, Jacobian $`I+J_F`$ |
| Layer norm | $`(\mathbf{x}-\mu)/\sigma`$, then scale and shift; length $`\sqrt d`$ |
| RoPE | rotate $`\mathbf{q}`$ and $`\mathbf{k}`$ by position; only $`n-m`$ counts |
| Gradient of attention | $`\partial\mathbf{o}/\partial s_j=w_j(\mathbf{v}_j-\mathbf{o})`$ |
| Weights | about $`12d^2`$ per layer $`+\,Vd`$ |
| Time | $`n^2d+nd^2`$ per layer |

**Blank-page test.** Without looking, write: the path of a word from embedding to loss, with shapes; the attention formula and the reason for each of its parts; why the mask uses $`-\infty`$; why residuals keep gradients alive; why RoPE depends only on distance; the count of $`12d^2`$.

## 8. Practice

Work on paper, then open the [solutions](U15_Transformer_Maths_Solutions.md).

### Easy
1. A sentence has $`n=10`$ tokens, with $`d=512`$ and $`h=8`$ heads. Give the shapes of $`X`$, of $`Q`$ for one head, of $`QK^T`$ for one head, of the output of one head, and of the output of the whole layer.
2. The scaled scores of the **second** word are $`(1,2,3)`$. Find its attention weights with the mask. What would happen if you set the forbidden score to 0 instead?
3. Normalise $`\mathbf{x}=(2,4,6,8)`$ with layer normalisation ($`\boldsymbol\gamma=\mathbf{1}`$, $`\boldsymbol\beta=\mathbf{0}`$). Do the same for $`10\mathbf{x}+3`$. What do you notice?

### Medium
4. Count the weights of GPT-2 small exactly: $`d=768`$, 12 layers, $`V=50\,257`$, 1024 positions. Every matrix in attention and feed-forward has a bias vector. Each layer has two normalisations, with one more at the end, each with $`\boldsymbol\gamma`$ and $`\boldsymbol\beta`$. The output uses the same matrix as the embedding.
5. Leave out positions and the mask. Show that if you shuffle the words, the outputs are shuffled in the same way and don't change otherwise. What does that mean for "dog bites man"?
6. **RoPE.** In two dimensions, with $`\theta=30°`$ per position: $`\mathbf{q}=(1,0)`$ stands at position 3 and $`\mathbf{k}=(1,0)`$ at position 1. Find the score. Find it again at positions 8 and 6. What is the score at equal positions?

### Challenge
7. **Sharper attention.** In the worked example, multiply $`W_Q`$ by 10. Find the new weights of "sat". What happens to the gradient $`\partial\mathbf{o}/\partial s_j`$? Connect this to the factor $`\tfrac1{\sqrt{d_k}}`$.
8. **Why residuals? (AI and physics)** Reduce each layer to one number: its derivative is $`\epsilon=0.1`$. (a) By what factor is the gradient multiplied through 10 layers, without and with residual connections? (b) What about $`\epsilon=-0.1`$? (c) Which law of growth from physics or finance does $`(1+\epsilon)^N`$ remind you of?
9. Let $`\mathbf{o}=\sum_iw_i\mathbf{v}_i`$ with $`\mathbf{w}=\mathop{\mathrm{softmax}}(\mathbf{s})`$. Show that $`\dfrac{\partial\mathbf{o}}{\partial s_j}=w_j(\mathbf{v}_j-\mathbf{o})`$. When is this $`\mathbf{0}`$? Check it for the first score of the worked example.
10. **The price of long texts.** (a) By what factor does the attention table grow from 1000 to 100 000 tokens? (b) A model has 32 layers and $`d=4096`$, and stores $`K`$ and $`V`$ with 2 bytes per number. How large is the KV cache for 8192 tokens? (c) Some models let several heads share the same $`K`$ and $`V`$. With 32 heads for $`Q`$ but only 8 for $`K`$ and $`V`$, how large is it then?

## 9. Read more

- **Vaswani et al. (2017), "Attention Is All You Need":** the original paper. After this unit you can read it.
- **Su et al. (2021), "RoFormer: Enhanced Transformer with Rotary Position Embedding"** (RoPE).
- **Radford et al. (2019), "Language Models are Unsupervised Multitask Learners"** (GPT-2).
- **Bishop & Bishop, *Deep Learning: Foundations and Concepts*:** a textbook chapter on transformers.
- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** section 3.9 for rotations, and chapter 5 for the gradients.
