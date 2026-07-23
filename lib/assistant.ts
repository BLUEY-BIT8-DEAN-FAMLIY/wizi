/**
 * WIZI AI assistant engine.
 * ------------------------------------------------------------------
 * A compact, dependency-free intent engine that powers the in-browser AI
 * co-pilot. Kept separate from the chat UI. It is bilingual: it detects
 * Hebrew vs. English input and replies in kind. No API, no keys.
 */

export interface AssistantAction {
  type: 'navigate' | 'search' | 'report' | 'none';
  target?: string;
}

export interface AssistantReply {
  text: string;
  action: AssistantAction;
  suggestions?: string[];
}

type Lang = 'he' | 'en';

const hasHebrew = (s: string) => /[֐-׿]/.test(s);

interface Intent {
  id: string;
  match: RegExp;
  en: (m: string) => AssistantReply;
  he: (m: string) => AssistantReply;
}

const reply = (
  text: string,
  action: AssistantAction = { type: 'none' },
  suggestions?: string[]
): AssistantReply => ({ text, action, suggestions });

const INTENTS: Intent[] = [
  {
    id: 'navigate-home',
    match: /(navigate|drive|take me|go).*(home)|home|הביתה|לבית|נווט.*בית/i,
    en: () =>
      reply(
        'Routing you home now — 11 min via Riverside, traffic is light. Starting navigation. 🚗',
        { type: 'navigate', target: 'home' },
        ['Avoid traffic', 'Add a coffee stop', 'What’s my ETA?']
      ),
    he: () =>
      reply(
        'מנווט אותך הביתה — 11 דקות דרך ריברסייד, התנועה קלה. מתחיל ניווט. 🚗',
        { type: 'navigate', target: 'home' },
        ['תעקוף פקקים', 'תוסיף עצירת קפה', 'מה ה-ETA שלי?']
      ),
  },
  {
    id: 'navigate-work',
    match: /(work|office|עבודה|למשרד|לעבודה)/i,
    en: () =>
      reply('Heading to Downtown HQ — 18 min. I’ll watch for slowdowns on Market St.', {
        type: 'navigate',
        target: 'work',
      }),
    he: () =>
      reply('נוסעים למשרד במרכז — 18 דקות. אשגיח על עומסים ברחוב מרקט.', {
        type: 'navigate',
        target: 'work',
      }),
  },
  {
    id: 'gas',
    match: /(gas|fuel|petrol|דלק|תדלוק|בנזין)/i,
    en: () =>
      reply(
        'Cheapest nearby is Helix Fuel at $3.79 — 1.2 km off your route. Want me to add it as a stop?',
        { type: 'search', target: 'gas' },
        ['Add the gas stop', 'Find EV charger instead']
      ),
    he: () =>
      reply(
        'הזול ביותר באזור הוא Helix Fuel ב-3.79$ — 1.2 ק"מ מהמסלול. להוסיף כעצירה?',
        { type: 'search', target: 'gas' },
        ['תוסיף תחנת דלק', 'תמצא עמדת טעינה במקום']
      ),
  },
  {
    id: 'ev',
    match: /(ev|charger|charging|electric|טעינ|חשמלי|מטען)/i,
    en: () =>
      reply('WIZI Supercharger in Mission Bay has 6 stalls free. 9 min away. Routing?', {
        type: 'search',
        target: 'ev',
      }),
    he: () =>
      reply('ב-WIZI Supercharger במישן ביי יש 6 עמדות פנויות. 9 דקות משם. לנווט?', {
        type: 'search',
        target: 'ev',
      }),
  },
  {
    id: 'parking',
    match: /(park|parking|garage|חניה|חנייה|לחנות)/i,
    en: () =>
      reply('Central Garage near your destination has space and it’s $4/hr. Set it as your stop?', {
        type: 'search',
        target: 'parking',
      }),
    he: () =>
      reply('בחניון Central Garage ליד היעד יש מקום, 4$ לשעה. להגדיר כעצירה?', {
        type: 'search',
        target: 'parking',
      }),
  },
  {
    id: 'coffee-food',
    match: /(coffee|cafe|eat|food|hungry|lunch|dinner|אוכל|קפה|לאכול|רעב|מסעד)/i,
    en: () =>
      reply('Blue Bottle Coffee is right on your way — 3 min detour. Or Neon Noodle Bar for a meal. Which one?', {
        type: 'search',
        target: 'coffee',
      }),
    he: () =>
      reply('Blue Bottle Coffee ממש בדרך — 3 דקות עיקוף. או Neon Noodle Bar לארוחה. מה מתאים?', {
        type: 'search',
        target: 'coffee',
      }),
  },
  {
    id: 'avoid-traffic',
    match: /(avoid|traffic|jam|faster|quicker|פקק|תנועה|עומס|מהר יותר|עקוף)/i,
    en: () =>
      reply('Found a faster line via Bay Bridge — saves you 8 min. Rerouting now. ⚡', {
        type: 'navigate',
        target: 'reroute',
      }),
    he: () =>
      reply('מצאתי מסלול מהיר יותר דרך Bay Bridge — חוסך לך 8 דקות. עוקף עכשיו. ⚡', {
        type: 'navigate',
        target: 'reroute',
      }),
  },
  {
    id: 'eta',
    match: /(eta|how long|arrive|when.*there|כמה זמן|מתי.*אגיע|זמן הגעה)/i,
    en: () => reply('You’ll arrive at 9:52 AM — 11 minutes, 3.4 km to go. Right on schedule.'),
    he: () => reply('תגיע ב-9:52 — 11 דקות, 3.4 ק"מ נותרו. בדיוק בזמן.'),
  },
  {
    id: 'weather',
    match: /(weather|rain|temperature|מזג|גשם|טמפרטור)/i,
    en: () => reply('Light rain expected near your destination at 7:45 PM. I’ll keep you on the dry route. 🌧️'),
    he: () => reply('צפוי גשם קל ליד היעד ב-19:45. אשמור אותך על המסלול היבש. 🌧️'),
  },
  {
    id: 'cameras',
    match: /(camera|speed.*trap|police|מצלמ|משטרה|אכיפה)/i,
    en: () =>
      reply('2 speed cameras ahead on your route, plus a police report 1.4 km out. I’ll warn you in time. 🛡️'),
    he: () => reply('2 מצלמות מהירות לפניך במסלול, ודיווח משטרה 1.4 ק"מ קדימה. אזהיר בזמן. 🛡️'),
  },
  {
    id: 'report',
    match: /(report|hazard|accident|pothole|דווח|מפגע|תאונה|בור)/i,
    en: () => reply('Got it — what would you like to report? Police, accident, hazard, or traffic?', { type: 'report' }),
    he: () => reply('סבבה — מה תרצה לדווח? משטרה, תאונה, מפגע או עומס?', { type: 'report' }),
  },
  {
    id: 'greeting',
    match: /^(hi|hey|hello|yo|שלום|היי|הי|אהלן)\b/i,
    en: () =>
      reply('Hey! I’m WIZI, your driving co-pilot. Where are we headed?', { type: 'none' }, [
        'Navigate home',
        'Find gas station',
        'Avoid traffic',
      ]),
    he: () =>
      reply('היי! אני WIZI, הטייס המשני שלך לנהיגה. לאן נוסעים?', { type: 'none' }, [
        'נווט הביתה',
        'תמצא תחנת דלק',
        'תעקוף פקקים',
      ]),
  },
  {
    id: 'thanks',
    match: /(thank|thanks|thx|תודה|מעולה|אלוף)/i,
    en: () => reply('Anytime. Drive safe out there. 🙌'),
    he: () => reply('תמיד. סע בזהירות שם בחוץ. 🙌'),
  },
];

