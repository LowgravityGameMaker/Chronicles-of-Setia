const GameState = {
  stats: {
    gold: 50,
    people: 50,
    military: 50,
    mana: 50,
    sanity: 50
  },
  totalYears: 1,
  generation: 1,
  lord: null,
  lineageHistory: [],
  ownedRelics: [],
  usedElements: new Set(),
  delayedQueue: [],

  // 엔딩 추적 플래그
  flags: {
    breached10or90: false,     // 태평성대 엔딩 체크용 (10% 이하 또는 90% 이상 도달 여부)
    lowSanityTurns: 0,        // 금단의 심연 체크용 (정신력 15% 이하 버틴 턴)
    forbiddenRituals: 0,      // 금단의 심연 체크용 (금기의 의식 강행 횟수)
    rebellionStep: 0,         // 왕좌의 찬탈자 연계 이벤트 진행 단계 (0 -> 1 -> 2 완료)
    achievementSummary: ""
  },

  init() {
    this.stats = { gold: 50, people: 50, military: 50, mana: 50, sanity: 50 };
    this.totalYears = 1;
    this.generation = 1;
    this.lineageHistory = [];
    this.ownedRelics = [];
    this.usedElements = new Set();
    this.delayedQueue = [];
    this.flags = {
      breached10or90: false,
      lowSanityTurns: 0,
      forbiddenRituals: 0,
      rebellionStep: 0,
      achievementSummary: ""
    };

    const startElem = this.pickRandom(["fire", "water", "earth", "wood"]);
    this.usedElements.add(startElem);

    this.lord = {
      gen: 1,
      name: this.pickRandom(GAME_DATA.names.lords),
      element: startElem,
      age: 24,
      reign: 1,
      spouse: this.pickRandom(GAME_DATA.names.spouses),
      children: [
        { name: this.pickRandom(GAME_DATA.names.children), age: 4 }
      ],
      notableDeed: "변방의 작은 영지를 물려받아 가문의 초석을 다짐"
    };
  },

  pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  hasRelic(id) {
    return this.ownedRelics.includes(id);
  },

  getMagicCost() {
    let cost = 20;
    const elem = this.lord.element;
    if (this.hasRelic(`${elem}_1`)) cost -= 3;
    return Math.max(8, cost);
  },

  applyStatChanges(deltas) {
    const keys = ["gold", "people", "military", "mana", "sanity"];
    keys.forEach((k) => {
      let change = deltas[k] || 0;

      // 5대 지표 전용 보정 유물 효과
      if (this.hasRelic(`stat_${k}`)) {
        if (change < 0) change = Math.ceil(change * 0.7);
        change += 2;
      }

      // 원소 유물 패시브 보정
      if (k === "gold" && this.hasRelic("earth_3")) change += 1;
      if (k === "mana" && this.hasRelic("fire_4")) change += 1;
      if (k === "sanity" && change < 0 && this.hasRelic("water_2")) change += 2;
      if (k === "military" && change < 0 && this.hasRelic("earth_2")) change += 2;

      this.stats[k] = Math.max(0, Math.min(100, this.stats[k] + change));

      // 백 년의 태평성대 조건 감시 (10 이하 또는 90 이상 도달 시 실패 처리)
      if (this.stats[k] <= 10 || this.stats[k] >= 90) {
        this.flags.breached10or90 = true;
      }
    });
  },

  grantRandomRelic() {
    const unowned = GAME_DATA.relics.filter((r) => !this.ownedRelics.includes(r.id));
    if (unowned.length === 0) return null;
    const picked = this.pickRandom(unowned);
    this.ownedRelics.push(picked.id);
    return picked;
  },

  advanceYear() {
    this.totalYears += 1;
    this.lord.age += 1;
    this.lord.reign += 1;

    // 자녀 성장 및 확률적 출산/혼인
    this.lord.children.forEach((c) => (c.age += 1));
    if (!this.lord.spouse && Math.random() < 0.25) {
      this.lord.spouse = this.pickRandom(GAME_DATA.names.spouses);
    }
    if (this.lord.spouse && this.lord.children.length < 3 && this.lord.age < 50 && Math.random() < 0.22) {
      this.lord.children.push({
        name: this.pickRandom(GAME_DATA.names.children),
        age: 0
      });
    }

    // 금단의 심연 플래그 누적
    if (this.stats.sanity <= 15) {
      this.flags.lowSanityTurns += 1;
    } else {
      this.flags.lowSanityTurns = 0;
    }
  },

  checkLordDeath() {
    // 정신력 10 이하 시 자결 위험
    if (this.stats.sanity <= 8 && Math.random() < 0.35) {
      return "말년에 깊은 광기와 환청에 시달리다 스스로 생을 마감함";
    }
    // 노환 판정 (나무 유물 4번 보유 시 수명 연장)
    const ageLimit = this.hasRelic("wood_4") ? 68 : 58;
    if (this.lord.age >= ageLimit) {
      const deathChance = (this.lord.age - ageLimit + 1) * 0.12;
      if (Math.random() < deathChance) {
        return "오랜 통치 끝에 노환으로 평온히 눈을 감음";
      }
    }
    // 돌발 암살/질병 (극히 낮은 확률)
    if (this.lord.reign > 5 && Math.random() < 0.025) {
      return this.hasRelic("water_4")
        ? "정체불명의 자객이 쏜 독화살을 맞고 쓰러짐"
        : "영지에 번진 원인 모를 열병을 이기지 못하고 서거함";
    }
    return null;
  },

  succeedHeir(deathReason) {
    const elemName = GAME_DATA.elements[this.lord.element].name;
    this.lineageHistory.unshift({
      gen: this.lord.gen,
      name: this.lord.name,
      reign: this.lord.reign,
      element: elemName,
      summary: `${elemName}의 마법으로 영지를 다스렸으며, ${deathReason}.`
    });

    if (this.lord.children.length === 0) {
      return false; // 후계자 단절 -> 게임 오버
    }

    const heir = this.lord.children.shift();
    const remainingSiblings = this.lord.children;
    this.generation += 1;

    const nextElem = this.pickRandom(["fire", "water", "earth", "wood"]);
    this.usedElements.add(nextElem);

    this.lord = {
      gen: this.generation,
      name: heir.name,
      element: nextElem,
      age: Math.max(16, heir.age),
      reign: 1,
      spouse: heir.age >= 18 ? this.pickRandom(GAME_DATA.names.spouses) : null,
      children: remainingSiblings.length > 0 ? [remainingSiblings[0]] : [],
      notableDeed: "선대의 유지를 이어 새로운 시대를 엽니다"
    };

    // 세대교체 시 정신력과 마력 일부 회복
    this.stats.sanity = Math.min(85, this.stats.sanity + 15);
    this.stats.mana = Math.min(85, this.stats.mana + 10);
    return true;
  }
};
