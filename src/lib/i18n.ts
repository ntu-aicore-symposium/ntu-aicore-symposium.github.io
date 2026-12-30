export type Lang = 'zh' | 'en';
export type Text = string | { zh: string; en?: string | undefined };

export const NAME = 'ML Top Conference Symposium';
export const FULL_NAME = `NTU AI-CoRE ${NAME}`;
export const HTML_LANG = { zh: 'zh-TW', en: 'en' } as const;

/** Static paths for every page that exists once per language: "/" is Chinese, "/en/" is English. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'zh' as Lang } },
  { params: { lang: 'en' }, props: { lang: 'en' as Lang } },
];

export const href = (lang: Lang, path = '') => `${lang === 'en' ? '/en' : ''}/${path ? `${path}/` : ''}`;

/** The text for a language, falling back to Chinese when no English version was given. */
export const pick = (text: Text, lang: Lang) => (typeof text === 'string' ? text : (text[lang] ?? text.zh));

/** `lang` attribute for text that is not in the page language, so it is read out and set correctly. */
export const langAttr = (text: string, page: Lang) => {
  const actual = /\p{Script=Han}/u.test(text) ? 'zh' : 'en';
  return actual === page ? undefined : HTML_LANG[actual];
};

export const formatDate = (date: string, lang: Lang) =>
  new Intl.DateTimeFormat(HTML_LANG[lang], {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));

const zh = {
  skip: '跳到主要內容',
  menu: '選單',
  mainNav: '主選單',
  switchTo: 'EN',
  switchLabel: 'View this page in English',
  home: '首頁',
  about: '關於',
  aboutTitle: '關於活動',
  program: '活動議程',
  info: '活動資訊',
  organizers: '主辦團隊',
  past: '歷屆活動',
  register: '立即報名',
  date: '日期',
  time: '時間',
  venue: '地點',
  room: '教室',
  directions: '交通方式',
  map: '在地圖上查看',
  audience: '參加對象',
  deadline: '報名截止',
  notes: '注意事項',
  contact: '聯絡方式',
  hosts: '主辦單位',
  supporters: '協辦單位',
  original: '原活動網站',
  slides: '投影片',
  video: '影片',
  moderator: '主持人',
  panelists: '與談人',
  comingSoon: (e: string) => `${e}（即將公布）`,
  viewEdition: '查看活動頁面',
  notFound: '找不到這個頁面',
  status: {
    upcoming: ['活動籌備中', '詳細資訊即將公布'],
    'registration-open': ['開放報名中', ''],
    'registration-closed': ['報名已截止', ''],
    completed: ['活動已結束', ''],
  },
  session: {
    registration: '報到', opening: 'Opening Remarks', papers: '論文分享', break: 'Break',
    panel: 'Panel Session', closing: 'Closing Remarks', party: 'After party', custom: '活動',
  },
};

const en: typeof zh = {
  skip: 'Skip to main content',
  menu: 'Menu',
  mainNav: 'Main',
  switchTo: '中文',
  switchLabel: '以中文瀏覽本頁',
  home: 'Home',
  about: 'About',
  aboutTitle: 'About',
  program: 'Program',
  info: 'Event details',
  organizers: 'Organizers',
  past: 'Past events',
  register: 'Register',
  date: 'Date',
  time: 'Time',
  venue: 'Venue',
  room: 'Room',
  directions: 'Directions',
  map: 'View on a map',
  audience: 'Who can attend',
  deadline: 'Register by',
  notes: 'Notes',
  contact: 'Contact',
  hosts: 'Host',
  supporters: 'Supported by',
  original: 'Original event website',
  slides: 'Slides',
  video: 'Video',
  moderator: 'Moderator',
  panelists: 'Panelists',
  comingSoon: (e) => `${e} (Coming Soon)`,
  viewEdition: 'View event page',
  notFound: 'Page not found',
  status: {
    upcoming: ['In preparation', 'Details coming soon'],
    'registration-open': ['Registration is open', ''],
    'registration-closed': ['Registration has closed', ''],
    completed: ['This event has ended', ''],
  },
  session: {
    registration: 'Check-in', opening: 'Opening remarks', papers: 'Paper talks', break: 'Break',
    panel: 'Panel session', closing: 'Closing remarks', party: 'After party', custom: 'Session',
  },
};

export const ui = { zh, en };
