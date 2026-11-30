(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WORLD_W = 2400;
  const WORLD_H = 1700;

  /* ==================== DATA PRIBADI (100% DARI data-diri.txt) ==================== */
  const ZONES = [
    {
      id: "profil",
      eyebrow: "ZONA 01 · PROFIL & PENDIDIKAN",
      title: "Atha Ferdinand Siregar",
      shortLabel: "Profil & Pendidikan",
      x: 520,
      y: 1205,
    },
    {
      id: "proyek",
      eyebrow: "ZONA 02 · RISET & PROYEK",
      title: "Pengalaman Riset & Proyek",
      shortLabel: "Riset & Proyek",
      x: 560,
      y: 625,
    },
    {
      id: "organisasi",
      eyebrow: "ZONA 03 · KEPEMIMPINAN",
      title: "Pengalaman Organisasi",
      shortLabel: "Organisasi",
      x: 1220,
      y: 550,
    },
    {
      id: "prestasi",
      eyebrow: "ZONA 04 · REKAM JEJAK",
      title: "Pencapaian & Keahlian",
      shortLabel: "Prestasi & Keahlian",
      x: 1840,
      y: 765,
    },
    {
      id: "kontak",
      eyebrow: "ZONA 05 · KOLABORASI",
      title: "Kontak & Domisili",
      shortLabel: "Kontak",
      x: 1740,
      y: 1320,
    },
  ];

  const PROFILE_DATA = {
    summary:
      "Mahasiswa Teknik Metalurgi ITSB yang adaptif, komunikatif, dan memiliki minat besar pada inovasi teknologi serta pemanfaatan Artificial Intelligence (AI) untuk meningkatkan produktivitas akademik. Memiliki rekam jejak dalam kompetisi inovasi nasional, proyek riset, dan kegiatan komunitas kampus. Termotivasi menjadi duta teknologi untuk membangun komunitas mahasiswa yang kolaboratif, memfasilitasi adopsi perangkat digital, dan menjembatani teknologi mutakhir dengan kehidupan kampus.",
    education: {
      degree: "Sarjana Teknik Metalurgi",
      period: "2025 - sekarang",
      institution: "Institut Teknologi Sains Bandung (ITSB)",
      domicile: "Bekasi, Jawa Barat",
    },
  };

  const PROJECTS_DATA = [
    {
      title: "Asisten Proyek - Penyusunan Proposal Riset RIIM",
      period: "2026",
      org: "Riset dan Inovasi Indonesia Maju (RIIM)",
      bullets: [
        "Membantu dosen dalam menyusun dan menstrukturkan proposal riset Riset dan Inovasi Indonesia Maju (RIIM).",
        "Menangani penyuntingan dan pemformatan dokumen, serta memberi dukungan dalam penyusunan dokumen estimasi anggaran.",
      ],
    },
    {
      title: "Peneliti Karya Tulis Ilmiah - Kompetisi Nasional",
      period: "2026",
      org: "PETA BUMI 2026 & UNYFEST 2026",
      bullets: [
        "PETA BUMI 2026: Melakukan riset dan menyusun karya tulis ilmiah terstruktur pada tahap final kompetisi tingkat nasional.",
        "UNYFEST 2026: Mengembangkan dan mempresentasikan kajian ilmiah pada tahap final, bekerja sama dalam tim untuk menjawab tantangan teknis yang kompleks.",
      ],
    },
    {
      title: "Penulis Esai Ilmiah - Kompetisi Internasional dan Nasional",
      period: "2025 - 2026",
      org: "SINEC 2026 & ISC 2026",
      bullets: [
        "SINEC 2026: Meneliti dan menulis esai ilmiah tingkat nasional dengan argumen dan analisis teknis yang terstruktur (Medali Perunggu).",
        "ISC 2026: Menyusun esai untuk audiens internasional (Medali Perunggu).",
      ],
    },
  ];

  const ORGANIZATIONS_DATA = [
    {
      role: "Direktur Departemen Riset dan Pengembangan",
      period: "2026 - sekarang",
      org: "Society of Renewable Energy (SRE) ITSB",
      bullets: [
        "Memimpin dan mengelola departemen R&D dalam menginisiasi, mengevaluasi, dan mengembangkan program riset di bidang energi terbarukan dan inovasi teknologi berkelanjutan.",
      ],
    },
    {
      role: "Anggota Divisi Humas",
      period: "2026 - sekarang",
      org: "Orientasi Mahasiswa Baru Departemen Teknik Metalurgi",
      bullets: [
        "Mengelola komunikasi, penyebaran informasi, dan kegiatan keterlibatan mahasiswa dalam program orientasi mahasiswa baru departemen.",
      ],
    },
    {
      role: "Anggota Mahasiswa",
      period: "2026 - sekarang",
      org: "Association for Materials Protection and Performance (AMPP)",
      bullets: [
        "Terlibat dalam jejaring profesional global yang berfokus pada perlindungan dan kinerja material serta perkembangan metalurgi.",
      ],
    },
    {
      role: "Anggota Divisi Bupena (Budaya, Pendidikan, dan Keagamaan)",
      period: "2025 - sekarang",
      org: "Himpunan Mahasiswa Teknik Metalurgi & Material (HIMATAMA) ITSB",
      bullets: [
        "Menyelenggarakan forum belajar bersama secara rutin untuk mendukung kesiapan akademik mahasiswa menjelang masa ujian.",
      ],
    },
  ];

  const ACHIEVEMENTS_DATA = [
    {
      title: "Best Green Impact Award - INGENIC",
      detail: "International Green Innovation Competition, Universitas Pendidikan Indonesia",
      year: "2026",
    },
    {
      title: "Top 4 - ANTAM Hackathon",
      detail: "Kompetisi inovasi sektor pertambangan dan metalurgi",
      year: "2026",
    },
    {
      title: "Medali Perunggu - SINEC",
      detail: "Kompetisi Esai Ilmiah Tingkat Nasional",
      year: "2026",
    },
    {
      title: "Medali Perunggu - ISC",
      detail: "2nd International Student Competition (Malaysia)",
      year: "2026",
    },
  ];

  const SKILLS_DATA = {
    computer: [
      "Microsoft Word — penyusunan dan pemformatan proposal riset serta karya ilmiah",
      "Microsoft Excel — pengolahan data teknis dan estimasi anggaran proyek",
      "Microsoft PowerPoint — penyusunan materi presentasi final kompetisi ilmiah",
      "Generative AI — akselerasi riset, sintesis literatur, dan produktivitas akademik",
    ],
    soft: [
      "Kerja sama tim",
      "Kepemimpinan",
      "Komunikasi",
      "Hubungan Masyarakat",
      "Pemecahan Masalah",
      "Berpikir Analitis",
      "Keterlibatan Komunitas",
    ],
    languages: ["Bahasa Indonesia", "Bahasa Inggris"],
  };

  const CONTACT_DATA = {
    email: "athaferdinand0@gmail.com",
    phone: "+62 822-8578-8516",
    domicile: "Bekasi, Jawa Barat",
    campus: "Teknik Metalurgi · Institut Teknologi Sains Bandung (ITSB)",
  };

  /* ==================== DOM REFERENCES ==================== */
  const viewport = document.getElementById("viewport");
  const world = document.getElementById("world");
  const roverEl = document.getElementById("rover");
  const waypointEl = document.getElementById("waypointMarker");
  const minimapDot = document.getElementById("minimapRoverDot");
  const proximityBar = document.getElementById("proximityBar");
  const proximityName = document.getElementById("proximityName");
  const btnProximityOpen = document.getElementById("btnProximityOpen");
  const counterValue = document.getElementById("counterValue");
  const toastEl = document.getElementById("toast");

  const zoneDialog = document.getElementById("zoneDialog");
  const zoneDialogEyebrow = document.getElementById("zoneDialogEyebrow");
  const zoneDialogTitle = document.getElementById("zoneDialogTitle");
  const zoneDialogBody = document.getElementById("zoneDialogBody");
  const btnCloseZoneDialog = document.getElementById("btnCloseZoneDialog");
  const btnPrevZone = document.getElementById("btnPrevZone");
  const btnNextZone = document.getElementById("btnNextZone");

  const mapDialog = document.getElementById("mapDialog");
  const btnOpenMap = document.getElementById("btnOpenMap");
  const btnCloseMapDialog = document.getElementById("btnCloseMapDialog");

  const summaryDialog = document.getElementById("summaryDialog");
  const summaryDialogBody = document.getElementById("summaryDialogBody");
  const btnOpenSummary = document.getElementById("btnOpenSummary");
  const btnCloseSummaryDialog = document.getElementById("btnCloseSummaryDialog");

  const helpDialog = document.getElementById("helpDialog");
  const btnOpenHelp = document.getElementById("btnOpenHelp");
  const btnCloseHelpDialog = document.getElementById("btnCloseHelpDialog");

  const navChips = Array.from(document.querySelectorAll(".nav-chip"));
  const diamondPads = Array.from(document.querySelectorAll(".diamond-pad"));
  const mapPins = Array.from(document.querySelectorAll(".map-pin"));
  const totemCards = Array.from(document.querySelectorAll(".totem-card"));
  const dpadBtns = Array.from(document.querySelectorAll(".dpad-btn"));

  /* ==================== DOM HELPERS ==================== */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  /* ==================== CONTENT BUILDERS ==================== */
  function buildEntryCard(title, period, org, bullets) {
    const card = el("article", "entry-card");
    const head = el("div", "entry-head");
    head.appendChild(el("h3", "", title));
    head.appendChild(el("span", "entry-year", period));
    card.appendChild(head);
    if (org) card.appendChild(el("p", "entry-org", org));
    if (bullets && bullets.length) {
      const ul = el("ul", "entry-bullets");
      bullets.forEach((b) => ul.appendChild(el("li", "", b)));
      card.appendChild(ul);
    }
    return card;
  }

  function renderZoneContent(zoneId) {
    const frag = document.createDocumentFragment();

    if (zoneId === "profil") {
      const split = el("div", "profile-split");
      const frame = el("div", "photo-frame");
      const img = document.createElement("img");
      img.src = "./assets/1.jpeg";
      img.alt = "Foto profil Atha Ferdinand Siregar";
      frame.appendChild(img);

      const right = el("div", "entry-list");
      right.appendChild(el("p", "profile-summary", PROFILE_DATA.summary));

      const eduBox = el("div", "info-box");
      eduBox.appendChild(el("h3", "", `${PROFILE_DATA.education.degree} (${PROFILE_DATA.education.period})`));
      eduBox.appendChild(el("p", "", `${PROFILE_DATA.education.institution} · Domisili: ${PROFILE_DATA.education.domicile}`));
      right.appendChild(eduBox);

      split.appendChild(frame);
      split.appendChild(right);
      frag.appendChild(split);
    } else if (zoneId === "proyek") {
      const list = el("div", "entry-list");
      PROJECTS_DATA.forEach((p) => {
        list.appendChild(buildEntryCard(p.title, p.period, p.org, p.bullets));
      });
      frag.appendChild(list);
    } else if (zoneId === "organisasi") {
      const list = el("div", "entry-list");
      ORGANIZATIONS_DATA.forEach((o) => {
        list.appendChild(buildEntryCard(o.role, o.period, o.org, o.bullets));
      });
      frag.appendChild(list);
    } else if (zoneId === "prestasi") {
      const split = el("div", "achievement-split");
      const left = el("div", "entry-list");
      ACHIEVEMENTS_DATA.forEach((a) => {
        left.appendChild(buildEntryCard(a.title, a.year, a.detail, []));
      });

      const frame = el("div", "photo-frame");
      const img = document.createElement("img");
      img.src = "./assets/2.jpeg";
      img.alt = "Atha Ferdinand Siregar meraih Medali Perunggu di 2nd International Student Competition (ISC) Malaysia 2026";
      frame.appendChild(img);

      split.appendChild(left);
      split.appendChild(frame);
      frag.appendChild(split);

      const skillBox = el("div", "info-box");
      skillBox.appendChild(el("h3", "", "Komputer & Produktivitas"));
      const ul = el("ul", "entry-bullets");
      SKILLS_DATA.computer.forEach((item) => ul.appendChild(el("li", "", item)));
      skillBox.appendChild(ul);
      frag.appendChild(skillBox);

      const softBox = el("div", "info-box");
      softBox.appendChild(el("h3", "", "Soft Skills & Bahasa"));
      const tags = el("div", "tag-group");
      SKILLS_DATA.soft.concat(SKILLS_DATA.languages).forEach((s) => {
        tags.appendChild(el("span", "skill-tag", s));
      });
      softBox.appendChild(tags);
      frag.appendChild(softBox);
    } else if (zoneId === "kontak") {
      const grid = el("div", "contact-grid");

      const emailCard = el("div", "contact-card");
      emailCard.appendChild(el("span", "contact-label", "EMAIL"));
      const emailLink = el("a", "contact-value", CONTACT_DATA.email);
      emailLink.href = `mailto:${CONTACT_DATA.email}`;
      emailCard.appendChild(emailLink);
      const copyBtn = el("button", "copy-btn", "Salin Email");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(CONTACT_DATA.email).then(() => {
            showToast("Email disalin ke papan klip.");
          });
        } else {
          showToast(CONTACT_DATA.email);
        }
      });
      emailCard.appendChild(copyBtn);
      grid.appendChild(emailCard);

      const phoneCard = el("div", "contact-card");
      phoneCard.appendChild(el("span", "contact-label", "TELEPON / WHATSAPP"));
      const phoneLink = el("a", "contact-value", CONTACT_DATA.phone);
      phoneLink.href = "tel:+6282285788516";
      phoneCard.appendChild(phoneLink);
      grid.appendChild(phoneCard);

      const domCard = el("div", "contact-card");
      domCard.appendChild(el("span", "contact-label", "DOMISILI"));
      domCard.appendChild(el("span", "contact-value", CONTACT_DATA.domicile));
      grid.appendChild(domCard);

      const campusCard = el("div", "contact-card");
      campusCard.appendChild(el("span", "contact-label", "INSTITUSI"));
      campusCard.appendChild(el("span", "contact-value", CONTACT_DATA.campus));
      grid.appendChild(campusCard);

      frag.appendChild(grid);
    }

    return frag;
  }

  function buildSummaryContent() {
    const frag = document.createDocumentFragment();
    ZONES.forEach((z) => {
      const section = el("section", "entry-list");
      const heading = el("h3", "", `${z.eyebrow} — ${z.title}`);
      heading.style.margin = "8px 0 0";
      heading.style.fontFamily = "var(--font-display)";
      heading.style.color = "var(--green-900)";
      section.appendChild(heading);
      section.appendChild(renderZoneContent(z.id));
      frag.appendChild(section);
    });
    summaryDialogBody.replaceChildren(frag);
  }

  /* ==================== EXPLORATION & LERP ENGINE ==================== */
  const state = {
    x: 520,
    y: 1100,
    vx: 0,
    vy: 0,
    angle: 0,
    camX: 0,
    camY: 0,
    waypoint: null,
    keys: { up: false, down: false, left: false, right: false, boost: false },
    nearZone: null,
    activeZoneId: "profil",
    visited: new Set(),
    vw: window.innerWidth,
    vh: window.innerHeight,
    rafId: null,
  };

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function updateVisited(zoneId) {
    if (!state.visited.has(zoneId)) {
      state.visited.add(zoneId);
      counterValue.textContent = `${state.visited.size}/${ZONES.length}`;
      diamondPads.forEach((pad) => {
        if (pad.dataset.zone === zoneId) pad.classList.add("is-visited");
      });
      if (state.visited.size === ZONES.length) {
        showToast("Seluruh 5 zona portofolio telah dijelajahi.");
      }
    }
  }

  function openZoneModal(zoneId) {
    const zone = ZONES.find((z) => z.id === zoneId);
    if (!zone) return;
    state.activeZoneId = zoneId;
    updateVisited(zoneId);

    zoneDialogEyebrow.textContent = zone.eyebrow;
    zoneDialogTitle.textContent = zone.title;
    zoneDialogBody.replaceChildren(renderZoneContent(zoneId));

    navChips.forEach((c) => {
      c.classList.toggle("is-active", c.dataset.zone === zoneId);
    });

    if (!zoneDialog.open) {
      zoneDialog.showModal();
    }
  }

  function travelToZone(zoneId, openOnArrive) {
    const zone = ZONES.find((z) => z.id === zoneId);
    if (!zone) return;
    if (reducedMotion) {
      state.x = zone.x;
      state.y = zone.y;
      state.waypoint = null;
      applyTransforms();
      if (openOnArrive) openZoneModal(zoneId);
      return;
    }
    state.waypoint = { x: zone.x, y: zone.y, openZoneId: openOnArrive ? zoneId : null };
    waypointEl.style.left = `${zone.x}px`;
    waypointEl.style.top = `${zone.y}px`;
    waypointEl.classList.add("is-visible");
    startLoop();
  }

  function applyTransforms() {
    // Keep camera centered on rover, clamped to world bounds
    const targetCamX = clamp(state.x - state.vw / 2, 0, Math.max(0, WORLD_W - state.vw));
    const targetCamY = clamp(state.y - state.vh / 2, 0, Math.max(0, WORLD_H - state.vh));

    const camEase = reducedMotion ? 1 : 0.11;
    state.camX += (targetCamX - state.camX) * camEase;
    state.camY += (targetCamY - state.camY) * camEase;

    world.style.transform = `translate3d(${(-state.camX).toFixed(1)}px, ${(-state.camY).toFixed(1)}px, 0)`;
    roverEl.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0) rotate(${state.angle.toFixed(1)}deg)`;

    if (minimapDot) {
      minimapDot.setAttribute("cx", state.x.toFixed(0));
      minimapDot.setAttribute("cy", state.y.toFixed(0));
    }

    // Proximity check for zones
    let nearest = null;
    let nearestDist = 135;
    for (let i = 0; i < ZONES.length; i++) {
      const z = ZONES[i];
      const d = Math.hypot(state.x - z.x, state.y - z.y);
      if (d < nearestDist) {
        nearestDist = d;
        nearest = z;
      }
    }

    if (nearest !== state.nearZone) {
      state.nearZone = nearest;
      diamondPads.forEach((pad) => {
        pad.classList.toggle("is-near", nearest && pad.dataset.zone === nearest.id);
      });
      if (nearest) {
        proximityName.textContent = nearest.shortLabel;
        proximityBar.hidden = false;
      } else {
        proximityBar.hidden = true;
      }
    }

    // Illuminate Organizational Timeline Totems when driving near Zona 03
    const orgDist = Math.hypot(state.x - 1220, state.y - 460);
    totemCards.forEach((card, idx) => {
      const totemX = 970 + idx * 165;
      const d = Math.hypot(state.x - totemX, state.y - 410);
      card.classList.toggle("is-lit", orgDist < 360 || d < 170);
    });
  }

  function tick() {
    let ax = 0;
    let ay = 0;
    if (state.keys.left) ax -= 1;
    if (state.keys.right) ax += 1;
    if (state.keys.up) ay -= 1;
    if (state.keys.down) ay += 1;

    // Cancel waypoint if manual keys pressed
    if (ax !== 0 || ay !== 0) {
      state.waypoint = null;
      waypointEl.classList.remove("is-visible");
    } else if (state.waypoint) {
      const dx = state.waypoint.x - state.x;
      const dy = state.waypoint.y - state.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 18) {
        const arriveZone = state.waypoint.openZoneId;
        state.waypoint = null;
        waypointEl.classList.remove("is-visible");
        if (arriveZone) openZoneModal(arriveZone);
      } else {
        ax = dx / dist;
        ay = dy / dist;
      }
    }

    const speed = state.keys.boost ? 7.2 : 4.5;
    if (ax !== 0 || ay !== 0) {
      const mag = Math.hypot(ax, ay);
      state.vx += ((ax / mag) * speed - state.vx) * 0.18;
      state.vy += ((ay / mag) * speed - state.vy) * 0.18;
    } else {
      state.vx *= 0.84;
      state.vy *= 0.84;
    }

    state.x = clamp(state.x + state.vx, 70, WORLD_W - 70);
    state.y = clamp(state.y + state.vy, 90, WORLD_H - 90);

    if (Math.hypot(state.vx, state.vy) > 0.25) {
      const targetAngle = (Math.atan2(state.vy, state.vx) * 180) / Math.PI + 90;
      let delta = ((targetAngle - state.angle + 540) % 360) - 180;
      state.angle += delta * 0.18;
    }

    applyTransforms();

    const camDiff =
      Math.abs(clamp(state.x - state.vw / 2, 0, Math.max(0, WORLD_W - state.vw)) - state.camX) +
      Math.abs(clamp(state.y - state.vh / 2, 0, Math.max(0, WORLD_H - state.vh)) - state.camY);

    if (Math.hypot(state.vx, state.vy) > 0.08 || state.waypoint || camDiff > 0.4) {
      state.rafId = requestAnimationFrame(tick);
    } else {
      state.vx = 0;
      state.vy = 0;
      state.rafId = null; // Auto-sleep at 0% idle CPU
    }
  }

  function startLoop() {
    if (!state.rafId) {
      state.rafId = requestAnimationFrame(tick);
    }
  }

  /* ==================== EVENT LISTENERS ==================== */
  window.addEventListener("keydown", (e) => {
    const anyDialogOpen = zoneDialog.open || mapDialog.open || summaryDialog.open || helpDialog.open;

    if (e.key === "m" || e.key === "M") {
      if (!zoneDialog.open && !summaryDialog.open && !helpDialog.open) {
        e.preventDefault();
        if (mapDialog.open) mapDialog.close();
        else mapDialog.showModal();
      }
      return;
    }

    if (anyDialogOpen) return;

    if (e.key === "w" || e.key === "W" || e.key === "ArrowUp") state.keys.up = true;
    if (e.key === "s" || e.key === "S" || e.key === "ArrowDown") state.keys.down = true;
    if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft") state.keys.left = true;
    if (e.key === "d" || e.key === "D" || e.key === "ArrowRight") state.keys.right = true;
    if (e.key === "Shift") state.keys.boost = true;

    if ((e.key === "Enter" || e.key === " ") && state.nearZone) {
      e.preventDefault();
      openZoneModal(state.nearZone.id);
      return;
    }

    if (state.keys.up || state.keys.down || state.keys.left || state.keys.right) {
      startLoop();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "w" || e.key === "W" || e.key === "ArrowUp") state.keys.up = false;
    if (e.key === "s" || e.key === "S" || e.key === "ArrowDown") state.keys.down = false;
    if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft") state.keys.left = false;
    if (e.key === "d" || e.key === "D" || e.key === "ArrowRight") state.keys.right = false;
    if (e.key === "Shift") state.keys.boost = false;
  });

  // Click anywhere on viewport ground to set waypoint
  viewport.addEventListener("click", (e) => {
    if (e.target.closest("button, a, dialog")) return;
    const rect = viewport.getBoundingClientRect();
    const wx = clamp(e.clientX - rect.left + state.camX, 70, WORLD_W - 70);
    const wy = clamp(e.clientY - rect.top + state.camY, 90, WORLD_H - 90);
    if (reducedMotion) {
      state.x = wx;
      state.y = wy;
      applyTransforms();
      return;
    }
    state.waypoint = { x: wx, y: wy, openZoneId: null };
    waypointEl.style.left = `${wx}px`;
    waypointEl.style.top = `${wy}px`;
    waypointEl.classList.add("is-visible");
    startLoop();
  });

  // Touch D-Pad controls
  dpadBtns.forEach((btn) => {
    const dir = btn.dataset.dir;
    const setDir = (val) => {
      state.keys[dir] = val;
      if (val) startLoop();
    };
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      setDir(true);
    });
    btn.addEventListener("pointerup", () => setDir(false));
    btn.addEventListener("pointerleave", () => setDir(false));
    btn.addEventListener("pointercancel", () => setDir(false));
  });

  // Zone buttons (HUD nav, Diamond pads, Map pins)
  navChips.forEach((btn) => {
    btn.addEventListener("click", () => travelToZone(btn.dataset.zone, true));
  });

  diamondPads.forEach((pad) => {
    pad.addEventListener("click", () => openZoneModal(pad.dataset.zone));
  });

  mapPins.forEach((pin) => {
    pin.addEventListener("click", () => {
      mapDialog.close();
      travelToZone(pin.dataset.zone, true);
    });
  });

  btnProximityOpen.addEventListener("click", () => {
    if (state.nearZone) openZoneModal(state.nearZone.id);
  });

  // Dialog controls
  btnCloseZoneDialog.addEventListener("click", () => zoneDialog.close());
  btnPrevZone.addEventListener("click", () => {
    const idx = ZONES.findIndex((z) => z.id === state.activeZoneId);
    const prev = ZONES[(idx - 1 + ZONES.length) % ZONES.length];
    zoneDialog.close();
    travelToZone(prev.id, true);
  });
  btnNextZone.addEventListener("click", () => {
    const idx = ZONES.findIndex((z) => z.id === state.activeZoneId);
    const next = ZONES[(idx + 1) % ZONES.length];
    zoneDialog.close();
    travelToZone(next.id, true);
  });

  btnOpenMap.addEventListener("click", () => mapDialog.showModal());
  btnCloseMapDialog.addEventListener("click", () => mapDialog.close());

  btnOpenSummary.addEventListener("click", () => {
    buildSummaryContent();
    summaryDialog.showModal();
  });
  btnCloseSummaryDialog.addEventListener("click", () => summaryDialog.close());

  btnOpenHelp.addEventListener("click", () => helpDialog.showModal());
  btnCloseHelpDialog.addEventListener("click", () => helpDialog.close());

  // Backdrop click to close dialogs
  [zoneDialog, mapDialog, summaryDialog, helpDialog].forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  window.addEventListener(
    "resize",
    () => {
      state.vw = window.innerWidth;
      state.vh = window.innerHeight;
      applyTransforms();
    },
    { passive: true }
  );

  /* ==================== INIT ==================== */
  state.camX = clamp(state.x - state.vw / 2, 0, Math.max(0, WORLD_W - state.vw));
  state.camY = clamp(state.y - state.vh / 2, 0, Math.max(0, WORLD_H - state.vh));
  applyTransforms();
})();
