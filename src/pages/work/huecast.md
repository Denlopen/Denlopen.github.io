---
layout: ../../layouts/CaseStudy.astro
slug: huecast
---

## The problem

Moving a file between two devices usually needs something in common: the same network, a cable, a paired app. Sometimes there is none. Huecast needs only a screen and a camera.

## What I built

Built in a **team of 4** during the **ILMUcode: Jom Bina Hackathon** build week (1–8 December 2026). I built all of the inner workings myself; a teammate designed the web page.

- **Sender.** Gzips the file only if that makes it at least 10% smaller, and puts its name, size and SHA-256 hash in front of the bytes. A fountain code (Wirehair) then turns it into an endless stream of fresh blocks, each drawn as a QR code.
- **Several codes per frame.** Each frame carries two or three QR codes at once, one per colour of the screen's light (red, green and blue, or green and magenta as a sturdier fallback).
- **Fast encoder.** Using one fixed QR version and mask pattern cut the time to draw a code from 7.5 ms to 0.36 ms.
- **Receiver.** On every frame it measures how this camera sees each colour, then uses least squares to split the frame into one grey image per code. The codes are read in parallel Web Workers.

## Built on open source

Huecast uses three open-source libraries for the hard parts, bundled so the app works offline:

| Library | Used for |
|---|---|
| [Nayuki QR Code generator](https://github.com/nayuki/QR-Code-generator) | drawing QR codes |
| [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) (ZXing C++ in WebAssembly) | reading QR codes |
| [wirehair-wasm](https://github.com/kig/wirehair-wasm) ([Wirehair](https://github.com/catid/wirehair) in WebAssembly) | the fountain code |

My work is what connects them: the file format, the colour calibration and separation, and the receiver pipeline. Everything else is plain browser APIs: camera, canvas, Web Workers, Web Crypto and gzip.

## Built to be checked

- **Any missed frame is fine.** With a fountain code, every code is new, and any set of about as many codes as the file has blocks rebuilds it.
- **Nothing is offered until it is verified.** The rebuilt file's SHA-256 hash must match the one the sender sent.
- **Real-phone testing.** Every real-phone transfer so far has passed that check. A full benchmark is still in progress, so speed figures will follow once it's done.

## What I took from it

- **Measure the hardware, don't assume it.** Real cameras mix colours and overexpose bright white, so the receiver calibrates on every frame and the sender dims the white border.
- **Verify at the end, not along the way.** One checksum on the finished file proves the whole chain worked.

Code was written with an AI coding assistant under our direction; the idea, decisions and real-phone testing are the team's. Results of the hackathon are not out yet.

**Try it:** [mannnfiqq.github.io/huecast](https://mannnfiqq.github.io/huecast/). Open *Send* on a computer and *Receive* on a phone. The link below goes to the team repository; my mirror is at [Denlopen/huecast](https://github.com/Denlopen/huecast).