const FALLBACK_EN = [
  'I’ve got your back on the road. Try: "Navigate home", "Find gas under $4", or "Avoid traffic".',
  'I can route you, find stops, warn about hazards, and more. What do you need?',
];
const FALLBACK_HE = [
  'אני איתך בכביש. נסה: "נווט הביתה", "תמצא דלק", או "תעקוף פקקים".',
  'אני יכול לנווט, למצוא עצירות, להזהיר ממפגעים ועוד. מה צריך?',
];

export function respond(message: string): AssistantReply {
  const lang: Lang = hasHebrew(message) ? 'he' : 'en';
  for (const intent of INTENTS) {
    if (intent.match.test(message)) {
      return lang === 'he' ? intent.he(message) : intent.en(message);
    }
  }
  const pool = lang === 'he' ? FALLBACK_HE : FALLBACK_EN;
  const pick = pool[message.length % pool.length];
  return reply(
    pick,
    { type: 'none' },
    lang === 'he'
      ? ['נווט הביתה', 'תמצא חניה', 'מה מזג האוויר?']
      : ['Navigate home', 'Find parking', 'What’s the weather?']
  );
}

export const STARTER_SUGGESTIONS_EN = [
  'Navigate home',
  'Find gas station',
  'Avoid traffic',
  'Find EV charger',
  'What’s my ETA?',
  'Any speed cameras?',
];

export const STARTER_SUGGESTIONS_HE = [
  'נווט הביתה',
  'תמצא תחנת דלק',
  'תעקוף פקקים',
  'תמצא עמדת טעינה',
  'מה ה-ETA שלי?',
  'יש מצלמות מהירות?',
];
