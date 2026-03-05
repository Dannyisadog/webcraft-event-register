export type Speaker = {
  slug: string;
  name: string;
  title: string;
  company: string;
  bio: string;
  longBio: string;
  photo: string;
};

export type Session = {
  id: string;
  day: "第一天" | "第二天";
  time: string;
  title: string;
  speaker: string;
  description: string;
  stage: string;
  room: string;
};

export const eventInfo = {
  name: "FutureTech Conference 2026",
  subtitle: "與產業領袖一起探索下一代科技版圖",
  location: "台灣台北市南港展覽館",
  dates: "2026 年 6 月 18 日 - 6 月 19 日",
  audience: "開發者、設計師、新創創辦人與科技愛好者",
  description:
    "FutureTech Conference 2026 是聚焦 AI、雲端、產品設計與創業實戰的年度科技大會，透過主題演講、技術論壇與實作交流，協助團隊加速產品與商業成長。",
};

export const stats = [
  { label: "參與人數", value: 2800 },
  { label: "講者人數", value: 42 },
  { label: "議程場次", value: 56 },
  { label: "合作夥伴", value: 38 },
];

export const highlights = [
  {
    title: "趨勢主題演講",
    description: "掌握 AI Agent、空間運算、邊緣運算與永續科技等關鍵趨勢。",
  },
  {
    title: "跨域實戰工作坊",
    description: "由技術與產品導師帶領，透過案例演練打造可上線的功能原型。",
  },
  {
    title: "新創與投資專場",
    description: "串接新創團隊與投資人，分享募資策略、產品定位與成長模型。",
  },
];

export const speakers: Speaker[] = [
  {
    slug: "lin-si-yu",
    name: "林思妤",
    title: "人工智慧產品副總",
    company: "星河雲端",
    bio: "專注生成式 AI 產品設計，帶領團隊將大型語言模型導入企業流程。",
    longBio:
      "林思妤擁有 12 年產品與資料科學經驗，曾主導多項跨國 AI 平台上線。她長期關注模型可觀測性、風險治理與以人為本的 AI 產品體驗。",
    photo: "/images/speakers/lin-si-yu.jpg",
  },
  {
    slug: "chen-hao-ting",
    name: "陳昊廷",
    title: "資深前端架構師",
    company: "流光互動",
    bio: "擅長大型前端系統與設計系統，推動跨團隊元件標準化。",
    longBio:
      "陳昊廷在多家高速成長 SaaS 團隊擔任前端技術領導，熟悉 React 生態、效能優化與可維護的設計系統治理。",
    photo: "/images/speakers/chen-hao-ting.jpg",
  },
  {
    slug: "wu-jia-en",
    name: "吳家恩",
    title: "創辦人暨執行長",
    company: "脈動實驗室",
    bio: "連續創業者，聚焦開發者工具與 AI 生產力產品。",
    longBio:
      "吳家恩曾帶領團隊完成跨國併購，現專注於 AI Native 工作流與開發者平台商業化，並積極投入台灣新創社群。",
    photo: "/images/speakers/wu-jia-en.jpg",
  },
  {
    slug: "zhang-yu-xin",
    name: "張宇昕",
    title: "雲端平台總監",
    company: "北極星科技",
    bio: "深耕雲原生架構與平台工程，協助企業建立高可靠服務。",
    longBio:
      "張宇昕長期投入 Kubernetes 與可觀測性平台設計，致力於打造可自助、可治理、可擴展的工程平台體驗。",
    photo: "/images/speakers/zhang-yu-xin.jpg",
  },
  {
    slug: "xu-pei-ling",
    name: "許珮伶",
    title: "產品設計負責人",
    company: "映界數位",
    bio: "關注資料驅動設計與無障礙體驗，推動設計到開發的一致性。",
    longBio:
      "許珮伶帶領多個 B2B 產品從 0 到 1，擅長建立研究流程、設計度量與跨職能協作機制，提升產品決策品質。",
    photo: "/images/speakers/xu-pei-ling.jpg",
  },
  {
    slug: "he-jun-kai",
    name: "何俊凱",
    title: "資料工程首席顧問",
    company: "量子洞察",
    bio: "專長即時資料平台與 MLOps，協助企業落地資料產品。",
    longBio:
      "何俊凱服務過金融、零售與製造產業，擅長建置資料管線治理、模型部署與跨團隊資料契約，讓資料價值可持續成長。",
    photo: "/images/speakers/he-jun-kai.jpg",
  },
];

