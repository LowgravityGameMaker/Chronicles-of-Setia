const GameState = {
  stats: { gold: 50, people: 50, military: 50, mana: 50, sanity: 50 },
  totalYears: 1,
  generation: 1,
  lord: null,
  lineageHistory: [],
  ownedRelics: [],
  usedElements: new Set(),
  delayedQueue: [],

  flags: {
    breached10or90: false,
    lowSanityTurns: 0,
    forbiddenRituals: 0,
    rebellionStep: 0,
    doctorWarned: false,
    terminalTurns: 0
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
      doctorWarned: false,
      terminalTurns: 0
    };

    const startElem = this.pickRandom(["fire", "water", "earth", "wood"]);
    this.usedElements.add(startElem);

    this.lord = {
      gen: 1,
      name: this.pickRandom(GAME_DATA.names.lords),
      element: startElem,
      age: 25,
      reign: 1,
      spouse: this.pickRandom(GAME_DATA.names.spouses),
      children: [
        { name: this.pickRandom(GAME_DATA.names.children), age: 3, betrothed: null }
      ]
    };
  },

  pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  getFirstChild() {
    return this.lord.children.length > 0 ? this.lord.children.at(0) : null;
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

      if (this.hasRelic(`stat_${k}`)) {
        if (change < 0) change = Math.ceil(change * 0.7);
        change += 2;
      }
      if (k === "gold" && this.hasRelic("earth_3")) change += 1;
      if (k === "mana" && this.hasRelic("fire_4")) change += 1;
      if (k === "sanity" && change < 0 && this.hasRelic("water_2")) change += 2;
      if (k === "military" && change < 0 && this.hasRelic("earth_2")) change += 2;

      this.stats[k] = Math.max(0, Math.min(100, this.stats[k] + change));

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

  marryCurrentLord() {
    if (!this.lord.spouse) {
      this.lord.spouse = this.pickRandom(GAME_DATA.names.spouses);
    }
  },

  betrothFirstHeir() {
    const firstChild = this.getFirstChild();
    if (firstChild && !firstChild.betrothed) {
      firstChild.betrothed = this.pickRandom(GAME_DATA.names.spouses);
    }
  },

  advanceYear() {
    this.totalYears += 1;
    this.lord.age += 1;
    this.lord.reign += 1;

    this.lord.children.forEach((c) => {
      c.age += 1;
    });

    const lastChild = this.lord.children.at(-1);
    const youngestAge = lastChild ? lastChild.age : 99;

    if (
      this.lord.spouse &&
      this.lord.children.length < 3 &&
      this.lord.age >= 20 &&
      this.lord.age <= 46 &&
      youngestAge >= 2 &&
      Math.random() < 0.25
    ) {
      this.lord.children.push({
        name: this.pickRandom(GAME_DATA.names.children),
        age: 0,
        betrothed: null
      });
    }

    if (this.stats.sanity <= 15) {
      this.flags.lowSanityTurns += 1;
    } else {
      this.flags.lowSanityTurns = 0;
    }

    if (this.flags.doctorWarned) {
      this.flags.terminalTurns += 1;
    }
  },

  needsDoctorWarning() {
    const oldAgeThreshold = this.hasRelic("wood_4") ? 64 : 54;
    return !this.flags.doctorWarned && this.lord.age >= oldAgeThreshold;
  },

  checkLordDeath() {
    if (this.stats.sanity <= 8 && Math.random() < 0.35) {
      return "말년에 깊은 광기와 환청에 시달리다 스스로 생을 마감함";
    }

    if (this.flags.doctorWarned && this.flags.terminalTurns >= 2) {
      const deathChance = 0.2 + (this.flags.terminalTurns - 2) * 0.18;
      if (Math.random() < deathChance) {
        return "노환으로 쇠약해져 가문의 축복 속에 평온히 눈을 감음";
      }
    }

    if (this.lord.reign > 6 && Math.random() < 0.015) {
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

    const heir = this.getFirstChild();
    if (!heir) {
      return false;
    }

    this.generation += 1;
    const nextElem = this.pickRandom(["fire", "water", "earth", "wood"]);
    this.usedElements.add(nextElem);

    this.lord = {
      gen: this.generation,
      name: heir.name,
      element: nextElem,
      age: Math.max(16, heir.age),
      reign: 1,
      spouse: heir.betrothed || null,
      children: []
    };

    this.flags.doctorWarned = false;
    this.flags.terminalTurns = 0;

    this.stats.sanity = Math.min(85, this.stats.sanity + 15);
    this.stats.mana = Math.min(85, this.stats.mana + 10);
    return true;
  }
};
