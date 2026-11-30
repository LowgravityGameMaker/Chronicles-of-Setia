const GAME_DATA = {
  elements: {
    fire: {
      name: "불",
      tag: "불의 계승자",
      svg: '<path d="M16 4c3 5 7 8 7 14a7 7 0 1 1-14 0c0-3 2-6 4-8 0 3 2 4 3 4 0-4 0-7 0-10z"/>'
    },
    water: {
      name: "물",
      tag: "물의 계승자",
      svg: '<path d="M16 4C11 11 8 15 8 19a8 8 0 0 0 16 0c0-4-3-8-8-15z"/>'
    },
    earth: {
      name: "흙",
      tag: "흙의 계승자",
      svg: '<polygon points="16,5 27,25 5,25"/><line x1="10" y1="18" x2="22" y2="18"/>'
    },
    wood: {
      name: "나무",
      tag: "나무의 계승자",
      svg: '<line x1="16" y1="27" x2="16" y2="7"/><path d="M16 14l-6-5M16 18l6-5M16 10l5-4"/>'
    }
  },

  names: {
    lords: ["에이든", "카엘", "루시안", "발레리안", "세바스찬", "소렌", "카시안", "테오도르", "오리온", "다미안"],
    spouses: ["엘레나", "세라피나", "이졸데", "클라라", "비비안", "아리아", "로잘린", "미레이유", "셀레네", "헬레나"],
    children: ["레온", "리안", "아스텔", "노아", "실비아", "율리안", "에밀리아", "루카스", "이리스", "마리우스"]
  },

  categoryLabels: {
    petition: "백성 청원",
    defense: "영토 방위",
    family: "가문 경영",
    arcane: "비전 탐구"
  },

  // 조립식 문장 데이터 풀: [주체] + [사건] + [요구/위협]
  pools: {
    petition: {
      subjects: ["남부 평야의 농민 조합", "수도 상인 길드장", "변방 광산촌의 촌장", "빈민가 구호소의 사제", "세티아 영지의 징세관"],
      situations: [
        "지독한 흉년과 가뭄이 겹쳐 창고가 텅 비었습니다.",
        "인근 영지의 산적 떼가 교역로를 차단해 물가가 폭등하고 있습니다.",
        "원인 모를 역병이 퍼져 일손이 크게 부족한 실정입니다.",
        "세금 감면 청원이 빗발치며 광장에 군중이 모여들고 있습니다."
      ],
      demands: [
        "국고를 열어 구호 식량을 풀고 올해 세금을 면제해 주십시오.",
        "상인들에게 독점 무역권을 허가해 주시면 자금을 바치겠습니다.",
        "강제 노역을 동원해서라도 수로를 먼저 정비해야 합니다."
      ],
      leftHint: "단호히 거절한다",
      rightHint: "청원을 받아들인다",
      leftEffect: { gold: 8, people: -10, military: 0, mana: 0, sanity: -2 },
      rightEffect: { gold: -12, people: 12, military: -2, mana: 0, sanity: 2 },
      magicResult: "{ELEMENT}의 권능을 펼쳐 대지와 백성의 고충을 단숨에 잠재웠습니다. 백성들이 당주를 경외합니다."
    },
    defense: {
      subjects: ["북부 변경백의 사절", "왕실 근위대 특사", "용병단 대장 바르가스", "척후병 대장", "적국 카르타의 밀사"],
      situations: [
        "국경 성벽 너머로 대규모 병력이 집결하는 정황이 포착되었습니다.",
        "왕실이 반란 진압을 명분으로 세티아 가문의 병력 차출을 요구합니다.",
        "우리 영토의 마력 광산을 노리는 자객단이 잠입했다는 첩보입니다.",
        "동맹을 맺자는 비밀 서신이 도착했으나 진의를 알 수 없습니다."
      ],
      demands: [
        "선제공격으로 기선을 제압하고 국경을 확장해야 합니다.",
        "막대한 군자금을 지불하고 용병단을 고용해 방어선을 굳히십시오.",
        "왕실에 충성을 맹세하거나, 혹은 비밀리에 반역의 깃발을 준비하십시오."
      ],
      leftHint: "방어 태세를 유지한다",
      rightHint: "공세 및 동맹을 택한다",
      leftEffect: { gold: -5, people: 4, military: 6, mana: 0, sanity: 0 },
      rightEffect: { gold: -10, people: -5, military: 14, mana: 0, sanity: -4 },
      magicResult: "{ELEMENT}의 마법 폭풍이 전장을 뒤덮었습니다. 병사 한 명 잃지 않고 적의 전의를 꺾었습니다."
    },
    family: {
      subjects: ["가문의 집사장", "배우자 {SPOUSE}", "후계자 {HEIR}", "왕실 혼담 중개인", "가문 원로회"],
      situations: [
        "가문의 혈통과 후계 구도를 두고 중대한 결단을 내릴 시기가 왔습니다.",
        "{HEIR}의 마력 각성 의식과 제왕학 교육을 본격적으로 시작해야 합니다.",
        "명망 높은 귀족 가문에서 세티아 가문과의 정략혼을 제안해 왔습니다.",
        "친인척 중 일부가 영지의 재산을 빼돌리며 당주 자리를 넘보고 있습니다."
      ],
      demands: [
        "엄격한 규율과 막대한 비용을 들여 가문의 위엄을 바로세우십시오.",
        "새로운 혼인을 추진하거나 후계자에게 실권을 일부 위임하십시오.",
        "반역의 싹을 조용히 숙청하여 후환을 없애야 합니다."
      ],
      leftHint: "가문의 전통을 지킨다",
      rightHint: "새로운 결단을 내린다",
      leftEffect: { gold: 4, people: 0, military: 2, mana: 0, sanity: 5 },
      rightEffect: { gold: -10, people: 5, military: 0, mana: 4, sanity: -3 },
      magicResult: "{ELEMENT}의 혈통 공명을 일으켜 가문 구성원들의 결속과 잠재력을 일깨웠습니다."
    },
    arcane: {
      subjects: ["마탑의 수석 현자", "고대 지하 서고의 기록관", "방랑하는 연금술사", "심연의 속삭임", "비전 수호자"],
      situations: [
        "영지 지하 깊은 곳에서 태초의 원소 제단이 봉인이 풀린 채 발견되었습니다.",
        "금지된 고대 마도서를 해독하던 중 당주의 정신을 갉아먹는 환영이 나타났습니다.",
        "순수 마력 결정을 정제할 수 있는 비밀 의식의 단서를 찾아냈습니다.",
        "원소의 경계를 허무는 금기의 의식을 거행하면 거대한 힘을 얻을 수 있습니다."
      ],
      demands: [
        "이성을 걸고 금기의 심연을 들여다보며 마력을 폭증시키십시오.",
        "자금을 투자해 고대 유물을 발굴하고 마력 회로를 안정화하십시오.",
        "위험한 연구를 즉각 봉인하고 정신을 수양해야 합니다."
      ],
      leftHint: "의식을 중단하고 봉인한다",
      rightHint: "금기의 탐구를 강행한다",
      leftEffect: { gold: 0, people: 2, military: 0, mana: -8, sanity: 12 },
      rightEffect: { gold: -6, people: -4, military: 0, mana: 16, sanity: -14 },
      magicResult: "{ELEMENT}의 본질을 꿰뚫어 폭주하던 마력을 완벽히 흡수하고 고대 유물의 자취를 감지했습니다."
    }
  },

  // 수집품 25종 (4원소 각 5종 + 5대 지표 보정 유물 각 1종)
  relics: [
    // 불 (5종)
    { id: "fire_1", element: "fire", name: "불사조의 잿빛 깃털", desc: "불 원소 마법 소모 마력 -3" },
    { id: "fire_2", element: "fire", name: "이그니스의 심장석", desc: "군사 훈련 효율 증가" },
    { id: "fire_3", element: "fire", name: "태양왕의 인장 반지", desc: "불 원소 당주 재위 시 민심 방어" },
    { id: "fire_4", element: "fire", name: "영겁의 화로", desc: "마력 자연 회복량 소폭 증가" },
    { id: "fire_5", element: "fire", name: "적염의 성검 파편", desc: "방위 카테고리 성공률 강화" },
    // 물 (5종)
    { id: "water_1", element: "water", name: "심해의 눈물 진주", desc: "물 원소 마법 소모 마력 -3" },
    { id: "water_2", element: "water", name: "빙하의 거울", desc: "정신력 하락 폭 완화" },
    { id: "water_3", element: "water", name: "해신의 나침반", desc: "무역 및 자금 획득량 증가" },
    { id: "water_4", element: "water", name: "안개 호수의 성배", desc: "질병 및 역병 피해 감소" },
    { id: "water_5", element: "water", name: "조수의 은빛 왕관", desc: "민심 하락 폭 완화" },
    // 흙 (5종)
    { id: "earth_1", element: "earth", name: "대지모신의 석판", desc: "흙 원소 마법 소모 마력 -3" },
    { id: "earth_2", element: "earth", name: "철벽의 룬 방패", desc: "군사 피해 방어" },
    { id: "earth_3", element: "earth", name: "황금 맥의 곡괭이", desc: "매 턴 자금 +1 보너스" },
    { id: "earth_4", element: "earth", name: "거인의 주춧돌", desc: "영토 방위 안정성 증가" },
    { id: "earth_5", element: "earth", name: "불변의 흑요석", desc: "정신력 붕괴 저항 증가" },
    // 나무 (5종)
    { id: "wood_1", element: "wood", name: "세계수의 어린 가지", desc: "나무 원소 마법 소모 마력 -3" },
    { id: "wood_2", element: "wood", name: "풍요의 씨앗 주머니", desc: "백성 청원 시 민심 +2 추가" },
    { id: "wood_3", element: "wood", name: "숲의 현자 지팡이", desc: "비전 탐구 시 마력 +2 추가" },
    { id: "wood_4", element: "wood", name: "생명의 수액병", desc: "당주 수명 연장 효과" },
    { id: "wood_5", element: "wood", name: "영원한 월계관", desc: "후계자 교육 효율 증가" },
    // 5대 지표 전용 보정 유물 (5종)
    { id: "stat_gold", element: "stat", name: "미다스의 황금 저울", desc: "자금 변동 폭 안정화 및 매 턴 자금 +2" },
    { id: "stat_people", element: "stat", name: "성자의 백합 깃발", desc: "민심 변동 폭 안정화 및 매 턴 민심 +2" },
    { id: "stat_military", element: "stat", name: "철혈 장군의 지휘봉", desc: "군사 변동 폭 안정화 및 매 턴 군사 +2" },
    { id: "stat_mana", element: "stat", name: "아스트랄 마력 수정구", desc: "마력 변동 폭 안정화 및 매 턴 마력 +2" },
    { id: "stat_sanity", element: "stat", name: "평온의 은빛 회중시계", desc: "정신력 변동 폭 안정화 및 매 턴 정신 +2" }
  ],

  endings: {
    usurper: {
      badge: "엔딩 I : 패권의 완성",
      title: "왕좌의 찬탈자",
      desc: "세티아 가문의 깃발이 수도의 가장 높은 첨탑에 꽂혔다. 한때 변방의 촌뜨기 귀족이라 조롱받던 이들은 이제 피와 마법으로 세워진 새 제국의 황실이 되었다."
    },
    ascension: {
      badge: "엔딩 II : 원소의 초월",
      title: "대현자의 승천",
      desc: "세티아의 영지는 더 이상 지도에 존재하지 않는다. 네 가지 원소의 순환을 완성한 가문은 육신의 굴레를 벗어던지고, 영원한 마력의 차원으로 승천하여 세상의 법칙 그 자체가 되었다."
    },
    goldenAge: {
      badge: "엔딩 III : 영원한 번영",
      title: "백 년의 태평성대",
      desc: "전란과 역병이 휩쓸던 시대 속에서도 세티아의 영지만은 늘 봄날 같았다. 백성들은 대대로 이어진 현명한 영주들의 이름을 자장가로 부르며, 가문의 영원한 안녕을 축복했다."
    },
    abyss: {
      badge: "히든 엔딩 IV : 뒤틀린 영원",
      title: "금단의 심연",
      desc: "세티아 가문은 멸망하지 않았다. 다만 인간이기를 포기했을 뿐이다. 뒤틀린 마력에 잠식된 영토는 살아있는 자들이 발을 들일 수 없는 공포의 심연이 되어 영원히 군림하게 되었다."
    }
  }
};
