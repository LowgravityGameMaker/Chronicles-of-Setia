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
    children: ["레온", "리안", "아스텔", "노아", "실비아", "율리안", "에밀리아", "루카스", "이리스", "마리우스"],
    nobleHouses: ["발렌타인 변경백가", "아르카디아 공작가", "로즈웰 백작가", "크로노스 후작가", "실버문 자작가"]
  },

  categoryLabels: {
    petition: "백성 청원",
    defense: "영토 방위",
    family: "가문 경영",
    arcane: "비전 탐구"
  },

  scenarios: {
    petition: [
      {
        subjects: ["남부 평야의 농민 대표", "동부 밀밭의 촌장", "개간지 소작농 일동"],
        situations: [
          "올해 지독한 가뭄이 들어 수확량이 절반 이하로 급감했습니다.",
          "메뚜기 떼가 곡창지대를 휩쓸고 지나가 농민들이 굶주리고 있습니다."
        ],
        demands: [
          "구호 양곡을 풀고 올해 추수세를 면제해 주시길 간청드립니다.",
          "영주님의 창고를 열어 종자용 곡식이라도 나누어 주십시오."
        ],
        leftHint: "국고를 지킨다 (징세 강행)",
        rightHint: "창고를 열어 구휼한다",
        leftEffect: { gold: 9, people: -12, military: 0, mana: 0, sanity: -2 },
        rightEffect: { gold: -12, people: 13, military: 0, mana: 0, sanity: 2 },
        leftResult: "세금을 거두어들여 국고는 채웠으나 굶주린 백성들의 원성이 하늘을 찌릅니다.",
        rightResult: "구호 식량이 풀리자 백성들이 세티아 가문의 자비에 눈물을 흘리며 감사했습니다.",
        magicResult: "{ELEMENT}의 권능으로 대지의 메마름을 걷어내고 기적적인 풍년을 이끌어냈습니다."
      },
      {
        subjects: ["수도 상인 길드장", "항구 무역상 대표", "광산 조합장"],
        situations: [
          "세티아 영지를 관통하는 신설 교역로의 독점 통행권을 요구하고 있습니다.",
          "영지 내 세관의 관세를 낮춰준다면 대규모 상단을 유치하겠다고 제안합니다."
        ],
        demands: [
          "선불로 막대한 권리금을 바칠 테니 특혜를 허가해 주십시오.",
          "상인들의 자치권을 인정해 주시면 영지의 세수가 크게 늘어날 것입니다."
        ],
        leftHint: "특혜를 불허한다",
        rightHint: "독점권을 허가한다",
        leftEffect: { gold: -4, people: 6, military: 0, mana: 0, sanity: 2 },
        rightEffect: { gold: 14, people: -8, military: 0, mana: 0, sanity: -2 },
        leftResult: "소상공인과 백성들을 보호하기 위해 거대 길드의 청탁을 단호히 물리쳤습니다.",
        rightResult: "국고에 황금이 쏟아져 들어왔지만, 상인들의 횡포에 서민들의 삶이 팍팍해졌습니다.",
        magicResult: "{ELEMENT}의 마법으로 교역로를 정비하여 상인과 백성 모두가 이익을 얻는 질서를 세웠습니다."
      },
      {
        subjects: ["빈민가 구호소 사제", "영지 내 역병 의사", "서부 마을 자경단장"],
        situations: [
          "유랑민들을 통해 원인 모를 열병이 하층민 구역에 번지기 시작했습니다.",
          "오염된 우물로 인해 마을 주민 수십 명이 쓰러져 치료제가 시급합니다."
        ],
        demands: [
          "막대한 예산을 투입해 약초를 사들이고 격리 병동을 세워야 합니다.",
          "확산을 막기 위해 해당 구역을 즉각 봉쇄하고 출입을 통제해야 합니다."
        ],
        leftHint: "구역을 봉쇄한다",
        rightHint: "치료비를 전액 지원한다",
        leftEffect: { gold: 0, people: -10, military: 4, mana: 0, sanity: -5 },
        rightEffect: { gold: -11, people: 11, military: 0, mana: 0, sanity: 3 },
        leftResult: "병사들이 구역을 봉쇄해 병의 확산은 막았으나, 버림받았다고 느낀 민심이 크게 악화되었습니다.",
        rightResult: "영주의 아낌없는 지원 덕분에 역병이 조기에 진압되고 영지의 결속이 단단해졌습니다.",
        magicResult: "{ELEMENT}의 정화 마법이 영지를 휩쓸어 병마를 흔적도 없이 소멸시켰습니다."
      },
      {
        subjects: ["석공 장인 길드", "수로 관리관", "성곽 보수 책임자"],
        situations: [
          "오래된 제방과 다리가 노후화되어 장마철이 오기 전에 대대적인 보수가 필요합니다.",
          "영지 내 식수와 농수를 공급하는 대수로가 무너져 주민들이 불편을 겪고 있습니다."
        ],
        demands: [
          "품삯을 제대로 지급하고 인부를 고용해 공사를 진행하십시오.",
          "징발령을 내려 백성들의 무상 노역으로 빠르게 완공해야 합니다."
        ],
        leftHint: "비용을 아끼려 미룬다",
        rightHint: "국고를 들여 공사한다",
        leftEffect: { gold: 4, people: -7, military: -3, mana: 0, sanity: -2 },
        rightEffect: { gold: -10, people: 9, military: 3, mana: 0, sanity: 2 },
        leftResult: "당장의 지출은 막았으나 낡은 기반 시설로 인해 백성들의 불만이 쌓여갑니다.",
        rightResult: "튼튼하게 재건된 시설을 보며 백성들이 영주의 치세에 안도감을 느낍니다.",
        magicResult: "{ELEMENT}의 힘으로 하루아침에 견고한 석조 수로와 제방을 완성했습니다."
      }
    ],

    defense: [
      {
        subjects: ["북부 국경 수비대장", "척후병 정찰대장", "변경 감시탑 파수꾼"],
        situations: [
          "이웃 영지의 무장 병력이 국경선을 넘어와 약탈을 일삼고 있습니다.",
          "산맥 너머 야만족 부족들이 겨울을 앞두고 대규모 침공을 준비 중입니다."
        ],
        demands: [
          "정규군을 출동시켜 적의 전초기지를 선제 타격해야 합니다.",
          "성벽을 높이고 수비 병력을 증원하여 방어 태세를 굳히십시오."
        ],
        leftHint: "성벽 수비에 집중한다",
        rightHint: "선제 토벌을 감행한다",
        leftEffect: { gold: -5, people: 4, military: 6, mana: 0, sanity: 0 },
        rightEffect: { gold: -8, people: -4, military: 13, mana: 0, sanity: -3 },
        leftResult: "굳건한 방어선 덕분에 영토를 안전하게 지켜냈습니다.",
        rightResult: "기습 작전이 성공하여 적을 격퇴했으나, 전쟁의 여파로 민심이 다소 뒤숭숭합니다.",
        magicResult: "{ELEMENT}의 마법 장벽과 폭풍이 침략자들을 압도하여 피해 없이 승전보를 울렸습니다."
      },
      {
        subjects: ["왕실 근위대 특사", "수도 궁정 전령", "왕국 군무성 서기관"],
        situations: [
          "왕실에서 변경의 반란군 진압을 명분으로 세티아 가문의 정예병 차출을 명령했습니다.",
          "왕국이 전쟁 자금 마련을 위해 모든 귀족 영지에 특별 군세를 부과했습니다."
        ],
        demands: [
          "왕명에 순종하여 병력과 군자금을 바치고 충성을 증명하십시오.",
          "영지 방위가 위급하다는 핑계를 대고 왕실의 요구를 거절하십시오."
        ],
        leftHint: "핑계를 대고 거절한다",
        rightHint: "왕명에 따라 지원한다",
        leftEffect: { gold: 5, people: 5, military: 4, mana: 0, sanity: -4 },
        rightEffect: { gold: -10, people: -3, military: -9, mana: 0, sanity: 4 },
        leftResult: "영지의 전력은 보존했으나 왕실의 의심스러운 시선을 감당해야 합니다.",
        rightResult: "왕실의 신임은 얻었지만 영지의 군사력과 국고가 크게 소모되었습니다.",
        magicResult: "{ELEMENT}의 마법 결정을 왕실에 헌상하여 병력 차출을 무마시켰습니다."
      },
      {
        subjects: ["강철 이빨 용병단장", "자유기사단 대표", "떠돌이 검투사 교관"],
        situations: [
          "실전 경험이 풍부한 정예 용병단이 세티아 가문과 장기 계약을 맺고 싶어 합니다.",
          "신병들의 전투력이 너무 낮아 실전 훈련을 전담할 교관단이 필요합니다."
        ],
        demands: [
          "높은 보수를 지불하고 이들을 고용해 영지군의 정예화를 꾀하십시오.",
          "외부 용병은 믿을 수 없으니 영지민 자제들로 자경단을 육성하십시오."
        ],
        leftHint: "영지민 자경단을 키운다",
        rightHint: "정예 용병단을 고용한다",
        leftEffect: { gold: -3, people: -4, military: 7, mana: 0, sanity: 2 },
        rightEffect: { gold: -13, people: 2, military: 14, mana: 0, sanity: -2 },
        leftResult: "영지민들의 애향심을 바탕으로 한 단단한 향토 방위군이 조직되었습니다.",
        rightResult: "막대한 자금이 들었지만 영지의 군사력이 단숨에 최상급으로 도약했습니다.",
        magicResult: "{ELEMENT}의 축복을 내린 무구를 병사들에게 하사하여 사기와 전투력을 극대화했습니다."
      }
    ],
    family: [
      {
        subjects: ["가문의 총집사", "가문 원로회 의장", "궁정 혼담 중개인"],
        requiresUnmarried: true,
        situations: [
          "당주님의 배필 자리가 비어 있어 가문의 대가 끊길 위기라는 원로들의 우려가 큽니다.",
          "{NOBLE_HOUSE}에서 세티아 가문과의 정략혼을 맺고자 혼담 서신을 보내왔습니다."
        ],
        demands: [
          "성대한 결혼식을 올려 명문가와의 동맹을 맺고 후계자를 볼 준비를 하십시오.",
          "혼인은 가문의 미래가 달린 일이니 신중하게 거절하고 때를 기다리십시오."
        ],
        leftHint: "혼담을 정중히 거절한다",
        rightHint: "혼인을 성사시킨다",
        leftEffect: { gold: 4, people: -3, military: 0, mana: 0, sanity: 3 },
        rightEffect: { gold: -10, people: 8, military: 5, mana: 0, sanity: 4 },
        leftResult: "당주는 아직 배필을 맞이할 때가 아니라며 혼담을 물렸습니다.",
        rightResult: "화려한 축복 속에 혼례가 치러졌습니다. 이제 가문에 새로운 대를 이을 희망이 생겼습니다.",
        magicResult: "{ELEMENT}의 서약 아래 성스러운 혼례를 치러 영지 전체에 축복의 기운이 퍼졌습니다.",
        marryOnRight: true
      },
      {
        subjects: ["궁정 가정교사", "가문 검술 사범", "배우자 {SPOUSE}"],
        requiresChild: true,
        situations: [
          "후계자 {HEIR}이(가) 성장함에 따라 차기 당주로서의 제왕학 및 마력 교육을 강화해야 합니다.",
          "{HEIR}의 원소 감응력이 심상치 않아 전문적인 통제 훈련이 필요한 시점입니다."
        ],
        demands: [
          "최고의 스승들을 초빙하여 엄격한 영재 교육을 실시하십시오.",
          "아이의 자유로운 성품을 존중하며 영지 백성들과 어울리게 두십시오."
        ],
        leftHint: "자유롭게 자라게 둔다",
        rightHint: "엄격한 영재 교육을 시킨다",
        leftEffect: { gold: 0, people: 7, military: -2, mana: -2, sanity: 5 },
        rightEffect: { gold: -9, people: -2, military: 6, mana: 7, sanity: -2 },
        leftResult: "{HEIR}은(는) 백성들의 고충을 이해하는 온화한 성품으로 자라나고 있습니다.",
        rightResult: "{HEIR}은(는) 혹독한 수련을 견뎌내며 차기 당주로서의 위엄을 갖추기 시작했습니다.",
        magicResult: "{ELEMENT}의 마력을 직접 공명시켜 {HEIR}의 잠재된 마력 회로를 안전하게 개방했습니다."
      },
      {
        subjects: ["후계자 {HEIR}", "가문 원로회", "배우자 {SPOUSE}"],
        requiresAdultChild: true,
        situations: [
          "장성한 후계자 {HEIR}의 혼처를 정해 차세대 후계 구도를 미리 안정시켜야 한다는 의견입니다.",
          "{NOBLE_HOUSE}에서 장성한 {HEIR}에게 약혼을 제안해 왔습니다."
        ],
        demands: [
          "가문의 격에 맞는 명문가와 미리 약혼을 체결해 두십시오.",
          "후계자가 당주직에 오른 뒤 스스로 배필을 고르도록 미루십시오."
        ],
        leftHint: "후계자의 뜻에 맡긴다",
        rightHint: "선대 당주로서 약혼을 정한다",
        leftEffect: { gold: 0, people: 2, military: 0, mana: 0, sanity: 4 },
        rightEffect: { gold: -8, people: 6, military: 6, mana: 0, sanity: 2 },
        leftResult: "{HEIR}에게 자유로운 선택권을 주었습니다.",
        rightResult: "{HEIR}의 약혼이 성사되었습니다. 훗날 당주직을 승계할 때 든든한 배필과 함께할 것입니다.",
        magicResult: "{ELEMENT}의 인장을 새긴 약혼 예물을 하사하여 두 가문의 영원한 결속을 다졌습니다.",
        betrothHeirOnRight: true
      },
      {
        subjects: ["방계 친인척 대표", "가문 재무 감사관", "은퇴한 노집사"],
        situations: [
          "영지의 세금을 관리하던 방계 친척이 공금을 횡령해 사치스러운 저택을 지었다는 보고입니다.",
          "일부 친인척들이 당주의 통치 방식에 불만을 품고 원로회에서 파벌을 만들고 있습니다."
        ],
        demands: [
          "가문의 법도에 따라 재산을 몰수하고 엄중히 처벌하십시오.",
          "집안의 망신이 외부에 새어나가지 않도록 조용히 덮고 경고만 주십시오."
        ],
        leftHint: "조용히 덮고 넘어간다",
        rightHint: "법도대로 엄벌에 처한다",
        leftEffect: { gold: -8, people: -4, military: 0, mana: 0, sanity: -4 },
        rightEffect: { gold: 9, people: 6, military: 3, mana: 0, sanity: -3 },
        leftResult: "당장의 분란은 피했으나 가문의 기강이 해이해졌다는 수군거림이 들립니다.",
        rightResult: "가문의 기강을 바로세우고 몰수한 재산을 국고로 환수했습니다.",
        magicResult: "{ELEMENT}의 진실의 불꽃으로 부패한 자들의 죄상을 백일하에 드러내 완벽히 숙청했습니다."
      }
    ],

    arcane: [
      {
        subjects: ["마탑의 수석 현자", "고대 유적 발굴단장", "영지 연금술사"],
        situations: [
          "영지 북부 지하 동굴에서 고대 세티아 선조들이 봉인해 둔 원소 제단이 발견되었습니다.",
          "오래된 탑의 비밀 서고에서 주인을 잃은 고대 마도서와 마력 광맥이 확인되었습니다."
        ],
        demands: [
          "자금과 인력을 투입해 본격적인 발굴과 마력 추출 작업을 진행하십시오.",
          "봉인된 것에는 이유가 있으니 입구를 다시 폐쇄하고 접근을 금하십시오."
        ],
        leftHint: "위험을 피해 봉인한다",
        rightHint: "발굴 및 연구를 강행한다",
        leftEffect: { gold: 0, people: 2, military: 0, mana: -6, sanity: 9 },
        rightEffect: { gold: -8, people: -2, military: 0, mana: 14, sanity: -9 },
        leftResult: "유적을 다시 봉인하여 영지의 평온과 당주의 정신을 안전하게 지켜냈습니다.",
        rightResult: "고대의 비전 지식을 흡수하며 강력한 마력을 손에 넣었습니다.",
        magicResult: "{ELEMENT}의 파장으로 봉인을 안전하게 해제하고 고대 유물의 기운을 끌어올렸습니다."
      },
      {
        subjects: ["심연의 속삭임", "금서 해독가", "정체불명의 예언자"],
        situations: [
          "금지된 마법진의 구조를 해독하던 중, 영혼을 깎아 순수 마력으로 변환하는 술식을 발견했습니다.",
          "밤마다 꿈속에서 차원 너머의 존재가 영지의 번영과 맞바꿀 금기의 계약을 속삭입니다."
        ],
        demands: [
          "정신적 고통을 감수하고 금기의 의식을 거행하여 마력을 폭증시키십시오.",
          "마도서를 불태우고 신전에서 정신을 정화하는 기도를 올리십시오."
        ],
        leftHint: "금서를 불태우고 정화한다",
        rightHint: "금기의 의식을 강행한다",
        leftEffect: { gold: 0, people: 3, military: 0, mana: -10, sanity: 14 },
        rightEffect: { gold: -5, people: -5, military: 0, mana: 18, sanity: -16 },
        leftResult: "유혹을 뿌리치고 맑은 이성을 되찾았습니다.",
        rightResult: "혈관 속에 뒤틀린 마력이 용솟음치며 당주의 눈동자가 기이하게 빛납니다.",
        magicResult: "{ELEMENT}의 본원적 힘으로 심연의 부작용을 억누른 채 마력만을 정제해 냈습니다.",
        isForbidden: true
      },
      {
        subjects: ["원소 수호령", "마력 결계사", "천문대 관측관"],
        situations: [
          "영지 전체를 감싸는 보호 결계의 마력석이 수명을 다해 균열이 가고 있습니다.",
          "밤하늘의 별자리가 어긋나며 대지의 마력 흐름이 불안정하게 요동치고 있습니다."
        ],
        demands: [
          "순수 마력을 주입하고 보석들을 교체해 결계를 재구축해야 합니다.",
          "자연의 흐름이 스스로 안정될 때까지 마법 사용을 자제하며 기다리십시오."
        ],
        leftHint: "자연 회복을 기다린다",
        rightHint: "자금을 들여 결계를 보수한다",
        leftEffect: { gold: 2, people: -4, military: -3, mana: 8, sanity: 3 },
        rightEffect: { gold: -10, people: 5, military: 4, mana: 10, sanity: 4 },
        leftResult: "마력은 비축했으나 결계가 약해진 틈을 타 영지 외곽에 작은 소동이 일었습니다.",
        rightResult: "영롱한 마력 결계가 다시 영지를 감싸며 백성들에게 깊은 안정감을 주었습니다.",
        magicResult: "{ELEMENT}의 마력을 직접 결계 핵에 불어넣어 한 푼의 비용도 없이 결계를 복원했습니다."
      }
    ]
  },
  relics: [
    { id: "fire_1", element: "fire", name: "불사조의 잿빛 깃털", desc: "불 원소 마법 소모 마력 -3" },
    { id: "fire_2", element: "fire", name: "이그니스의 심장석", desc: "군사 훈련 효율 증가" },
    { id: "fire_3", element: "fire", name: "태양왕의 인장 반지", desc: "불 원소 당주 재위 시 민심 방어" },
    { id: "fire_4", element: "fire", name: "영겁의 화로", desc: "매 턴 마력 +1 자연 회복" },
    { id: "fire_5", element: "fire", name: "적염의 성검 파편", desc: "영토 방위 성공률 강화" },
    { id: "water_1", element: "water", name: "심해의 눈물 진주", desc: "물 원소 마법 소모 마력 -3" },
    { id: "water_2", element: "water", name: "빙하의 거울", desc: "정신력 하락 폭 완화 (+2)" },
    { id: "water_3", element: "water", name: "해신의 나침반", desc: "무역 및 자금 획득량 증가" },
    { id: "water_4", element: "water", name: "안개 호수의 성배", desc: "질병 및 역병 사망 위험 감소" },
    { id: "water_5", element: "water", name: "조수의 은빛 왕관", desc: "민심 하락 폭 완화" },
    { id: "earth_1", element: "earth", name: "대지모신의 석판", desc: "흙 원소 마법 소모 마력 -3" },
    { id: "earth_2", element: "earth", name: "철벽의 룬 방패", desc: "군사 피해 방어 (+2)" },
    { id: "earth_3", element: "earth", name: "황금 맥의 곡괭이", desc: "매 턴 자금 +1 보너스" },
    { id: "earth_4", element: "earth", name: "거인의 주춧돌", desc: "영토 방위 안정성 증가" },
    { id: "earth_5", element: "earth", name: "불변의 흑요석", desc: "정신력 붕괴 저항 증가" },
    { id: "wood_1", element: "wood", name: "세계수의 어린 가지", desc: "나무 원소 마법 소모 마력 -3" },
    { id: "wood_2", element: "wood", name: "풍요의 씨앗 주머니", desc: "백성 청원 시 민심 보너스" },
    { id: "wood_3", element: "wood", name: "숲의 현자 지팡이", desc: "비전 탐구 시 마력 보너스" },
    { id: "wood_4", element: "wood", name: "생명의 수액병", desc: "당주 노환 수명 10년 연장" },
    { id: "wood_5", element: "wood", name: "영원한 월계관", desc: "후계자 교육 효율 증가" },
    { id: "stat_gold", element: "stat", name: "미다스의 황금 저울", desc: "자금 하락 완화 및 매 턴 자금 +2" },
    { id: "stat_people", element: "stat", name: "성자의 백합 깃발", desc: "민심 하락 완화 및 매 턴 민심 +2" },
    { id: "stat_military", element: "stat", name: "철혈 장군의 지휘봉", desc: "군사 하락 완화 및 매 턴 군사 +2" },
    { id: "stat_mana", element: "stat", name: "아스트랄 마력 수정구", desc: "마력 하락 완화 및 매 턴 마력 +2" },
    { id: "stat_sanity", element: "stat", name: "평온의 은빛 회중시계", desc: "정신 하락 완화 및 매 턴 정신 +2" }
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
