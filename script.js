// SUNITA CRAFT — Interactive Minecraft Portfolio Script
(() => {
  const html = document.documentElement;
  const loginScreen = document.getElementById("login-screen");
  const loadingScreen = document.getElementById("loading-screen");
  const loadingLabel = document.getElementById("loading-label");
  const loadingFill = document.getElementById("loading-bar-fill");
  const loginForm = document.getElementById("login-form");
  const skipLoginBtn = document.getElementById("skip-login-btn");
  const reopenLoginBtn = document.getElementById("reopen-login-btn");
  const playerNameInput = document.getElementById("player-name-input");
  const hudPlayerName = document.getElementById("hud-player-name");
  const welcomeBadge = document.getElementById("welcome-badge");
  const splashBtn = document.getElementById("splash-btn");
  const toastEl = document.getElementById("mc-toast");
  const toastMsg = document.getElementById("toast-msg");

  // ---------------------------------------------------------------------------
  // Optional 8-bit Minecraft-style Web Audio Click
  // ---------------------------------------------------------------------------
  let soundOn = true;
  let audioCtx = null;

  const playClick = (freq = 520, duration = 0.055) => {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, audioCtx.currentTime + duration);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Audio unavailable
    }
  };

  const playChime = () => {
    if (!soundOn) return;
    playClick(587, 0.07);
    setTimeout(() => playClick(880, 0.1), 70);
  };

  // Sound toggle buttons
  const updateSoundLabels = () => {
    document.querySelectorAll(".js-sound-label").forEach((el) => {
      const inTop = el.closest(".login-topbar");
      el.textContent = inTop ? (soundOn ? "♪ SFX: ON" : "♪ SFX: OFF") : (soundOn ? "♪" : "✕");
    });
  };
  document.querySelectorAll(".js-sound-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      soundOn = !soundOn;
      updateSoundLabels();
      if (soundOn) playClick(660, 0.06);
    });
  });

  // ---------------------------------------------------------------------------
  // Day / Night Cycle Toggle
  // ---------------------------------------------------------------------------
  const TIME_KEY = "sunita-craft-time";
  const applyTime = (mode) => {
    html.setAttribute("data-time", mode);
    localStorage.setItem(TIME_KEY, mode);
    document.querySelectorAll(".js-time-label").forEach((el) => {
      const inTop = el.closest(".login-topbar");
      if (inTop) el.textContent = mode === "night" ? "☾ NIGHT" : "☀ DAY";
      else el.textContent = mode === "night" ? "☾" : "☀";
    });
  };
  applyTime(localStorage.getItem(TIME_KEY) || "day");

  document.querySelectorAll(".js-time-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick(460);
      applyTime(html.getAttribute("data-time") === "night" ? "day" : "night");
    });
  });

  // ---------------------------------------------------------------------------
  // Toast (Advancement Unlocked!)
  // ---------------------------------------------------------------------------
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2800);
  };

  // ---------------------------------------------------------------------------
  // Splash Text Cycler
  // ---------------------------------------------------------------------------
  const splashes = [
    "Java first, Python next!",
    "84% fewer hallucinations!",
    "PR #11185: 26/26 passed!",
    "Now with 3 Saved Worlds!",
    "450ms P50 RAG speed!",
    "ISTE CGC Advisor!",
    "Built for GitHub Pages!"
  ];
  let splashIdx = 0;
  if (splashBtn) {
    splashBtn.addEventListener("click", () => {
      playClick(740, 0.045);
      splashIdx = (splashIdx + 1) % splashes.length;
      splashBtn.textContent = splashes[splashIdx];
    });
  }

  // ---------------------------------------------------------------------------
  // Login Screen & World Spawn Transition
  // ---------------------------------------------------------------------------
  let spawnMode = "survival";
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick(540);
      spawnMode = btn.dataset.mode || "survival";
      document.querySelectorAll(".mode-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });

  const enterWorld = (rawName, targetMode = spawnMode) => {
    const cleanName = (rawName || "").trim() || "Visitor";
    playChime();
    if (hudPlayerName) hudPlayerName.textContent = cleanName;
    if (welcomeBadge) {
      welcomeBadge.textContent = `★ WELCOME, ${cleanName.toUpperCase()} · BIOME: FULL-STACK & AI`;
    }

    if (loadingScreen && loadingFill && loadingLabel) {
      const steps = [
        { pct: 28, text: "Building terrain..." },
        { pct: 62, text: "Spawning 3 project worlds..." },
        { pct: 88, text: "Enchanting Java & Python skills..." },
        { pct: 100, text: "Entering world!" }
      ];
      loadingScreen.classList.add("is-active");
      loadingScreen.setAttribute("aria-hidden", "false");
      let i = 0;
      const tick = () => {
        const s = steps[i];
        loadingFill.style.width = `${s.pct}%`;
        loadingLabel.textContent = s.text;
        i += 1;
        if (i < steps.length) {
          setTimeout(tick, 180);
        } else {
          setTimeout(() => {
            loginScreen?.classList.add("is-hidden");
            loadingScreen.classList.remove("is-active");
            loadingScreen.setAttribute("aria-hidden", "true");
            loadingFill.style.width = "0%";
            showToast(`Spawned as ${cleanName}`);
            if (targetMode === "creative") {
              document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
            } else {
              window.scrollTo({ top: 0, behavior: "instant" });
            }
          }, 190);
        }
      };
      tick();
    } else {
      loginScreen?.classList.add("is-hidden");
    }
  };

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      enterWorld(playerNameInput?.value, spawnMode);
    });
  }
  if (skipLoginBtn) {
    skipLoginBtn.addEventListener("click", () => enterWorld("Guest", "survival"));
  }
  if (reopenLoginBtn) {
    reopenLoginBtn.addEventListener("click", () => {
      playClick(420);
      loginScreen?.classList.remove("is-hidden");
    });
  }

  // ---------------------------------------------------------------------------
  // Hotbar Active Slot Scroll Tracking + Keyboard 1-6 Shortcuts
  // ---------------------------------------------------------------------------
  const hotbarSlots = Array.from(document.querySelectorAll('.hotbar-slot[href^="#"]'));
  const sectionMap = hotbarSlots
    .map((slot) => ({ slot, sec: document.querySelector(slot.getAttribute("href")) }))
    .filter((item) => item.sec);

  if ("IntersectionObserver" in window && sectionMap.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hotbarSlots.forEach((s) => s.classList.toggle("is-active", s.getAttribute("href") === `#${entry.target.id}`));
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    sectionMap.forEach((i) => obs.observe(i.sec));
  }

  hotbarSlots.forEach((slot) => {
    slot.addEventListener("click", () => playClick(580, 0.045));
  });

  // ---------------------------------------------------------------------------
  // Project Filter (Saved Worlds)
  // ---------------------------------------------------------------------------
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const worldCards = Array.from(document.querySelectorAll(".world-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick(500);
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      worldCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(/\s+/);
        card.classList.toggle("is-hidden", filter !== "all" && !cats.includes(filter));
      });
    });
  });

  // ---------------------------------------------------------------------------
  // Redstone Blueprints — ALL 3 Project Architectures
  // ---------------------------------------------------------------------------
  const archProjects = {
    careercompass: {
      leftTitle: "Hybrid RAG Request Pipeline",
      leftSub: "FastAPI · FAISS · BGE-small · PostgreSQL (asyncpg)",
      rightTitle: "Measured Evaluation Gains",
      rightSub: "67-test CI benchmark results (relative to baseline)",
      steps: [
        {
          label: "Query Rewrite",
          title: "01 · Conversational Query Rewriting",
          desc: "Transforms ambiguous follow-up user questions into standalone, retrieval-ready queries using chat history before touching FAISS or PostgreSQL.",
          stat: "Step 1/5",
          statLbl: "Pre-retrieval"
        },
        {
          label: "BGE Embed",
          title: "02 · BGE-small Dense Embeddings",
          desc: "Encodes rewritten queries into compact vectors using BGE-small for fast, low-memory semantic similarity lookup inside FAISS.",
          stat: "BGE-small",
          statLbl: "Embeddings"
        },
        {
          label: "Hybrid Search",
          title: "03 · FAISS + PostgreSQL Retrieval",
          desc: "Combines FAISS semantic search with async SQL joins across 10+ PostgreSQL tables using asyncpg connection pooling.",
          stat: "58% less",
          statLbl: "Context tokens"
        },
        {
          label: "Judge Gate",
          title: "04 · LLM-as-a-Judge Grounding Gate",
          desc: "Scores candidate answers against evidence at a 0.60 relevance threshold. Low-confidence answers trigger up to 2 targeted retries.",
          stat: "0.60 gate",
          statLbl: "Max 2 retries"
        },
        {
          label: "Verified Out",
          title: "05 · Grounded Low-Latency Answer",
          desc: "Streams verified responses continuously checked by a 67-test CI suite guarding both latency and factual accuracy.",
          stat: "450 ms",
          statLbl: "P50 latency"
        }
      ],
      bars: [
        {
          name: "Hallucination Rate",
          delta: "-84%",
          rows: [
            { label: "Baseline", width: 100, text: "100%", cls: "gold" },
            { label: "Gated", width: 16, text: "16%", cls: "red" }
          ]
        },
        {
          name: "Context Tokens",
          delta: "-58%",
          rows: [
            { label: "Baseline", width: 100, text: "100%", cls: "gold" },
            { label: "Hybrid", width: 42, text: "42%", cls: "xp" }
          ]
        }
      ],
      slider: {
        label: "Grounding threshold",
        min: 35,
        max: 90,
        value: 60,
        format: (raw) => (raw / 100).toFixed(2),
        describe: (raw) => {
          const val = raw / 100;
          if (val < 0.5) return `Threshold ${val.toFixed(2)}: Permissive — fastest replies, higher hallucination risk.`;
          if (val <= 0.7) return `Threshold ${val.toFixed(2)}: Balanced (CareerCompass uses 0.60) — -84% hallucinations within 450 ms P50.`;
          return `Threshold ${val.toFixed(2)}: Strict — triggers extra retries for higher precision at slower latency.`;
        }
      }
    },
    "udaan-ai": {
      leftTitle: "Adaptive Learning Recovery Flow",
      leftSub: "React.js · Node.js · Express.js · MongoDB",
      rightTitle: "Core Platform Modules",
      rightSub: "Dual student & teacher workflows on MERN APIs",
      steps: [
        {
          label: "Diagnostic",
          title: "01 · Diagnostic Assessments",
          desc: "Students take structured diagnostic quizzes that uncover foundational knowledge gaps across topics.",
          stat: "Step 1/5",
          statLbl: "Assessment"
        },
        {
          label: "Gap Map",
          title: "02 · Knowledge Gap Mapping",
          desc: "Maps quiz responses to topic-level concepts stored in MongoDB to separate missing prerequisites from mastered concepts.",
          stat: "Per topic",
          statLbl: "Gap profile"
        },
        {
          label: "Learn Path",
          title: "03 · Personalized Learning Path",
          desc: "Builds tailored recovery sequences focused directly on each student’s weak areas.",
          stat: "Adaptive",
          statLbl: "Student plan"
        },
        {
          label: "Mastery Sync",
          title: "04 · Progress & Mastery Tracking",
          desc: "Tracks attempts, completion, and mastery progression through Node.js & Express.js REST APIs.",
          stat: "Real-time",
          statLbl: "MERN API"
        },
        {
          label: "Teacher UI",
          title: "05 · Teacher Monitoring Dashboard",
          desc: "Gives educators a cohort overview to spot learners who need additional support early.",
          stat: "Cohort UI",
          statLbl: "Support view"
        }
      ],
      bars: [
        {
          name: "Student Recovery Loop",
          delta: "Quiz → Path",
          rows: [
            { label: "Diagnose", width: 100, text: "Quiz", cls: "diamond" },
            { label: "Recover", width: 100, text: "Path", cls: "xp" }
          ]
        },
        {
          name: "Educator Oversight Loop",
          delta: "Track → Support",
          rows: [
            { label: "Monitor", width: 100, text: "Topics", cls: "diamond" },
            { label: "Flag", width: 100, text: "Alerts", cls: "gold" }
          ]
        }
      ],
      slider: {
        label: "Target topic mastery",
        min: 40,
        max: 95,
        value: 70,
        format: (raw) => `${raw}%`,
        describe: (raw) => {
          if (raw < 60) return `Target ${raw}%: Early review gate — advances learners quickly, flags major gaps only.`;
          if (raw <= 80) return `Target ${raw}%: Balanced mastery — keeps practicing fundamentals and alerts teachers when stuck.`;
          return `Target ${raw}%: High-bar mastery — requires consistent scores before unlocking the next topic.`;
        }
      }
    },
    safecircle: {
      leftTitle: "Secure Safety Review Architecture",
      leftSub: "React.js · Node.js · Express.js · MongoDB · JWT · OTP",
      rightTitle: "Security & Access Layers",
      rightSub: "Multi-layer protection for verified community reviews",
      steps: [
        {
          label: "Discovery",
          title: "01 · Responsive Search & Filters",
          desc: "Discover PGs, hostels, clinics, gyms, workplaces, and public services via search and category filters.",
          stat: "6+ types",
          statLbl: "Categories"
        },
        {
          label: "Auth & OTP",
          title: "02 · JWT Auth & Email OTP",
          desc: "Verifies users via email OTP, hashes passwords using bcrypt, and issues signed JWT session tokens.",
          stat: "JWT + OTP",
          statLbl: "bcrypt hashed"
        },
        {
          label: "RBAC Guard",
          title: "03 · Protected Routes & RBAC",
          desc: "Express middleware checks JWT validity and enforces role-based access control across protected endpoints.",
          stat: "RBAC",
          statLbl: "Protected API"
        },
        {
          label: "Review API",
          title: "04 · Verified Review Storage",
          desc: "Persists safety-focused ratings, user profiles, and verified reviews cleanly in MongoDB.",
          stat: "REST",
          statLbl: "MongoDB store"
        },
        {
          label: "Safe View",
          title: "05 · Trusted Place Details",
          desc: "Serves filtered safety ratings and verified community reviews back to the responsive React UI.",
          stat: "Verified",
          statLbl: "Review flow"
        }
      ],
      bars: [
        {
          name: "Identity Protection",
          delta: "Auth Pipeline",
          rows: [
            { label: "Verify", width: 100, text: "OTP", cls: "xp" },
            { label: "Session", width: 100, text: "JWT", cls: "diamond" }
          ]
        },
        {
          name: "Defense in Depth",
          delta: "API Guard",
          rows: [
            { label: "Hash", width: 100, text: "bcrypt", cls: "red" },
            { label: "Access", width: 100, text: "RBAC", cls: "gold" }
          ]
        }
      ],
      slider: {
        label: "Minimum safety rating",
        min: 10,
        max: 50,
        value: 35,
        format: (raw) => `${(raw / 10).toFixed(1)}★`,
        describe: (raw) => {
          const stars = raw / 10;
          if (stars < 3.0) return `Filter ≥ ${stars.toFixed(1)}★: Broad view — shows nearly all reviewed PGs, hostels, clinics, and workplaces.`;
          if (stars <= 4.2) return `Filter ≥ ${stars.toFixed(1)}★: Recommended filter — prioritizes well-rated locations across categories.`;
          return `Filter ≥ ${stars.toFixed(1)}★: Highest-rated only — narrows strictly to top-scoring verified places.`;
        }
      }
    }
  };

  let activeArch = "careercompass";
  const archTabs = Array.from(document.querySelectorAll(".arch-tab"));
  const archLeftTitle = document.getElementById("arch-left-title");
  const archLeftSub = document.getElementById("arch-left-sub");
  const archRightTitle = document.getElementById("arch-right-title");
  const archRightSub = document.getElementById("arch-right-sub");
  const pipelineStepsEl = document.getElementById("pipeline-steps");
  const archChartGroup = document.getElementById("arch-chart-group");
  const pipeTitle = document.getElementById("pipe-detail-title");
  const pipeDesc = document.getElementById("pipe-detail-desc");
  const pipeStat = document.getElementById("pipe-stat-val");
  const pipeStatLbl = document.getElementById("pipe-stat-lbl");
  const simLabel = document.getElementById("threshold-label");
  const simSlider = document.getElementById("threshold-slider");
  const simVal = document.getElementById("threshold-val");
  const simStatus = document.getElementById("threshold-status");

  const renderStepDetail = (projKey, idx) => {
    const step = archProjects[projKey]?.steps[idx];
    if (!step) return;
    if (pipeTitle) pipeTitle.textContent = step.title;
    if (pipeDesc) pipeDesc.textContent = step.desc;
    if (pipeStat) pipeStat.textContent = step.stat;
    if (pipeStatLbl) pipeStatLbl.textContent = step.statLbl;
    document.querySelectorAll("#pipeline-steps .rs-node").forEach((n, i) => {
      const active = i === idx;
      n.classList.toggle("is-active", active);
      n.setAttribute("aria-pressed", String(active));
    });
  };

  const updateSim = () => {
    const cfg = archProjects[activeArch]?.slider;
    if (!cfg || !simSlider || !simVal || !simStatus) return;
    const raw = Number(simSlider.value);
    simVal.textContent = cfg.format(raw);
    simStatus.textContent = cfg.describe(raw);
  };

  const renderArchProject = (projKey) => {
    const proj = archProjects[projKey];
    if (!proj) return;
    activeArch = projKey;
    archTabs.forEach((t) => {
      const active = t.dataset.arch === projKey;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    if (archLeftTitle) archLeftTitle.textContent = proj.leftTitle;
    if (archLeftSub) archLeftSub.textContent = proj.leftSub;
    if (archRightTitle) archRightTitle.textContent = proj.rightTitle;
    if (archRightSub) archRightSub.textContent = proj.rightSub;

    if (pipelineStepsEl) {
      pipelineStepsEl.innerHTML = proj.steps
        .map(
          (s, i) => `
          <button type="button" class="rs-node${i === 0 ? " is-active" : ""}" data-step="${i}" aria-pressed="${i === 0}">
            <span class="rs-num">0${i + 1}</span>
            <span class="rs-label">${s.label}</span>
          </button>`
        )
        .join("");
      pipelineStepsEl.querySelectorAll(".rs-node").forEach((n) => {
        n.addEventListener("click", () => {
          playClick(640, 0.04);
          renderStepDetail(projKey, Number(n.dataset.step));
        });
      });
    }
    renderStepDetail(projKey, 0);

    if (archChartGroup) {
      archChartGroup.innerHTML = proj.bars
        .map(
          (m) => `
          <div>
            <div class="bar-head"><span>${m.name}</span><span style="color:#257a2e;">${m.delta}</span></div>
            ${m.rows
              .map(
                (r) => `
              <div class="bar-row">
                <span>${r.label}</span>
                <div class="mc-bar-track"><div class="mc-bar-fill mc-bar-fill--${r.cls}" style="width:${r.width}%"></div></div>
                <span>${r.text}</span>
              </div>`
              )
              .join("")}
          </div>`
        )
        .join("");
    }

    if (simLabel && simSlider) {
      simLabel.textContent = proj.slider.label;
      simSlider.min = String(proj.slider.min);
      simSlider.max = String(proj.slider.max);
      simSlider.value = String(proj.slider.value);
      updateSim();
    }
  };

  archTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      playClick(520);
      renderArchProject(tab.dataset.arch);
    });
  });
  if (simSlider) simSlider.addEventListener("input", updateSim);
  renderArchProject("careercompass");

  // ---------------------------------------------------------------------------
  // Skills Inventory -> Enchanting Inspector
  // ---------------------------------------------------------------------------
  const skillData = {
    languages: {
      glyph: "⚔",
      title: "LANGUAGES",
      desc: "Primary foundation in Java followed by Python (FastAPI & AI/RAG), JavaScript, TypeScript (MERN & Next.js), and Go.",
      width: 94,
      tier: "TIER: DIAMOND"
    },
    frontend: {
      glyph: "◈",
      title: "FRONTEND",
      desc: "Responsive interfaces built with React.js, Next.js, Tailwind CSS, TanStack Query, Zustand, HTML5, CSS3, and Shadcn UI.",
      width: 90,
      tier: "TIER: DIAMOND"
    },
    backend: {
      glyph: "⚙",
      title: "BACKEND",
      desc: "Scalable REST APIs and realtime services using Node.js, Express.js, FastAPI, WebSockets, Socket.IO, and BullMQ.",
      width: 88,
      tier: "TIER: EMERALD"
    },
    databases: {
      glyph: "▤",
      title: "DATABASES",
      desc: "Structured relational, document, cache, and vector stores: PostgreSQL, MongoDB, MySQL, Redis, and FAISS.",
      width: 86,
      tier: "TIER: EMERALD"
    },
    ai: {
      glyph: "✦",
      title: "AI / LLM SYSTEMS",
      desc: "Hybrid RAG pipelines, LangChain, LangGraph, AI Agents, Vector DBs, LLM Evaluation, LLM-as-a-Judge, and Prompt Engineering.",
      width: 92,
      tier: "TIER: NETHERITE"
    },
    devops: {
      glyph: "☁",
      title: "CLOUD & DEVOPS",
      desc: "Containerization and automated delivery via AWS (EC2, S3, CloudFront), Docker, Kubernetes, GitHub Actions, and CI/CD.",
      width: 80,
      tier: "TIER: GOLD"
    },
    core: {
      glyph: "◆",
      title: "CORE CONCEPTS",
      desc: "Strong CS fundamentals: Data Structures & Algorithms, Object-Oriented Programming, Database Design, and API Development.",
      width: 89,
      tier: "TIER: DIAMOND"
    }
  };

  const slotCards = Array.from(document.querySelectorAll(".inv-slot-card"));
  slotCards.forEach((card) => {
    card.addEventListener("click", () => {
      playClick(680, 0.045);
      const d = skillData[card.dataset.skill];
      if (!d) return;
      slotCards.forEach((c) => c.classList.toggle("is-selected", c === card));
      document.getElementById("inspector-glyph").textContent = d.glyph;
      document.getElementById("inspector-title").textContent = d.title;
      document.getElementById("inspector-desc").textContent = d.desc;
      document.getElementById("inspector-bar").style.width = `${d.width}%`;
      document.getElementById("inspector-tier").textContent = d.tier;
    });
  });

  // ---------------------------------------------------------------------------
  // Case Study Modal (Root Image Paths!)
  // ---------------------------------------------------------------------------
  const caseStudies = {
    careercompass: {
      eyebrow: "WORLD 01 · AI / RAG",
      title: "CareerCompass",
      image: "careercompass.jpg",
      imageAlt: "CareerCompass RAG architecture illustration",
      summary: "FastAPI-based RAG career intelligence assistant integrating FAISS vector search with PostgreSQL queries across 10+ tables.",
      highlights: [
        "BGE-small embeddings + asyncpg connection pooling achieved 450 ms P50 latency and 58% fewer context tokens.",
        "Conversational query rewriting + LLM-as-a-Judge grounding checks (0.60 threshold, up to 2 retries).",
        "Evaluated across a 67-test CI suite with an 84% reduction in hallucinations."
      ],
      stack: ["Python", "FastAPI", "FAISS", "BGE-small", "PostgreSQL", "asyncpg", "Docker"]
    },
    "udaan-ai": {
      eyebrow: "WORLD 02 · AI / EDTECH",
      title: "Udaan AI",
      image: "udaan-ai.jpg",
      imageAlt: "Udaan AI personalized learning pathway illustration",
      summary: "Learning recovery platform diagnosing student knowledge gaps and generating personalized recovery paths.",
      highlights: [
        "Diagnostic assessments pinpoint conceptual gaps and tailor recovery modules per student.",
        "Implements progress tracking and topic-level mastery monitoring.",
        "Teacher dashboard surfaces cohort performance and flags learners needing extra support."
      ],
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"]
    },
    safecircle: {
      eyebrow: "WORLD 03 · FULL-STACK MERN",
      title: "SafeCircle",
      image: "safecircle.svg",
      imageAlt: "SafeCircle verified safety review map illustration",
      summary: "Women-focused safety review platform for discovering and rating PGs, hostels, clinics, gyms, workplaces, and public services.",
      highlights: [
        "REST APIs secured with JWT authentication, email OTP verification, bcrypt password hashing, protected routes, and RBAC.",
        "Responsive interface with search, category filters, place details, user profiles, and verified reviews."
      ],
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "OTP", "RBAC"]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");

  const closeModal = () => {
    modal?.classList.remove("is-open");
    modal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick(620);
      const d = caseStudies[btn.dataset.openModal];
      if (!d || !modal) return;
      document.getElementById("modal-img").src = d.image;
      document.getElementById("modal-img").alt = d.imageAlt;
      document.getElementById("modal-eyebrow").textContent = d.eyebrow;
      document.getElementById("modal-title").textContent = d.title;
      document.getElementById("modal-summary").textContent = d.summary;
      document.getElementById("modal-bullets").innerHTML = d.highlights.map((h) => `<li>${h}</li>`).join("");
      document.getElementById("modal-stack").innerHTML = d.stack.map((s) => `<span class="item-chip">${s}</span>`).join("");
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  modalClose?.addEventListener("click", () => {
    playClick(380);
    closeModal();
  });
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
    // Hotbar number shortcuts 1-6 when login screen is closed & not typing
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (loginScreen && !loginScreen.classList.contains("is-hidden")) return;
    const idx = Number(e.key) - 1;
    if (e.key >= "1" && e.key <= "6" && hotbarSlots[idx]) {
      playClick(580, 0.045);
      hotbarSlots[idx].click();
    }
  });

  // ---------------------------------------------------------------------------
  // Copy Email Button
  // ---------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      playChime();
      const email = "sy413796@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Copied: sy413796@gmail.com");
      } catch {
        showToast(email);
      }
    });
  }

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
