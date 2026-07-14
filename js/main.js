/* ─────────────────────────────────────────────────────────────
   PROJECT DATA
   ─────────────────────────────────────────────────────────────
   Each project object:

   media        [ { type: 'image'|'video', src: '...', poster: '...' }, … ]
                Index 0 = right side (output / prediction / AI result)
                Index 1 = left  side (input  / ground-truth / raw)

                type: 'image' — any static image (.png, .jpg, .webp)
                                or animated GIF (.gif) — just point src at the .gif file,
                                it will loop automatically like a video.
                type: 'video' — .mp4 / .webm, autoplays muted and looped.
                                Optional 'poster' key for a thumbnail shown before load.
                You can mix — e.g. image/GIF left + video right.

   labelLeft    Overlay text on the left  side (e.g. "Input")
   labelRight   Overlay text on the right side (e.g. "Prediction")

   tags         Array of short tag strings shown on the card
   title        Card heading
   desc         One-sentence teaser shown on the card

   detail       HTML string — shown in the modal when the card is clicked.
                Wrap content in <p> tags.

   links        [ { label: '...', href: '...' } ]
                Buttons rendered at the bottom of the modal.

   href         Optional. If set, clicking the card opens this URL directly
                in a new tab and skips the modal entirely.
───────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    labelLeft:  "Numerical Solver",
    labelRight: "AI Solver",
    media: [
      { type: "image", src: "imgs/flood_groundtruth_360.gif" },
      { type: "image", src: "imgs/flood_prediction_360.gif"  }
    ],
    tags:  ["REOR20", "AI Physics Models", "Surrogate Modeling", "HPC / Distributed Training", "Fluid Dynamics", "Global Production Deployment"],
    title: "Large-Scale Flood Simulation",
    desc:  "Production-grade AI Physics Model replacing multi-day numerical fluid dynamics simulations. Deployed globally reducing compute speed from days to minutes.",
detail: `
      <p>At <strong>REOR20</strong>, the core engineering challenge is to accelerate high-fidelity fluid dynamics simulations by orders of magnitude. To solve this, the team focuses on building custom surrogate deep learning models capable of replacing heavy numerical solvers at a fraction of the compute cost.</p>
      <p>In this endeavour, I have the pleasure of leading the end-to-end model design, training, and engineering infrastructure for these AI Physics models. This includes designing neural network architectures tailored for spatial-temporal physics data, scaling automated data pipelines, managing CI/CD pipelines, and running large-scale distributed training campaigns across high-performance.</p>
      <p>To date, we successfully deployed the AI Solver across multiple countries (e.g., USA, Australia), bringing simulation latencies down from days to minutes while maintaining rigorous engineering-grade out-of-distribution robustness.</p>`,    links: [{ label: "REOR20", href: "https://reor20.com" }]
  },
  {
    labelLeft:  "3D MRI",
    labelRight: "Lesion Prediction",
    media: [
      { type: "image", src: "imgs/brain_mri_input.png" },
      { type: "image", src: "imgs/brain_mri_prediction.png"  }
    ],
    tags:  ["MILA / McGill", "3D Volumetric Imaging", "Uncertainty Calibration", "MIDL 2022", "MICCAI 2022"],
    title: "Probabilistic 3D Medical Image Analytics",
    desc:  "Probabilistic computer vision for high-dimensional 3D brain lesion segmentation and uncertainty quantification. A key focus was the development of models that enforce mathematical consistency across all model outputs.",
    detail: `
      <p> The focus of postdoctoral research at <strong>McGill University / Mila</strong> (supervised by Prof. Tal Arbel and Prof. Doina Precup) was the development of robust probabilistic deep learning models for 3D volumetric medical imaging datasets.</p>
      <p> During that time, I have had the pleasure of leading the design and research lifecycle for novel probabilistic models that handle multi-modal 3D MRI scans. A key contribution was the development of models that strictly <strong>enforce mathematical consistency across all model outputs</strong>, specifically bridging the gap between pixel-level segmentation masks, discrete object detection counts, and highly calibrated uncertainty maps under a unified probabilistic framework.</p>
      <p>Alongside core technical contributions published in quality medical AI venues (including MIDL 2022, MICCAI, and Nature Communications), I managed collaborative research projects and spearheaded the mentorship and technical direction for a team of PhD and Master’s students.</p>`,
    links: [
        { label: "MIDL 2022 paper", href: "https://proceedings.mlr.press/v172/schroeter22a.html"},
        { label: "MICCAI 2022 paper", href: "https://arxiv.org/pdf/2208.05939" },
        { label: "Nature Communications paper", href: "https://www.nature.com/articles/s41467-022-33269-x"},
        { label: "MSSEG2 Challenge", href: "https://inria.hal.science/hal-03358968/file/MSSEG2_Challenge_Proceedings.pdf#page=94"}
    ]
  },
{
    labelLeft:  "Baseline Regularization",
    labelRight: "Poisson-binomial",
    media: [
      { type: "image", src: "imgs/sparsity_baseline.png" },
      { type: "image", src: "imgs/sparsity_pb.png"  }
    ],
    tags:  ["PhD Research", "Differentiable Sparsity", "Poisson-Binomial Modeling", "Custom Loss Function"],
    title: "Learning Prediction Sparsity through Counting",
    desc:  "Introduces a novel differentiable loss function based on Poisson-binomial instance counting. It implicitly enforces prediction sparsity as a structural byproduct, driving probability estimates cleanly toward binary outcomes (0 or 1) in a totally differentiable way.",
    detail: `
      <p>During my doctoral research, I introduced a novel and fully differentiable loss function that models occurrence counts as a Poisson-binomial distribution. By framing the network's supervision around instance counting, the model implicitly learns prediction sparsity as a structural byproduct, driving probability estimates cleanly toward binary outcomes (0 or 1) without requiring heuristic post-processing or explicit sparsity-inducing layers.</p>
      <p>This custom cost loss function was validated as both a standalone loss and a regularizer across an array of high-dimensional applications—including weakly-supervised temporal localization, single-molecule microscopy, and robust video/time-series event detection. Original idea published at <strong>ICML 2019</strong> and was awarded a long-oral presentation.</p>`,
    links: [{ label: "PhD Thesis", href: "https://orca.cardiff.ac.uk/id/eprint/138666/1/2021schroeterjphd.pdf" }]
  },
  {
    labelLeft:  "Raw Signal",
    labelRight: "Output",
    media: [
      { type: "image", src: "imgs/smlm_input.png" },
      { type: "image", src: "imgs/smlm_output.png"  }
    ],
    tags:  ["Computer Vision", "Subpixel Regression", "ACCV 2020"],
    title: "Single Molecule Localization Microscopy",
    desc:  "End-to-end multi-instance point detection model achieving continuous sub-pixel precision on high-density diffraction-limited imagery.",
    detail: `
      <p>The core challenge in Single Molecule Localization Microscopy (SMLM) is to infer precise, unambiguous continuous coordinate estimates from diffraction-limited imagery where <strong>multiple overlapping fluorescent molecules can fall within the exact same pixel of the input grid.</strong></p>
      <p>To tackle this problem, I designed and implemented an end-to-end framework combining continuous offset regression, count-based sparsity regularization, and a novel continuous heatmap matching loss function. This approach forces the network to learn fine-grained spatial localization directly from highly dense, multi-instance signals.</p>
      <p>Validated on simulated fluorescent microtubules, this approach eliminates the need for heuristic post-processing by allowing the model to naturally resolve overlapping signals. Published at <strong>ACCV 2020</strong> (<em>Learning Multi-Instance Sub-pixel Point Localization</em>), the paper demonstrates how this custom loss design can unlock reliable spatial mapping even when the underlying data distribution is highly compressed or heavily overlapping.</p>`,
    links: [
        { label: "ACCV 2020 paper", href: "https://openaccess.thecvf.com/content/ACCV2020/papers/Schroeter_Learning_Multi-Instance_Sub-pixel_Point_Localization_ACCV_2020_paper.pdf"},
        { label: "Code", href: "https://github.com/SchroeterJulien/ACCV-2020-Subpixel-Point-Localization" }
    ]
  },
{
    labelLeft:  "Sound wave",
    labelRight: "Onset Transcription",
    media: [
      { type: "image", src: "imgs/piano_input.png" },
      { type: "image", src: "imgs/piano_prediction.png"  }
    ],
    tags:  ["Weakly-Supervised Learning", "Temporal Tracking", "Signal Processing", "ICML 2019"],
    title: "Weakly-Supervised Music Transcription",
    desc:  "Weakly-supervised temporal event detection model that implicitly learns precise event localization from sequence-level occurrence counts alone.",
    detail: `
      <p>Annotating fine-grained frame-level locations in temporal time-series is an incredibly expensive and time-consuming bottleneck. To bypass this requirement, a new training approach was needed to unlock high-precision localization from cheap, global annotations.</p>
      <p>To that end, I developed a novel weakly-supervised framework where precise event localization is learned implicitly as a structural byproduct of learning to count occurrences. Built on top of strict theoretical properties, the framework eliminates the need for hardcoded architectural heuristics or explicit localization layers.</p>
      <p>Validated on musical data (specifically drum hit and piano onset detection tasks), the model achieved temporal localization performance comparable to fully-supervised state-of-the-art baselines while requiring much less information for training. Published as a <strong>Long Oral at ICML 2019</strong>, this approach demonstrates how leveraging strong priors can be a good substitute for fine-grained supervision in high-dimensional signal processing workflows.</p>`,  
    links: [{ label: "ICML 2019 paper", href: "https://proceedings.mlr.press/v97/schroeter19a/schroeter19a.pdf" }]
  },
{
    labelLeft:  "Input Image",
    labelRight: "Corner Prediction",
    media: [
      { type: "image", src: "imgs/subpixel_input.png" },
      { type: "image", src: "imgs/subpixel_prediction.png"  }
    ],
    tags:  ["Computer Vision", "Subpixel Regression", "Geometric Calibration", "ACCV 2020"],
    title: "Subpixel Checkerboard Calibration",
    desc:  "Continuous coordinate regression framework achieving fractional sub-pixel corner accuracy for precise checkerboard calibration.",
    detail: `
      <p>High-precision camera and geometric calibration requires landmark detection frameworks to locate grid features down to <strong>a fraction of a single pixel.</strong></p>
      <p>This project targets the precise localization of structural checkerboard corners by bypassing standard discrete pixel constraints and mapping points onto a continuous geometric coordinate space. By blending spatial loss design with count-based regularization, the model achieves localization performance far beyond pixel accuracy.</p>`,
    links: [
        { label: "ACCV 2020 paper", href: "https://openaccess.thecvf.com/content/ACCV2020/papers/Schroeter_Learning_Multi-Instance_Sub-pixel_Point_Localization_ACCV_2020_paper.pdf"},
        { label: "Code", href: "https://github.com/SchroeterJulien/ACCV-2020-Subpixel-Point-Localization" }
    ]
  },
  {
    labelLeft:  "Ultrasound Waves",
    labelRight: "Classification",
    media: [
      { type: "image", src: "imgs/ultrasound_input.png" },
      { type: "image", src: "imgs/ultrasound_gasleak.png"  }
    ],
    tags:  ["Distran", "Signal Processing", "2017"],
    title: "Ultrasound Classification",
    desc:  "First deep-learning experience. Developed a model for classifying ultrasound waves to reduce the false positive rate in gas leak detection.",
    detail: `
      <p><strong>Distran</strong> is a leading provider of ultrasonic cameras used to detect and locate industrial gas leaks instantly through acoustic imaging. In my first deep-learning role, I worked on acoustic signal processing, including beamforming, and developed a model for classifying ultrasound waves to reduce the false positive rate in gas leak detection.</p>`,
    links: [{ label: "Distran", href: "https://distran.swiss/" }]
  }
];



/* ─── Helpers ────────────────────────────────────────────── */
function mediaEl(m, side) {
  if (m.type === "video") {
    return `<video src="${m.src}"${m.poster ? ` poster="${m.poster}"` : ""}
              autoplay muted loop playsinline></video>`;
  }
  return `<img src="${m.src}" alt="${side}" loading="lazy" draggable="false" />`;
}

