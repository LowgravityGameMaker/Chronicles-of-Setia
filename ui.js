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
