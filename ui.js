const UI = {
  magicArmed: false,

  init(onChoiceCallback) {
    this.onChoice = onChoiceCallback;
    this.cardEl = document.getElementById("event-card");
    this.resultEl = document.getElementById("result-card");
    this.leftOverlay = document.getElementById("choice-overlay-left");
    this.rightOverlay = document.getElementById("choice-overlay-right");

    this.bindSwipeEvents();
    this.bindDrawerEvents();
  },

  renderAll() {
    this.renderStats();
    this.renderLord();
    this.renderDrawer();
  },

  renderStats() {
    const keys = ["gold", "people", "military", "mana", "sanity"];
    keys.forEach((k) => {
      const val = GameState.stats[k];
      const bar = document.getElementById(`bar-${k}`);
      const num = document.getElementById(`val-${k}`);
      bar.style.width = `${val}%`;
      num.textContent = val;
      if (val <= 15 || val >= 85) {
        bar.classList.add("warn");
      } else {
        bar.classList.remove("warn");
      }
    });
  },

  showStatPreview(effectObj) {
    const keys = ["gold", "people", "military", "mana", "sanity"];
    keys.forEach((k) => {
      const itemEl = document.querySelector(`.stat-item[data-stat="${k}"]`);
      itemEl.classList.remove("preview-small", "preview-large");
      if (!effectObj) return;
      const val = Math.abs(effectObj[k] || 0);
      if (val >= 9) {
        itemEl.classList.add("preview-large");
      } else if (val > 0) {
        itemEl.classList.add("preview-small");
      }
    });
  },

  resetMagicButton() {
    this.magicArmed = false;
    const cost = GameState.getMagicCost();
    const magicBtn = document.getElementById("btn-magic");
    const label = document.getElementById("magic-cost-label");
    magicBtn.style.borderColor = "";
    magicBtn.style.background = "";
    label.textContent = `마력 ${cost}`;
    magicBtn.disabled = GameState.stats.mana < cost;
  },
  renderLord() {
    const lord = GameState.lord;
    const elemInfo = GAME_DATA.elements[lord.element];

    document.getElementById("lord-name").textContent = `제 ${lord.gen}대 당주 ${lord.name}`;
    document.getElementById("lord-element-tag").textContent = elemInfo.tag;
    document.getElementById("lord-age-reign").textContent = `${lord.age}세 / 재위 ${lord.reign}년째 (가문 ${GameState.totalYears}년)`;
    document.getElementById("lord-spouse").textContent = `배우자: ${lord.spouse || "미혼"}`;

    const childText =
      lord.children.length > 0
        ? lord.children
            .map((c) => `${c.name}(${c.age}세${c.betrothed ? ", 약혼함" : ""})`)
            .join(", ")
        : "없음 (단절 위기)";
    document.getElementById("lord-children").textContent = `후계자: ${childText}`;

    document.getElementById("lord-sigil").innerHTML = elemInfo.svg;
    document.getElementById("magic-svg").innerHTML = elemInfo.svg;
    this.resetMagicButton();
  },

  renderCard(card) {
    this.showStatPreview(null);
    this.resetMagicButton();
    this.resultEl.classList.add("hidden");
    this.cardEl.classList.remove("hidden", "flipped-out", "dragging");
    this.cardEl.style.transform = "";
    this.leftOverlay.style.opacity = 0;
    this.rightOverlay.style.opacity = 0;

    document.getElementById("card-category").textContent = card.categoryLabel;
    document.getElementById("card-turn").textContent = `가문 제 ${GameState.totalYears}년`;
    document.getElementById("card-subject").textContent = card.subject;
    document.getElementById("card-text").textContent = card.text;

    // 하단 좌/우 힌트와 실제 스와이프 방향을 100% 일치시킴
    document.getElementById("hint-left").textContent = `← ${card.leftHint}`;
    document.getElementById("hint-right").textContent = `${card.rightHint} →`;
    this.leftOverlay.textContent = `← ${card.leftHint}`;
    this.rightOverlay.textContent = `${card.rightHint} →`;

    this.renderLord();
  },

  showResult(text, deltas, extraNotice = "") {
    this.showStatPreview(null);
    this.resetMagicButton();
    this.cardEl.classList.add("flipped-out");
    setTimeout(() => {
      this.cardEl.classList.add("hidden");
      this.resultEl.classList.remove("hidden");

      const labelMap = { gold: "자금", people: "민심", military: "군사", mana: "마력", sanity: "정신" };
      const deltaStrings = Object.entries(deltas)
        .filter(([, v]) => v !== 0)
        .map(([k, v]) => `${labelMap[k]} ${v > 0 ? "+" + v : v}`);

      document.getElementById("result-deltas").textContent = deltaStrings.join(" / ") || "변동 없음";
      document.getElementById("result-text").textContent = extraNotice ? `${text}\n\n[${extraNotice}]` : text;
    }, 200);
  },
  renderDrawer() {
    const lineageBox = document.getElementById("drawer-content-lineage");
    const currentEntry = `
      <div class="lineage-entry">
        <strong>제 ${GameState.lord.gen}대 당주 ${GameState.lord.name} (현직)</strong><br/>
        원소: ${GAME_DATA.elements[GameState.lord.element].name} / 재위 ${GameState.lord.reign}년째<br/>
        영지를 통치하며 가문의 명맥을 잇고 있음.
      </div>
    `;
    const pastEntries = GameState.lineageHistory
      .map(
        (h) => `
        <div class="lineage-entry">
          <strong>제 ${h.gen}대 당주 ${h.name} - 재위 ${h.reign}년</strong><br/>
          ${h.summary}
        </div>
      `
      )
      .join("");
    lineageBox.innerHTML = currentEntry + pastEntries;

    document.getElementById("relic-count").textContent = GameState.ownedRelics.length;
    const relicBox = document.getElementById("drawer-content-relics");
    relicBox.innerHTML = GAME_DATA.relics
      .map((r) => {
        const owned = GameState.hasRelic(r.id);
        return `
          <div class="relic-entry ${owned ? "" : "locked"}">
            <strong>${owned ? r.name : "미발견 유물"}</strong><br/>
            <span>${owned ? r.desc : "비전 탐구 및 원소 마법으로 발굴 가능"}</span>
          </div>
        `;
      })
      .join("");
  },

  showEnding(title, badge, desc) {
    document.getElementById("ending-badge").textContent = badge;
    document.getElementById("ending-title").textContent = title;
    document.getElementById("ending-desc").textContent = desc;
    document.getElementById("ending-summary").textContent =
      `총 통치 기간: ${GameState.totalYears}년 / 계승 세대: 제 ${GameState.generation}대 / 수집 유물: ${GameState.ownedRelics.length}개`;
    document.getElementById("ending-modal").classList.remove("hidden");
  },

  bindDrawerEvents() {
    const drawer = document.getElementById("side-drawer");
    document.getElementById("btn-open-drawer").addEventListener("click", () => {
      this.renderDrawer();
      drawer.classList.add("open");
    });
    document.getElementById("btn-close-drawer").addEventListener("click", () => {
      drawer.classList.remove("open");
    });

    const tabLineage = document.getElementById("tab-lineage");
    const tabRelics = document.getElementById("tab-relics");
    const bodyLineage = document.getElementById("drawer-content-lineage");
    const bodyRelics = document.getElementById("drawer-content-relics");

    tabLineage.addEventListener("click", () => {
      tabLineage.classList.add("active");
      tabRelics.classList.remove("active");
      bodyLineage.classList.remove("hidden");
      bodyRelics.classList.add("hidden");
    });

    tabRelics.addEventListener("click", () => {
      tabRelics.classList.add("active");
      tabLineage.classList.remove("active");
      bodyRelics.classList.remove("hidden");
      bodyLineage.classList.add("hidden");
    });
  },

  bindSwipeEvents() {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    const onStart = (x) => {
      if (!this.resultEl.classList.contains("hidden")) return;
      if (this.magicArmed) {
        this.resetMagicButton();
        this.showStatPreview(null);
      }
      isDragging = true;
      startX = x;
      this.cardEl.classList.add("dragging");
    };

    const onMove = (x) => {
      if (!isDragging) return;
      currentX = x - startX;
      const rotate = currentX * 0.06;
      this.cardEl.style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;

      const ratio = Math.min(1, Math.abs(currentX) / 85);
      // 왼쪽으로 스와이프(currentX < 0) -> 왼쪽 선택지(leftEffect) 예고
      if (currentX < -15) {
        this.leftOverlay.style.opacity = ratio;
        this.rightOverlay.style.opacity = 0;
        this.showStatPreview(CardGenerator.currentCard?.leftEffect);
      // 오른쪽으로 스와이프(currentX > 0) -> 오른쪽 선택지(rightEffect) 예고
      } else if (currentX > 15) {
        this.rightOverlay.style.opacity = ratio;
        this.leftOverlay.style.opacity = 0;
        this.showStatPreview(CardGenerator.currentCard?.rightEffect);
      } else {
        this.leftOverlay.style.opacity = 0;
        this.rightOverlay.style.opacity = 0;
        this.showStatPreview(null);
      }
    };

    const onEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      this.cardEl.classList.remove("dragging");

      if (currentX < -85) {
        this.onChoice("left");
      } else if (currentX > 85) {
        this.onChoice("right");
      } else {
        this.cardEl.style.transform = "";
        this.leftOverlay.style.opacity = 0;
        this.rightOverlay.style.opacity = 0;
        this.showStatPreview(null);
      }
      currentX = 0;
    };

    this.cardEl.addEventListener("touchstart", (e) => {
      if (e.target.closest("#btn-magic")) return;
      onStart(e.touches[0].clientX);
    }, { passive: true });

    this.cardEl.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      onMove(e.touches[0].clientX);
    }, { passive: true });

    this.cardEl.addEventListener("touchend", onEnd);

    this.cardEl.addEventListener("mousedown", (e) => {
      if (e.target.closest("#btn-magic")) return;
      onStart(e.clientX);
    });
    window.addEventListener("mousemove", (e) => onMove(e.clientX));
    window.addEventListener("mouseup", onEnd);

    // 모바일 전용 2단계 마법 버튼 (1탭: 변동 지표 미리보기 / 2탭: 마법 시전)
    const magicBtn = document.getElementById("btn-magic");
    magicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (magicBtn.disabled) return;
      const cost = GameState.getMagicCost();

      if (!this.magicArmed) {
        this.magicArmed = true;
        magicBtn.style.borderColor = "#f0cf8e";
        magicBtn.style.background = "#2b251c";
        document.getElementById("magic-cost-label").textContent = "시전 확인";
        this.showStatPreview({ gold: 3, people: 4, military: 3, mana: -cost, sanity: 2 });
      } else {
        this.resetMagicButton();
        this.onChoice("magic");
      }
    });
  }
};