/* ─── Build card DOM ─────────────────────────────────────── */
function buildCard(proj, idx) {
  const card = document.createElement("div");
  card.className = "project-card";
  card.dataset.idx = idx;

  const [right, left] = proj.media;

  card.innerHTML = `
    <div class="comp-wrapper">
      <div class="comp-before">${mediaEl(left,  "before")}</div>
      <div class="comp-after" >${mediaEl(right, "after" )}</div>
      <div class="comp-divider"></div>
      <div class="comp-handle">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M5 8H11M5 8L3 6M5 8L3 10M11 8L13 6M11 8L13 10"
                stroke="#555" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="comp-label comp-label-l">${proj.labelLeft  || "Before"}</span>
      <span class="comp-label comp-label-r">${proj.labelRight || "After" }</span>
    </div>
    <div class="card-body">
      <div class="card-tags">${proj.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="card-title">${proj.title}</div>
      <p class="card-desc">${proj.desc}</p>
      <div class="card-footer">
        <span class="card-link">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
          </svg>
          Learn more
        </span>
        <span class="card-arrow">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    </div>`;

  initSlider(card.querySelector(".comp-wrapper"));
  return card;
}

/* ─── Slider interaction ─────────────────────────────────── */
function initSlider(wrapper) {
  const afterEl  = wrapper.querySelector(".comp-after");
  const divider  = wrapper.querySelector(".comp-divider");
  const handle   = wrapper.querySelector(".comp-handle");
  const labelL   = wrapper.querySelector(".comp-label-l");
  const labelR   = wrapper.querySelector(".comp-label-r");
  let dragging   = false;
  let hasDragged = false;

  function setPos(clientX) {
    const r = wrapper.getBoundingClientRect();
    let pct = ((clientX - r.left) / r.width) * 100;
    pct = Math.min(Math.max(pct, 1), 99);
    afterEl.style.clipPath        = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = handle.style.left = pct + "%";

    // Hide label when divider overlaps OR has passed it
    const divX = r.left + (pct / 100) * r.width;
    if (labelL) {
      const b = labelL.getBoundingClientRect();
      labelL.style.opacity = (divX <= b.right + 6) ? "0" : "1";
    }
    if (labelR) {
      const b = labelR.getBoundingClientRect();
      labelR.style.opacity = (divX >= b.left - 6) ? "0" : "1";
    }
  }

  handle.addEventListener("mousedown",  e => { dragging = true; hasDragged = false; e.preventDefault(); e.stopPropagation(); });
  handle.addEventListener("touchstart", e => { dragging = true; hasDragged = false; e.preventDefault(); e.stopPropagation(); }, { passive: false });

  window.addEventListener("mousemove", e => { if (dragging) { hasDragged = true; setPos(e.clientX); } });
  window.addEventListener("touchmove", e => { if (dragging) { hasDragged = true; setPos(e.touches[0].clientX); } }, { passive: true });
  window.addEventListener("mouseup",   () => { dragging = false; });
  window.addEventListener("touchend",  () => { dragging = false; });

  wrapper._hasDragged = () => hasDragged;
  wrapper._resetDrag  = () => { hasDragged = false; };
}

