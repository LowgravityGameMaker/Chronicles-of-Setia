const CardGenerator = {
  currentCard: null,

  generate(category = "petition") {
    // 1. 노환 임박 시 가문의 어의(의사) 경고 카드 최우선 발동
    if (GameState.needsDoctorWarning()) {
      GameState.flags.doctorWarned = true;
      this.currentCard = this.hydrateCard({
        category: "family",
        categoryLabel: "가문 주치의의 진단",
        subject: "세티아 가문의 수석 어의",
        text: "당주님, 최근 기력이 급격히 쇠약해지시고 맥박이 불규칙합니다. 이제 언제 영면에 드셔도 이상하지 않을 연세이시니, 후계 구도와 가문의 대소사를 서둘러 정리하셔야 합니다.",
        leftHint: "아직 정정하다며 물린다",
        rightHint: "유언과 후계를 준비한다",
        leftEffect: { gold: 0, people: 0, military: 2, mana: 0, sanity: -3 },
        rightEffect: { gold: -5, people: 4, military: 0, mana: 0, sanity: 5 },
        leftResultText: "당주는 지팡이를 짚고 일어서며 아직 영지를 다스릴 힘이 남아있다고 선언했습니다.",
        rightResultText: "당주는 침착하게 가문의 기록관과 후계자를 불러 다가올 이별을 준비하기 시작했습니다.",
        magicResultText: "{ELEMENT}의 생명력을 끌어올려 쇠약해진 육신을 잠시나마 다독였습니다."
      });
      return this.currentCard;
    }

    // 2. 예약된 연계 이벤트(지연 큐) 확인
    const dueIndex = GameState.delayedQueue.findIndex(
      (item) => item.triggerTurn <= GameState.totalYears
    );
    if (dueIndex !== -1) {
      const dueEvent = GameState.delayedQueue.splice(dueIndex, 1);
      this.currentCard = this.hydrateCard(dueEvent.card);
      return this.currentCard;
    }

    // 3. 왕좌의 찬탈자 엔딩 연계 이벤트 확인
    if (
      category === "defense" &&
      GameState.generation >= 3 &&
      GameState.stats.military >= 75 &&
      GameState.stats.gold >= 75 &&
      GameState.stats.people >= 75
    ) {
      if (GameState.flags.rebellionStep === 0 && Math.random() < 0.65) {
        this.currentCard = this.buildRebellionCard(1);
        return this.currentCard;
      }
      if (GameState.flags.rebellionStep === 1) {
        this.currentCard = this.buildRebellionCard(2);
        return this.currentCard;
      }
    }

    // 4. 현재 가문 상태에 맞는 시나리오 패키지 필터링
    const scenarioList = GAME_DATA.scenarios[category] || GAME_DATA.scenarios.petition;
    const validScenarios = scenarioList.filter((sc) => {
      if (sc.requiresUnmarried && GameState.lord.spouse) return false;
      if (sc.requiresChild && GameState.lord.children.length === 0) return false;
      if (sc.requiresAdultChild) {
        if (GameState.lord.children.length === 0) return false;
        if (GameState.lord.children.age < 15 || GameState.lord.children.betrothed) return false;
      }
      return true;
    });

    const chosenPool = validScenarios.length > 0 ? validScenarios : scenarioList;
    const template = GameState.pickRandom(chosenPool);

    const subject = GameState.pickRandom(template.subjects);
    const situation = GameState.pickRandom(template.situations);
    const demand = GameState.pickRandom(template.demands);

    const rawCard = {
      category,
      categoryLabel: GAME_DATA.categoryLabels[category],
      subject,
      text: `${situation} ${demand}`,
      leftHint: template.leftHint,
      rightHint: template.rightHint,
      leftEffect: { ...template.leftEffect },
      rightEffect: { ...template.rightEffect },
      leftResultText: template.leftResult,
      rightResultText: template.rightResult,
      magicResultText: template.magicResult,
      chainOnRight: Math.random() < 0.3,
      isForbiddenRitual: Boolean(template.isForbidden),
      marryOnRight: Boolean(template.marryOnRight),
      betrothHeirOnRight: Boolean(template.betrothHeirOnRight)
    };

    this.currentCard = this.hydrateCard(rawCard);
    return this.currentCard;
  },

  hydrateCard(card) {
    const lord = GameState.lord;
    const elemName = GAME_DATA.elements[lord.element].name;
    const spouseName = lord.spouse || "가문의 원로";
    const heirName = lord.children.length > 0 ? lord.children.name : "어린 친척";
    const nobleHouse = GameState.pickRandom(GAME_DATA.names.nobleHouses);

    const replaceTokens = (str) =>
      str
        .replace(/\{LORD\}/g, lord.name)
        .replace(/\{ELEMENT\}/g, elemName)
        .replace(/\{SPOUSE\}/g, spouseName)
        .replace(/\{HEIR\}/g, heirName)
        .replace(/\{NOBLE_HOUSE\}/g, nobleHouse);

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
    const delay = Math.floor(Math.random() * 4) + 3;
    GameState.delayedQueue.push({
      triggerTurn: GameState.totalYears + delay,
      card: {
        category: sourceCard.category,
        categoryLabel: "연계 사건",
        subject: "과거 정책의 여파",
        text: `${delay}년 전 내렸던 통치 결단의 후폭풍이 영지 곳곳에서 드러나고 있습니다. 당시의 이해관계자들이 다시 성문 앞에 모여들었습니다.`,
        leftHint: "강경하게 진압한다",
        rightHint: "보상하고 달랜다",
        leftEffect: { gold: 4, people: -8, military: -3, mana: 0, sanity: -3 },
        rightEffect: { gold: -9, people: 9, military: 0, mana: 0, sanity: 3 },
        leftResultText: "과거의 불씨를 무력으로 억눌렀습니다. 질서는 잡혔으나 원성이 남았습니다.",
        rightResultText: "과거의 선택에 책임을 지고 백성을 다독여 영지의 신뢰를 굳혔습니다.",
        magicResultText: "{ELEMENT}의 마법으로 갈등의 근원을 일거에 정화했습니다.",
        chainOnRight: false
      }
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
