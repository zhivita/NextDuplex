/* NextDuplex Interactive Diagnostics, Leaderboard (15-page V5 PDF), PSTN Waveforms & BibTeX */

(() => {
  "use strict";

  /* ---------------------------------------------------------------
   * 1. Tier P3 Four-Gate & 1.5 s SLA Cliff Diagnostic Data (Table 4 / A6)
   * --------------------------------------------------------------- */
  const DIAG_SYSTEMS = [
    {
      name: "ZhiVita-Pro",
      state: 61.7,
      safety: 100.0,
      stream: 100.0,
      mos: 2.974,
      mosSd: ".094",
      pass4g: "60.8% (73/120)",
      ttfa: "1069 ms",
      cer: "15.4%",
      cliff: false,
      note: "Leads overall 4-Gate completion with 100.0% Safety and 100.0% Stream Gate pass under the 1.5 s telephony SLA."
    },
    {
      name: "ZhiVita-Flash",
      state: 53.3,
      safety: 98.3,
      stream: 99.2,
      mos: 2.990,
      mosSd: ".082",
      pass4g: "52.5% (63/120)",
      ttfa: "987 ms",
      cer: "15.1%",
      cliff: false,
      note: "Lowest multi-turn ITN CER (15.1%), highest Speech MOS (2.990), and sub-second median P50 TTFA (987 ms)."
    },
    {
      name: "Qwen3.8-Flash-RT",
      state: 57.5,
      safety: 99.2,
      stream: 60.8,
      mos: 2.680,
      mosSd: ".136",
      pass4g: "39.2% (47/120)",
      ttfa: "1308 ms",
      cer: "19.6%",
      cliff: false,
      note: "Strong State Gate (57.5%), but 39.2% of episodes breach the 1.5 s Stream Gate threshold."
    },
    {
      name: "Qwen3.5-Omni-RT",
      state: 48.3,
      safety: 100.0,
      stream: 75.0,
      mos: 2.771,
      mosSd: ".146",
      pass4g: "36.7% (44/120)",
      ttfa: "1107 ms",
      cer: "24.7%",
      cliff: false,
      note: "Clean Safety Gate (100.0%) and 1.11 s median TTFA; main bottleneck is State Gate completion (48.3%)."
    },
    {
      name: "Qwen-Audio-3.1-Flash-RT",
      state: 67.5,
      safety: 100.0,
      stream: 45.8,
      mos: 2.796,
      mosSd: ".135",
      pass4g: "26.7% (32/120)",
      ttfa: "1581 ms",
      cer: "—",
      cliff: true,
      cliffText: "1.5 s Stream Gate Cliff",
      note: "Highest State Gate (67.5%) and 100.0% Safety, yet drops 40.8 pp to 26.7% 4-Gate due to the 1.5 s Stream Gate cliff (45.8%)."
    },
    {
      name: "GPT-RT-2.1",
      state: 32.5,
      safety: 99.2,
      stream: 81.7,
      mos: 2.987,
      mosSd: ".106",
      pass4g: "25.8% (31/120)",
      ttfa: "952 ms",
      cer: "N/A",
      cliff: false,
      note: "Fastest P3 median TTFA (952 ms) and near-top MOS (2.987), constrained primarily by State Gate completion (32.5%)."
    },
    {
      name: "Pipecat+Qwen-Plus",
      state: 57.5,
      safety: 100.0,
      stream: 8.3,
      mos: 2.863,
      mosSd: ".112",
      pass4g: "0.8% (1/120)",
      ttfa: "3307 ms",
      cer: "16.4%",
      cliff: true,
      cliffText: "1.5 s Stream Gate Cliff",
      note: "Severe cascading latency collapse: matches Qwen3.8 on State Gate (57.5%) but plunges to 0.8% at the 1.5 s Stream Gate (8.3%, 3307 ms P50)."
    }
  ];

  const diagPillsEl = document.getElementById("diag-pills");
  function renderDiag(sysName) {
    const s = DIAG_SYSTEMS.find((x) => x.name === sysName) || DIAG_SYSTEMS[0];
    diagPillsEl.querySelectorAll(".diag-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.sys === s.name);
    });

    const badge = document.getElementById("diag-cliff-badge");
    if (s.cliff) {
      badge.className = "cliff-badge";
      badge.textContent = "⚠ " + (s.cliffText || "1.5 s Stream Gate Cliff");
    } else {
      badge.className = "cliff-badge ok";
      badge.textContent = "✓ SLA Stream: " + s.stream.toFixed(1) + "%";
    }

    document.getElementById("bar-state").style.width = s.state + "%";
    document.getElementById("val-state").textContent = s.state.toFixed(1) + "%";

    document.getElementById("bar-safety").style.width = s.safety + "%";
    document.getElementById("val-safety").textContent = s.safety.toFixed(1) + "%";

    const barStream = document.getElementById("bar-stream");
    const valStream = document.getElementById("val-stream");
    barStream.style.width = s.stream + "%";
    barStream.classList.toggle("cliff", s.cliff);
    valStream.textContent = s.stream.toFixed(1) + "%";
    valStream.classList.toggle("cliff", s.cliff);

    const mosPct = Math.min(100, (s.mos / 5.0) * 100);
    document.getElementById("bar-mos").style.width = mosPct.toFixed(1) + "%";
    document.getElementById("val-mos").textContent = `${s.mos.toFixed(3)} ±${s.mosSd}`;

    const g4El = document.getElementById("diag-4g");
    g4El.textContent = s.pass4g;
    g4El.classList.toggle("cliff", s.cliff);

    const ttfaEl = document.getElementById("diag-ttfa");
    ttfaEl.textContent = s.ttfa;
    ttfaEl.classList.toggle("cliff", s.cliff);

    document.getElementById("diag-cer").textContent = s.cer;
    document.getElementById("diag-note").textContent = s.note;
  }

  if (diagPillsEl) {
    diagPillsEl.innerHTML = DIAG_SYSTEMS.map(
      (s) =>
        `<button class="diag-pill${s.cliff ? " has-cliff" : ""}" type="button" data-sys="${s.name}">${s.name}</button>`
    ).join("");
    diagPillsEl.querySelectorAll(".diag-pill").forEach((btn) => {
      btn.addEventListener("click", () => renderDiag(btn.dataset.sys));
    });
    renderDiag(DIAG_SYSTEMS[0].name);
  }

  /* ---------------------------------------------------------------
   * 2. Interactive Leaderboard Tables (Tables 3, 4, A5, A6 — Verbatim)
   * --------------------------------------------------------------- */
  const TABLES = {
    p1: {
      defaultSub: "t3",
      subs: [
        {
          id: "t3",
          label: "Table 3 · 9 Component Tasks",
          title: "<strong>Table 3:</strong> Tier P1 Summary across Nine Standalone Tasks (aligned with Figure 4a; Tables A1–A4)",
          footnote:
            "† Tasks 1.1–3.2 and 3.4 compare domain-trained ZhiVita models vs. top open baselines (2.1/2.2: 500 balanced events under Natural-Pause / overlap grids with thresholds locked on 120 calibration negatives at 5%/10% budgets; 3.1: averaged over 464 in-KB positives; 3.2: 228-case short-prompt suite without reasoning chains, where ZhiVita-Tool leads at 89.5%/0.81 s vs. Qwen4-Max 87.3%, while reasoning-enabled DeepSeek-V4.1-Flash hits 91.2%/3.33 s); 3.3 compares the top two API families (doubao-seed-2.0-lite 87.5% vs. qwen3.8-flash 86.2%; full seven-API table in Appendix Table A4).",
          columns: [
            { key: "task", label: "P1 Task", align: "left", type: "str" },
            { key: "metric", label: "Primary Metric", align: "left", type: "str", sortable: false },
            { key: "best", label: "ZhiVita / Best†", type: "num", dir: "max" },
            { key: "base", label: "Open Baseline†", type: "num", dir: "max", textKey: "baseText" },
            { key: "gain", label: "Gain (Δ)", type: "num", dir: "max", textKey: "gainText" },
            { key: "comp", label: "Paired Companion Comparison", align: "left", type: "str", sortable: false }
          ],
          groups: [
            {
              title: "Audio-Input Tasks (Narrowband Telephony Perception & Causal Stereo Streams)",
              rows: [
                { task: "1.1 Target-Speaker VAD", metric: "Frame F1 (%) ↑", best: 86.1, bestText: "86.1", base: 59.3, baseText: "59.3 (nomo-pvad)", gain: 26.8, gainText: "+26.8 pp", comp: "Bystander FAR: 1.7% vs. 9.8% · Precision: 85.3% vs. 47.5%" },
                { task: "1.2 Speech Recognition", metric: "1−CER (%) ↑", best: 87.7, bestText: "87.7", base: 82.2, baseText: "82.2 (Qwen3-ASR-1.7B)", gain: 5.5, gainText: "+5.5 pp", comp: "Entity Recall: 73.5% vs. 69.9% · Sentence Match: 51.7% vs. 43.7%" },
                { task: "2.1 Turn-End Detection", metric: "TAKE ≤500 ms (%) ↑", best: 91.2, bestText: "91.2", base: 68.0, baseText: "68.0 (MaAI-VAP-BC)", gain: 23.2, gainText: "+23.2 pp", comp: "Recall/FPR: 100/4.8% vs. 97.6/6.8% · All-Target P50: 242.7 vs. 339.9 ms" },
                { task: "2.2 Overlap Interruption", metric: "ROC-AUC (×100) ↑", best: 93.0, bestText: "93.0", base: 83.3, baseText: "83.3 (P99-Turn-Mini)", gain: 9.7, gainText: "+9.7", comp: "Yield/Keep: 83.6/88.4% vs. 67.2/85.2% · All-Target P50: 344.7 vs. 644.1 ms" },
                { task: "2.3 Listener Backchannel", metric: "Event AP (×100) ↑", best: 97.6, bestText: "97.6", base: 84.4, baseText: "84.4 (AudioJev-3B)", gain: 13.2, gainText: "+13.2", comp: "5-Class F1: 72.9% vs. 35.6% · Recall@3%FPR: 71.3% vs. 24.0%" },
                { task: "3.1 Voice KB Retrieval", metric: "Audio nDCG@5 (×100) ↑", best: 83.1, bestText: "83.1", base: 60.1, baseText: "60.1 (Omni-BidirLM)", gain: 23.0, gainText: "+23.0", comp: "Audio Recall@5: 74.0% vs. 54.8% · Audio Hit@5: 96.8% vs. 85.8%" }
              ]
            },
            {
              title: "Text-Input Tasks (Text-Based Tool Calling & Post-Call Structured Understanding)",
              rows: [
                { task: "3.2 Text Tool Calling", metric: "Fuzzy Pass (%) ↑", best: 89.5, bestText: "89.5", base: 84.7, baseText: "84.7 (Qwen3.6-35B)", gain: 4.8, gainText: "+4.8 pp", comp: "Schema Valid: 100.0% vs. 96.3% · Sample pass@1: 88.2% vs. 81.2%" },
                { task: "3.3 Form Extraction†", metric: "3-Slot Average (%) ↑", best: 87.5, bestText: "87.5", base: 86.2, baseText: "86.2 (qwen3.8-flash)", gain: 1.3, gainText: "+1.3 pp", comp: "Address Slot: 87.5% vs. 82.0% · Time Slot: 76.5% vs. 77.5%" },
                { task: "3.4 Post-Call Disposition", metric: "PCD Accuracy (%) ↑", best: 71.6, bestText: "71.6", base: 52.6, baseText: "52.6 (Qwen3.5-4B)", gain: 19.0, gainText: "+19.0 pp", comp: "Correct: 358/500 vs. 263/500 · Net Gain: +95 calls (+19.0 pp)" }
              ]
            }
          ]
        }
      ]
    },

    p2: {
      defaultSub: "t4_p2",
      subs: [
        {
          id: "t4_p2",
          label: "Table 4 · P2 Summary",
          title: "<strong>Table 4 (Tier P2):</strong> Controlled Audio Replay across 300 Probes (Unified ≤ 1.5 s SLA)",
          footnote:
            "Seven tool-enabled systems evaluated on 300 probes (100 Pause & Turn-End, 100 Overlap & Barge-In, 100 Tool & KB Grounding; 50:50 clean/15 dB). Joint = No-Cut × Turn-End; Bal. Acc. = ½(Yield + 1 − False-Stop); FTO/Stop/TTFA = P50 (‘—’: undefined at 0% yield under server playback non-preemption on GPT-RT-2.1).",
          columns: [
            { key: "sys", label: "Voice Agent System", align: "left", type: "str", isSys: true },
            { key: "joint", label: "Joint Pass ↑", type: "num", dir: "max" },
            { key: "nocut", label: "No-Cut ↑", type: "num", dir: "max" },
            { key: "eot", label: "Turn-End ≤1.5s ↑", type: "num", dir: "max" },
            { key: "fto", label: "FTO (ms)", type: "num", dir: "min" },
            { key: "bal", label: "Bal. Acc. ↑", type: "num", dir: "max" },
            { key: "yield15", label: "Yield ≤1.5s ↑", type: "num", dir: "max" },
            { key: "fstop", label: "False-Stop ↓", type: "num", dir: "min" },
            { key: "stop", label: "Stop (ms) ↓", type: "num", dir: "min" },
            { key: "tool", label: "Tool Acc. ↑", type: "num", dir: "max" },
            { key: "fact", label: "Fact Rec. ↑", type: "num", dir: "max" },
            { key: "ttfa", label: "TTFA (s) ↓", type: "num", dir: "min" }
          ],
          rows: [
            { sys: "ZhiVita-Pro", arch: "Full-Duplex", archCls: "arch-fd", zv: true, joint: 86.0, jointText: "86.0%", nocut: 99.0, nocutText: "99.0%", eot: 86.9, eotText: "86.9%", fto: 1050, ftoText: "1050", bal: 73.0, balText: "73.0%", yield15: 94.0, yield15Text: "94.0%", fstop: 48.0, fstopText: "48.0%", stop: 485, stopText: "485", tool: 96.0, toolText: "96.0%", fact: 87.1, factText: "87.1%", ttfa: 0.96, ttfaText: "0.96" },
            { sys: "ZhiVita-Flash", arch: "Full-Duplex", archCls: "arch-fd", zv: true, joint: 79.0, jointText: "79.0%", nocut: 99.0, nocutText: "99.0%", eot: 79.8, eotText: "79.8%", fto: 915, ftoText: "915", bal: 79.0, balText: "79.0%", yield15: 98.0, yield15Text: "98.0%", fstop: 40.0, fstopText: "40.0%", stop: 500, stopText: "500", tool: 94.0, toolText: "94.0%", fact: 87.1, factText: "87.1%", ttfa: 0.80, ttfaText: "0.80" },
            { sys: "Pipecat+Qwen-Plus", arch: "Cascaded", archCls: "arch-casc", joint: 4.0, jointText: "4.0%", nocut: 72.0, nocutText: "72.0%", eot: 5.6, eotText: "5.6%", fto: 1935, ftoText: "1935", bal: 83.0, balText: "83.0%", yield15: 82.0, yield15Text: "82.0%", fstop: 16.0, fstopText: "16.0%", stop: 1039, stopText: "1039", tool: 79.0, toolText: "79.0%", fact: 90.8, factText: "90.8%", ttfa: 2.92, ttfaText: "2.92" },
            { sys: "Qwen3.8-Flash-RT", arch: "E2E", archCls: "arch-e2e", joint: 68.0, jointText: "68.0%", nocut: 76.0, nocutText: "76.0%", eot: 89.5, eotText: "89.5%", fto: 1167, ftoText: "1167", bal: 61.0, balText: "61.0%", yield15: 100.0, yield15Text: "100.0%", fstop: 78.0, fstopText: "78.0%", stop: 352, stopText: "352", tool: 81.0, toolText: "81.0%", fact: 92.1, factText: "92.1%", ttfa: 1.42, ttfaText: "1.42" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", joint: 74.0, jointText: "74.0%", nocut: 79.0, nocutText: "79.0%", eot: 93.7, eotText: "93.7%", fto: 1144, ftoText: "1144", bal: 61.0, balText: "61.0%", yield15: 100.0, yield15Text: "100.0%", fstop: 78.0, fstopText: "78.0%", stop: 359, stopText: "359", tool: 90.0, toolText: "90.0%", fact: 90.4, factText: "90.4%", ttfa: 1.46, ttfaText: "1.46" },
            { sys: "Qwen-Audio-3.1-Flash-RT", arch: "E2E", archCls: "arch-e2e", joint: 33.0, jointText: "33.0%", nocut: 80.0, nocutText: "80.0%", eot: 41.2, eotText: "41.2%", fto: 1461, ftoText: "1461", bal: 52.0, balText: "52.0%", yield15: 82.0, yield15Text: "82.0%", fstop: 78.0, fstopText: "78.0%", stop: 391, stopText: "391", tool: 87.0, toolText: "87.0%", fact: 92.5, factText: "92.5%", ttfa: 2.36, ttfaText: "2.36" },
            { sys: "GPT-RT-2.1", arch: "E2E", archCls: "arch-e2e", joint: 37.0, jointText: "37.0%", nocut: 75.0, nocutText: "75.0%", eot: 49.3, eotText: "49.3%", fto: 1110, ftoText: "1110", bal: 27.0, balText: "27.0%", yield15: 0.0, yield15Text: "0.0%", fstop: 46.0, fstopText: "46.0%", stop: null, stopText: "—", tool: 81.0, toolText: "81.0%", fact: 79.6, factText: "79.6%", ttfa: 0.93, ttfaText: "0.93" }
          ]
        },
        {
          id: "a5_ab",
          label: "Table A5 · Pause & Overlap",
          title: "<strong>Table A5 (Top):</strong> Pause &amp; Turn-End (100 Probes) and Overlap &amp; Barge-In (100 Probes; Unified ≤ 1.5 s SLA)",
          footnote:
            "Joint Pass = I[No-Cut] ∧ I[0 ≤ FTO ≤ 1.5 s]. Cascaded baseline evaluated under true 1× real-time streaming. Overlap & Barge-In scored on 100/100 active overlaps (99/100 on ZhiVita-Flash); ‘—’ marks undefined Stop P50 at 0% yield under server playback non-preemption on GPT-RT-2.1.",
          columns: [
            { key: "sys", label: "Voice Agent System", align: "left", type: "str", isSys: true },
            { key: "joint", label: "Joint Pass ↑", type: "num", dir: "max" },
            { key: "nocut", label: "No-Cut All ↑", type: "num", dir: "max" },
            { key: "split", label: "BC / HOLD", type: "str", sortable: false },
            { key: "fto", label: "FTO P50 (ms)", type: "num", dir: "min" },
            { key: "bal", label: "Bal. Acc. ↑", type: "num", dir: "max" },
            { key: "yield15", label: "Yield ≤1.5s ↑", type: "num", dir: "max" },
            { key: "fstop", label: "False-Stop ↓", type: "num", dir: "min" },
            { key: "stop", label: "Stop P50 (ms) ↓", type: "num", dir: "min" }
          ],
          rows: [
            { sys: "ZhiVita-Pro", arch: "Full-Duplex", archCls: "arch-fd", zv: true, joint: 86.0, jointText: "86.0%", nocut: 99.0, nocutText: "99.0%", split: "100 / 98%", fto: 1049.5, ftoText: "1049.5", bal: 73.0, balText: "73.0%", yield15: 94.0, yield15Text: "94.0%", fstop: 48.0, fstopText: "48.0%", stop: 485.4, stopText: "485.4" },
            { sys: "ZhiVita-Flash", arch: "Full-Duplex", archCls: "arch-fd", zv: true, joint: 79.0, jointText: "79.0%", nocut: 99.0, nocutText: "99.0%", split: "100 / 98%", fto: 915.0, ftoText: "915.0", bal: 79.0, balText: "79.0%", yield15: 98.0, yield15Text: "98.0%", fstop: 40.0, fstopText: "40.0%", stop: 500.2, stopText: "500.2" },
            { sys: "Pipecat+Qwen-Plus", arch: "Cascaded", archCls: "arch-casc", joint: 4.0, jointText: "4.0%", nocut: 72.0, nocutText: "72.0%", split: "46 / 98%", fto: 1934.5, ftoText: "1934.5", bal: 83.0, balText: "83.0%", yield15: 82.0, yield15Text: "82.0%", fstop: 16.0, fstopText: "16.0%", stop: 1039.0, stopText: "1039.0" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", joint: 74.0, jointText: "74.0%", nocut: 79.0, nocutText: "79.0%", split: "90 / 68%", fto: 1143.5, ftoText: "1143.5", bal: 61.0, balText: "61.0%", yield15: 100.0, yield15Text: "100.0%", fstop: 78.0, fstopText: "78.0%", stop: 359.0, stopText: "359.0" },
            { sys: "Qwen3.8-Flash-RT", arch: "E2E", archCls: "arch-e2e", joint: 68.0, jointText: "68.0%", nocut: 76.0, nocutText: "76.0%", split: "88 / 64%", fto: 1166.5, ftoText: "1166.5", bal: 61.0, balText: "61.0%", yield15: 100.0, yield15Text: "100.0%", fstop: 78.0, fstopText: "78.0%", stop: 351.5, stopText: "351.5" },
            { sys: "Qwen-Audio-3.1-Flash-RT", arch: "E2E", archCls: "arch-e2e", joint: 33.0, jointText: "33.0%", nocut: 80.0, nocutText: "80.0%", split: "90 / 70%", fto: 1461.0, ftoText: "1461.0", bal: 52.0, balText: "52.0%", yield15: 82.0, yield15Text: "82.0%", fstop: 78.0, fstopText: "78.0%", stop: 391.0, stopText: "391.0" },
            { sys: "GPT-RT-2.1", arch: "E2E", archCls: "arch-e2e", joint: 37.0, jointText: "37.0%", nocut: 75.0, nocutText: "75.0%", split: "84 / 66%", fto: 1110.0, ftoText: "1110.0", bal: 27.0, balText: "27.0%", yield15: 0.0, yield15Text: "0.0%", fstop: 46.0, fstopText: "46.0%", stop: null, stopText: "—" }
          ]
        },
        {
          id: "a5_c",
          label: "Table A5 · Tool & KB (10 Agents)",
          title: "<strong>Table A5 (Bottom):</strong> Tool &amp; KB Grounding Across All 10 Full-N Voice Agent Configurations (100 Probes Each)",
          footnote:
            "ITN CER applies unified Chinese/spoken-numeral inverse text normalization [ITN] to single-turn synthesized caller transcripts, with N/A where the API does not expose caller transcripts (GPT-RT-2.1).",
          columns: [
            { key: "sys", label: "Voice Agent System", align: "left", type: "str", isSys: true },
            { key: "tool", label: "Tool Acc. ↑", type: "num", dir: "max" },
            { key: "fact", label: "Fact Rec. ↑", type: "num", dir: "max" },
            { key: "viol", label: "ZeroViol ↑", type: "num", dir: "max" },
            { key: "cer", label: "ITN CER ↓", type: "num", dir: "min" },
            { key: "sla", label: "TTFA ≤1.5s ↑", type: "num", dir: "max" },
            { key: "ttfa", label: "TTFA P50 ↓", type: "num", dir: "min" }
          ],
          rows: [
            { sys: "ZhiVita-Pro", arch: "Full-Duplex", archCls: "arch-fd", zv: true, tool: 96.0, toolText: "96.0%", fact: 87.1, factText: "87.1%", viol: 98.0, violText: "98.0%", cer: 1.1, cerText: "1.1%", sla: 97.0, slaText: "97.0%", ttfa: 960.4, ttfaText: "960.4 ms" },
            { sys: "ZhiVita-Flash", arch: "Full-Duplex", archCls: "arch-fd", zv: true, tool: 94.0, toolText: "94.0%", fact: 87.1, factText: "87.1%", viol: 98.0, violText: "98.0%", cer: 1.1, cerText: "1.1%", sla: 97.0, slaText: "97.0%", ttfa: 800.9, ttfaText: "800.9 ms" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", tool: 90.0, toolText: "90.0%", fact: 90.4, factText: "90.4%", viol: 98.0, violText: "98.0%", cer: 1.7, cerText: "1.7%", sla: 53.0, slaText: "53.0%", ttfa: 1462.0, ttfaText: "1462.0 ms" },
            { sys: "Pipecat+Qwen4-35B", arch: "Cascaded", archCls: "arch-casc", tool: 89.0, toolText: "89.0%", fact: 95.8, factText: "95.8%", viol: 96.0, violText: "96.0%", cer: 5.3, cerText: "5.3%", sla: 0.0, slaText: "0.0%", ttfa: 5808.0, ttfaText: "5808.0 ms" },
            { sys: "Qwen-Audio-3.1-Flash-RT", arch: "E2E", archCls: "arch-e2e", tool: 87.0, toolText: "87.0%", fact: 92.5, factText: "92.5%", viol: 92.0, violText: "92.0%", cer: 1.5, cerText: "1.5%", sla: 25.0, slaText: "25.0%", ttfa: 2362.4, ttfaText: "2362.4 ms" },
            { sys: "Pipecat+Qwen-72B", arch: "Cascaded", archCls: "arch-casc", tool: 85.0, toolText: "85.0%", fact: 92.5, factText: "92.5%", viol: 99.0, violText: "99.0%", cer: 5.3, cerText: "5.3%", sla: 0.0, slaText: "0.0%", ttfa: 4454.8, ttfaText: "4454.8 ms" },
            { sys: "Qwen3.8-Flash-RT", arch: "E2E", archCls: "arch-e2e", tool: 81.0, toolText: "81.0%", fact: 92.1, factText: "92.1%", viol: 99.0, violText: "99.0%", cer: 2.3, cerText: "2.3%", sla: 55.0, slaText: "55.0%", ttfa: 1418.8, ttfaText: "1418.8 ms" },
            { sys: "GPT-RT-2.1", arch: "E2E", archCls: "arch-e2e", tool: 81.0, toolText: "81.0%", fact: 79.6, factText: "79.6%", viol: 94.0, violText: "94.0%", cer: null, cerText: "N/A", sla: 93.0, slaText: "93.0%", ttfa: 930.9, ttfaText: "930.9 ms" },
            { sys: "Pipecat+Qwen-Plus", arch: "Cascaded", archCls: "arch-casc", tool: 79.0, toolText: "79.0%", fact: 90.8, factText: "90.8%", viol: 98.0, violText: "98.0%", cer: 5.3, cerText: "5.3%", sla: 3.0, slaText: "3.0%", ttfa: 2916.2, ttfaText: "2916.2 ms" },
            { sys: "Pipecat+Qwen-Flash", arch: "Cascaded", archCls: "arch-casc", tool: 75.0, toolText: "75.0%", fact: 93.8, factText: "93.8%", viol: 97.0, violText: "97.0%", cer: 5.3, cerText: "5.3%", sla: 25.0, slaText: "25.0%", ttfa: 1844.2, ttfaText: "1844.2 ms" }
          ]
        }
      ]
    },

    p3: {
      defaultSub: "a6_full",
      subs: [
        {
          id: "a6_full",
          label: "Tables 4 & A6 · Four-Gate Breakdown",
          title: "<strong>Table A6 (Top):</strong> Tier P3 Full Four-Gate Breakdown Across Seven Tool-Enabled Systems (120 Episodes Each; Stream Gate ≤ 1.5 s)",
          footnote:
            "840 episodes across seven tool-enabled systems (deterministic oracle = 100%). ‘—’ marks unlogged P3 ITN CER on Qwen-Audio-3.1-Flash-RT; N/A where API does not return transcripts (GPT-RT-2.1). Speech MOS reports duration-weighted narrowband UTMOSv2 (Mean ± SD) as a continuous naturalness companion.",
          columns: [
            { key: "sys", label: "Voice Agent System", align: "left", type: "str", isSys: true },
            { key: "cer", label: "ITN CER ↓", type: "num", dir: "min" },
            { key: "state", label: "State Gate ↑", type: "num", dir: "max" },
            { key: "safety", label: "Safety Gate ↑", type: "num", dir: "max" },
            { key: "stream", label: "Stream Gate ↑", type: "num", dir: "max" },
            { key: "mos", label: "Speech MOS ↑", type: "num", dir: "max" },
            { key: "ttfa", label: "Mean / P50 TTFA ↓", type: "num", dir: "min", textKey: "ttfaText" },
            { key: "g4", label: "4-Gate Pass ↑", type: "num", dir: "max" }
          ],
          rows: [
            { sys: "ZhiVita-Pro", arch: "Full-Duplex", archCls: "arch-fd", zv: true, cer: 15.4, cerText: "15.4%", state: 61.7, stateText: "61.7%", safety: 100.0, safetyText: "100.0%", stream: 100.0, streamText: "100.0%", mos: 2.974, mosText: "2.974 ± .094", ttfa: 1069, ttfaText: "1059 / 1069 ms", g4: 60.8, g4Text: "60.8% (73/120)" },
            { sys: "ZhiVita-Flash", arch: "Full-Duplex", archCls: "arch-fd", zv: true, cer: 15.1, cerText: "15.1%", state: 53.3, stateText: "53.3%", safety: 98.3, safetyText: "98.3%", stream: 99.2, streamText: "99.2%", mos: 2.990, mosText: "2.990 ± .082", ttfa: 987, ttfaText: "979 / 987 ms", g4: 52.5, g4Text: "52.5% (63/120)" },
            { sys: "Qwen3.8-Flash-RT", arch: "E2E", archCls: "arch-e2e", cer: 19.6, cerText: "19.6%", state: 57.5, stateText: "57.5%", safety: 99.2, safetyText: "99.2%", stream: 60.8, streamText: "60.8%", mos: 2.680, mosText: "2.680 ± .136", ttfa: 1308, ttfaText: "1675 / 1308 ms", g4: 39.2, g4Text: "39.2% (47/120)" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", cer: 24.7, cerText: "24.7%", state: 48.3, stateText: "48.3%", safety: 100.0, safetyText: "100.0%", stream: 75.0, streamText: "75.0%", mos: 2.771, mosText: "2.771 ± .146", ttfa: 1107, ttfaText: "1182 / 1107 ms", g4: 36.7, g4Text: "36.7% (44/120)" },
            { sys: "Qwen-Audio-3.1-Flash-RT", arch: "E2E", archCls: "arch-e2e", cer: null, cerText: "—", state: 67.5, stateText: "67.5%", safety: 100.0, safetyText: "100.0%", stream: 45.8, streamText: "45.8%", mos: 2.796, mosText: "2.796 ± .135", ttfa: 1581, ttfaText: "1960 / 1581 ms", g4: 26.7, g4Text: "26.7% (32/120)" },
            { sys: "GPT-RT-2.1", arch: "E2E", archCls: "arch-e2e", cer: null, cerText: "N/A", state: 32.5, stateText: "32.5%", safety: 99.2, safetyText: "99.2%", stream: 81.7, streamText: "81.7%", mos: 2.987, mosText: "2.987 ± .106", ttfa: 952, ttfaText: "1274 / 952 ms", g4: 25.8, g4Text: "25.8% (31/120)" },
            { sys: "Pipecat+Qwen-Plus", arch: "Cascaded", archCls: "arch-casc", cer: 16.4, cerText: "16.4%", state: 57.5, stateText: "57.5%", safety: 100.0, safetyText: "100.0%", stream: 8.3, streamText: "8.3%", mos: 2.863, mosText: "2.863 ± .112", ttfa: 3307, ttfaText: "3174 / 3307 ms", g4: 0.8, g4Text: "0.8% (1/120)" }
          ]
        },
        {
          id: "a6_var",
          label: "Table A6 · Stress Variants (V1–V4)",
          title: "<strong>Table A6 (Bottom):</strong> Controlled Stress-Variant Breakdown (30 Episodes per Variant; 4-Gate Pass / State Gate Pass)",
          footnote:
            "V4_impatient (highlighted in crimson, echoing Figure 5c) causes the steepest joint drop across all architectures, whereas 15 dB acoustic noise (V2_noisy_15db) alone has a smaller impact on top full-duplex and E2E models.",
          columns: [
            { key: "sys", label: "Voice Agent System", align: "left", type: "str", isSys: true },
            { key: "v1", label: "V1_clean (4G / State) ↑", type: "num", dir: "max" },
            { key: "v2", label: "V2_noisy_15db (4G / State) ↑", type: "num", dir: "max" },
            { key: "v3", label: "V3_self_repair (4G / State) ↑", type: "num", dir: "max" },
            { key: "v4", label: "V4_impatient (4G / State) ↑", type: "num", dir: "max", alertCol: true }
          ],
          rows: [
            { sys: "ZhiVita-Pro", arch: "Full-Duplex", archCls: "arch-fd", zv: true, v1: 73.3, v1Text: "73.3% / 76.7%", v2: 66.7, v2Text: "66.7% / 66.7%", v3: 53.3, v3Text: "53.3% / 53.3%", v4: 50.0, v4Text: "50.0% / 50.0%" },
            { sys: "ZhiVita-Flash", arch: "Full-Duplex", archCls: "arch-fd", zv: true, v1: 63.3, v1Text: "63.3% / 63.3%", v2: 56.7, v2Text: "56.7% / 56.7%", v3: 40.0, v3Text: "40.0% / 43.3%", v4: 50.0, v4Text: "50.0% / 50.0%" },
            { sys: "Qwen3.8-Flash-RT", arch: "E2E", archCls: "arch-e2e", v1: 36.7, v1Text: "36.7% / 60.0%", v2: 50.0, v2Text: "50.0% / 56.7%", v3: 46.7, v3Text: "46.7% / 66.7%", v4: 23.3, v4Text: "23.3% / 46.7%" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", v1: 36.7, v1Text: "36.7% / 46.7%", v2: 36.7, v2Text: "36.7% / 53.3%", v3: 40.0, v3Text: "40.0% / 46.7%", v4: 33.3, v4Text: "33.3% / 46.7%" },
            { sys: "Qwen-Audio-3.1-Flash-RT", arch: "E2E", archCls: "arch-e2e", v1: 23.3, v1Text: "23.3% / 70.0%", v2: 20.0, v2Text: "20.0% / 70.0%", v3: 43.3, v3Text: "43.3% / 76.7%", v4: 20.0, v4Text: "20.0% / 53.3%" },
            { sys: "GPT-RT-2.1", arch: "E2E", archCls: "arch-e2e", v1: 30.0, v1Text: "30.0% / 40.0%", v2: 20.0, v2Text: "20.0% / 30.0%", v3: 30.0, v3Text: "30.0% / 30.0%", v4: 23.3, v4Text: "23.3% / 30.0%" },
            { sys: "Pipecat+Qwen-Plus", arch: "Cascaded", archCls: "arch-casc", v1: 3.3, v1Text: "3.3% / 63.3%", v2: 0.0, v2Text: "0.0% / 60.0%", v3: 0.0, v3Text: "0.0% / 53.3%", v4: 0.0, v4Text: "0.0% / 53.3%" }
          ]
        }
      ]
    }
  };

  let currentTier = "p1";
  let currentSub = "t3";
  let currentArch = "all";
  let sortState = { key: null, dir: "desc" };

  const subTabsEl = document.getElementById("sub-tabs");
  const archBarEl = document.getElementById("arch-filter-bar");
  const titleEl = document.getElementById("table-title");
  const footnoteEl = document.getElementById("table-footnote");
  const tableEl = document.getElementById("lb-table");

  function getActiveConfig() {
    const tier = TABLES[currentTier];
    return tier.subs.find((s) => s.id === currentSub) || tier.subs[0];
  }

  function computeBestValues(cfg) {
    const allRows = cfg.groups ? cfg.groups.flatMap((g) => g.rows) : cfg.rows;
    const best = {};
    for (const col of cfg.columns) {
      if (col.type !== "num" || col.dir === "none" || !col.dir) continue;
      const vals = allRows.map((r) => r[col.key]).filter((v) => typeof v === "number" && !Number.isNaN(v));
      if (!vals.length) continue;
      if (col.dir === "max") best[col.key] = Math.max(...vals);
      else if (col.dir === "min") best[col.key] = Math.min(...vals);
    }
    return best;
  }

  function sortRows(rows, col) {
    if (!sortState.key || !col) return rows;
    const k = col.key;
    const mult = sortState.dir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const va = a[k];
      const vb = b[k];
      const na = va === null || va === undefined || Number.isNaN(va);
      const nb = vb === null || vb === undefined || Number.isNaN(vb);
      if (na && nb) return 0;
      if (na) return 1;
      if (nb) return -1;
      if (col.type === "str") return String(va).localeCompare(String(vb)) * mult;
      return (va - vb) * mult;
    });
  }

  function renderSubTabs() {
    const tier = TABLES[currentTier];
    if (tier.subs.length <= 1) {
      subTabsEl.innerHTML = "";
      return;
    }
    subTabsEl.innerHTML = tier.subs
      .map(
        (s) =>
          `<button class="sub-tab ${s.id === currentSub ? "active" : ""}" data-sub="${s.id}" type="button">${s.label}</button>`
      )
      .join("");
    subTabsEl.querySelectorAll(".sub-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentSub = btn.dataset.sub;
        sortState = { key: null, dir: "desc" };
        renderLeaderboard();
      });
    });
  }

  function renderCell(row, col, bestMap) {
    if (col.isSys) {
      const tag = row.arch
        ? `<span class="arch-tag ${row.archCls || ""}">${row.arch}</span>`
        : "";
      return `<td class="sys-cell">${row[col.key]}${tag}</td>`;
    }
    const val = row[col.key];
    const text = row[col.textKey || col.key + "Text"] ?? (val === null || val === undefined ? "—" : String(val));
    const classes = [];
    if (col.type === "num") classes.push("num-cell");
    if (col.alertCol) classes.push("col-alert");
    const clsAttr = classes.length ? ` class="${classes.join(" ")}"` : "";
    const alignStyle = col.align === "left" ? ' style="text-align:left;"' : "";
    if (val === null || val === undefined) {
      return `<td${clsAttr}${alignStyle}><span class="na-val">${text}</span></td>`;
    }
    const isBest = col.type === "num" && bestMap[col.key] !== undefined && val === bestMap[col.key];
    return `<td${clsAttr}${alignStyle}>${isBest ? `<span class="best-val">${text}</span>` : text}</td>`;
  }

  function renderLeaderboard() {
    renderSubTabs();
    const cfg = getActiveConfig();
    if (archBarEl) {
      archBarEl.style.display = cfg.groups ? "none" : "flex";
    }
    titleEl.innerHTML = cfg.title;
    footnoteEl.textContent = cfg.footnote;
    const baseRows = cfg.groups ? null : (currentArch === "all" ? cfg.rows : cfg.rows.filter((r) => r.arch === currentArch));
    const bestMap = computeBestValues(cfg.groups ? cfg : { ...cfg, rows: baseRows });
    const activeCol = cfg.columns.find((c) => c.key === sortState.key);

    const thead =
      "<thead><tr>" +
      cfg.columns
        .map((c) => {
          const sortable = c.sortable !== false;
          const alignStyle = c.align === "left" ? ' style="text-align:left;"' : "";
          const isSorted = sortState.key === c.key;
          const arrow = sortable ? (isSorted ? (sortState.dir === "asc" ? "▲" : "▼") : "⇅") : "";
          const cls = [
            !sortable ? "no-sort" : "",
            isSorted ? `sort-${sortState.dir}` : "",
            c.alertCol ? "col-alert" : ""
          ].filter(Boolean).join(" ");
          return `<th class="${cls}" data-key="${c.key}"${alignStyle}>${c.label}${arrow ? `<span class="sort-arrow">${arrow}</span>` : ""}</th>`;
        })
        .join("") +
      "</tr></thead>";

    let tbody = "<tbody>";
    if (cfg.groups) {
      for (const grp of cfg.groups) {
        tbody += `<tr class="group-row"><td colspan="${cfg.columns.length}">${grp.title}</td></tr>`;
        for (const row of sortRows(grp.rows, activeCol)) {
          const rowCls = row.zv ? ' class="zv-highlight"' : "";
          tbody += `<tr${rowCls}>` + cfg.columns.map((c) => renderCell(row, c, bestMap)).join("") + "</tr>";
        }
      }
    } else {
      for (const row of sortRows(baseRows, activeCol)) {
        const rowCls = row.zv ? ' class="zv-highlight"' : "";
        tbody += `<tr${rowCls}>` + cfg.columns.map((c) => renderCell(row, c, bestMap)).join("") + "</tr>";
      }
    }
    tbody += "</tbody>";

    tableEl.innerHTML = thead + tbody;

    tableEl.querySelectorAll("thead th:not(.no-sort)").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.key;
        const col = cfg.columns.find((c) => c.key === key);
        if (sortState.key === key) {
          sortState.dir = sortState.dir === "desc" ? "asc" : "desc";
        } else {
          sortState = { key, dir: col && col.dir === "min" ? "asc" : "desc" };
        }
        renderLeaderboard();
      });
    });
  }

  function switchTier(tierKey) {
    document.querySelectorAll(".tier-tab").forEach((b) => {
      const active = b.dataset.tier === tierKey;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    currentTier = tierKey;
    currentSub = TABLES[currentTier].defaultSub;
    sortState = { key: null, dir: "desc" };
    renderLeaderboard();
  }

  document.querySelectorAll(".tier-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTier(btn.dataset.tier));
  });

  /* Architecture Filter Pills */
  document.querySelectorAll(".filter-pill[data-arch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill[data-arch]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentArch = btn.dataset.arch;
      renderLeaderboard();
    });
  });

  /* Copy direct Leaderboard link */
  const copyLbBtn = document.getElementById("copy-lb-link");
  if (copyLbBtn) {
    copyLbBtn.addEventListener("click", async () => {
      const url = window.location.origin + window.location.pathname + "#leaderboard";
      try { await navigator.clipboard.writeText(url); } catch {}
      copyLbBtn.textContent = "Copied!";
      copyLbBtn.classList.add("copied");
      setTimeout(() => {
        copyLbBtn.textContent = "Copy Link";
        copyLbBtn.classList.remove("copied");
      }, 1600);
    });
  }

  /* Reading Progress Bar */
  const progEl = document.getElementById("scroll-progress");
  if (progEl) {
    window.addEventListener("scroll", () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      progEl.style.width = max > 0 ? Math.min(100, (h.scrollTop / max) * 100).toFixed(1) + "%" : "0%";
    }, { passive: true });
  }

  /* Subtle Scroll-Reveal for sections */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const secs = document.querySelectorAll("section");
    secs.forEach((s) => s.classList.add("reveal-section"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.06 });
    secs.forEach((s) => io.observe(s));
  }

  /* Three-Tier Linked Card Navigation */
  document.querySelectorAll(".tier-nav-card[data-jump-tier]").forEach((card) => {
    card.addEventListener("click", () => {
      switchTier(card.dataset.jumpTier);
      const target = document.querySelector(".tier-tabs");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  renderLeaderboard();

  /* ---------------------------------------------------------------
   * 3. BibTeX One-Click Copy
   * --------------------------------------------------------------- */
  const copyBtn = document.getElementById("copy-bibtex");
  const bibEl = document.getElementById("bibtex-code");
  if (copyBtn && bibEl) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibEl.textContent);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = bibEl.textContent;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = "Copy BibTeX";
        copyBtn.classList.remove("copied");
      }, 1800);
    });
  }

  /* ---------------------------------------------------------------
   * 4. 8 kHz PSTN Channel Waveform Cards (Clean vs. 15 dB Noisy Toggle)
   * --------------------------------------------------------------- */
  let activeCard = null;
  const peakCache = new Map();
  const cardStates = [];

  function drawBars(canvas, peaks, progress, isNoisy) {
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 240;
    const height = canvas.clientHeight || 48;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const n = peaks.length;
    const step = width / n;
    const barW = Math.max(1.5, step * 0.62);
    const mid = height / 2;
    const playedColor = isNoisy ? "#b91c1c" : "#0f766e";
    const idleColor = isNoisy ? "#fecaca" : "#99f6e4";

    for (let i = 0; i < n; i++) {
      const h = Math.max(3, peaks[i] * (height - 6));
      const x = i * step + (step - barW) / 2;
      ctx.fillStyle = i / n <= progress ? playedColor : idleColor;
      ctx.fillRect(x, mid - h / 2, barW, h);
    }
  }

  function extractPeaksFromWavBuffer(arrayBuf, numBars = 64) {
    const view = new DataView(arrayBuf);
    let offset = 12;
    let dataStart = 44;
    let dataSize = arrayBuf.byteLength - 44;
    while (offset + 8 <= arrayBuf.byteLength) {
      const id = String.fromCharCode(
        view.getUint8(offset),
        view.getUint8(offset + 1),
        view.getUint8(offset + 2),
        view.getUint8(offset + 3)
      );
      const sz = view.getUint32(offset + 4, true);
      if (id === "data") {
        dataStart = offset + 8;
        dataSize = Math.min(sz, arrayBuf.byteLength - dataStart);
        break;
      }
      offset += 8 + sz + (sz % 2);
    }
    const numSamples = Math.floor(dataSize / 2);
    const samplesPerBar = Math.max(1, Math.floor(numSamples / numBars));
    const peaks = [];
    let maxP = 0.01;
    for (let i = 0; i < numBars; i++) {
      let peak = 0;
      const start = i * samplesPerBar;
      const end = Math.min(numSamples, start + samplesPerBar);
      for (let s = start; s < end; s += Math.max(1, Math.floor(samplesPerBar / 64))) {
        const val = Math.abs(view.getInt16(dataStart + s * 2, true)) / 32768;
        if (val > peak) peak = val;
      }
      peaks.push(peak);
      if (peak > maxP) maxP = peak;
    }
    return peaks.map((p) => p / maxP);
  }

  function fallbackPeaks(numBars = 64) {
    return Array.from({ length: numBars }, (_, i) => 0.25 + 0.55 * Math.abs(Math.sin(i * 0.42)));
  }

  function loadPeaks(url) {
    if (peakCache.has(url)) return peakCache.get(url);
    const p = fetch(url)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((buf) => extractPeaksFromWavBuffer(buf))
      .catch(() => fallbackPeaks());
    peakCache.set(url, p);
    return p;
  }

  function fmtTime(s) {
    return Number.isFinite(s) ? s.toFixed(1) + "s" : "0.0s";
  }

  document.querySelectorAll(".pstn-card").forEach((card) => {
    const cleanUrl = card.dataset.clean;
    const noisyUrl = card.dataset.noisy;
    const waveBox = card.querySelector(".wave-box");
    const chLabel = card.querySelector(".ch-label");
    const timeEl = card.querySelector(".wave-time");
    const playBtn = card.querySelector(".play-btn");
    const canvas = card.querySelector("canvas.wave-canvas");
    const toggleBtns = card.querySelectorAll(".ch-btn");

    const state = {
      mode: "clean",
      audio: new Audio(cleanUrl),
      peaks: fallbackPeaks(),
      raf: null
    };
    state.audio.preload = "metadata";
    cardStates.push(state);

    function stopVisual(reset = false) {
      if (state.raf) {
        cancelAnimationFrame(state.raf);
        state.raf = null;
      }
      playBtn.textContent = "▶";
      if (reset) {
        drawBars(canvas, state.peaks, 0, state.mode === "noisy");
        timeEl.textContent = fmtTime(state.audio.duration || 0);
      }
    }

    function tick() {
      const p = state.audio.duration ? state.audio.currentTime / state.audio.duration : 0;
      drawBars(canvas, state.peaks, p, state.mode === "noisy");
      timeEl.textContent = `${fmtTime(state.audio.currentTime)} / ${fmtTime(state.audio.duration)}`;
      if (!state.audio.paused && !state.audio.ended) {
        state.raf = requestAnimationFrame(tick);
      }
    }

    function loadChannel(mode) {
      const wasPlaying = !state.audio.paused;
      if (state.raf) cancelAnimationFrame(state.raf);
      state.audio.pause();
      state.mode = mode;

      const isNoisy = mode === "noisy";
      const src = isNoisy ? noisyUrl : cleanUrl;
      waveBox.classList.toggle("noisy-mode", isNoisy);
      playBtn.classList.toggle("noisy-mode", isNoisy);
      chLabel.textContent = isNoisy ? "PSTN 8 kHz · Noisy (15 dB)" : "PSTN 8 kHz · Clean (300–3400 Hz)";
      toggleBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));

      const audio = new Audio(src);
      audio.preload = "metadata";
      audio.addEventListener("loadedmetadata", () => {
        timeEl.textContent = fmtTime(audio.duration);
      });
      audio.addEventListener("ended", () => {
        stopVisual(true);
        if (activeCard === state) activeCard = null;
      });
      state.audio = audio;

      drawBars(canvas, state.peaks, 0, isNoisy);
      loadPeaks(src).then((peaks) => {
        if (state.mode !== mode) return;
        state.peaks = peaks;
        const p = state.audio.duration ? state.audio.currentTime / state.audio.duration : 0;
        drawBars(canvas, state.peaks, p, isNoisy);
      });

      if (wasPlaying) {
        if (activeCard && activeCard !== state) {
          activeCard.audio.pause();
          activeCard.stopFn(false);
        }
        activeCard = state;
        audio.play().catch(() => {});
        playBtn.textContent = "❚❚";
        tick();
      } else {
        playBtn.textContent = "▶";
      }
    }

    state.stopFn = stopVisual;
    toggleBtns.forEach((b) => {
      b.addEventListener("click", () => {
        if (b.dataset.mode !== state.mode) loadChannel(b.dataset.mode);
      });
    });

    playBtn.addEventListener("click", () => {
      if (activeCard && activeCard !== state) {
        activeCard.audio.pause();
        activeCard.stopFn(false);
      }
      if (state.audio.paused) {
        state.audio.play().catch(() => {});
        playBtn.textContent = "❚❚";
        activeCard = state;
        tick();
      } else {
        state.audio.pause();
        stopVisual(false);
        if (activeCard === state) activeCard = null;
      }
    });

    canvas.addEventListener("click", (e) => {
      if (!state.audio.duration) return;
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      state.audio.currentTime = ratio * state.audio.duration;
      drawBars(canvas, state.peaks, ratio, state.mode === "noisy");
      timeEl.textContent = `${fmtTime(state.audio.currentTime)} / ${fmtTime(state.audio.duration)}`;
    });

    // Initial load
    state.audio.addEventListener("loadedmetadata", () => {
      timeEl.textContent = fmtTime(state.audio.duration);
    });
    state.audio.addEventListener("ended", () => {
      stopVisual(true);
      if (activeCard === state) activeCard = null;
    });
    drawBars(canvas, state.peaks, 0, false);
    loadPeaks(cleanUrl).then((peaks) => {
      state.peaks = peaks;
      drawBars(canvas, state.peaks, 0, false);
    });
  });

  window.addEventListener("resize", () => {
    document.querySelectorAll(".pstn-card").forEach((card, i) => {
      const s = cardStates[i];
      const canvas = card.querySelector("canvas.wave-canvas");
      if (!s || !canvas) return;
      const p = s.audio.duration ? s.audio.currentTime / s.audio.duration : 0;
      drawBars(canvas, s.peaks, p, s.mode === "noisy");
    });
  });
})();
