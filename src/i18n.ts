export const languages = { ru: 'RU', ua: 'UA', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'ua';

// Атрибут lang для <html>
export const htmlLang: Record<Lang, string> = { ru: 'ru', ua: 'uk', en: 'en' };

export const ui = {
  ru: {
    'nav.home': 'Главная', 'nav.about': 'Обо мне', 'nav.experience': 'Опыт', 'nav.skills': 'Навыки',
    'nav.blog': 'Блог', 'nav.contacts': 'Контакты',
    'hero.tag': 'Открыт к предложениям', 'hero.cta.experience': 'Смотреть опыт', 'hero.cta.cv': 'Скачать резюме',
    'about.tag': 'Обо мне', 'about.title': 'Данные, учёт и системы.',
    'about.education': 'Образование', 'about.certificates': 'Сертификаты и обучение',
    'exp.tag': 'Опыт работы', 'exp.title': 'Карьерный путь.', 'exp.stack': 'Стек',
    'skills.tag': 'Навыки', 'skills.title': 'Инструменты.',
    'blog.tag': 'Блог', 'blog.title': 'Заметки.', 'blog.empty': 'Скоро здесь появятся первые заметки.',
    'blog.back': '← Все заметки', 'blog.read': 'Читать →',
    'contacts.tag': 'Контакты', 'contacts.title': 'Давайте обсудим проект.',
    'contacts.text': 'Открыт к проектам по DWH, BI, Oracle PL/SQL и Oracle EPM Cloud: постоянная работа, контракт или консультация.',
    'contacts.email': 'Написать письмо', 'contacts.cv': 'Резюме (PDF)', 'contacts.cvAll': 'Резюме на других языках',
    'home.more': 'Подробнее обо мне →', 'home.latest': 'Последние заметки',
    'footer.made': 'Сайт на Astro · GitHub Pages',
    'theme.toggle': 'Сменить тему',
  },
  ua: {
    'nav.home': 'Головна', 'nav.about': 'Про мене', 'nav.experience': 'Досвід', 'nav.skills': 'Навички',
    'nav.blog': 'Блог', 'nav.contacts': 'Контакти',
    'hero.tag': 'Відкритий до пропозицій', 'hero.cta.experience': 'Переглянути досвід', 'hero.cta.cv': 'Завантажити резюме',
    'about.tag': 'Про мене', 'about.title': 'Дані, облік і системи.',
    'about.education': 'Освіта', 'about.certificates': 'Сертифікати та навчання',
    'exp.tag': 'Досвід роботи', 'exp.title': "Кар'єрний шлях.", 'exp.stack': 'Стек',
    'skills.tag': 'Навички', 'skills.title': 'Інструменти.',
    'blog.tag': 'Блог', 'blog.title': 'Нотатки.', 'blog.empty': "Незабаром тут з'являться перші нотатки.",
    'blog.back': '← Усі нотатки', 'blog.read': 'Читати →',
    'contacts.tag': 'Контакти', 'contacts.title': 'Обговорімо проєкт.',
    'contacts.text': 'Відкритий до проєктів із DWH, BI, Oracle PL/SQL та Oracle EPM Cloud: постійна робота, контракт або консультація.',
    'contacts.email': 'Написати листа', 'contacts.cv': 'Резюме (PDF)', 'contacts.cvAll': 'Резюме іншими мовами',
    'home.more': 'Детальніше про мене →', 'home.latest': 'Останні нотатки',
    'footer.made': 'Сайт на Astro · GitHub Pages',
    'theme.toggle': 'Змінити тему',
  },
  en: {
    'nav.home': 'Home', 'nav.about': 'About', 'nav.experience': 'Experience', 'nav.skills': 'Skills',
    'nav.blog': 'Blog', 'nav.contacts': 'Contact',
    'hero.tag': 'Open to opportunities', 'hero.cta.experience': 'View experience', 'hero.cta.cv': 'Download CV',
    'about.tag': 'About me', 'about.title': 'Data, accounting and systems.',
    'about.education': 'Education', 'about.certificates': 'Certifications & training',
    'exp.tag': 'Work experience', 'exp.title': 'Career path.', 'exp.stack': 'Stack',
    'skills.tag': 'Skills', 'skills.title': 'Toolkit.',
    'blog.tag': 'Blog', 'blog.title': 'Notes.', 'blog.empty': 'The first notes are coming soon.',
    'blog.back': '← All notes', 'blog.read': 'Read →',
    'contacts.tag': 'Contact', 'contacts.title': "Let's talk about your project.",
    'contacts.text': 'Open to DWH, BI, Oracle PL/SQL and Oracle EPM Cloud work: full-time, contract or consulting.',
    'contacts.email': 'Send an email', 'contacts.cv': 'CV (PDF)', 'contacts.cvAll': 'CV in other languages',
    'home.more': 'More about me →', 'home.latest': 'Latest notes',
    'footer.made': 'Built with Astro · GitHub Pages',
    'theme.toggle': 'Toggle theme',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];
export const t = (lang: Lang, key: UiKey) => ui[lang][key];

export const contacts = {
  email: 'Oleksandr.Kutsokon@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kutsokon/',
};

export const cvFile: Record<Lang, string> = {
  ru: 'cv/Kutsokon_CV_2026_RU.pdf',
  ua: 'cv/Kutsokon_CV_2026_UA.pdf',
  en: 'cv/Kutsokon_CV_2026_EN.pdf',
};

/** Ссылка с учётом base (GitHub Pages может публиковать сайт в подпапке). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export const localeOf = (id: string) => id.split('/')[0] as Lang;
export const slugOf = (id: string) => id.split('/').slice(1).join('/');

export const dateFmt = (lang: Lang, d: Date) =>
  d.toLocaleDateString(htmlLang[lang], { year: 'numeric', month: 'long', day: 'numeric' });
