---
layout: ../../layouts/CaseStudy.astro
slug: llm-server
---

## The problem

I wanted an always-on AI model for scheduled jobs and research while my main laptop is closed. The only spare machine was an old Lenovo laptop with a **GTX 1050 Mobile: 3 GB of video memory** and a GPU generation that current CUDA no longer supports. The AI agent it serves also needs a **64,000-token context window**.

## Two hard constraints

**1. The GPU is too old for current CUDA.** CUDA 13 targets newer cards only, so the distribution's build crashed. Vulkan worked but couldn't use flash attention on this generation. CUDA 12.9 still supports the card, so I built a **user-space CUDA 12 toolchain** (no system changes beyond one compiler) and compiled llama.cpp specifically for it.

**2. 64K tokens of context don't fit in 3 GB.** The model's memory cache for that much text is larger than the card. I kept the model weights on the GPU and moved the cache to system RAM, compressed to 8-bit. A hybrid model architecture that only caches 1 in 4 layers made long context much cheaper.

## Results

| Setup | Short reply | Reading a 12K-token prompt |
| --- | --- | --- |
| CPU only | 8.7 tok/s | n/a |
| Vulkan, tuned | 21 tok/s | 138 tok/s (87 s) |
| **CUDA 12, built for the card** | **22 tok/s** | **267 tok/s (45 s)** |

That is about **2× faster** prompt reading on the same hardware. It runs as a service that restarts on failure and starts at boot.

## Measured, not guessed

I built a benchmark of real agent tasks with checkable answers, plus a correctness check at 60,000 tokens. It changed the decision twice:

- **The fastest configuration was wrong.** Keeping a 4-bit cache fully on the GPU gave 14 tok/s, but returned gibberish at 58K tokens. It was rejected.
- **The smaller model wasn't smarter.** A 2B model was 3× faster but got stuck in loops with "thinking" on and failed multi-step tasks with it off. The 4B model passed every task.

## What I took from it

- **Test correctness at full scale, not just speed.** The bug only appeared near the limit.
- **Read the answers yourself.** One of my own lenient checkers marked a wrong answer as a pass.
- **Check the real constraint first.** The cache, not the model, was what didn't fit.
