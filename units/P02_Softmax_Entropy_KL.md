# Unit P2: Softmax, entropy, cross-entropy and KL divergence

**You need first:** expected values from [Unit P1](P01_Probability_Basics.md) and the softmax gradient from [Unit 8](U08_Gradients_Backprop.md).
**After this unit you can:** turn scores into probabilities, measure how uncertain a prediction is, compute the loss that language models are trained with, and compare two distributions.
**Time:** about 2½ hours with the practice. Do it any time after Unit 8, and before [Unit 15](U15_Transformer_Maths.md).

## 1. Why this exists

A language model doesn't say "the next word is *mat*". It gives every word in its vocabulary a probability. That raises three questions:

- How do raw scores become probabilities? With the **softmax**.
- How unsure is the model? That is its **entropy**.
- How wrong was it, as one number that can be minimised? That is the **cross-entropy**, and the part you can actually improve is the **KL divergence**.

All three rest on one idea: the **surprise** of an event.

## 2. The idea: turning the temperature

![Bar charts of the same three scores after softmax at temperatures 0.5, 1 and 2](../figures/P02.svg)

*The same scores (2, 1, 0) turned into probabilities at three temperatures. Cold sharpens the choice, warm evens it out. The entropy measures how undecided the result is.*

## 3. The maths

<details><summary>Symbols in this unit, and why these letters</summary>

| Symbol | Say | What it is | Why this letter |
|---|---|---|---|
| $`z_i`$ | "z i" | the raw score of option $`i`$, also called a *logit* | only habit |
| $`p_i`$ | "p i" | the probability of outcome $`i`$ | **p**robability |
| $`\mathbf{q}`$ | "q" | a second set of probabilities, usually what the model believes | the letter after p |
| $`T`$ | "T" | temperature: how evenly the choice is spread | borrowed from physics |
| $`H`$ | "H" | entropy, the average surprise | Shannon took it from Boltzmann's *H-theorem* (see the story in 3.3) |
| $`L`$ | "L" | the loss, the number that training makes small | **l**oss |
| $`D_{\mathrm{KL}}`$ | "the KL divergence" | extra surprise from wrong beliefs | **d**ivergence, by **K**ullback and **L**eibler |
| $`\sum`$ | "the sum over" | add up one term for each outcome | a Greek capital S, for *sum* |
| $`\ln`$ | "log" | the natural logarithm | Latin *logarithmus naturalis* |
| $`\Vert`$ | "from" or "relative to" | separates the truth from the belief in $`D_{\mathrm{KL}}`$ | only a separator |

**Bold means a whole list.** $`\mathbf{p}`$ is all the probabilities together. $`p_i`$ is one of them.

**Watch out:** letters are reused. In [Unit 9](U09_Taylor_Hessian.md) $`H`$ is the Hessian matrix, not an entropy. In [Unit 2](U02_Matrices_Determinants.md) $`L`$ is a triangular matrix, and in [Unit 12](U12_Constrained_Optimisation.md) a curly $`\mathcal{L}`$ is the Lagrangian. The surrounding text tells you which one is meant.

</details>

### 3.1 Softmax: from scores to shares

```math
\boxed{p_i=\frac{e^{z_i/T}}{\sum_je^{z_j/T}}}
```

> **Say it:** Every option turns its score into a positive strength. Its probability is its share of the total strength. The temperature decides how much a lead in score is worth.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`z_i/T`$ | the score, stretched or squeezed | a small $`T`$ exaggerates the differences, a large $`T`$ plays them down |
| $`e^{\,\cdots}`$ | turn it into a strength above 0 | scores can be negative, probabilities can't |
| $`\sum_je^{z_j/T}`$ | everybody's strength together | so that all the shares add up to 1 |
| the fraction | my part of the whole | this makes it a probability |

$`i`$ is the option you ask about. $`j`$ walks through *all* options, including $`i`$. Two letters are needed because two different things are going on.

</details>

<!-- live:softmax -->

Four facts:

