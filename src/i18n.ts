import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

export type Lang = 'en' | 'ar'
export const LANG_KEY = 'react-roadmap:lang'

const en = {
  tagline: 'Elzero · {{n}} lessons',
  sections: 'Sections · {{n}}',
  courseProgress: 'Course progress',
  lessonsOf: '{{done}} of {{total}} lessons',
  lessonsOfPct: '{{done}} of {{total}} lessons · {{pct}}%',
  openMenu: 'Open sections menu',
  roadmapSec: 'Roadmap / Section {{n}}',
  light: 'Light',
  dark: 'Dark',
  toggleTheme: 'Toggle theme',
  counter: 'Section {{n}} · {{d}} of {{t}} done',
  lessonsRange: "Lessons {{a}}–{{b}} from Elzero's React playlist.",
  lessons: 'lessons',
  lessonOne: 'lesson',
  lessonOneRange: "Lesson {{a}} from Elzero's React playlist.",
  total: 'total',
  completed: 'completed',
  statusDone: 'Completed',
  statusCur: 'Current',
  statusSel: 'Selected',
  topics: 'Topics covered',
  examples: "Instructor's examples",
  steps: 'Project steps',
  lessonCode: 'Lesson code',
  source: 'Source: elzero.org',
  assignments: 'Assignments · lessons {{a}} to {{b}}',
  assignmentN: 'Assignment {{n}}',
  assignmentLabel: 'Assignment',
  watch: 'Watch',
  closePlayer: 'Close player',
  playlist: 'Playlist',
  autoShort: 'Autoplay',
  doneShort: 'Done',
  completeShort: 'Complete',
  autoNext: 'Autoplay next',
  prevLesson: 'Previous lesson',
  nextLesson: 'Next lesson',
  markDone: 'Mark complete',
  markUndone: 'Mark not done',
  todoHint: 'Lights up this step on your path',
  doneHint: 'Step reached on your path',
  markAria: 'Mark lesson {{n}} done',
  unmarkAria: 'Mark lesson {{n}} not done',
  prev: 'Previous section',
  next: 'Next section',
  expand: 'Expand sidebar',
  collapse: 'Collapse sidebar',
  copy: 'Copy code',
  copied: 'Copied',
  fullscreen: 'View code full screen',
  closeFs: 'Close full screen',
  lessonLine: 'Lesson {{n}} · {{title}}',
  linesN: '{{n}} lines',
  langLabel: 'Language',
}
const ar: typeof en = {
  tagline: 'Elzero · {{n}} درسًا',
  sections: 'الأقسام · {{n}}',
  courseProgress: 'تقدّم الكورس',
  lessonsOf: '{{done}} من {{total}} درسًا',
  lessonsOfPct: '{{done}} من {{total}} درسًا · {{pct}}%',
  openMenu: 'افتح قائمة الأقسام',
  roadmapSec: 'الخارطة / القسم {{n}}',
  light: 'فاتح',
  dark: 'داكن',
  toggleTheme: 'تبديل المظهر',
  counter: 'القسم {{n}} · أنجزت {{d}} من {{t}}',
  lessonsRange: 'الدروس {{a}}–{{b}} من قائمة React لدى Elzero.',
  lessons: 'دروس',
  lessonOne: 'درس',
  lessonOneRange: 'الدرس {{a}} من قائمة React لدى Elzero.',
  total: 'إجمالًا',
  completed: 'مكتمل',
  statusDone: 'مكتمل',
  statusCur: 'الحالي',
  statusSel: 'المحدد',
  topics: 'المواضيع المشروحة',
  examples: 'أمثلة المدرّس',
  steps: 'خطوات المشروع',
  lessonCode: 'كود الدرس',
  source: 'المصدر: elzero.org',
  assignments: 'التكليفات · الدروس من {{a}} إلى {{b}}',
  assignmentN: 'التكليف {{n}}',
  assignmentLabel: 'التكليف',
  watch: 'شاهد',
  closePlayer: 'إغلاق المشغّل',
  playlist: 'قائمة التشغيل',
  autoShort: 'تلقائي',
  doneShort: 'تم',
  completeShort: 'إكمال',
  autoNext: 'تشغيل التالي تلقائيًا',
  prevLesson: 'الدرس السابق',
  nextLesson: 'الدرس التالي',
  markDone: 'تحديد كمكتمل',
  markUndone: 'إلغاء الإكمال',
  todoHint: 'يضيء هذه الخطوة في مسارك',
  doneHint: 'تم بلوغ الخطوة في مسارك',
  markAria: 'تحديد الدرس {{n}} كمكتمل',
  unmarkAria: 'إلغاء إكمال الدرس {{n}}',
  prev: 'القسم السابق',
  next: 'القسم التالي',
  expand: 'توسيع الشريط الجانبي',
  collapse: 'طيّ الشريط الجانبي',
  copy: 'نسخ الكود',
  copied: 'تم النسخ',
  fullscreen: 'عرض الكود بملء الشاشة',
  closeFs: 'إغلاق ملء الشاشة',
  lessonLine: 'الدرس {{n}} · {{title}}',
  linesN: '{{n}} سطرًا',
  langLabel: 'اللغة',
}

let saved: Lang = 'en'
try {
  const q = new URLSearchParams(location.search).get('lang')
  const s = localStorage.getItem(LANG_KEY)
  saved = q === 'ar' || q === 'en' ? q : s === 'ar' ? 'ar' : 'en'
} catch {}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  lng: saved,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export const applyLang = (l: Lang) => {
  document.documentElement.lang = l
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
  try { localStorage.setItem(LANG_KEY, l) } catch {}
}
applyLang(saved)
export default i18n
