/**
 * Homepage content, in English (`en`) and Traditional Chinese (`zh`).
 *
 * "We" on this page means the lab: a few people. The community around the
 * projects is a different, much larger group and is only spoken of as such.
 * The hero conversation is invented; real chats are never quoted here.
 * Nobody's employer or school is named.
 */

const GH = 'https://github.com/';

export const copy = {
  en: {
    htmlLang: 'en',
    title: 'Kohaku Lab',
    description:
      'A small lab, run like an open-source project. Agents, models, chips, renderers and the tools in between, all of it public.',
    menu: 'Menu',
    language: 'Language',
    look: 'Light or dark',
    copyLabel: 'Copy the group number',
    nav: { work: 'Work', papers: 'Papers', people: 'People', community: 'Community' },
    otherLang: { label: '中文', href: '/zh-tw/', lang: 'zh-TW' },
    theme: 'Switch between light and dark',
    skip: 'Skip to content',
    h1: 'A small lab, run like an open\u2011source project.',
    intro: [
      'Kohaku Lab is a handful of people, and all of us have something else to do by day. Some are studying for a master’s or a PhD, some are engineers or researchers in companies. So of course it is a virtual lab.',
      'Some of us meet often, some live countries apart. Either way, most of it gets worked out by typing.',
    ],
    see: 'See what we made',
    chat: {
      room: 'A chat, some evening',
      later: 'A few days later',
      note: 'A made-up conversation. The two characters come from KohakuTerrarium.',
      lines: [
        {
          who: 'Coral',
          text: 'Every time I change a setting I end up reading the whole log again',
        },
        { who: 'Coral', text: 'Surely someone has made a tool for this' },
        { who: 'Jade', text: 'I looked. Nothing I would want to use' },
        { who: 'Coral', text: '…fine, I’ll write one' },
        { later: true },
        { who: 'Coral', text: 'It works. It’s ugly' },
        { who: 'Jade', text: 'It really is', wide: true },
        { who: 'Jade', text: 'Already using it' },
      ],
    },
    how: {
      big: 'We are all the same kind of person: we think somebody ought to make a thing, and end up making it ourselves.',
      text: [
        'So the lab works the way an open-source project does. Ideas are talked through, whoever wants to build one builds it, and it is public when it is done.',
        'AI lets each of us do more than before. What follows is what these few people made.',
      ],
    },
    work: {
      title: 'What we made',
      pair: ['Without TIPO', 'With TIPO'],
      more: 'And more',
      fold: n => `${n} more projects`,
      all: 'All projects',
    },
    papers: { title: 'Papers' },
    people: { title: 'The lab', core: 'Core team', members: 'Members' },
    community: {
      title: 'Once it is public, it is no longer only ours.',
      text: [
        'More than a thousand people are in the community chat around these projects. They use them, ask about them and send pull requests.',
        'DeepGHS took KohakuHub and gave it a major overhaul. The one we use now is the one they host.',
        'If something here is close to what you need, use it, change it, or fork it and go your own way.',
      ],
      join: 'Come and talk',
      qq: 'QQ group',
      friends: 'Friends of the lab',
    },
    footer: [
      { label: 'Projects', href: '/projects' },
      { label: 'Blog', href: '/blog' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },

  zh: {
    htmlLang: 'zh-TW',
    title: 'Kohaku Lab',
    description:
      '一間很小的實驗室，照開源專案的方式運作。從 agent、模型、晶片、渲染，到中間各種工具，全部公開。',
    menu: '選單',
    language: '語言',
    look: '亮色或暗色',
    copyLabel: '複製群號',
    nav: { work: '作品', papers: '論文', people: '成員', community: '社群' },
    otherLang: { label: 'English', href: '/', lang: 'en' },
    theme: '切換亮色與暗色',
    skip: '跳到內容',
    h1: '一間很小的實驗室，照開源的方式運作。',
    intro: [
      'Kohaku Lab 就幾個人，大家各有正職或學業：有人在讀碩士、博士，有人在公司做工程或研發。所以它理所當然是一間 virtual lab。',
      '有些人常見面，有些人隔著好幾個國家，不過事情大多還是打字聊出來的。',
    ],
    see: '來看看我們做了什麼',
    chat: {
      room: '某天晚上的聊天室',
      later: '幾天後',
      note: '對話是虛構的，兩個角色來自 KohakuTerrarium。',
      lines: [
        { who: 'Coral', text: '每次改完設定，我都得把整份 log 重看一遍' },
        { who: 'Coral', text: '這種事應該早就有人寫過工具了吧' },
        { who: 'Jade', text: '我找過了，沒有一個我想用的' },
        { who: 'Coral', text: '……好吧，我自己寫一個' },
        { later: true },
        { who: 'Coral', text: '可以跑了，不過很醜' },
        { who: 'Jade', text: '對，真的很醜', wide: true },
        { who: 'Jade', text: '但我已經在用了' },
      ],
    },
    how: {
      big: '我們都是這種人：覺得某個東西該有人做，結果就自己動手了。',
      text: [
        '所以 Lab 的運作跟開源專案一樣：有想法就先聊，誰想做就誰動手，做完就公開。',
        '有了 AI 幫忙，每個人能做的事又更多了。下面這些，就是這幾個人做出來的。',
      ],
    },
    work: {
      title: '我們做的東西',
      pair: ['沒用 TIPO', '用了 TIPO'],
      more: '還有這些',
      fold: n => `還有 ${n} 個專案`,
      all: '全部專案',
    },
    papers: { title: '論文' },
    people: { title: 'Lab 裡的人', core: 'Core team', members: '成員' },
    community: {
      title: '公開之後，就不只是我們的了。',
      text: [
        '這些專案周圍有一個一千多人的公開群組，大家會用、會發問，也會送 PR。',
        'DeepGHS 接手 KohakuHub，做了一次大改版。現在我們自己用的，就是他們架的那一套。',
        '如果這裡有東西剛好接近你的需求，直接拿去用、拿去改，或是 fork 一份走自己的路。',
      ],
      join: '來聊聊',
      qq: 'QQ 群',
      friends: '合作夥伴',
    },
    footer: [
      { label: '專案', href: '/projects' },
      { label: '部落格', href: '/blog' },
      { label: '關於', href: '/about' },
      { label: '聯絡', href: '/contact' },
    ],
  },
};

/** Conferences that accepted the paper behind a project, shown beside its name. */
const venues = {
  Trinity: 'ICLR 2027',
  'TT-VidT': 'NeurIPS 2026',
  TIPO: 'ICLR 2026',
  LyCORIS: 'ICLR 2024',
};
const withVenue = item => ({ ...item, venue: venues[item.name] });

/** Works with something to look at, in the order they are shown. `size` is the width in the grid. */
// The same light and dark picture in every language
const themedAll = (light, dark) => ({ en: { light, dark }, zh: { light, dark } });

export const works = [
  {
    name: 'KohakuTerrarium',
    href: `${GH}Kohaku-Lab/KohakuTerrarium`,
    themed: {
      en: {
        light: 'terrarium-en-light.webp',
        dark: 'terrarium-en-dark.webp',
        phone: { light: 'terrarium-phone-en-light.webp', dark: 'terrarium-phone-en-dark.webp' },
      },
      zh: {
        light: 'terrarium-zh-light.webp',
        dark: 'terrarium-zh-dark.webp',
        phone: { light: 'terrarium-phone-zh-light.webp', dark: 'terrarium-phone-zh-dark.webp' },
      },
    },
    size: 'wide',
    en: 'A machine for building agents, so you stop rebuilding the machine every time you want a new one.',
    zh: '打造 agent 用的 framework，想做新的 agent 時，不必每次都從頭重造底層。',
    alt: {
      en: 'KohakuTerrarium: one agent asks another to check its list, and hears that a task is missing',
      zh: 'KohakuTerrarium 的畫面：一個 agent 請另一個檢查清單，對方發現少了一件事',
    },
  },
  {
    name: 'Komorebi',
    href: `${GH}KohakuBlueleaf/Komorebi`,
    themed: themedAll('komorebi-light.svg', 'komorebi-dark.svg'),
    size: 'narrow',
    fit: 'whole',
    en: 'A programming model for chips made of many small cores: move the data, move the thread, or move the code. On a Tenstorrent card it decodes Qwen3-1.7B faster than the official stack.',
    zh: '給眾核晶片用的程式設計模型：可以搬資料、搬執行緒，也可以搬程式碼。在 Tenstorrent 卡上，Qwen3-1.7B 的解碼速度比官方軟體棧更快。',
    alt: {
      en: 'The cores of a Blackhole card and the ways they pass commands, data and threads',
      zh: 'Blackhole 卡上的核心，以及它們傳遞指令、資料和執行緒的方式',
    },
  },
  {
    name: 'Trinity',
    href: `${GH}Kohaku-Lab/Trinity`,
    img: 'trinity.webp',
    still: 'trinity-still.webp',
    size: 'narrow',
    fit: 'paper',
    en: 'Chip floorplans from a generative model, with one differentiable physics for training, refining and scoring.',
    zh: '用生成模型排晶片版圖，訓練、修正和評分都用同一套可微分物理。',
    alt: {
      en: 'Blocks of a chip settling from noise into a floorplan',
      zh: '晶片的方塊從雜訊逐漸排成版圖',
    },
  },
  {
    name: 'TIPO',
    href: `${GH}KohakuBlueleaf/KGen`,
    pair: ['tipo-before.webp', 'tipo-after.webp'],
    size: 'wide',
    en: 'Fills out a short prompt before the picture is made, so a text-to-image model shows more of what it can do.',
    zh: '在生圖之前先把簡短的提示詞補完整，讓文生圖模型發揮出更多實力。',
    alt: {
      en: 'Landscapes from the same model, without TIPO and with it',
      zh: '同一個模型畫的風景，分別是沒用 TIPO 和用了 TIPO 的結果',
    },
  },
  {
    name: 'LyCORIS',
    href: `${GH}KohakuBlueleaf/LyCORIS`,
    img: 'lycoris.webp',
    size: 'wide',
    en: 'Fine-tuning methods beyond LoRA, in one library.',
    zh: '把 LoRA 以外的各種微調方法，集中在同一個 library 裡。',
    alt: {
      en: 'Illustration: a girl with dragon horns at a café window at night',
      zh: '插圖：夜晚坐在咖啡廳窗邊的龍角少女',
    },
  },
  {
    name: 'KohakuRAG',
    href: `${GH}Kohaku-Lab/KohakuRAG`,
    tree: true,
    size: 'narrow',
    en: 'Retrieval that keeps the shape of a document. First place in WattBot 2025.',
    zh: '保留文件結構的檢索，拿下 WattBot 2025 第一名。',
    alt: {
      en: 'A matched sentence is returned together with its paragraph and section',
      zh: '找到一個句子時，會連同它所在的段落和章節一起取回',
    },
  },
  {
    name: 'TT-VidT',
    href: `${GH}KohakuBlueleaf/TTVidT`,
    img: 'ttvidt.webp',
    size: 'narrow',
    fit: 'paper',
    en: 'A video encoder made for motion: what things look like and how they move are handled apart.',
    zh: '專注在動作的影片編碼器，把「長什麼樣子」和「怎麼動」分開處理。',
    alt: {
      en: 'Frames are encoded one by one, and motion travels along a time axis of its own',
      zh: '每一格畫面各自編碼，動作則沿著獨立的時間軸傳遞',
    },
  },
  {
    name: 'KohakuTPU',
    href: `${GH}KohakuBlueleaf/KohakuTPU`,
    img: 'tpu.webp',
    size: 'wide',
    fit: 'paper',
    en: 'An AI accelerator on an FPGA, and KohakuAccel, the open platform it is built on: RTL, firmware, compiler, driver and runtime.',
    zh: '跑在 FPGA 上的 AI 加速器，建立在我們的開放平台 KohakuAccel 上，從 RTL、韌體、編譯器到 driver、runtime 都有。',
    alt: {
      en: 'KohakuAccel architecture: shared memory, system nodes, meshes of cores and the host software',
      zh: 'KohakuAccel 的架構：共用記憶體、系統節點、核心網格，以及主機端的軟體',
    },
  },
  {
    name: 'KohakuGBC',
    href: `${GH}KohakuBlueleaf/KohakuGBC`,
    img: 'gbc.webp',
    size: 'third',
    fit: 'paper',
    en: 'Describes a picture as a graph: what is in it, where, and how the parts relate.',
    zh: '把一張圖描述成關係圖：裡面有什麼、在哪裡、彼此有什麼關係。',
    alt: {
      en: 'A picture with its regions, graph and captions',
      zh: '一張圖片，以及它的區域、關係圖和描述文字',
    },
  },
  {
    name: 'Pluma',
    href: `${GH}KohakuBlueleaf/Pluma`,
    img: 'pluma.webp',
    size: 'third',
    en: 'Renders light by solving for every bounce at once.',
    zh: '渲染光線時，一次解出所有的反彈。',
    alt: {
      en: 'Glass, mirror and matte balls in a lit box',
      zh: '打了光的盒子裡，有玻璃球、鏡面球和霧面球',
    },
  },
  {
    name: 'HDM',
    href: `${GH}KohakuBlueleaf/HDM`,
    img: 'hdm.webp',
    size: 'third',
    en: 'A text-to-image model trained from scratch on consumer hardware.',
    zh: '在消費級硬體上從零訓練的文生圖模型。',
    alt: { en: 'A collage of pictures made with HDM', zh: '用 HDM 生成的圖片拼貼' },
  },
].map(withVenue);

/** name, repository, English, Chinese */
const list = [
  [
    'Komorebi-Prism',
    'Komorebi-Prism',
    'A real-time renderer built on Komorebi',
    '建立在 Komorebi 上的即時渲染器',
  ],
  [
    'Kohaku-TT',
    'Kohaku-TT',
    'Tenstorrent cards as a PyTorch device',
    '讓 Tenstorrent 卡能當成 PyTorch 的 device 來用',
  ],
  [
    'Tokenomos',
    'Tokenomos',
    'Local inference for small vision-language models',
    '在本機跑小型視覺語言模型的推論',
  ],
  ['Togeari', 'Togeari', 'Runs thousands of irregular jobs at once', '同時跑數千個不規則的工作'],
  ['KohakuNodeIR', 'KohakuNodeIR', 'Node graphs as real programs', '把節點圖變成真正能執行的程式'],
  [
    'KohakuFA',
    'KohakuFA',
    'Flash attention with gradients you can trust',
    '梯度可以信賴的 flash attention',
  ],
  [
    'DragonScale',
    'DragonScale',
    'Keeps scales from drifting in training',
    '避免權重和 activation 的大小在訓練中漂移',
  ],
  ['KohakuMossTrainer', 'KohakuMossTrainer', 'Fine-tuning for MOSS-Image', 'MOSS-Image 的微調框架'],
  [
    'KohakuHub',
    'KohakuHub',
    'A Hugging Face Hub you host yourself',
    '可以自己架設的 Hugging Face Hub',
  ],
  ['KohakuRiver', 'KohakuRiver', 'Turns a few machines into one', '把幾台機器當成一台來用'],
  [
    'KohakuVault',
    'KohakuVault',
    'Key-value, columns, text and vectors in one file',
    '鍵值、欄位、全文與向量，全放在同一個檔案裡',
  ],
  ['KohakuBoard', 'KohakuBoard', 'Local-first experiment tracking', '本機優先的實驗追蹤'],
  [
    'KohakuTUI',
    'KohakuTUI',
    'Terminal interfaces for Python, rendered by Rust',
    '給 Python 用的終端機介面，由 Rust 負責繪製',
  ],
  ['PixelOE', 'PixelOE', 'Pixel art that keeps the details', '把圖片轉成像素畫，同時留住細節'],
];
export const more = list.map(([name, repo, en, zh]) =>
  withVenue({
    name,
    href: `${GH}KohakuBlueleaf/${repo}`,
    en,
    zh,
  })
);

export const papers = [
  {
    name: 'Trinity',
    title: 'One Differentiable Physics for Training, Refining and Scoring Generative Floorplanners',
    venue: 'ICLR 2027',
    href: 'https://arxiv.org/abs/2610.04957',
  },
  {
    name: 'TT-VidT',
    title: 'Decoupling the Temporal Axis for Efficient Motion-Centric Video Pretraining',
    venue: 'NeurIPS 2026',
    href: 'https://arxiv.org/abs/2609.33419',
  },
  {
    name: 'TIPO',
    title: 'Text to Image with Text Presampling for Prompt Optimization',
    venue: 'ICLR 2026',
    href: 'https://openreview.net/forum?id=dDnw3Pp70x',
  },
  {
    name: 'KohakuRAG',
    title: 'A Simple RAG Framework with Hierarchical Document Indexing',
    venue: 'arXiv 2026',
    href: 'https://arxiv.org/abs/2603.07612',
  },
  {
    name: 'HDM',
    title: 'Home-made Diffusion Model from Scratch to Hatch',
    venue: 'arXiv 2025',
    href: 'https://arxiv.org/abs/2509.06068',
  },
  {
    name: 'LyCORIS',
    title: 'Navigating Text-To-Image Customization: From LyCORIS Fine-Tuning to Model Evaluation',
    venue: 'ICLR 2024',
    href: 'https://openreview.net/forum?id=wfzXa8e783',
  },
];

const face = login => `${GH}${login}.png?size=176`;

/** Names and checkable roles only. What people did is theirs to write. */
export const core = [
  { name: 'KohakuBlueleaf', href: 'https://kblueleaf.net/', avatar: face('KohakuBlueleaf') },
  { name: '夜橘實況', href: `${GH}treeleaves30760`, avatar: face('treeleaves30760') },
  { name: 'FishFishBag', href: `${GH}HendricksJudy`, avatar: face('HendricksJudy') },
];

export const members = [
  { name: 'SLAPaper', role: 'KT core dev', href: `${GH}SLAPaper`, avatar: face('SLAPaper') },
  {
    name: 'WilliamQin7',
    role: 'KT core dev',
    href: `${GH}WilliamQin7`,
    avatar: face('WilliamQin7'),
  },
  { name: '王子銜', href: `${GH}as6325400`, avatar: face('as6325400') },
  { name: 'cybermeow', href: 'https://www.cyber-meow.com/', avatar: face('cyber-meow') },
  { name: 'theblackcat', href: `${GH}theblackcat102`, avatar: face('theblackcat102') },
  { name: 'CMander', href: `${GH}CMander02`, avatar: '/assets/members/yusc.png' },
  { name: 'WYFlynn', avatar: '/assets/members/wyfl.png' },
];

export const friends = [
  { name: 'DeepGHS', person: 'narugo1992', href: 'https://deepghs.org' },
  { name: 'Comfy Org', href: 'https://www.comfy.org' },
];

export const places = {
  discord: 'https://discord.gg/xWYrkyvJ2s',
  github: `${GH}Kohaku-Lab`,
  qq: '881970728',
  email: 'contact@kohaku-lab.org',
};