export const sessions: Session[] = [
  {
    id: "s-101",
    day: "第一天",
    time: "09:30",
    title: "2026 技術版圖：AI Agent 與產品重構",
    speaker: "林思妤",
    description: "解析 AI Agent 如何重塑產品流程與團隊協作模式。",
    stage: "主舞台",
    room: "A 廳",
  },
  {
    id: "s-102",
    day: "第一天",
    time: "10:30",
    title: "打造可擴展的設計系統與前端平台",
    speaker: "陳昊廷",
    description: "從元件治理到效能監控，建立可持續演進的前端架構。",
    stage: "工程舞台",
    room: "B1 會議室",
  },
  {
    id: "s-103",
    day: "第一天",
    time: "11:30",
    title: "新創產品 PMF：從假設到營收",
    speaker: "吳家恩",
    description: "分享新創產品驗證路徑與成長指標設計。",
    stage: "創業舞台",
    room: "C2 論壇室",
  },
  {
    id: "s-104",
    day: "第一天",
    time: "14:00",
    title: "平台工程實戰：讓交付速度翻倍",
    speaker: "張宇昕",
    description: "以平台產品化思維，提升工程團隊開發效率。",
    stage: "工程舞台",
    room: "B1 會議室",
  },
  {
    id: "s-201",
    day: "第二天",
    time: "09:30",
    title: "AI 產品的體驗設計與倫理框架",
    speaker: "許珮伶",
    description: "兼顧商業價值與使用者信任，建立可持續的 AI 體驗。",
    stage: "產品舞台",
    room: "A 廳",
  },
  {
    id: "s-202",
    day: "第二天",
    time: "10:30",
    title: "即時資料平台與 MLOps 落地策略",
    speaker: "何俊凱",
    description: "介紹資料治理、模型上線與監控最佳實務。",
    stage: "數據舞台",
    room: "D1 會議室",
  },
  {
    id: "s-203",
    day: "第二天",
    time: "13:30",
    title: "跨部門協作：產品、設計、工程的一體化流程",
    speaker: "林思妤、許珮伶",
    description: "建立跨職能協作節奏，讓決策、設計與交付更順暢。",
    stage: "主舞台",
    room: "A 廳",
  },
  {
    id: "s-204",
    day: "第二天",
    time: "15:00",
    title: "從台北到國際：科技團隊全球化實戰",
    speaker: "吳家恩",
    description: "分享跨國市場拓展、人才配置與產品本地化策略。",
    stage: "創業舞台",
    room: "C2 論壇室",
  },
];

export const sponsors = {
  platinum: ["辰星雲服務", "智躍科技"],
  gold: ["海納軟體", "新域互聯", "前瞻資料"],
  silver: ["迅光科技", "雲策平台", "敏捷實驗室", "元碼資訊"],
  community: ["台北前端社群", "資料科學讀書會", "創業小聚", "設計師連線"],
};

export const faqItems = [
  {
    question: "活動是否提供現場報到？",
    answer:
      "有，活動兩天皆提供現場報到，但建議先完成線上註冊，以加速報到流程。",
  },
  {
    question: "購票後可以轉讓名額嗎？",
    answer:
      "可以，請於活動開始前 7 天透過客服信箱申請，並提供新參加者基本資料。",
  },
  {
    question: "是否提供飲食選項？",
    answer: "報名表可填寫飲食需求，我們將提供蛋奶素與無麩質選項。",
  },
  {
    question: "活動有錄影回放嗎？",
    answer: "持票者可於活動後 14 天內觀看重點議程回放。",
  },
];
