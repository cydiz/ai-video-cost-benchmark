# Seedance 2.6 & Flash vs Live Studio Peers (Tracker)

> **Last updated:** 2026-12-17  
> **Important disclosure:** This repository tracks verified live per-clip credit rates alongside publicly announced model specifications. **Seedance 2.6** and **Seedance 2.6 Flash** are **not** included in `data/video-model-pricing-2026-10-28.json` or `.csv` yet because live supplier API billing rates have not been independently verified. Mind Forge AI is an independent platform, not affiliated with ByteDance, Volcano Engine, BytePlus, Dreamina, or Jimeng.

---

## 1. Announcement Summary

- **Vendor / Event:** ByteDance Volcano Engine — FORCE 2026 (Shanghai)
- **Announcement Date:** December 16, 2026
- **Official Rollout Channels:** CapCut, Dreamina / Jimeng, Volcano Engine / BytePlus ModelArk APIs
- **Two Announced Tiers:**
  - **Seedance 2.6 (Flagship):** Adds native `4K` output alongside `1080p` and `720p` for final production deliverables.
  - **Seedance 2.6 Flash:** Targets faster, lower-cost iteration at `720p` and `1080p` (no native `4K`).
- **Reported Spec Highlights** *(from public Dec 16, 2026 launch coverage; exact API mode caps pending)*:
  - Extended single-take generation up to `45s` (vs `4–30s` on live Seedance 2.5)
  - Expanded multimodal reference inputs (reported up to `70` mixed image/video/audio inputs)
  - Native video editing, extension, and synchronized audio
  - Improved physical stability on fast, high-dynamic motion and tighter multi-step prompt adherence

---

## 2. Announced 2.6 vs Verified Live Peers (`$0.01 / credit`)

| Model | Status | Resolutions | Single-Pass Duration | Max Refs | Verified Rate (`2026-10-28`) | Sample Clips (`$0.01/cr`) |
|---|---|---|---|---|---|---|
| **Seedance 2.6 (Flagship)** | Announced *(API TBD)* | `720p / 1080p / 4K` *(announced)* | Up to `45s` *(reported)* | Up to `70` mixed *(reported)* | `TBD` | `TBD` |
| **Seedance 2.6 Flash** | Announced *(API TBD)* | `720p / 1080p` *(no 4K)* | Extended *(TBD)* | Expanded *(TBD)* | `TBD` | `TBD` |
| **[Seedance 2.5](https://mindforgeai.app/seedance-2-5-ai-video)** | **Live** | `480p / 720p / 1080p` (`MP4/MOV`) | `4–30s` | `6` images | `30 / 65 / 165 cr/s` | `5s 720p` = `$3.25` · `30s 480p` = `$9.00` · `30s 720p` = `$19.50` |
| **Seedance 2.0 Fast** | **Live** | `480p / 720p` (`MP4`) | `4–15s` | `2` images | `12 / 26 cr/s` | `5s 480p` = `$0.60` · `5s 720p` = `$1.30` |
| **[HappyWan (Wan 4.0)](https://mindforgeai.app/happywan-ai-video)** | **Live** | `480p / 720p / 1080p` (`21:9` incl.) | `2–45s` | `6` images | `14 / 26 / 52 cr/s` | `5s 720p` = `$1.30` · `30s 480p` = `$4.20` · `30s 720p` = `$7.80` |
| **MAGI-2** | **Live** | `1080p` (`21:9` incl.) | `4–30s` | `6` images | `20 cr/s` | `5s 1080p` = `$1.00` · `10s` = `$2.00` · `30s 1080p` = `$6.00` |
| **[MiniMax H3](https://mindforgeai.app/minimax-h3)** | **Live** | `SD` | `5, 10, 15s` | `2` images | Fixed `10 / 20 / 30 cr` | `5s` = `$0.10` · `10s` = `$0.20` · `15s` = `$0.30` |

---

## 3. Related Live Trackers & Guides

- **Seedance 2.6 & Flash Tracker (EN):** https://mindforgeai.app/seedance-2-6-ai-video
- **Seedance 2.6 与 Flash 追踪页（中文）：** https://mindforgeai.app/zh/seedance-2-6-ai-video
- **30-Second Single-Pass Comparison (up to 45s):** https://mindforgeai.app/30-second-ai-video-generator
- **Multi-Reference Video Models (up to 6 images live):** https://mindforgeai.app/reference-to-video
- **Pay-As-You-Go Overview (no subscription):** https://mindforgeai.app/pay-as-you-go-ai-video-generator
