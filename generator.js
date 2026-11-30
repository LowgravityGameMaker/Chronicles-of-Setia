const CardGenerator = {
  currentCard: null,

  generate(category = "petition") {
    // 1. 예약된 연계 이벤트(지연 큐)가 현재 턴에 도래했는지 최우선 확인
    const dueIndex = GameState.delayedQueue.findIndex(
      (item) => item.triggerTurn <= GameState.totalYears
    );
    if (dueIndex !== -1) {
      const dueEvent = GameState.delayedQueue.splice(dueIndex, 1)[0];
      this.currentCard = this.hydrateCard(dueEvent.card);
      return this.currentCard;
    }

    // 2. 엔딩 '왕좌의 찬탈자' 조건 충족 시 연계 반역 카드 출현 확률 부여
    if (
      category === "defense" &&
      GameState.generation >= 3 &&
      GameState.stats.military >= 75 &&
      GameState.stats.gold >= 75 &&
      GameState.stats.people >= 75
    ) {
      if (GameState.flags.rebellionStep === 0 && Math.random() < 0.6) {
        this.currentCard = this.buildRebellionCard(1);
        return this.currentCard;
      }
      if (GameState.flags.rebellionStep === 1) {
        this.currentCard = this.buildRebellionCard(2);
        return this.currentCard;
      }
    }

    // 3. 카테고리별 조립식 동적 카드 생성
    const pool = GAME_DATA.pools[category] || GAME_DATA.pools.petition;

    // 후계자/배우자 유무에 따른 주체 필터링
    const validSubjects = pool.subjects.filter((s) => {
      if (s.includes("{HEIR}") && GameState.lord.children.length === 0) return false;
      if (s.includes("{SPOUSE}") && !GameState.lord.spouse) return false;
      return true;
    });

    const validSituations = pool.situations.filter((s) => {
      if (s.includes("{HEIR}") && GameState.lord.children.length === 0) return false;
      if (s.includes("{SPOUSE}") && !GameState.lord.spouse) return false;
      return true;
    });

    const subject = GameState.pickRandom(validSubjects);
    const situation = GameState.pickRandom(validSituations);
    const demand = GameState.pickRandom(pool.demands);

    // 수치 변동폭 약간의 무작위성 부여 (-2 ~ +2)
    const jitter = () => Math.floor(Math.random() * 5) - 2;
    const randomizeEffect = (base) => {
      const res = {};
      for (const k in base) {
        res[k] = base[k] === 0 ? 0 : base[k] + jitter();
      }
      return res;
    };

    const rawCard = {
      category,
      categoryLabel: GAME_DATA.categoryLabels[category],
      subject,
      text: `${situation} ${demand}`,
      leftHint: pool.leftHint,
      rightHint: pool.rightHint,
      leftEffect: randomizeEffect(pool.leftEffect),
      rightEffect: randomizeEffect(pool.rightEffect),
      leftResultText: "당주는 단호히 고개를 저으며 제안을 물리쳤습니다. 영지 내에 미묘한 긴장감이 감돕니다.",
      rightResultText: "당주의 결단에 따라 영지의 자원과 인력이 즉각 움직이기 시작했습니다.",
      magicResultText: pool.magicResult,
      chainOnRight: Math.random() < 0.35, // 35% 확률로 미래 연계 이벤트 예약
      isForbiddenRitual: category === "arcane"
    };

    this.currentCard = this.hydrateCard(rawCard);
    return this.currentCard;
  },

  hydrateCard(card) {
    const lord = GameState.lord;
    const elemName = GAME_DATA.elements[lord.element].name;
    const spouseName = lord.spouse || "가문의 원로";
    const heirName = lord.children.length > 0 ? lord.children[0].name : "어린 방계 친척";

    const replaceTokens = (str) =>
      str
        .replace(/\{LORD\}/g, lord.name)
        .replace(/\{ELEMENT\}/g, elemName)
        .replace(/\{SPOUSE\}/g, spouseName)
        .replace(/\{HEIR\}/g, heirName);

    return {
      ...card,
      subject: replaceTokens(card.subject),
      text: replaceTokens(card.text),
      leftResultText: replaceTokens(card.leftResultText),
      rightResultText: replaceTokens(card.rightResultText),
      magicResultText: replaceTokens(card.magicResultText)
    };
  },

  scheduleFollowUp(sourceCard) {
    const delay = Math.floor(Math.random() * 5) + 3; // 3~7턴 뒤 발생
    const followUpTemplates = [
      {
        category: sourceCard.category,
        categoryLabel: "연계 사건",
        subject: "과거 결단의 여파",
        text: `${GameState.totalYears - delay}년 전 내렸던 통치의 여파가 영지 전역으로 번지고 있습니다. 당시의 수혜자들과 불만 세력이 다시 성문 앞에 섰습니다.`,
        leftHint: "책임을 묻고 진압한다",
        rightHint: "보상을 내리고 포용한다",
        leftEffect: { gold: 5, people: -8, military: -4, mana: 0, sanity: -3 },
        rightEffect: { gold: -10, people: 10, military: 0, mana: 0, sanity: 3 },
        leftResultText: "과거의 불씨를 무력으로 억눌렀습니다. 질서는 잡혔으나 원성이 남았습니다.",
        rightResultText: "과거의 선택에 책임을 지고 백성을 다독여 영지의 신뢰를 굳혔습니다.",
        magicResultText: "{ELEMENT}의 마법으로 오래된 갈등의 근원을 일거에 정화했습니다.",
        chainOnRight: false
      }
    ];

    GameState.delayedQueue.push({
      triggerTurn: GameState.totalYears + delay,
      card: GameState.pickRandom(followUpTemplates)
    });
  },

  buildRebellionCard(step) {
    if (step === 1) {
      return {
        category: "defense",
        categoryLabel: "왕실 반역 서막",
        subject: "비밀 결사단 총사령관",
        text: "세티아 가문의 병력과 재력, 민심이 모두 정점에 달했습니다. 부패한 수도의 왕실을 무너뜨리고 거사를 일으킬 절호의 기회입니다.",
        leftHint: "아직 때가 아니다",
        rightHint: "반역의 밀서를 보낸다",
        leftEffect: { gold: 0, people: 0, military: -3, mana: 0, sanity: 2 },
        rightEffect: { gold: -5, people: 3, military: 5, mana: 0, sanity: -2 },
        leftResultText: "당주는 칼을 칼집에 도로 넣으며 후일을 기약했습니다.",
        rightResultText: "각지의 제후들에게 세티아의 깃발 아래 모이라는 비밀 칙령이 발송되었습니다.",
        magicResultText: "{ELEMENT}의 봉화로 전 영지에 거사의 신호를 쏘아 올렸습니다.",
        rebellionAdvance: 1
      };
    }
    return {
      category: "defense",
      categoryLabel: "최후의 결전",
      subject: "수도 성문 앞 선봉대",
      text: "세티아의 대군이 왕도의 성벽을 포위했습니다. 오늘 이 성문을 돌파하면 가문의 오랜 숙원인 제국의 왕좌를 차지합니다.",
      leftHint: "회군하여 영지를 지킨다",
      rightHint: "왕좌를 향해 진격한다",
      leftEffect: { gold: -8, people: -5, military: -10, mana: 0, sanity: 0 },
      rightEffect: { gold: 0, people: 0, military: 0, mana: 0, sanity: 0 },
      leftResultText: "성문 앞에서 군대를 물렸습니다. 황실의 보복이 두려워집니다.",
      rightResultText: "성문이 무너지고 세티아의 기사단이 황궁의 첨탑을 점령했습니다!",
      magicResultText: "{ELEMENT}의 대마법이 성벽을 붕괴시켰고, 세티아의 군대가 황궁을 장악했습니다!",
      rebellionAdvance: 2
    };
  }
};
