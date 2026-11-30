const GameController = {
  selectedCategory: "petition",

  start() {
    GameState.init();
    UI.init((choiceType) => this.handleChoice(choiceType));
    this.bindControls();

    document.getElementById("ending-modal").classList.add("hidden");
    const firstCard = CardGenerator.generate(this.selectedCategory);
    UI.renderAll();
    UI.renderCard(firstCard);
  },

  bindControls() {
    // 4대 통치 버튼
    document.querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!document.getElementById("result-card").classList.contains("hidden")) return;
        document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.selectedCategory = btn.dataset.cat;
        const nextCard = CardGenerator.generate(this.selectedCategory);
        UI.renderCard(nextCard);
      });
    });

    // 중앙 원소 마법 발동 버튼
    document.getElementById("btn-magic").addEventListener("click", () => {
      this.handleChoice("magic");
    });

    // 결과 확인 후 다음 해로 진행
    document.getElementById("btn-next-turn").addEventListener("click", () => {
      this.proceedNextTurn();
    });

    // 재시작 버튼
    document.getElementById("btn-restart").addEventListener("click", () => {
      this.start();
    });
  },

  handleChoice(type) {
    const card = CardGenerator.currentCard;
    if (!card) return;

    let deltas = { gold: 0, people: 0, military: 0, mana: 0, sanity: 0 };
    let resultText = "";
    let extraNotice = "";

    if (type === "left") {
      deltas = { ...card.leftEffect };
      resultText = card.leftResultText;
    } else if (type === "right") {
      deltas = { ...card.rightEffect };
      resultText = card.rightResultText;

      if (card.chainOnRight) {
        CardGenerator.scheduleFollowUp(card);
        extraNotice = "이 선택은 미래의 영지에 새로운 사건을 불러올 것입니다.";
      }
      if (card.isForbiddenRitual) {
        GameState.flags.forbiddenRituals += 1;
      }
      if (card.rebellionAdvance) {
        GameState.flags.rebellionStep = card.rebellionAdvance;
      }
    } else if (type === "magic") {
      const cost = GameState.getMagicCost();
      if (GameState.stats.mana < cost) return;

      deltas = { gold: 3, people: 4, military: 3, mana: -cost, sanity: 2 };
      resultText = card.magicResultText;

      if (card.rebellionAdvance) {
        GameState.flags.rebellionStep = card.rebellionAdvance;
      }

      // 마법 해결 또는 비전 탐구 시 유물 발굴 확률 (25%)
      if (Math.random() < 0.25) {
        const relic = GameState.grantRandomRelic();
        if (relic) {
          extraNotice = `고대 유물 획득: [${relic.name}] - ${relic.desc}`;
        }
      }
    }

    GameState.applyStatChanges(deltas);
    UI.renderStats();
    UI.showResult(resultText, deltas, extraNotice);
  },

  proceedNextTurn() {
    // 1. 엔딩 달성 여부 최우선 판정
    const achievedEnding = this.checkEndings();
    if (achievedEnding) {
      UI.showEnding(achievedEnding.title, achievedEnding.badge, achievedEnding.desc);
      return;
    }

    // 2. 5대 지표 고갈(0%) 또는 폭주(100%) 파멸 판정
    const collapseReason = this.checkStatCollapse();
    if (collapseReason) {
      UI.showEnding("가문의 몰락", "통치 실패", collapseReason);
      return;
    }

    // 3. 연도 경과 및 당주 사망/세대교체 판정
    GameState.advanceYear();
    const deathReason = GameState.checkLordDeath();

    if (deathReason) {
      const oldName = GameState.lord.name;
      const oldGen = GameState.lord.gen;
      const survived = GameState.succeedHeir(deathReason);

      if (!survived) {
        UI.showEnding(
          "세티아의 단절",
          "가문 멸문",
          `제 ${oldGen}대 당주 ${oldName}이(가) ${deathReason}. 그러나 뒤를 이을 후계자가 없어 세티아 가문의 혈통은 영원히 끊어졌습니다.`
        );
        return;
      }

      alert(
        `[세대 교체]\n제 ${oldGen}대 당주 ${oldName}이(가) ${deathReason}.\n\n후계자 ${GameState.lord.name}이(가) '${GAME_DATA.elements[GameState.lord.element].tag}'로서 제 ${GameState.lord.gen}대 당주직을 승계합니다.`
      );
    }

    // 4. 다음 카드 생성 및 화면 갱신
    const nextCard = CardGenerator.generate(this.selectedCategory);
    UI.renderAll();
    UI.renderCard(nextCard);
  },

  checkEndings() {
    const s = GameState.stats;

    // 1. 왕좌의 찬탈자
    if (
      GameState.flags.rebellionStep === 2 &&
      GameState.generation >= 3 &&
      s.military >= 75 && s.military < 100 &&
      s.gold >= 75 && s.gold < 100 &&
      s.people >= 75 && s.people < 100
    ) {
      return GAME_DATA.endings.usurper;
    }

    // 2. 대현자의 승천 (4원소 계승 + 4원소 유물 각 1개 이상 + 마력 100%)
    const hasAllElements = GameState.usedElements.size === 4;
    const hasFireRelic = GameState.ownedRelics.some((id) => id.startsWith("fire_"));
    const hasWaterRelic = GameState.ownedRelics.some((id) => id.startsWith("water_"));
    const hasEarthRelic = GameState.ownedRelics.some((id) => id.startsWith("earth_"));
    const hasWoodRelic = GameState.ownedRelics.some((id) => id.startsWith("wood_"));

    if (hasAllElements && hasFireRelic && hasWaterRelic && hasEarthRelic && hasWoodRelic && s.mana >= 100) {
      return GAME_DATA.endings.ascension;
    }

    // 3. 백 년의 태평성대
    if (GameState.totalYears >= 100 && !GameState.flags.breached10or90) {
      return GAME_DATA.endings.goldenAge;
    }

    // 4. (히든) 금단의 심연
    if (s.sanity <= 15 && GameState.flags.lowSanityTurns >= 5 && GameState.flags.forbiddenRituals >= 3) {
      return GAME_DATA.endings.abyss;
    }

    return null;
  },

  checkStatCollapse() {
    const s = GameState.stats;
    if (s.gold <= 0) return "영지의 국고가 완전히 바닥나 파산했습니다. 빚쟁이와 용병들이 성을 점거하고 당주를 추방했습니다.";
    if (s.gold >= 100) return "넘쳐나는 황금에 눈이 먼 왕실과 대귀족들이 역모죄를 뒤집어씌워 세티아 가문의 영지를 몰수했습니다.";
    if (s.people <= 0) return "분노한 백성들이 횃불과 농기구를 들고 봉기하여 영주성을 불태웠습니다.";
    if (s.people >= 100) return "백성들이 당주를 살아있는 신으로 추앙하자, 이를 경계한 왕실이 대군을 보내 가문을 숙청했습니다.";
    if (s.military <= 0) return "방비할 병사가 단 한 명도 남지 않은 영지는 인근 약탈자들의 손에 허무하게 짓밟혔습니다.";
    if (s.military >= 100) return "비대해진 군부의 장군들이 쿠데타를 일으켜 당주를 유폐하고 군정을 선포했습니다.";
    if (s.mana <= 0) return "가문의 수호 결계를 유지할 마력이 완전히 고갈되어 영지가 마수들의 소굴로 변했습니다.";
    if (s.mana >= 100) return "통제 불능으로 폭주한 순수 마력이 당주의 육신과 영주성 전체를 흔적도 없이 증발시켰습니다.";
    if (s.sanity <= 0) return "이성의 끈을 완전히 놓아버린 당주는 광기 속에서 가문과 영지를 스스로 파멸로 이끌었습니다.";
    if (s.sanity >= 100) return "초월적인 냉혹함과 완벽주의에 빠진 당주는 인간성을 버리고 스스로 봉인 속으로 걸어 들어갔습니다.";
    return null;
  }
};

window.addEventListener("DOMContentLoaded", () => {
  GameController.start();
});
