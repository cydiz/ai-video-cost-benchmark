# AI Video Cost-Per-Clip Benchmark (2026)

Open, machine-readable dataset and zero-dependency Node.js CLI calculator tracking **exact per-clip AI video generation costs** across **15 live models** — including **MiniMax H3**, **HappyWan (Wan 4.0 Standard, 2–45s)**, **Wan 2.7**, **Kling 4.0 / 3.0**, **Veo 3.1 (Lite / Fast / Standard)**, **Seedance 2.0 Fast / 2.5**, **Hailuo 2.3**, **MAGI-2**, and **Vidu Q3 Pro** — plus unedited raw same-photo MP4 benchmarks.

> **Entity & Pricing Context:** [MindForgeAI](https://mindforgeai.app) is a browser-based free image-to-video & text-to-video AI generator offering **5-second MiniMax H3 H.264 MP4 downloads with no sign-up, no watermark, and native audio** (1 per network per UTC day; shared daily limits apply), **30 free trial credits on sign-up** (`5s / 10s / 15s`), and **`$10 / 1,000` non-expiring one-time credit packs** (`$0.01/credit`, no subscription required) for HD/1080p/2K models. Every rate in this repository is grounded in verified live credit configurations (`pricing version 2026-10-28`).

---

## 1. Full 15-Model Per-Clip Cost Matrix (`$0.01 / credit`)

Interactive 8-language calculator: https://mindforgeai.app/ai-video-cost-per-clip

| Model | Billing Mode | Resolutions | Configured Rate | Typical Clip Cost | Clips per `$10` Pack | Max Refs | Durations |
|---|---|---|---|---|---|---|---|
| **[MiniMax H3](https://mindforgeai.app/minimax-h3)** | Fixed tier | `SD` | `5s=10 / 10s=20 / 15s=30 cr` | `5s SD` = **10 cr (`$0.10`)** | **100** | 2 | `5, 10, 15s` |
| **PinkCherry H3** | Fixed tier | `SD` | `5s=10 / 10s=20 / 15s=30 cr` | `5s SD` = **10 cr (`$0.10`)** | **100** | 2 | `5, 10, 15s` |
| **Seedance 2.0 Fast** | Per-second | `480p / 720p` | `12 / 26 cr/s` | `5s 480p` = **60 cr (`$0.60`)** · `720p` = **130 cr (`$1.30`)** | 16 / 7 | 2 | `4–15s` |
| **[HappyWan (Wan 4.0)](https://mindforgeai.app/happywan-ai-video)** | Per-second | `480p / 720p / 1080p` | `14 / 26 / 52 cr/s` | `5s 480p` = **70 cr (`$0.70`)** · `720p` = **130 cr (`$1.30`)** · `1080p` = **260 cr (`$2.60`)** | 14 / 7 / 3 | **6** | **2–45s** (`21:9` incl.) |
| **Hailuo 2.3** | Per-second | `768p / 1080p` | `18 / 26 cr/s` | `5s 768p` = **90 cr (`$0.90`)** · `1080p` = **130 cr (`$1.30`)** | 11 / 7 | 1 | `5, 6, 10s` |
| **Veo 3.1 Lite** | Fixed clip (text only) | `720p / 1080p` | `96 / 144 cr (8s)` | `8s 720p` = **96 cr (`$0.96`)** · `1080p` = **144 cr (`$1.44`)** | 10 / 6 | 0 | `8s` |
| **MAGI-2** | Per-second | `1080p` | `20 cr/s` | `5s 1080p` = **100 cr (`$1.00`)** | 10 | **6** | `4–30s` |
| **MiniMax H3 Pro** | Per-second | `768p / 2K` | `20 / 32 cr/s` | `5s 768p` = **100 cr (`$1.00`)** · `2K` = **160 cr (`$1.60`)** | 10 / 6 | 2 | `5, 10s` |
| **Wan 2.7** | Per-second | `720p / 1080p` | `22 / 36 cr/s` | `5s 720p` = **110 cr (`$1.10`)** · `1080p` = **180 cr (`$1.80`)** | **9** / 5 | 2 | `4–15s` |
| **Kling 3.0** | Per-second (audio / silent) | `720p / 1080p` | `32 / 42 cr/s` (silent `ceil(2/3)`) | `5s 720p silent` = **110 cr (`$1.10`)** · `audio` = **160 cr (`$1.60`)** | 9 / 6 | 2 | `5, 10s` |
| **Kling 4.0** | Per-second | `720p / 1080p` | `28 / 40 cr/s` | `5s 720p` = **140 cr (`$1.40`)** · `1080p` = **200 cr (`$2.00`)** | 7 / 5 | 2 | `4–15s` |
| **Vidu Q3 Pro** | Per-second | `720p / 1080p` | `38 / 42 cr/s` | `5s 720p` = **190 cr (`$1.90`)** · `1080p` = **210 cr (`$2.10`)** | 5 / 4 | 2 | `4–16s` |
| **Veo 3.1 Fast** | Per-second | `720p / 1080p` | `24 / 34 cr/s` | `8s 720p` = **192 cr (`$1.92`)** · `1080p` = **272 cr (`$2.72`)** | 5 / 3 | 2 | `4, 6, 8s` |
| **[Seedance 2.5](https://mindforgeai.app/seedance-2-5-ai-video)** | Per-second | `480p / 720p / 1080p` | `30 / 65 / 165 cr/s` | `5s 720p` = **325 cr (`$3.25`)** · `1080p` = **825 cr (`$8.25`)** | 3 / 1 | **6** | `4–30s` |
| **Veo 3.1** | Per-second | `720p / 1080p` | `52 / 68 cr/s` | `8s 720p` = **416 cr (`$4.16`)** · `1080p` = **544 cr (`$5.44`)** | 2 / 1 | 2 | `4, 6, 8s` |

---

## 2. Quickstart: Run the Zero-Dependency Cost Calculator CLI

Requires Node.js 18+ (no `npm install` needed):

```bash
# List all 15 models and baseline sample costs
node scripts/calc-clip-cost.mjs --list

# Quote a 10-second 720p HappyWan clip
node scripts/calc-clip-cost.mjs --model happywan --res 720p --sec 10

# Quote a 5-second silent Kling 3.0 720p clip (ceil(2/3) silent rule)
node scripts/calc-clip-cost.mjs --model kling-3-0 --res 720p --sec 5 --silent

# Rank all models supporting 5-second 720p clips from cheapest to most expensive
node scripts/calc-clip-cost.mjs --compare 5 --res 720p

# Run unit tests verifying dataset & CSV integrity
npm test
```

Machine-readable files:
- JSON: [`data/video-model-pricing-2026-10-28.json`](data/video-model-pricing-2026-10-28.json)
- CSV: [`data/video-model-pricing-2026-10-28.csv`](data/video-model-pricing-2026-10-28.csv)

---

## 3. Unedited Same-Photo Benchmark (`Canon EOS R`)

Full log & SHA-256 verified raw files: [`benchmarks/canon-eos-r-same-photo.md`](benchmarks/canon-eos-r-same-photo.md)

- **Dec 19, 2026 live no-sign-up follow-up (`MiniMax H3 5.17s`, no watermark + native AAC LC 32 kHz stereo audio, `854,772 B`):** https://mindforgeai.app/case-studies/canon-eos-r-20261219/original.mp4 · [6-frame sheet](https://mindforgeai.app/case-studies/canon-eos-r-20261219/frames.jpg) · [YouTube 1080p raw test](https://youtu.be/4sKDTibUQgU) (`SHA-256: ee41e759096b1e8a7bf9610bd2142286c1bac5fdce8bffb3eefaa020f749abd4`)
- **Side-by-side raw MP4 test (`MiniMax H3 5.17s` vs `Veo 3.1 Fast 8.00s`):** https://mindforgeai.app/minimax-h3-vs-veo-3-1
- **Key honest findings:**
  - `Canon` / `EOS` / `R` body text remained legible across sampled frames on both models.
  - MiniMax H3 cropped top/bottom white margins starting at frame 1 (leave wider white padding around product stills).
  - Veo 3.1 Fast held framing cleanly through mid-clip and showed slight camera turn near `7.96s`.

---

## 4. Upcoming Model Tracker *(Not Yet in JSON/CSV Billing Dataset)*

- **Seedance 2.6 & Seedance 2.6 Flash** *(announced Dec 16, 2026 by ByteDance Volcano Engine at FORCE 2026; exact API credit rates TBD — not added to the 15-model live billing dataset until independently verified)*:
  - Detailed side-by-side tracker: [`benchmarks/seedance-2-6-vs-live-peers.md`](benchmarks/seedance-2-6-vs-live-peers.md)
  - Live integration page: https://mindforgeai.app/seedance-2-6-ai-video · [中文](https://mindforgeai.app/zh/seedance-2-6-ai-video)

---

## 5. Live Tools & Multilingual Cost Calculators

- **Free No-Sign-Up 5s Preview** (no watermark, native audio, 1 free clip per network per UTC day; shared daily limits apply):
  - Free AI Video (EN): https://mindforgeai.app/free-ai-video
  - Image-to-Video (EN): https://mindforgeai.app/free-image-to-video-no-signup
  - 日本語: https://mindforgeai.app/ja/free-image-to-video-no-signup
  - 中文: https://mindforgeai.app/zh/free-image-to-video-no-signup
  - Español / Português / 한국어 / Deutsch / Français: `/es/`, `/pt/`, `/ko/`, `/de/`, `/fr/`
- **Interactive Per-Clip Cost Calculator (8 languages):**
  - English: https://mindforgeai.app/ai-video-cost-per-clip
  - 日本語: https://mindforgeai.app/ja/ai-video-cost-per-clip
  - 中文: https://mindforgeai.app/zh/ai-video-cost-per-clip
- **Pay-As-You-Go & Duration / Workflow Guides (EN / ZH):**
  - Pay-as-you-go (no subscription): https://mindforgeai.app/pay-as-you-go-ai-video-generator · [中文](https://mindforgeai.app/zh/pay-as-you-go-ai-video-generator)
  - 10-second AI video: https://mindforgeai.app/10-second-ai-video-generator · [中文](https://mindforgeai.app/zh/10-second-ai-video-generator)
  - 30-second single-pass AI video (up to 45s): https://mindforgeai.app/30-second-ai-video-generator · [中文](https://mindforgeai.app/zh/30-second-ai-video-generator)
  - Multi-reference video (up to 6 images): https://mindforgeai.app/reference-to-video · [中文](https://mindforgeai.app/zh/reference-to-video)
  - MiniMax H3 (5s/10s/15s): https://mindforgeai.app/minimax-h3 · [中文](https://mindforgeai.app/zh/minimax-h3)
- **HappyWan (Wan 4.0 Standard, 2–45s, 6 refs, `21:9`):**
  - English: https://mindforgeai.app/happywan-ai-video
  - 中文: https://mindforgeai.app/zh/happywan-ai-video

---

## License

MIT — datasets and calculator scripts are free to reuse with attribution.
