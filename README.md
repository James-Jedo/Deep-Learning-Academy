# Deep Learning Academy — v0.8

A local-first interactive learning platform for understanding deep learning concepts through structured lessons, worked examples, quizzes and browser-based mathematical laboratories.

## What's included

### Carried forward from v0.6
- Responsive dashboard, dark/light theme and navigation.
- Interactive single-neuron classroom and activation-function explorer.
- Multi-layer network and forward-propagation simulator.
- Structured learning paths with lesson-specific explanations, worked examples and three-question knowledge checks.
- Lesson progression: the next lesson in a track unlocks after passing the previous quiz (67% pass mark).
- Highest passing scores stored locally in the browser.

### New in v0.8
- **Core Concepts reference:** 24 searchable terms grouped by topic, each with a definition, plain-language intuition and example. Includes linearity vs non-linearity, layers, neurons, weights, biases, parameters, activations, forward propagation, loss, gradients, learning rate, backpropagation, epochs, batches, overfitting, generalization, CNNs and transfer learning.
- **Loss Function Lab:** adjust a binary target and prediction; compare squared error, absolute error and binary cross-entropy in real time, with a worked categorical cross-entropy example.
- **Gradient Descent Lab:** adjust the starting parameter and learning rate, run updates, inspect the loss curve and see a numerical iteration table.
- **Backpropagation Lab:** adjust a neuron's weight and bias; inspect its sigmoid prediction, binary cross-entropy, output gradient and chain-rule derivatives; apply one illustrative gradient update.
- Existing learning lessons now point learners to the Core Concepts glossary for terminology support.

## Important learning distinction
The v0.8 laboratories calculate teaching examples in the browser. They do not load a dataset, train a real model, or produce evidence of model performance. The AI Laboratory remains a future integration point for genuine PyTorch training workflows.

## Run locally

Requirements: Node.js 18+ recommended.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

For a production build:

```bash
npm run build
npm run preview
```

## Progress storage
Lesson progress is stored in browser localStorage on the current device/browser. It is not cloud-synced and is not institutional grading.

## Version
`0.7.0`


## v0.8 — Visual Examples

This release adds a Visual Examples classroom with seven selectable, interactive topics:

- Artificial neuron: adjust input, weight and bias; inspect the weighted sum and ReLU output.
- Layers: explore a labeled input/hidden/output network and vary the number of hidden units shown.
- Linearity: compare a linear mapping with an affine mapping and inspect the bias offset.
- Activation functions: compare ReLU, Leaky ReLU and sigmoid with a live input/output point.
- Gradient descent: step through updates on a quadratic loss curve while changing the starting parameter and learning rate.
- CNN convolution: inspect a 3×3 patch and switch between simple vertical- and horizontal-edge filters.
- Transfer learning: compare feature extraction with fine-tuning.

The Visual Examples page is available from the Learn navigation and from the Core Concepts reference. Diagrams are illustrative; calculations are explicitly labeled and use the displayed educational examples. This release does not claim to train a real machine-learning model.
