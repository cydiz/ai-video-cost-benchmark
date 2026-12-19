# Unedited Same-Photo & Recorded Motion Benchmarks

All test clips listed below are **unedited raw MP4 outputs** recorded from live runs with transparent notes on both what held up and what cropped or drifted. No cherry-picked post-production composites or fabricated ratings are included.

---

## 1. White-Background Product Photo Comparison (CC0 Canon EOS R)

**Interactive side-by-side comparison page:** https://mindforgeai.app/minimax-h3-vs-veo-3-1  
**Dedicated Canon EOS R guest-case breakdown:** https://mindforgeai.app/canon-eos-r-image-to-video

- **Source Still:** CC0 front-view Canon EOS R camera photo on white studio background (`https://mindforgeai.app/case-studies/canon-eos-r/source.jpg`)
- **Goal:** Keep camera geometry and body lettering legible with subtle studio highlight motion rather than heavy camera orbit.

| Metric | MiniMax H3 (Live Free Guest — Dec 19, 2026) | MiniMax H3 (Archived Dec 10, 2026) | Veo 3.1 Fast Official (Studio Paid Tier) |
|---|---|---|---|
| **Recorded Output** | `5.17s`, `896×512` (16:9), H.264 MP4 + **native AAC LC stereo audio** (`32 kHz`, `127 kb/s`, `mean -14.0 dB / max -5.3 dB`), `854,772 B` | `5.17s`, `896×512` (16:9), silent H.264 MP4 (`649,349 B`, archived prior policy) | `8.00s`, `1280×720` (16:9), MP4 |
| **Raw Unedited MP4** | https://mindforgeai.app/case-studies/canon-eos-r-20261219/original.mp4 (`SHA-256: ee41e759096b1e8a7bf9610bd2142286c1bac5fdce8bffb3eefaa020f749abd4`) | https://mindforgeai.app/case-studies/canon-eos-r/original.mp4 | https://mindforgeai.app/case-studies/veo-fast-camera/result.mp4 |
| **Sampled Frames Sheet** | https://mindforgeai.app/case-studies/canon-eos-r-20261219/frames.jpg | https://mindforgeai.app/case-studies/canon-eos-r/frames.jpg | https://mindforgeai.app/case-studies/veo-fast-camera/frames.jpg |
| **Watermark** | **Zero `MindForgeAI.app` watermark** across all 6 sampled frames | Archived Dec 10 clip had lower-right `MindForgeAI.app` watermark under prior policy | No `MindForgeAI.app` watermark in 3 sampled frames |
| **Lettering & Geometry** | `Canon` / `EOS` / `R` and body-cap lettering stayed sharp across 6 frames (`189.6s` observed wait) | `Canon` / `EOS` / `R` stayed legible across 6 sampled frames | Lettering stayed legible at `0s`, `4s`, and `7.96s` |
| **Honest Limitation Noted** | Top/bottom white negative space still cropped from frame 1; subtle warm tabletop edge at bottom corners in frames 3–5s; auto-generated soft ambient piano audio | Top/bottom white negative space cropped from frame 1 — add extra white padding around e-commerce stills | Camera body rotates slightly near `7.96s` despite locked-view prompt |
| **Configured Studio Credit Cost** | Free 5s no-sign-up guest preview (no watermark, native audio, shared daily limits) or `10 cr` (`$0.10`) in Studio (`30` free trial credits on sign-up) | Superseded Dec 18, 2026 | `192 cr` (`$1.92` at `$0.01/cr` via `$10 / 1,000 cr` pack) |

---

## 2. Recorded MiniMax H3 Text-to-Video SHA-256 Verification Logs

| Case ID | Aspect / Res | Requested vs Observed Duration | Observed Generation Wait | Audio | File Size (Bytes) | SHA-256 | Honest Review |
|---|---|---|---|---|---|---|---|
| `cup` | `16:9` (`896×512`) | `5s` → `5.17s` | `87s` | No | `262,552` | `6c42b059e73a154e54c745b25607ab4bacff519802b0cf5b492da638abf5cbb2` | Stable ceramic cup and natural rising steam; lower cup base and saucer cropped despite whole-cup instruction. |
| `boat` | `9:16` (`512×896`) | `15s` → `15.08s` | `209s` | No | `2,105,578` | `b04a8a4283d03c3b5f619c4dcfba5f17c3c9d148a4248c480c31bc96f879f625` | Red paper boat stays fully visible with slow water drift; minor paper-edge variation across 15s SD draft. |

Raw files & visual posters:
- Cup clip: https://mindforgeai.app/case-studies/h3-20261111/cup.mp4
- Boat clip: https://mindforgeai.app/case-studies/h3-20261111/boat.mp4
