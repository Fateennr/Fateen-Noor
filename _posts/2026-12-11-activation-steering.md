---
layout: default
title: "Can LLMs reason out human interpretted concepts mathematically?"
subtitle: "My first writeup attempt. In this experiment I tried to apply a interpretability technique to figure out the human understandable concept ( like hate, love, or even hunger etc.) to steer the LLM's next response"
---

# Steering GPT-2 toward animals without training
 
"I started shivering when I realised I was gonna win this." We read excitement in that instantly. Can we find where a language model holds a concept, and push on it? I started with a concrete one, animals, on GPT-2 small (12 layers, 768 hidden dimensions).
 
The method is activation steering, inspired by [Contrastive Activation Addition](https://arxiv.org/abs/2312.06681) (Rimsky et al., ACL 2024).
 
## Method
 
The steering vector is the difference between two average activations, taken at the last token of each sentence after block 6.
 
$$
s = \mu_{\text{animal}} - \mu_{\text{neutral}} \qquad h' = h + \lambda s
$$
 
<!-- ![Steering pipeline, layer 6, λ = 4]( {{ '/assets/steering_pipeline.svg' | relative_url }}) -->
<p align="center">
    <img src="/portfolio/assets/steering_pipeline.svg" alt="Steering pipeline" width="540">
</p>

A PyTorch forward hook does the whole intervention and is removed afterwards:
 
```python
@contextlib.contextmanager
def steering(vec, layer, lam):
    delta = lam * vec
    def hook(module, inp, out):
        if isinstance(out, tuple):
            return (out[0] + delta,) + tuple(out[1:])
        return out + delta
    handle = model.transformer.h[layer].register_forward_hook(hook)
    try:
        yield
    finally:
        handle.remove()
```
 
At layer 6 the vector's norm is 11.79, against a typical activation norm of 82.33. With λ = 4 the added vector is about 57% of that size, so this is a strong push.
 
This is a simplified, CAA-style difference of means. The original paper builds its vectors from tightly matched contrastive pairs on Llama 2.
 
## Data and sanity check
 
I wrote 20 animal sentences and 20 neutral ones with loosely similar structure, such as "The dog barked loudly at the mailman" and "The mailman handed over a stack of letters".
 
Before steering, I checked whether the direction separates sentences it was not built from. Each activation is centred on the midpoint of the two means and projected onto the unit vector of s.
 
<!-- ![Projection of 10 held-out sentences onto s](images/heldout.png) -->
 
Ten sentences are too few for a firm accuracy claim. Treat this as a sanity check, not an evaluation.
 
## Results
 
Steering moved both the next-token probabilities and the generated text toward animals.
 
### Next-token probability
 
I summed the probability of 47 single-token animal words on six unrelated prompts. It rose on all six. The absolute values stay under 1%, so the most likely next tokens are still ordinary words like "a" and "the".
 
<!-- ![Next-token animal probability before and after steering](images/next-token.png)
  -->
### Steering strength
 
Animal probability climbs steadily with positive λ, while random vectors of the same norm (mean of five) stay nearly flat. Negative λ has little room to show an effect because the baseline is already close to zero.
 
<!-- ![Animal probability against steering strength](images/strength-sweep.png) -->
 
### Generated text
 
I sampled 20 continuations of 30 tokens for each of the six prompts (top-k 50, same seed per condition).
 
| Condition | Samples with an animal word | Animal words / all words |
| --- | --- | --- |
| No steering | 2.5% | 0.13% |
| Animal vector, λ = 4 | 59.2% | 3.64% |
| Random vector, λ = 4 | 2.5% | 0.21% |
 
One steered sample: "The best part of the trip was when you can be rescued by a huge black buffalo gizzard or a big cat or a tiger…"
 
The concept shows up clearly, but fluency appears to suffer. I have not measured it yet.
 
## Layer sweep: read with care
 
Layer 11 shows a ratio of roughly 800 over the unsteered baseline, far above every other layer. This does not show that the last layer represents animals best.
 
<!-- ![Layer sweep, steered over unsteered animal probability](images/layer-sweep.png) -->
 
A likely explanation is that a vector added after the final block goes almost straight to the output layer. It can boost animal tokens without the model processing anything further. The vector's size also differs by layer, so λ = 4 is not an equal push everywhere.
 
## Limitations and next steps
 
This shows that the direction causally pushes GPT-2 toward animal words. It does not show that GPT-2 "understands" animals.
 
- **Confounds:** s may also capture nouns, sentence structure or particular vocabulary.
- **Small data:** 40 sentences to build the vector, 10 to check it.
- **Narrow metric:** a fixed word list, with some ambiguous words such as "bear" and "seal".
- **Controls:** random vectors only; another concept's vector would be a harder test.
- **Scale:** one small model and one concept.
 
Next I want to scale the layer sweep by activation norm, measure fluency, and try kindness, cruelty, happiness and sadness. Do their directions overlap, and can they be combined?
 
[Notebook on Colab](https://colab.research.google.com/drive/1vp1onF36AfXYgsQHmNhX_S85HGw0bY6C?usp=sharing). Feedback and collaborators are welcome.