- **Only differences count.** Add $`c`$ to every score: top and bottom are both multiplied by $`e^{c/T}`$, which cancels.
- **A lead multiplies.** $`\dfrac{p_i}{p_j}=e^{(z_i-z_j)/T}`$: each extra point of lead multiplies the odds by the same factor, about 2.7 for $`T=1`$.
- **Extremes:** for $`T\to0`$ the highest score gets everything. For $`T\to\infty`$ all get the same share, $`\tfrac1n`$.
- **Two options give the sigmoid:** $`p_1=\dfrac1{1+e^{-(z_1-z_2)}}`$ for $`T=1`$.

<details><summary>Story: an old formula with a new name</summary>

Physicists had used this formula for gas molecules since the 19th century (section 5). The name *softmax* came much later. John Bridle, who worked on speech recognition at a British research laboratory, introduced it for neural networks around 1989–90. The name is a good memory hook: it is a *soft* version of "take the maximum". The largest score gets the most, but not everything.

Source: [Softmax function, Wikipedia](https://en.wikipedia.org/wiki/Softmax_function), which cites Bridle's papers.

</details>

### 3.2 Surprise: what a probability feels like

```math
\text{surprise}=-\ln p
```

> **Say it:** The less likely you thought something was, the more it surprises you when it happens. Something certain doesn't surprise you at all.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`p`$ | how likely you thought it was | between 0 and 1 |
| $`\ln p`$ | how many times you must multiply to get there | turns "and then this also happened" from multiplying into adding |
| the minus sign | flip it to a positive number | the log of a number below 1 is negative |

</details>

**Why a logarithm?** You toss two coins and both show heads. The probabilities multiply, $`\tfrac12\cdot\tfrac12`$. But the surprises should **add up**: two surprising things are twice as surprising as one. The logarithm is the function that turns products into sums.

**A picture to keep:** an alarm that rings every day tells you nothing. An alarm that has been silent for ten years tells you a lot. Same sound, different probability, different information.

With $`\ln`$ the unit is the *nat*, with $`\log_2`$ it is the *bit*. One bit is the surprise of a fair coin toss. (1 nat ≈ 1.443 bits.)

<details><summary>Story: where the word "bit" comes from</summary>

In 1948 Claude Shannon needed a name for the unit of information in base 2. He called the units "binary digits, or more briefly *bits*, a word suggested by J. W. Tukey". Tukey was a statistician, and the suggestion is now in every computer manual. Shannon's example was practical: a relay or a switch with two stable positions can store one bit, and $`N`$ of them can store $`N`$.

Source: [Shannon (1948), *A Mathematical Theory of Communication*](https://people.csail.mit.edu/dmoshkov/courses/codes/shannon1948.pdf), introduction.

</details>

### 3.3 Entropy: the average surprise

```math
H(\mathbf{p})=-\sum_ip_i\ln p_i
```

> **Say it:** Entropy is the average surprise. Take how surprising each outcome is, weight it by how often that outcome happens, and add it all up.

<details open><summary>Piece by piece</summary>

| Piece | In plain words | Why it is there |
|---|---|---|
| $`-\ln p_i`$ | how surprising outcome $`i`$ is | the surprise of 3.2; the minus sign was moved to the front |
| $`p_i`$ in front | how often you meet that surprise | rare events are shocking, but they rarely happen |
| $`\sum_i`$ | over all outcomes | a weighted sum is an average, as in [Unit P1](P01_Probability_Basics.md) |
| $`H(\mathbf{p})`$ | one number for the whole list | large means hard to predict |

Read it from the inside out: *surprise, weighted, summed*.

</details>

(Use $`0\ln0=0`$.) Entropy is 0 if one outcome is certain. It is largest, $`\ln n`$, if all $`n`$ outcomes are equally likely (problem 8).

In bits it has a very practical meaning: it is the smallest average number of yes/no questions you need to find out what happened. No lossless compression can do better on average. That is why a text file shrinks a lot when you zip it, and a file of random numbers doesn't shrink at all.

<details><summary>Story: why the letter H, and a famous quote that may not be true</summary>

Shannon wrote down three things that any measure of uncertainty should satisfy, and found that only one formula does. He called it $`H`$ and said why: the same form was known from statistical mechanics, where $`H`$ is "the H in Boltzmann's famous H theorem". So the letter has nothing to do with the word *entropy*. It is a quiet bow to physics.

There is a better-known story. John von Neumann is said to have told Shannon to call it entropy, because nobody knows what entropy really is, so in a debate he would always have the advantage. The story goes back to Myron Tribus, who talked to Shannon in 1961. But in a later interview Shannon said that he didn't think von Neumann had suggested it. Enjoy it, but don't quote it as a fact.

Sources: [Shannon (1948)](https://people.csail.mit.edu/dmoshkov/courses/codes/shannon1948.pdf), section 6; on the quote, [*Entropy? Honest!*](https://arxiv.org/pdf/1705.02223) and [a 2025 paper that calls it unconfirmed](https://arxiv.org/pdf/2503.10145).

</details>

### 3.4 Cross-entropy: surprise with the wrong expectations

```math
H(\mathbf{p},\mathbf{q})=-\sum_ip_i\ln q_i
```

> **Say it:** Cross-entropy is your average surprise when the world follows p but you believe q.

<details open><summary>Piece by piece</summary>

| Piece | In plain words |
|---|---|
| $`-\ln q_i`$ | how surprised **you** are: that depends on what you **believe** |
| $`p_i`$ in front | how often it really happens: that depends on the **world** |
| $`\sum_i`$ | average over everything that can happen |

It is the entropy formula with one change: inside the logarithm, the truth was replaced by the belief.

</details>

**In training,** $`\mathbf{p}`$ is the truth and $`\mathbf{q}`$ is the model. Usually there is one right answer, class $`c`$. Then $`p_c=1`$, all other $`p_i`$ are 0, and only one term is left:

```math
\boxed{L=-\ln q_c}
```

> **Say it:** The loss is how surprised the model is by the right answer.

<!-- live:surprise -->

Averaged over all examples, making this small is the same as **maximising the likelihood**: the product of the probabilities that the model gave to what really happened.

### 3.5 KL divergence: the avoidable part

```math
D_{\mathrm{KL}}(\mathbf{p}\,\Vert \,\mathbf{q})=\sum_ip_i\ln\frac{p_i}{q_i}=H(\mathbf{p},\mathbf{q})-H(\mathbf{p})
```

> **Say it:** The KL divergence is the extra surprise you pay, on average, for believing q when the truth is p.

<details open><summary>Piece by piece</summary>

| Piece | In plain words |
|---|---|
| $`\dfrac{p_i}{q_i}`$ | how many times more often it happens than you expected |
| $`\ln\dfrac{p_i}{q_i}`$ | the extra surprise for this outcome: 0 if you were right, positive if you had underestimated it |
| $`p_i`$ in front | weighted by how often it really happens |
| $`H(\mathbf{p},\mathbf{q})-H(\mathbf{p})`$ | the total surprise minus the part that nobody can avoid |

</details>

<!-- live:kl -->

So: **total surprise = unavoidable surprise** (the world is random) **+ extra surprise** (your model is wrong). $`H(\mathbf{p})`$ doesn't depend on the model. So minimising the cross-entropy *is* minimising the KL divergence.

**It is never negative.** In words: no belief, on average, leaves you less surprised than the truth does. It is 0 exactly when $`\mathbf{q}=\mathbf{p}`$.

<details><summary>Why it is true (proof)</summary>

The curve $`\ln x`$ lies below its tangent at 1, so $`\ln x\le x-1`$, with equality only at $`x=1`$. Use it with $`x=q_i/p_i`$:

```math
-D_{\mathrm{KL}}(\mathbf{p}\,\Vert \,\mathbf{q})=\sum_ip_i\ln\frac{q_i}{p_i}\le\sum_ip_i\left(\frac{q_i}{p_i}-1\right)=\sum_iq_i-\sum_ip_i\le0
```

| Step | What happens |
|---|---|
| first $`=`$ | turning the fraction over changes the sign of a logarithm |
| $`\le`$ | each logarithm is replaced by something at least as large |
| second $`=`$ | multiply out: $`p_i\cdot\tfrac{q_i}{p_i}=q_i`$ |
| last $`\le0`$ | the $`p_i`$ add up to 1, and the $`q_i`$ to at most 1 |

(The sums run over outcomes with $`p_i>0`$.) So $`D_{\mathrm{KL}}\ge0`$. Equality needs $`q_i=p_i`$ everywhere. $`\blacksquare`$

</details>

**It is not a distance.** Swapping the two gives a different number (problem 4). And if the model gives probability 0 to something that happens, the divergence is infinite: never say never.

<details><summary>Story: two codebreakers and their measure</summary>

Solomon Kullback and Richard Leibler didn't work at a university. They were mathematicians at the American code-breaking agency NSA and published their measure in 1951. Their question suits that job: *given the data, how well can I tell two explanations apart?* Their paper uses the word *divergence* for how far apart two populations are, which explains the $`D`$.

That is also the best way to remember the order of the letters. $`\mathbf{p}`$ is what really sends the messages. $`\mathbf{q}`$ is the analyst's theory. The divergence says how quickly the messages will prove the theory wrong.

Sources: [Richard Leibler, NSA](https://nsa.gov/About-Us/Current-Leadership/Article-View/Article/1643904/dr-richard-a-leibler); [Richard Leibler, Wikipedia](https://en.wikipedia.org/wiki/Richard_Leibler).

</details>

### 3.6 The gradient: what you said minus the truth

With softmax and cross-entropy together ([Unit 8](U08_Gradients_Backprop.md), problem 7), for $`T=1`$:

```math
\frac{\partial L}{\partial\mathbf{z}}=\mathbf{q}-\mathbf{p}
```

> **Say it:** To see how the loss reacts to each score, compare what the model claimed with what was true. Claimed too much: push that score down. Claimed too little: pull it up.

<details open><summary>Piece by piece</summary>

| Piece | In plain words |
|---|---|
| $`\dfrac{\partial L}{\partial\mathbf{z}}`$ | one slope for each score: how fast the loss changes if you nudge it |
| $`\mathbf{q}`$ | what the model said |
| $`\mathbf{p}`$ | what was true |

The curly $`\partial`$ is said "partial" or simply "d". It warns you that there are several inputs and only one is being nudged.

</details>

The logarithm of the loss undoes the exponential of the softmax, so the gradient stays large as long as the model is badly wrong.

### 3.7 Perplexity: a number you can picture

```math
\text{perplexity}=e^{\text{average loss}}
```

> **Say it:** The model is as unsure as if it had to pick among this many equally likely words.

A perplexity of 20 means: as unsure as with a fair 20-sided die. The exponential undoes the logarithm and brings you back from "surprise" to "number of choices".

<details><summary>Story: invented for machines that listen</summary>

Perplexity wasn't invented for chatbots. Frederick Jelinek and his colleagues proposed it in 1977 for speech recognition. They wanted to say how hard a listening task is, and the size of the vocabulary turned out to be a poor measure. Out of 10 000 words, only a handful may fit after "good". What counts is how many words are *really* in play at each moment. Almost fifty years later, language models are still judged by the same number.

Source: [Perplexity, Wikipedia](https://en.wikipedia.org/wiki/Perplexity), which cites the 1977 paper.

</details>

### 3.8 Computing it safely

$`e^{1000}`$ is too large for any computer number. So subtract the largest score first. By 3.1 that changes nothing:

```math
\ln\sum_je^{z_j}=m+\ln\sum_je^{z_j-m},\qquad m=\max_jz_j
```

> **Say it:** Take the largest score out in front. Everything left in the exponent is zero or negative, so nothing can overflow.

This is the *log-sum-exp trick*. It is the reason why libraries want the raw scores for the loss, and not your probabilities.

## 4. Worked example

A model has a vocabulary of four words and gives the scores $`\mathbf{z}=(3,1,0,0)`$. Find the probabilities, the entropy, and the loss if the right word is (a) the first and (b) the second.

**Step 1: exponentials.** $`e^3=20.086`$, $`e^1=2.718`$, $`e^0=1`$, $`1`$. The sum is $`24.804`$.

**Step 2: divide.**

```math
\mathbf{q}\approx(0.810,\;0.110,\;0.040,\;0.040)
```

**Step 3: entropy.** The surprises $`-\ln q_i`$ are $`0.211,\;2.211,\;3.211,\;3.211`$. Their weighted average is

```math
H(\mathbf{q})\approx0.171+0.242+0.129+0.129=0.672\text{ nats}
```

The maximum would be $`\ln4=1.386`$, so the model is fairly sure.

**Step 4: the loss.** (a) $`-\ln0.810=\mathbf{0.211}`$. (b) $`-\ln0.110=\mathbf{2.211}`$.

*Notice:* the two differ by exactly 2, the difference between the scores.

**Step 5: the gradient in case (b).** $`\mathbf{q}-\mathbf{p}=(0.810,\;-0.890,\;0.040,\;0.040)`$. It adds up to 0 ✓. A step against it raises the second score and lowers the others.

<details><summary>The same thing in Python</summary>

```python
import numpy as np

def softmax(z, T=1.0):
    z = np.asarray(z, float) / T
    e = np.exp(z - z.max())                  # the safe version from 3.8
    return e / e.sum()

q = softmax([3, 1, 0, 0])
print("probabilities", q.round(3))
print("entropy", round(-(q * np.log(q)).sum(), 3), " maximum", round(np.log(4), 3))
print("losses", (-np.log(q[:2])).round(3))
print("gradient", (q - np.array([0, 1, 0, 0])).round(3))
for T in (0.5, 1, 2):
    print("T =", T, softmax([2, 1, 0], T).round(2))
print("huge scores", softmax([1000, 1001]).round(3))
```

</details>

## 5. Scenarios

### Physics: the Boltzmann distribution

Molecules at temperature $`T`$ are found in a state of energy $`E`$ with probability

```math
p_i=\frac{e^{-E_i/kT}}{\sum_je^{-E_j/kT}}
```

That is the softmax with scores $`-E_i`$, and the word "temperature" in AI was borrowed from here. Cold matter sits in its lowest state. Hot matter spreads over all of them.

*Example: why the air gets thinner.* A molecule of mass $`m`$ at height $`h`$ has the energy $`mgh`$. So the density falls like $`e^{-mgh/kT}`$. For nitrogen at 15 °C, $`\tfrac{kT}{mg}\approx8.7`$ km: at that height the density would be down to $`1/e\approx37\%`$. (The real atmosphere isn't equally warm everywhere, so the figures differ a little.)

**Entropy is the same word, too.** A gas spreads through a room because there are vastly more ways to be spread out than to sit in one corner. "Most likely" and "highest entropy" are the same thing.

### AI/ML: choosing the next word

A chatbot computes scores for perhaps 100 000 words, and then draws one at random from the softmax.

- **Low temperature** (0.2): nearly always the top word. Good for code and facts.
- **High temperature** (1.2): more variety and more nonsense. Good for brainstorming.
- **Top-$`k`$ and top-$`p`$:** first throw away the unlikely words, then renormalise. 100 000 words with a tiny probability each still add up to a real risk.

### AI/ML: a big model teaches a small one

In *distillation* a small model learns from the probabilities of a large one, not just from the right answers. If the teacher says "cat 0.90, lynx 0.09, car 0.01", it also says that a lynx looks more like a cat than a car does. The loss is the KL divergence between the two, usually at a raised temperature, so that the small probabilities become visible.

### Where this comes back

- **Where the softmax comes from** ([Unit 12](U12_Constrained_Optimisation.md)): it maximises average score plus entropy.
- **Attention** ([Unit 15](U15_Transformer_Maths.md)) uses a softmax in every head of every layer.
- **VAEs** add a KL term that keeps the codes close to a standard Gaussian (problem 10).
- **Fine-tuning with feedback** uses a KL penalty to stop the model from moving too far from the original.

## 6. Mistakes to avoid

1. Applying the softmax twice. Loss functions in libraries usually expect raw scores and do the softmax themselves.
2. Swapping the two arguments of the KL divergence or the cross-entropy. The truth comes first, and the model is inside the logarithm.
3. Calling the KL divergence a distance. It isn't symmetric.
4. Mixing bits and nats. Say which logarithm you use.
5. Reading softmax outputs as honest confidence. A network can say 0.99 and be wrong much more often than 1% of the time. That must be checked (*calibration*).
6. Dividing by $`T`$ after the softmax. The temperature divides the *scores*.
7. Expecting the loss to reach 0. If the truth itself is random, the best possible loss is its entropy.
8. Computing $`\ln(\text{softmax})`$ in two steps with large scores. Use the safe version of 3.8.

## 7. Formula card

| | |
|---|---|
| Softmax | $`p_i=e^{z_i/T}/\sum_je^{z_j/T}`$ |
| Ratio | $`p_i/p_j=e^{(z_i-z_j)/T}`$ |
| Surprise | $`-\ln p`$ |
| Entropy | $`H(\mathbf{p})=-\sum p_i\ln p_i`$, between 0 and $`\ln n`$ |
| Cross-entropy | $`H(\mathbf{p},\mathbf{q})=-\sum p_i\ln q_i`$; one right answer: $`-\ln q_c`$ |
| KL divergence | $`\sum p_i\ln(p_i/q_i)=H(\mathbf{p},\mathbf{q})-H(\mathbf{p})\ge0`$ |
| Gradient | $`\partial L/\partial\mathbf{z}=\mathbf{q}-\mathbf{p}`$ |
| Perplexity | $`e^{\text{average loss}}`$ |
| Safe computation | subtract $`\max z`$ first |
| Gaussian to $`N(0,1)`$ | $`\tfrac12(\mu^2+\sigma^2-1-\ln\sigma^2)`$ |

**Blank-page test.** Without looking, write: the softmax and what the temperature does; why surprise must be a logarithm; entropy, cross-entropy and how KL connects them; the proof that KL is never negative; the gradient of the loss; the trick against overflow.

## 8. Practice

Work on paper, then open the [solutions](P02_Softmax_Entropy_KL_Solutions.md).

### Easy
1. Find the softmax of $`(\ln1,\ln2,\ln5)`$ without a calculator. What changes if you add 10 to every score?
2. Find the entropy in **bits** of $`\left(\tfrac12,\tfrac14,\tfrac18,\tfrac18\right)`$ and of $`\left(\tfrac14,\tfrac14,\tfrac14,\tfrac14\right)`$. Find yes/no questions that reach the first value on average.
3. The right word gets a probability of 0.5, 0.1 or 0.01. Find the loss in each case. What does one more factor of 10 cost?

### Medium
4. Find the KL divergence in both directions for $`\mathbf{p}=(0.5,0.5)`$ and $`\mathbf{q}=(0.9,0.1)`$.
5. Show that the softmax of two scores is the sigmoid of their difference.
6. A language model gives the four words of a sentence the probabilities $`0.5,\;0.25,\;0.1,\;0.8`$. Find the average loss and the perplexity. Why can't you just average the probabilities?

### Challenge
7. **Two energy levels (physics).** A molecule has two states with an energy gap $`\Delta E`$. (a) Find the share in the upper state as a function of $`T`$. (b) Evaluate it for $`kT=\Delta E`$. (c) What are the limits for $`T\to0`$ and $`T\to\infty`$? Can more than half of the molecules be in the upper state this way?
8. Use $`D_{\mathrm{KL}}\ge0`$ with a suitable $`\mathbf{q}`$ to prove that $`H(\mathbf{p})\le\ln n`$, with equality only for the uniform distribution.
9. A program computes the softmax of $`(1000,1001)`$ by the formula in 3.1 and returns `nan`. Explain why, and find the right answer by hand.
10. **The VAE penalty (AI).** For $`\mathbf{q}=N(\mu,\sigma^2)`$ and the target $`N(0,1)`$, show that $`D_{\mathrm{KL}}=\tfrac12(\mu^2+\sigma^2-1-\ln\sigma^2)`$. Evaluate it for $`\mu=1`$, $`\sigma=0.5`$. For which $`\mu`$ and $`\sigma`$ is it 0?
11. **Label smoothing (AI).** Instead of $`(1,0,0)`$ you train towards $`(0.9,0.05,0.05)`$. (a) Which prediction minimises the cross-entropy, and what is the loss there? (b) What happens to the scores during training with the hard target $`(1,0,0)`$, and why is the smoothed target gentler?

## 9. Read more

- **MacKay, *Information Theory, Inference, and Learning Algorithms*:** entropy, coding and their use in learning. The most readable source.
- **Bishop, *Pattern Recognition and Machine Learning*:** the section on information theory, and softmax classifiers.
- **Deisenroth, Faisal & Ong, *Mathematics for Machine Learning*:** chapter 6 for the probability behind this unit.
- **Hinton, Vinyals & Dean (2015), "Distilling the Knowledge in a Neural Network".**