/* ─── Theme toggle ───────────────────────────────────────── */
const themeBtn  = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const SUN = `<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.36-6.36-.71.71M6.34 17.66l-.71.71M17.66 17.66l.71.71M6.34 6.34l-.71-.71M12 7a5 5 0 100 10A5 5 0 0012 7z"/>`;
const MOON = `<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>`;

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "";
  themeIcon.innerHTML = dark ? SUN : MOON;
  themeBtn.childNodes[themeBtn.childNodes.length - 1].textContent = dark ? " Light" : " Dark";
  localStorage.setItem("theme", dark ? "dark" : "light");
}

// Restore saved preference
const savedDark = localStorage.getItem("theme") === "dark";
applyTheme(savedDark);

themeBtn.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme !== "dark");
});

/* ─── Populate grid ──────────────────────────────────────── */
const grid = document.getElementById("projects-grid");
PROJECTS.forEach((p, i) => grid.appendChild(buildCard(p, i)));

/* ─── Modal ──────────────────────────────────────────────── */
const overlay    = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");

function openModal(proj) {
  document.getElementById("modal-title").textContent = proj.title;
  document.getElementById("modal-tags").innerHTML    = proj.tags.map(t => `<span class="tag">${t}</span>`).join(" ");
  document.getElementById("modal-body").innerHTML    = proj.detail || "";
  document.getElementById("modal-links").innerHTML   = (proj.links || []).map(l =>
    `<a href="${l.href}" target="_blank" class="btn btn-ghost" style="font-size:12px">${l.label} ↗</a>`
  ).join("");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

grid.addEventListener("click", e => {
  const card = e.target.closest(".project-card");
  if (!card) return;
  const wrapper = card.querySelector(".comp-wrapper");
  if (wrapper && wrapper._hasDragged && wrapper._hasDragged()) { wrapper._resetDrag(); return; }
  if (e.target.closest(".comp-handle")) return;
  const proj = PROJECTS[+card.dataset.idx];
  if (proj.href) window.open(proj.href, "_blank");
  else openModal(proj);
});


