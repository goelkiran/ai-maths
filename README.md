# Maths for AI, from linear systems to transformers

Seventeen units that build the mathematics behind most AI and machine-learning algorithms, including transformers. Every unit starts with a picture, proves what it uses, and works with real numbers from **physics** and from **AI**.

**Read it as a website:** <https://goelkiran.github.io/ai-maths/> (best for formulas and pictures). It also works offline: download the repository and open `docs/index.html`.

The important formulas come with a sentence that says what they mean, and many are taken apart piece by piece in a table. Each unit explains its symbols and why these letters were chosen, and tells a true story or two, with sources. On the website you can also fold away notes, switch between light and dark, and move sliders to see what a parameter does.

## Who it is for

Anyone who wants to understand what an AI algorithm does, and not just call it. You need school algebra. Everything else, including derivatives, integrals and probability, is built up from the start. Python is useful but not required.

## How to use it

1. **If formulas look like a foreign language,** read [How to read maths](How_to_Read_Maths.md) first. It takes 15 minutes.
2. **Take the diagnostic test** (34 questions, about 50 minutes). It shows which units you can skim.
3. **Work through the units in order, on paper.** Do the odd-numbered problems. Keep the even-numbered ones for reviews.
4. **Let the tracker bring units back** after 1, 3, 7, 21 and 60 days. For each review, write the main ideas on a blank page and solve one new problem.

Your answers and dates stay in your own browser.

## The units

| Unit | Physics in it | AI in it |
|---|---|---|
| [1. Linear systems](units/U01_Linear_Systems.md) | circuit currents, heat in a rod | fitting a line, causal masks |
| [2. Matrices and determinants](units/U02_Matrices_Determinants.md) | rotations, change of volume | network layers, shapes in attention |
| [3. Vector spaces and rank](units/U03_Vector_Spaces_Rank.md) | which formulas are possible | LoRA, redundant features |
| [4. Norms and orthogonality](units/U04_Norms_Orthogonality.md) | a block on a slope, mirrors | embeddings, regression, ridge |
| [5. Eigenvalues](units/U05_Eigenvalues.md) | coupled springs | PageRank, exploding gradients |
| [6. SVD](units/U06_SVD.md) | stretching rubber | recommenders, compression |
| [7. Derivatives](units/U07_Limits_Derivatives.md) | falling, cooling | activation functions |
| [P1. Probability basics](units/P01_Probability_Basics.md) | speed of air molecules | why attention divides by √d, dropout |
| [8. Gradients and backpropagation](units/U08_Gradients_Backprop.md) | force from energy | softmax gradient, backprop |
| [P2. Softmax, entropy and KL](units/P02_Softmax_Entropy_KL.md) | the Boltzmann distribution | language-model loss, temperature |
| [9. Taylor series and the Hessian](units/U09_Taylor_Hessian.md) | the pendulum, stability | XGBoost, saddle points |
| [10. Gradient descent and convexity](units/U10_Gradient_Descent_Convexity.md) | a ball in thick oil | logistic regression, feature scaling |
| [11. Optimisers](units/U11_Optimisers.md) | momentum and drag | Adam, AdamW, warm-up |
| [12. Constraints and duality](units/U12_Constrained_Optimisation.md) | tension in a string | where the softmax comes from |
| [13. PCA](units/U13_PCA.md) | principal axes of a body | smaller embeddings, autoencoders |
| [14. SVM and kernels](units/U14_SVM_Kernels.md) | a plate held by forces | the kernel inside attention |
| [15. The maths of a transformer](units/U15_Transformer_Maths.md) | attention as interacting particles | a full forward and backward pass by hand |

Each unit has a separate file with full solutions.

## Is it correct?

`python scripts/check_all.py` recomputes the numbers in the units, the solutions and the test, runs the printed code, and tests the links. It needs NumPy. The proofs were checked by reading, not by a machine. If you find a mistake, please [open an issue](https://github.com/goelkiran/ai-maths/issues).

To rebuild the website after a change, run `python scripts/build_site.py` and commit `docs/`.

## Books

Each unit ends with suggestions. The ones used most:

- M. P. Deisenroth, A. A. Faisal, C. S. Ong, *Mathematics for Machine Learning* (free at [mml-book.github.io](https://mml-book.github.io))
- G. Strang, *Introduction to Linear Algebra*
- C. C. Aggarwal, *Linear Algebra and Optimization for Machine Learning*
- E. Kreyszig, *Advanced Engineering Mathematics*
- G. B. Thomas, R. L. Finney, *Calculus and Analytic Geometry*
- K. Hoffman, R. Kunze, *Linear Algebra*

## Licence and credits

By Kiran Kumar, written with AI assistance. Text and figures: [CC BY 4.0](LICENSE). Code in `scripts/` and in the units: [MIT](LICENSE-CODE). Formulas are drawn with [KaTeX](https://katex.org) (MIT, included in `docs/assets/katex`).
