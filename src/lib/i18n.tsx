import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type AppLang = "he" | "en" | "yi" | "ar";

export const LANGUAGES: Array<{ code: AppLang; label: string; dir: "rtl" | "ltr" }> = [
  { code: "he", label: "עברית", dir: "rtl" },
  { code: "en", label: "English", dir: "ltr" },
  { code: "yi", label: "יידיש", dir: "rtl" },
  { code: "ar", label: "العربية", dir: "rtl" },
];

export const LANG_STORAGE_KEY = "super_ai_lang";

export function isAppLang(value: string | null | undefined): value is AppLang {
  return value === "he" || value === "en" || value === "yi" || value === "ar";
}

export function languageDirection(lang: AppLang): "rtl" | "ltr" {
  return lang !== "en" ? "rtl" : "ltr";
}

export function languageName(lang: AppLang): string {
  return LANGUAGES.find((item) => item.code === lang)?.label ?? "עברית";
}

/**
 * קורא את השפה השמורה מהאחסון בדפדפן (ללא ניצוץ של שינוי כיוון בזמן ההידרציה).
 * ברירת מחדל: עברית עם כיוון RTL.
 */
export function getSavedLanguage(): { lang: AppLang; dir: "rtl" | "ltr" } {
  if (typeof window === "undefined") return { lang: "he", dir: "rtl" };
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isAppLang(saved)) return { lang: saved, dir: languageDirection(saved) };
  } catch {
    // Ignore storage access restrictions
  }
  return { lang: "he", dir: "rtl" };
}

export type Translations = {
  // Navigation & Shell
  newChat: string;
  createStudio: string;
  accountAndPlan: string;
  chatHistory: string;
  noChatsYet: string;
  signOut: string;
  adminBadge: string;
  adminFullAccess: string;
  deleteChat: string;
  menu: string;
  historyAndMenu: string;
  languageLabel: string;

  // Chat Welcome
  welcomeBadge: string;
  welcomeHeadline: string;
  welcomeSubtitle: string;
  examples: Array<{ title: string; description: string; prompt: string }>;

  // Chat Composer
  fastMode: string;
  builderMode: string;
  builderHint: string;
  placeholderDefault: string;
  placeholderBuilder: string;
  placeholderDisabled: string;
  attachTip: string;
  attachTitle: string;
  voiceTitle: string;
  enhancePrompt: string;
  enhancingPrompt: string;
  send: string;
  stop: string;
  removeFile: string;

  // Chat & Guest
  newChatTitle: string;
  aiDisclaimer: string;
  thinking: string;
  generatingImage: string;
  guestBannerPrefix: string;
  guestBannerMiddle: string;
  guestBannerOf: string;
  guestBannerSuffix: string;
  guestFinishedText: string;
  createAccountBtn: string;
  signInRegisterBtn: string;

  // Auth
  welcomeBack: string;
  createAccountTitle: string;
  resetPasswordTitle: string;
  tryWithoutSignup: string;
  instantChatSub: string;
  orWithAccount: string;
  continueGoogle: string;
  continueLovable: string;
  orEmail: string;
  email: string;
  password: string;
  signIn: string;
  signUp: string;
  sendResetLink: string;
  waitMoment: string;
  forgotPassword: string;
  backToSignIn: string;
  noAccountSignUp: string;
  alreadyRegistered: string;
  verifyEmailSent: string;

  // Account & Upgrade
  myAccount: string;
  displayName: string;
  saveName: string;
  saving: string;
  currentPlan: string;
  freePlan: string;
  leavePurchaseDetails: string;
  upgradeTitle: string;
  upgradeSubtitle: string;
  upgradeAdminNote: string;
  detailsSaved: string;
  backToChat: string;
  leaveDetailsFor: string;
  fullName: string;
  phone: string;
  sending: string;

  // Create Studio
  studioHeadingPrefix: string;
  studioHeadingAccent: string;
  studioSubtitle: string;
  adminUnlimited: string;
  remainingUses: (left: number, total: number) => string;
  whatToCreate: string;
  inspirationOptional: string;
  removeInspiration: string;
  uploadPhotosDevice: string;
  uploadPhotosHint: string;
  usageCountNote: string;
  resultPlaceholder: string;
  downloadImage: string;
  presentationsNote: string;
  goToChat: string;
  creatingNow: string;
  kinds: Record<
    "image" | "flyer" | "website" | "game" | "video" | "music",
    { title: string; description: string; placeholder: string; button: string }
  >;
  sizes: { square: string; landscape: string; portrait: string };

  // Live Code Preview & Quick Suggestions
  liveView: string;
  liveGame: string;
  flyerView: string;
  versionOf: (current: number, total: number) => string;
  desktop: string;
  mobile: string;
  fullscreen: string;
  exitFullscreen: string;
  code: string;
  hideCode: string;
  copyCode: string;
  copied: string;
  downloadHtmlWebsite: string;
  downloadHtmlGame: string;
  downloadFlyerPng: string;
  openNewWindow: string;
  improvePlaceholder: string;
  updateCreation: string;
  updating: string;
  autoFixBtn: string;
  autoFixingBtn: string;
  prevVersion: string;
  nextVersion: string;
  quickSuggestionsLabel: string;
  gameSuggestions: string[];
  websiteSuggestions: string[];
  flyerSuggestions: string[];

  // Live Project Planner
  plannerWaiting: string;
  plannerWorking: string;
  plannerDone: string;
  plannerCollapse: string;
  plannerSummary: string;
  plannerStepOf: (step: number) => string;
  plannerCompletedAll: string;
  plannerSteps: Array<{ title: string; detail: string }>;

  // CodeBlock & ResponseActions
  livePreviewBtn: string;
  closeLivePreviewBtn: string;
  windowBtn: string;
  copyBtn: string;
  shareWhatsApp: string;
  openInEmail: string;
  myListTitle: string;
  completedOfList: (done: number, total: number) => string;
  shareListWhatsApp: string;

  // Video & Music Players
  generatingAiScenes: (loaded: number, total: number) => string;
  exportingWebm: (pct: number) => string;
  keepWindowOpen: string;
  sceneOf: (current: number, total: number) => string;
  videoFeaturesNote: string;
  playBtn: string;
  pauseBtn: string;
  downloadWebm: string;
  digitalMelody: string;
  playMusic: string;
  stopMusic: string;
  downloadWav: string;
  lyricsAndChords: string;
};

const DICTIONARY: Record<AppLang, Translations> = {
  he: {
    newChat: "שיחה חדשה",
    homeTitle: "SUPER AI - הבית שלך ליצירה ושיחה",
    chatCubes: "צ'אט",
    chatCubesDesc: "שיחות חכמות בעברית עם היסטוריה, סטודיו ו-20 הודעות חינמיות",
    studioCubes: "סטודיו אתרים",
    studioCubesDesc: "עיצוב ובניית אתרים ואפליקציות חיים במצב בונה-על",
    imageCubes: "יצירת תמונות",
    imageCubesDesc: "יצירת תמונות ואיורים בהנחיה קצרה",
    quickCubes: "פעולות מהירות",
    quickCubesDesc: "גישה מהירה לכלים הנפוצים ביותר",
    createStudio: "אזור היצירה",
    accountAndPlan: "החשבון והמסלול",
    chatHistory: "היסטוריית שיחות",
    noChatsYet: "עדיין אין שיחות",
    signOut: "התנתקות",
    adminBadge: "מנהל מערכת 👑",
    adminFullAccess: "מנהל מערכת 👑 · גישה חופשית וללא הגבלה",
    deleteChat: "מחיקת שיחה",
    menu: "תפריט",
    historyAndMenu: "היסטוריה ותפריט",
    languageLabel: "שפה",

    welcomeBadge: "העוזר החכם שלך, בכל שפה",
    welcomeHeadline: "אני כאן לעזור לך בהכל — במה נתחיל?",
    welcomeSubtitle: "כתיבה, תכנות, בניית אתרים ומשחקים, תמונות, וידאו ורעיונות. פשוט כתבו מה שאתם צריכים.",
    examples: [
      { title: "ניתוח תמונה, מוצר או רכב", description: "מסמכים, חשבוניות, תקלות וברקודים", prompt: "אצרף תמונה או מסמך. נתח מה מופיע בהם, זהה פרטים חשובים והסבר מה כדאי לעשות." },
      { title: "כתיבה וניסוח מקצועי", description: "מיילים, מכתבים, תוכן ותכנות", prompt: "כתוב לי מייל מקצועי וקצר ללקוח שביקש לדחות את הפגישה שלנו." },
      { title: "ארגון יום, משימות או קניות", description: "צ’ק־ליסט ברור שאפשר לסמן ולשתף", prompt: "בנה לי צ'ק־ליסט מסודר של משימות וקניות ליום עמוס." },
      { title: "חדר מומחים להתלבטויות", description: "מבט מעשי, זהיר וכלכלי", prompt: "אני מתלבט בין שתי הצעות עבודה. הצג שלוש נקודות מבט קצרות: מעשית, זהירה וכלכלית." },
    ],

    fastMode: "תשובה מהירה",
    builderMode: "מצב בונה-על (Super Builder)",
    builderHint: "בנייה מלאה של אתרים, אפליקציות ומשחקים חיים",
    placeholderDefault: "שאלו, כתבו או צרפו כל דבר…",
    placeholderBuilder: "תארו את האתר, האפליקציה או המשחק שתרצו לבנות במצב בונה-על…",
    placeholderDisabled: "הירשמו כדי להמשיך",
    attachTip: "תמונה, PDF או טקסט",
    attachTitle: "מצלמה או העלאת קובץ",
    voiceTitle: "דיבור חופשי",
    enhancePrompt: "שדרג בקשה",
    enhancingPrompt: "משדרג…",
    send: "שליחה",
    stop: "עצירה",
    removeFile: "הסרת קובץ",

    newChatTitle: "שיחה חדשה",
    aiDisclaimer: "SUPER AI יכולה לטעות. כדאי לבדוק מידע חשוב.",
    thinking: "חושב…",
    generatingImage: "🎨 יוצר תמונה אמיתית...",
    guestBannerPrefix: "מצב התנסות: השיחה לא נשמרת ותימחק ביציאה מהדף. נותרו ",
    guestBannerMiddle: " מתוך ",
    guestBannerOf: "",
    guestBannerSuffix: " הודעות.",
    guestFinishedText: "סיימתם את הודעות ההתנסות. צרו חשבון חינמי כדי להמשיך ולשמור שיחות.",
    createAccountBtn: "יצירת חשבון",
    signInRegisterBtn: "הרשמה / התחברות",

    welcomeBack: "ברוכים השבים",
    createAccountTitle: "יצירת חשבון",
    resetPasswordTitle: "איפוס סיסמה",
    tryWithoutSignup: "התנסות ללא הרשמה",
    instantChatSub: "כניסה מיידית לצ'אט · בלי פרטים · בלי סיסמה",
    orWithAccount: "או באמצעות חשבון",
    continueGoogle: "המשך עם Google",
    continueLovable: "המשך עם Lovable",
    orEmail: "או באימייל",
    email: "אימייל",
    password: "סיסמה",
    signIn: "התחברות",
    signUp: "הרשמה",
    sendResetLink: "שליחת קישור איפוס",
    waitMoment: "רגע…",
    forgotPassword: "שכחתם את הסיסמה?",
    backToSignIn: "חזרה להתחברות",
    noAccountSignUp: "אין לכם חשבון? הירשמו",
    alreadyRegistered: "כבר רשומים? התחברו",
    verifyEmailSent: "שלחנו אליכם אימייל לאישור החשבון. לחצו על הקישור שבו כדי להתחבר.",

    myAccount: "החשבון שלי",
    displayName: "שם תצוגה",
    saveName: "שמירת שם",
    saving: "שומר…",
    currentPlan: "המסלול הנוכחי",
    freePlan: "מסלול חינם",
    leavePurchaseDetails: "השארת פרטים לרכישה",
    upgradeTitle: "ממשיכים בלי לעצור",
    upgradeSubtitle: "בחרו מסלול והשאירו פרטים לתיאום הרכישה. לא מתבצע חיוב בטופס הזה.",
    upgradeAdminNote: "מנהל מערכת 👑 — יש לך גישה חופשית וללא הגבלה, ואין צורך בשדרוג.",
    detailsSaved: "הפרטים נשמרו",
    backToChat: "חזרה לצ'אט",
    leaveDetailsFor: "השארת פרטים למסלול",
    fullName: "שם מלא",
    phone: "טלפון",
    sending: "שולח…",

    studioHeadingPrefix: "אולפן ",
    studioHeadingAccent: "יצירה מלא",
    studioSubtitle: "יוצרים, עורכים בזמן אמת ומורידים תוצאות אמיתיות — תמונות, עלונים, אתרים, משחקים, וידאו ומוזיקה.",
    adminUnlimited: "מנהל מערכת 👑 · ללא הגבלה",
    remainingUses: (left, total) => `נותרו ${left} מתוך ${total} שימושי יצירה היום`,
    whatToCreate: "מה ניצור?",
    inspirationOptional: "צרף תמונת השראה (אופציונלי)",
    removeInspiration: "הסר תמונת השראה",
    uploadPhotosDevice: "העלה תמונות מהמכשיר",
    uploadPhotosHint: "בחרו כמה תמונות מהמכשיר להפיכה מיידית לסרטון מצגת קולנועי עם תנועה, מוזיקה והורדת WebM.",
    usageCountNote: "השימוש נספר רק כשמתקבלת תוצאה. התוצאות נשמרות בעמוד זה עד לרענון.",
    resultPlaceholder: "התוצאה שנוצרה תופיע כאן.",
    downloadImage: "הורדת התמונה",
    presentationsNote: "מצגות זמינות כרגע כתוכן ותסריט בצ'אט, לא כקובץ מצגת.",
    goToChat: "מעבר לצ'אט",
    creatingNow: "יוצר בפועל…",
    kinds: {
      image: { title: "תמונות", description: "תמונת AI אמיתית להורדה", placeholder: "לדוגמה: רקע יוקרתי לחנות קפה, אור חם וקפה על שולחן עץ…", button: "יצירת תמונה" },
      flyer: { title: "עלונים", description: "פוסטר 3:4 להורדה כתמונה (PNG)", placeholder: "לדוגמה: עלון מבצע לחנות קפה עם כותרת בולטת, 20% הנחה ופרטי קשר…", button: "עיצוב עלון" },
      website: { title: "אתרים", description: "בנייה חיה ועריכה מתמשכת", placeholder: "לדוגמה: אתר למשרד עורכי דין עם שירותים, יצירת קשר ווואטסאפ…", button: "בניית אתר" },
      game: { title: "משחקים", description: "משחק חי בגרפיקה משודרגת", placeholder: "לדוגמה: משחק חלל מהיר בעברית עם חללית, לייזרים, ניקוד ושלבים…", button: "בניית משחק" },
      video: { title: "וידאו מונפש", description: "סצנות AI, מצגת תמונות ו-WebM", placeholder: "לדוגמה: סרטון קצר על מסע בין כוכבים של אסטרונאוטית צעירה…", button: "יצירת וידאו AI" },
      music: { title: "מוזיקה", description: "מנגינה, אקורדים והורדת WAV", placeholder: "לדוגמה: שיר מקצבי ומלא תקווה על התחלה חדשה בבוקר…", button: "כתיבת מילים ומנגינה" },
    },
    sizes: { square: "מרובע", landscape: "רוחבי", portrait: "אנכי" },

    liveView: "תצוגה חיה",
    liveGame: "משחק חי",
    flyerView: "תצוגת עלון (3:4)",
    versionOf: (current, total) => `גרסה ${current} מתוך ${total}`,
    desktop: "מחשב",
    mobile: "נייד",
    fullscreen: "מסך מלא",
    exitFullscreen: "יציאה ממסך מלא",
    code: "קוד",
    hideCode: "הסתר קוד",
    copyCode: "העתק קוד",
    copied: "הועתק",
    downloadHtmlWebsite: "הורד אתר מוכן (HTML)",
    downloadHtmlGame: "הורד משחק (HTML)",
    downloadFlyerPng: "הורדת עלון כתמונה (PNG)",
    openNewWindow: "פתיחה בחלון חדש",
    improvePlaceholder: "מה תרצה לשנות, לתקן או להוסיף?",
    updateCreation: "עדכן יצירה",
    updating: "מעדכן…",
    autoFixBtn: "תקן ושפר אוטומטית",
    autoFixingBtn: "משפר…",
    prevVersion: "גרסה קודמת",
    nextVersion: "גרסה הבאה",
    quickSuggestionsLabel: "הצעות שיפור מהירות:",
    gameSuggestions: ["הוסף עוד שלבים וקושי", "שדרג גרפיקה ואפקטים", "הוסף אפקטים קוליים", "התאם כפתורים לנייד"],
    websiteSuggestions: ["שדרג עיצוב וצבעים", "הוסף אנימציות חלקות", "התאם כפתורים לנייד", "הוסף טופס יצירת קשר ופיצ'רים"],
    flyerSuggestions: ["שדרג גרפיקה וצבעים", "הוסף תגית מבצע בולטת", "שפר טיפוגרפיה והיררכיה", "הדגש פרטי יצירת קשר"],

    plannerWaiting: "ממתין",
    plannerWorking: "עובד על זה כרגע...",
    plannerDone: "הושלם ✓",
    plannerCollapse: "כווץ",
    plannerSummary: "הושלמו 4/4 שלבי עבודה בהצלחה ✓ — לחץ לצפייה בשלבים",
    plannerStepOf: (step) => `שלב ${step} מתוך 4`,
    plannerCompletedAll: "4/4 שלבים הושלמו",
    plannerSteps: [
      { title: "שלב 1 — אפיון ומבנה העמוד", detail: "מסדר את מבנה המסכים, התפריטים וחוויית המשתמש..." },
      { title: "שלב 2 — עיצוב חזותי ואנימציות", detail: "מתאים צבעים, טיפוגרפיה, כפתורים ואפקטים מיוחדים..." },
      { title: "שלב 3 — פיתוח הלוגיקה והאינטראקציות", detail: "כותב את הקוד החי, התגובות והפיצ'רים המרכזיים..." },
      { title: "שלב 4 — בדיקת איכות וליטוש", detail: "בודק תצוגה במחשב ובנייד ומכין להפעלה..." },
    ],

    livePreviewBtn: "תצוגה חיה",
    closeLivePreviewBtn: "סגור תצוגה חיה",
    windowBtn: "חלון",
    copyBtn: "העתקה",
    shareWhatsApp: "שיתוף בוואטסאפ",
    openInEmail: "פתיחה במייל",
    myListTitle: "הרשימה שלי",
    completedOfList: (done, total) => `${done} מתוך ${total} הושלמו`,
    shareListWhatsApp: "שיתוף הרשימה בוואטסאפ",

    generatingAiScenes: (loaded, total) => `יוצר תמונות AI לסצנות (${loaded}/${total})`,
    exportingWebm: (pct) => `מייצא סרטון WebM איכותי… ${pct}%`,
    keepWindowOpen: "אל תסגרו את החלון עד סיום הרינדור",
    sceneOf: (current, total) => `סצנה ${current} מתוך ${total}`,
    videoFeaturesNote: "תנועת Ken Burns, קריינות איטית (0.85x) וייצוא WebM",
    playBtn: "ניגון",
    pauseBtn: "השהיה",
    downloadWebm: "הורד סרטון (WebM)",
    digitalMelody: "מנגינה ומקצב דיגיטליים",
    playMusic: "ניגון המנגינה",
    stopMusic: "עצירה",
    downloadWav: "הורד שמע (WAV)",
    lyricsAndChords: "מילים ואקורדים",
  },

  en: {
    newChat: "New Chat",
    homeTitle: "SUPER AI - Your hub for creation and chat",
    chatCubes: "Chat",
    chatCubesDesc: "Smart Hebrew chat with history, studio & 20 free messages",
    studioCubes: "Web Studio",
    studioCubesDesc: "Build live websites & apps in Super Builder mode",
    imageCubes: "Image Generation",
    imageCubesDesc: "Create images & illustrations with short prompts",
    quickCubes: "Quick Actions",
    quickCubesDesc: "Quick access to the most used tools",
    createStudio: "Creation Studio",
    accountAndPlan: "Account & Plan",
    chatHistory: "Chat History",
    noChatsYet: "No conversations yet",
    signOut: "Sign Out",
    adminBadge: "Admin 👑",
    adminFullAccess: "Admin 👑 · Unlimited Free Access",
    deleteChat: "Delete conversation",
    menu: "Menu",
    historyAndMenu: "History & Menu",
    languageLabel: "Language",

    welcomeBadge: "Your smart AI assistant, in any language",
    welcomeHeadline: "I'm here to help with everything — where do we start?",
    welcomeSubtitle: "Writing, coding, building live websites & games, images, video, and ideas. Just write what you need.",
    examples: [
      { title: "Analyze an image, product, or car", description: "Documents, invoices, issues & barcodes", prompt: "I'll attach an image or document. Analyze what's in it, extract key details, and explain what to do." },
      { title: "Professional writing & drafting", description: "Emails, letters, copy & code", prompt: "Write a short professional email to a client who asked to reschedule our meeting." },
      { title: "Organize day, tasks, or shopping", description: "Clear interactive checklist to share", prompt: "Build me a clear checklist of tasks and groceries for a busy day." },
      { title: "Expert Room for tough decisions", description: "Practical, cautious & financial views", prompt: "I'm torn between two job offers. Give me three brief perspectives: practical, cautious, and financial." },
    ],

    fastMode: "Fast Reply",
    builderMode: "Super Builder Mode",
    builderHint: "Full-stack websites, apps & live playable games",
    placeholderDefault: "Ask, write, or attach anything…",
    placeholderBuilder: "Describe the website, app, or game you want to build in Super Builder…",
    placeholderDisabled: "Sign up to continue",
    attachTip: "Image, PDF or text",
    attachTitle: "Camera or upload file",
    voiceTitle: "Voice dictation",
    enhancePrompt: "Enhance Prompt",
    enhancingPrompt: "Enhancing…",
    send: "Send",
    stop: "Stop",
    removeFile: "Remove file",

    newChatTitle: "New Chat",
    aiDisclaimer: "SUPER AI can make mistakes. Verify important information.",
    thinking: "Thinking…",
    generatingImage: "🎨 Generating real AI image...",
    guestBannerPrefix: "Trial mode: chats are not saved after leaving. ",
    guestBannerMiddle: " of ",
    guestBannerOf: "",
    guestBannerSuffix: " messages left.",
    guestFinishedText: "You've reached the trial limit. Create a free account to continue and save chats.",
    createAccountBtn: "Create Account",
    signInRegisterBtn: "Sign In / Register",

    welcomeBack: "Welcome Back",
    createAccountTitle: "Create Account",
    resetPasswordTitle: "Reset Password",
    tryWithoutSignup: "Try Without Signing Up",
    instantChatSub: "Instant chat access · No details · No password",
    orWithAccount: "or with an account",
    continueGoogle: "Continue with Google",
    continueLovable: "Continue with Lovable",
    orEmail: "or with email",
    email: "Email",
    password: "Password",
    signIn: "Sign In",
    signUp: "Sign Up",
    sendResetLink: "Send Reset Link",
    waitMoment: "One moment…",
    forgotPassword: "Forgot your password?",
    backToSignIn: "Back to Sign In",
    noAccountSignUp: "No account? Sign up",
    alreadyRegistered: "Already registered? Sign in",
    verifyEmailSent: "We sent a confirmation email. Click the link inside to sign in.",

    myAccount: "My Account",
    displayName: "Display Name",
    saveName: "Save Name",
    saving: "Saving…",
    currentPlan: "Current Plan",
    freePlan: "Free Plan",
    leavePurchaseDetails: "Request Upgrade",
    upgradeTitle: "Keep Creating Without Limits",
    upgradeSubtitle: "Choose a plan and leave your details. No payment is charged in this form.",
    upgradeAdminNote: "Admin 👑 — You have unlimited access and don't need an upgrade.",
    detailsSaved: "Details Saved",
    backToChat: "Back to Chat",
    leaveDetailsFor: "Request Plan",
    fullName: "Full Name",
    phone: "Phone",
    sending: "Sending…",

    studioHeadingPrefix: "Full ",
    studioHeadingAccent: "Creation Studio",
    studioSubtitle: "Create, iterate live, and download real outputs — images, flyers, websites, games, video & music.",
    adminUnlimited: "Admin 👑 · Unlimited",
    remainingUses: (left, total) => `${left} of ${total} creation uses left today`,
    whatToCreate: "What shall we create?",
    inspirationOptional: "Attach inspiration image (optional)",
    removeInspiration: "Remove inspiration image",
    uploadPhotosDevice: "Upload Photos from Device",
    uploadPhotosHint: "Select multiple photos to turn them into a cinematic slideshow video with music & WebM export.",
    usageCountNote: "Usage is counted only on success. Results stay on this page until refresh.",
    resultPlaceholder: "Your generated result will appear here.",
    downloadImage: "Download Image",
    presentationsNote: "Presentations are currently available as scripts & outlines in chat.",
    goToChat: "Go to Chat",
    creatingNow: "Creating…",
    kinds: {
      image: { title: "Images", description: "Real AI image to download", placeholder: "e.g., Luxury coffee shop background, warm lighting on wooden table…", button: "Generate Image" },
      flyer: { title: "Flyers", description: "3:4 poster saved as PNG", placeholder: "e.g., Coffee shop promo flyer with bold headline, 20% off & contact info…", button: "Design Flyer" },
      website: { title: "Websites", description: "Live builder & iterative editing", placeholder: "e.g., Law firm website with services, contact form & WhatsApp button…", button: "Build Website" },
      game: { title: "Games", description: "Playable game with upgraded graphics", placeholder: "e.g., Fast-paced space shooter with lasers, score, levels & sound effects…", button: "Build Game" },
      video: { title: "Animated Video", description: "AI scenes, photo slideshow & WebM", placeholder: "e.g., Short film about a young astronaut exploring stars…", button: "Create AI Video" },
      music: { title: "Music", description: "Melody, chords & WAV download", placeholder: "e.g., Upbeat hopeful morning song about fresh beginnings…", button: "Compose Song & Music" },
    },
    sizes: { square: "Square", landscape: "Landscape", portrait: "Portrait" },

    liveView: "Live Preview",
    liveGame: "Live Game",
    flyerView: "Flyer Preview (3:4)",
    versionOf: (current, total) => `Version ${current} of ${total}`,
    desktop: "Desktop",
    mobile: "Mobile",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit Fullscreen",
    code: "Code",
    hideCode: "Hide Code",
    copyCode: "Copy Code",
    copied: "Copied",
    downloadHtmlWebsite: "Download Site (HTML)",
    downloadHtmlGame: "Download Game (HTML)",
    downloadFlyerPng: "Download Flyer (PNG)",
    openNewWindow: "Open in new window",
    improvePlaceholder: "What would you like to change, fix, or add?",
    updateCreation: "Update Creation",
    updating: "Updating…",
    autoFixBtn: "Auto-Fix & Polish",
    autoFixingBtn: "Polishing…",
    prevVersion: "Previous Version",
    nextVersion: "Next Version",
    quickSuggestionsLabel: "Quick improvements:",
    gameSuggestions: ["Add more levels & difficulty", "Upgrade graphics & effects", "Add sound effects", "Optimize mobile controls"],
    websiteSuggestions: ["Upgrade design & colors", "Add smooth animations", "Optimize buttons for mobile", "Add contact form & features"],
    flyerSuggestions: ["Upgrade graphics & colors", "Add bold promo badge", "Improve typography & layout", "Highlight contact details"],

    plannerWaiting: "Waiting",
    plannerWorking: "Working on it...",
    plannerDone: "Completed ✓",
    plannerCollapse: "Collapse",
    plannerSummary: "Completed 4/4 workflow steps ✓ — Click to view steps",
    plannerStepOf: (step) => `Step ${step} of 4`,
    plannerCompletedAll: "4/4 steps completed",
    plannerSteps: [
      { title: "Step 1 — Architecture & Layout", detail: "Structuring screens, navigation, and user experience..." },
      { title: "Step 2 — Visual Design & Animations", detail: "Styling colors, typography, buttons, and visual effects..." },
      { title: "Step 3 — Logic & Interactions", detail: "Writing live code, responses, and core interactive features..." },
      { title: "Step 4 — QA & Final Polish", detail: "Checking desktop & mobile layouts and preparing launch..." },
    ],

    livePreviewBtn: "Live Preview",
    closeLivePreviewBtn: "Close Preview",
    windowBtn: "Window",
    copyBtn: "Copy",
    shareWhatsApp: "Share on WhatsApp",
    openInEmail: "Open in Email",
    myListTitle: "My Checklist",
    completedOfList: (done, total) => `${done} of ${total} completed`,
    shareListWhatsApp: "Share Checklist on WhatsApp",

    generatingAiScenes: (loaded, total) => `Generating AI scene images (${loaded}/${total})`,
    exportingWebm: (pct) => `Exporting HD WebM video… ${pct}%`,
    keepWindowOpen: "Keep this window open until rendering finishes",
    sceneOf: (current, total) => `Scene ${current} of ${total}`,
    videoFeaturesNote: "Ken Burns motion, 0.85x narration & WebM export",
    playBtn: "Play",
    pauseBtn: "Pause",
    downloadWebm: "Download Video (WebM)",
    digitalMelody: "Digital melody & rhythm",
    playMusic: "Play Melody",
    stopMusic: "Stop",
    downloadWav: "Download Audio (WAV)",
    lyricsAndChords: "Lyrics & Chords",
  },

  yi: {
    newChat: "נייע שמועה",
    homeTitle: "SUPER AI - דיין היום פֿאַר קריאייציע און שמועה",
    chatCubes: "נייע",
    chatCubesDesc: "שיחות חכמות בעברית עם היסטוריה, סטודיו ו-20 הודעות חינמיות",
    studioCubes: "שטודיו אתרים",
    studioCubesDesc: "עיצוב ובניית אתרים ואפליקציות חיים במצב בונה-על",
    imageCubes: "יצירת תמונות",
    imageCubesDesc: "יצירת תמונות ואיורים בהנחיה קצרה",
    quickCubes: "פעולות מהירות",
    quickCubesDesc: "גישה מהירה לכלים הנפוצים ביותר",
    createStudio: "שאפונג־סטודיא",
    accountAndPlan: "קאנטע און פלאן",
    chatHistory: "שמועות היסטאריע",
    noChatsYet: "נאך נישטאָ קיין שמועות",
    signOut: "אַרויסגיין",
    adminBadge: "אַדמין 👑",
    adminFullAccess: "אַדמין 👑 · אומגרענצטער צוטריט",
    deleteChat: "אויסמעקן שמועה",
    menu: "מעניו",
    historyAndMenu: "היסטאריע און מעניו",
    languageLabel: "שפראַך",

    welcomeBadge: "דיין קלוגער AI העלפער, אין יעדער שפראַך",
    welcomeHeadline: "איך בין דאָ ארויפצוהעלפן מיט אלץ — וואָ נעמען מיר אָן?",
    welcomeSubtitle: "שרייבן, פראגראמירן, בויען וועבסייטן און שפילען, בילדער, ווידעא און געדאנקען. שרייבט פשוט וואָס איר דאַרפֿט.",
    examples: [
      { title: "אַנאַליז בילד, פּראָדוקט אדער אויטא", description: "דאָקומענטן, חשבונות, מאַלפֿונקציעס און באַרקאָדן", prompt: "איך וועל באַהאַפֿטן א בילד אדער דאָקומענט. אַנאַליז וואָס שטייט דארט און דערקלער וואָס מ'זאָל טון." },
      { title: "פּראָפֿעסיאָנעלע שרייבונג", description: "בריווען, אינהאַלט און קאָד", prompt: "שרייב מיר א קורצן פּראָפֿעסיאָנעלן בריוו צו א קונד וואָס האָט געבעטן צו פֿאַרשפּרעכן אונזער טרעפֿן." },
      { title: "ארדענען טאָג, געביטן אדער קויפן", description: "א קלאַרע ליסטע וואָס מ'קען אפּצייכענען", prompt: "באַשטעל מיר א קלאַרע ליסטע פֿון געביטן און קויפן פֿאַר א פֿולער טאָג." },
      { title: "חדר מומחים פֿאַר שווערע בשורות", description: "פּראַקטיש, פֿאָרזיכטיק און פֿינאַנציעלער בליק", prompt: "איך צווייפל צווישן צוויי אַרבעט־אָנגעבאָטן. גיב דריי קורצע פּערספּעקטיוון: פּראַקטיש, פֿאָרזיכטיק און פֿינאַנציעל." },
    ],

    fastMode: "גיכע תשובה",
    builderMode: "סופּער־בויער מאָדוס",
    builderHint: "פֿולשטענדיקע וועבסייטן, אַפּליקאַציעס און לעבעדיקע שפּילעך",
    placeholderDefault: "פֿרעגט, שרייבט אדער באַהאַפֿט אלץ…",
    placeholderBuilder: "באַשרייבט דעם וועבסייט, אַפּ אדער שפּיל וואָס איר ווילט בויען…",
    placeholderDisabled: "רשמו זיך צו ווייטערגיין",
    attachTip: "בילד, PDF אדער טעקסט",
    attachTitle: "קאַמעראַ אדער אַרויפֿלאָדירן טעקע",
    voiceTitle: "פֿרײַער קול",
    enhancePrompt: "פֿאַרבעסערן בקשה",
    enhancingPrompt: "פֿאַרבעסער…",
    send: "שיקן",
    stop: "אָפּשטעל",
    removeFile: "נעמען אַראָפּ טעקע",

    newChatTitle: "נייע שמועה",
    aiDisclaimer: "SUPER AI קען זיך פֿאַרגרייבן. קאָנטראָלירט וויכטיקע אינפֿאָרמאַציע.",
    thinking: "טראַכט…",
    generatingImage: "🎨 שאפן א באַוויזן AI בילד...",
    guestBannerPrefix: "פּרוביר־מאָדוס: די שמועה ווערט נישט געהיטן. נאָך ",
    guestBannerMiddle: " פֿון ",
    guestBannerOf: "",
    guestBannerSuffix: " אָנזאָגן.",
    guestFinishedText: "איר האָט פֿאַרענדיקט די פּרוביר־אָנזאָגן. שאַפֿט א פֿרייע קאָנטע צו ווייטערגיין.",
    createAccountBtn: "שאַפֿן קאָנטע",
    signInRegisterBtn: "אַרײַנלאָגירן / רעגיסטרירן",

    welcomeBack: "ברוך הבא צוריק",
    createAccountTitle: "שאַפֿן קאָנטע",
    resetPasswordTitle: "אָפּשטעלן פּאַראָל",
    tryWithoutSignup: "פּרובירן אָן רעגיסטראַציע",
    instantChatSub: "מידער אַרײַנגיין אין שמועה · אָן פּרטים · אָן פּאַראָל",
    orWithAccount: "אדער מיט א קאָנטע",
    continueGoogle: "ווייטער מיט Google",
    continueLovable: "ווייטער מיט Lovable",
    orEmail: "אדער מיט אימייל",
    email: "אימייל",
    password: "פּאַראָל",
    signIn: "אַרײַנלאָגירן",
    signUp: "רעגיסטרירן",
    sendResetLink: "שיקן איבערזעץ־לינק",
    waitMoment: "אַ רגע…",
    forgotPassword: "פֿאַרגעסן דעם פּאַראָל?",
    backToSignIn: "צוריק צום אַרײַנלאָגירן",
    noAccountSignUp: "נישטאָ קיין קאָנטע? רשמו זיך",
    alreadyRegistered: "שוין רעגיסטרירט? אַרײַנלאָגירן",
    verifyEmailSent: "מיר האָבן געשיקט א קונפֿירמאַציע אימייל. קליקט אויף דעם לינק צו אַרײַנלאָגירן.",

    myAccount: "מיין קאָנטע",
    displayName: "ווייז־נאָמען",
    saveName: "היטן נאָמען",
    saving: "היט…",
    currentPlan: "אקטועלער פלאן",
    freePlan: "פֿרייער פלאן",
    leavePurchaseDetails: "איבערלאָזן פּרטים פֿאַר קויף",
    upgradeTitle: "שאַפֿן ווייטער אָן גרענעצן",
    upgradeSubtitle: "קלייבט א פלאן און לאזט פּרטים פֿאַר דעם קויף. מ'פֿליסט נישט קיין געלט אין דעם פֿאָרמע.",
    upgradeAdminNote: "אַדמין 👑 — איר האָט אומגרענצטער צוטריט און דאַרפֿט נישט קיין עלי־ופֿ.",
    detailsSaved: "די פּרטים זענען געהיטן",
    backToChat: "צוריק צו שמועה",
    leaveDetailsFor: "איבערלאָזן פּרטים פֿאַר פלאן",
    fullName: "פֿולער נאָמען",
    phone: "טעלעפֿאָן",
    sending: "שיק…",

    studioHeadingPrefix: "פֿולער ",
    studioHeadingAccent: "שאפונג־סטודיא",
    studioSubtitle: "שאַפֿט, ענדערט לעבעדיק און לאדט אַראָפּ אמתע רעזולטאַטן — בילדער, פֿליגער, וועבסייטן, שפּילעך, ווידעא און מוזיק.",
    adminUnlimited: "אַדמין 👑 · אָן גרענעץ",
    remainingUses: (left, total) => `נאָך ${left} פֿון ${total} שאפונג־ניצונגען היינט`,
    whatToCreate: "וואָס שאַפֿן מיר?",
    inspirationOptional: "באַהאַפֿטן השראה־בילד (אָפּציאָנעל)",
    removeInspiration: "נעמען אַראָפּ השראה־בילד",
    uploadPhotosDevice: "אַרויפֿלאָדירן בילדער פֿון דעם מיטל",
    uploadPhotosHint: "קלייבט א פּאָר בילדער צו מאַכן זי דירעקט אין א קינעמאַטישן ווידעא־שפּיל מיט באַוועגונג, מוזיק און WebM אַראָפּלאָד.",
    usageCountNote: "דער ניצונג ווערט געציילט נאָר ווען מ'באַקומט א רעזולטאַט. די רעזולטאַטן בלייבן אויף דעם בלאַט ביז ריפרעש.",
    resultPlaceholder: "דער רעזולטאַט וועט דאָ אַרויסקומען.",
    downloadImage: "אַראָפּלאָד בילד",
    presentationsNote: "פּרעזענטאַציעס זענען דערווייל בפֿירמת אינהאַלט און סקריפט אין שמועה.",
    goToChat: "גיין צו שמועה",
    creatingNow: "שאַפֿן אקטועל…",
    kinds: {
      image: { title: "בילדער", description: "אמתע AI בילד צו אַראָפּלאָד", placeholder: "למשל: לוקסוס הינטערגרונט פֿאַר קאַווע לאָדן, וואַרעם ליכט און קאַווע אויף האָלצערנעם טיש…", button: "שאַפֿן בילד" },
      flyer: { title: "פֿליגער", description: "פּאָסטער 3:4 צו אַראָפּלאָד ווי PNG", placeholder: "למשל: פֿליגער פֿאַר קאַווע לאָדן מיט בולטן כותרת, 20% רבית און קאָנטאַקט…", button: "ציינען פֿליגער" },
      website: { title: "וועבסייטן", description: "לעבעדיקער בויער און ממשיכע עריכה", placeholder: "למשל: וועבסייט פֿאַר אַדוואָקאַטן ביורו מיט דינסט, קאָנטאַקט און וואַטסאַפּ…", button: "בויען וועבסייט" },
      game: { title: "שפּילעך", description: "לעבעדיקער שפּיל מיט פֿאַרבעסערטע גראַפֿיק", placeholder: "למשל: גיכער ספּעיס שפּיל אין ייִדיש מיט ספּייס־שיפּ, לייזערס, סקאָר און שטאַפֿלען…", button: "בויען שפּיל" },
      video: { title: "אַנימירטער ווידעא", description: "AI סצענעס, בילד־שפּיל און WebM", placeholder: "למשל: קורצער פֿילם וועגן א יונגער אַסטראָנאַט׳ס רייזע צווישן שטערן…", button: "שאַפֿן AI ווידעא" },
      music: { title: "מוזיק", description: "מעלאָדיע, אַקאָרדן און WAV אַראָפּלאָד", placeholder: "למשל: א ליד מיט טאַקע און תקווה וועגן א נייעם אָנהייב אין דער פֿריש…", button: "שרייבן ליד און מעלאָדיע" },
    },
    sizes: { square: "קוואַדראַט", landscape: "ברייט", portrait: "הויך" },

    liveView: "לעבעדיקער בליק",
    liveGame: "לעבעדיקער שפּיל",
    flyerView: "פֿליגער בליק (3:4)",
    versionOf: (current, total) => `ווערסיע ${current} פֿון ${total}`,
    desktop: "קאָמפּיוטער",
    mobile: "מאָביל",
    fullscreen: "פֿולער עקראַן",
    exitFullscreen: "אַרויסגיין פֿון פֿולער עקראַן",
    code: "קאָד",
    hideCode: "באַהאַלטן קאָד",
    copyCode: "קאָפּירן קאָד",
    copied: "קאָפּירט",
    downloadHtmlWebsite: "אַראָפּלאָד וועבסייט (HTML)",
    downloadHtmlGame: "אַראָפּלאָד שפּיל (HTML)",
    downloadFlyerPng: "אַראָפּלאָד פֿליגער ווי בילד (PNG)",
    openNewWindow: "עפֿענען אין נייעם פֿענצטער",
    improvePlaceholder: "וואָס ווילט איר ענדערן, פֿאַרבעסערן אדער צולייגן?",
    updateCreation: "דערהיינטיקן שאפונג",
    updating: "דערהיינטיק…",
    autoFixBtn: "פֿאַרבעסערן אויטאָמאַטיש",
    autoFixingBtn: "פֿאַרבעסער…",
    prevVersion: "פריערדיקע ווערסיע",
    nextVersion: "ווייטערדיקע ווערסיע",
    quickSuggestionsLabel: "גיכע פֿאַרבעסערונגען:",
    gameSuggestions: ["צולייגן מער שטאַפֿלען און שוועריקייט", "פֿאַרבעסערן גראַפֿיק און עפֿעקטן", "צולייגן קול־עפֿעקטן", "אָפּשטימען קנעפּלעך פֿאַר מאָביל"],
    websiteSuggestions: ["פֿאַרבעסערן דיזיין און פֿאַרבן", "צולייגן גלאַטע אַנימאַציעס", "אָפּשטימען קנעפּלעך פֿאַר מאָביל", "צולייגן קאָנטאַקט־פֿאָרמע און פֿעאַטורס"],
    flyerSuggestions: ["פֿאַרבעסערן גראַפֿיק און פֿאַרבן", "צולייגן בולטע פּראָמאָ־טאַג", "פֿאַרבעסערן טיפּאָגראַפֿיע", "פֿאַרברייטערן קאָנטאַקט־פּרטים"],

    plannerWaiting: "וואַרט",
    plannerWorking: "ארבעט דערווייל...",
    plannerDone: "געענדיקט ✓",
    plannerCollapse: "צוזאַמענקלאַפּן",
    plannerSummary: "געענדיקט 4/4 שריט מיט הצלחה ✓ — קליק צו זען די שריט",
    plannerStepOf: (step) => `שריט ${step} פֿון 4`,
    plannerCompletedAll: "4/4 שריט געענדיקט",
    plannerSteps: [
      { title: "שריט 1 — אפּשפּעציפֿיקאַציע און סטרוקטור", detail: "ארדנען די עקראַנס, מעניוז און ניצער־עקספּעריענץ..." },
      { title: "שריט 2 — וויזועלער דיזיין און אַנימאַציעס", detail: "אָפּשטימען פֿאַרבן, טיפּאָגראַפֿיע, קנעפּלעך און ספּעציעלע עפֿעקטן..." },
      { title: "שריט 3 — אנטוויקלען לאָגיק און אינטעראַקציעס", detail: "שרייבן דעם לעבעדיקן קאָד, תגובות און הויפּט־פֿעאַטורס..." },
      { title: "שריט 4 — קוואַליטעט־קאָנטראָל און פּאָליש", detail: "קאָנטראָלירן קאָמפּיוטער און מאָביל און צוגרייטן צו לויפן..." },
    ],

    livePreviewBtn: "לעבעדיקער בליק",
    closeLivePreviewBtn: "צומאַכן לעבעדיקער בליק",
    windowBtn: "פֿענצטער",
    copyBtn: "קאָפּירן",
    shareWhatsApp: "שטעלן אין WhatsApp",
    openInEmail: "עפֿענען אין מייל",
    myListTitle: "מיין ליסטע",
    completedOfList: (done, total) => `${done} פֿון ${total} געענדיקט`,
    shareListWhatsApp: "שטעלן די ליסטע אין WhatsApp",

    generatingAiScenes: (loaded, total) => `שאַפֿן AI בילדער פֿאַר סצענעס (${loaded}/${total})`,
    exportingWebm: (pct) => `עקספּאָרטירן WebM ווידעא… ${pct}%`,
    keepWindowOpen: "מאַכט נישט צו דעם פֿענצטער ביז סוף רענדער",
    sceneOf: (current, total) => `סצענע ${current} פֿון ${total}`,
    videoFeaturesNote: "Ken Burns באַוועגונג, 0.85x דיקטאַציע און WebM עקספּאָרט",
    playBtn: "שפּילן",
    pauseBtn: "פּאַוז",
    downloadWebm: "אַראָפּלאָד ווידעא (WebM)",
    digitalMelody: "דיגיטאַלער מעלאָדיע און טאַקע",
    playMusic: "שפּילן מעלאָדיע",
    stopMusic: "אָפּשטעל",
    downloadWav: "אַראָפּלאָד אַודיאָ (WAV)",
    lyricsAndChords: "לידער און אַקאָרדן",
  },

  ar: {
    newChat: "محادثة جديدة",
    homeTitle: "SUPER AI - بيتك للإبداع والتحدث",
    chatCubes: "محادثة",
    chatCubesDesc: "שיחות חכמות בעברית עם היסטוריה, סטודיו ו-20 הודעות חינמיות",
    studioCubes: "استوديو ويب",
    studioCubesDesc: "עיצוב ובניית אתרים ואפליקציות חיים במצב בונה-על",
    imageCubes: "יצירת תמונות",
    imageCubesDesc: "יצירת תמונות ואיורים בהנחיה קצרה",
    quickCubes: "פעולות מהירות",
    quickCubesDesc: "גישה מהירה לכלים הנפוצים ביותר",
    createStudio: "استודיו الإبداع",
    accountAndPlan: "الحساب والخطة",
    chatHistory: "سجل المحادثات",
    noChatsYet: "لا توجد محادثات بعد",
    signOut: "تسجيل الخروج",
    adminBadge: "مدير النظام 👑",
    adminFullAccess: "مدير النظام 👑 · وصول غير محدود",
    deleteChat: "حذف المحادثة",
    menu: "القائمة",
    historyAndMenu: "السجل والقائمة",
    languageLabel: "اللغة",

    welcomeBadge: "مساعدك الذكي بأي لغة",
    welcomeHeadline: "أنا هنا لمساعدتك في كل شيء — بمَ نبدأ؟",
    welcomeSubtitle: "كتابة، برمجة، بناء مواقع وألعاب حية، صور، فيديو وأفكار. فقط اكتب ما تحتاجه.",
    examples: [
      { title: "تحليل صورة أو منتج أو سيارة", description: "مستندات، فواتير، أعطال وباركود", prompt: "سأرفق صورة أو مستنداً. حلل ما يظهر فيه واستخرج التفاصيل المهمة." },
      { title: "كتابة وصياغة احترافية", description: "رسائل بريد إلكتروني ومحتوى وبرمجة", prompt: "اكتب لي بريداً إلكترونياً قصيراً واحترافياً لعميل طلب تأجيل اجتماعنا." },
      { title: "تنظيم اليوم والمهام والتسوق", description: "قائمة مهام تفاعلية قابلة للمشاركة", prompt: "أنشئ لي قائمة مهام وتسوق منظمة ليوم مزدحم." },
      { title: "غرفة الخبراء للقرارات", description: "رؤية عملية وحذرة ومالية", prompt: "أتردد بين عرضي عمل. اعرض ثلاث وجهات نظر مختصرة: عملية، حذرة، ومالية." },
    ],

    fastMode: "إجابة سريعة",
    builderMode: "وضع الباني الفائق (Super Builder)",
    builderHint: "بناء مواقع وتطبيقات وألعاب حية متكاملة",
    placeholderDefault: "اسأل، اكتب، أو أرفق أي ملف…",
    placeholderBuilder: "صف الموقع أو التطبيق أو اللعبة التي تريد بناءها…",
    placeholderDisabled: "سجّل للمتابعة",
    attachTip: "صورة، PDF أو نص",
    attachTitle: "كاميرا أو رفع ملف",
    voiceTitle: "إملاء صوتي",
    enhancePrompt: "تحسين الطلب",
    enhancingPrompt: "جارٍ التحسين…",
    send: "إرسال",
    stop: "إيقاف",
    removeFile: "إزالة الملف",

    newChatTitle: "محادثة جديدة",
    aiDisclaimer: "قد يخطئ SUPER AI. يُنصح بالتحقق من المعلومات المهمة.",
    thinking: "يفكر…",
    generatingImage: "🎨 جارٍ إنشاء صورة حقيقية...",
    guestBannerPrefix: "وضع التجربة: لا يتم حفظ المحادثة. تبقّت ",
    guestBannerMiddle: " من ",
    guestBannerOf: "",
    guestBannerSuffix: " رسائل.",
    guestFinishedText: "انتهت رسائل التجربة. أنشئ حساباً مجانياً للمتابعة وحفظ محادثاتك.",
    createAccountBtn: "إنشاء حساب",
    signInRegisterBtn: "تسجيل الدخول / الاشتراك",

    welcomeBack: "مرحباً بعودتك",
    createAccountTitle: "إنشاء حساب",
    resetPasswordTitle: "إعادة تعيين كلمة المرور",
    tryWithoutSignup: "تجربة بدون تسجيل",
    instantChatSub: "دخول فوري للدردشة · بدون بيانات",
    orWithAccount: "أو عبر حساب",
    continueGoogle: "المتابعة مع Google",
    continueLovable: "المتابعة مع Lovable",
    orEmail: "أو بالبريد الإلكتروني",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    signIn: "تسجيل الدخول",
    signUp: "إنشاء حساب",
    sendResetLink: "إرسال رابط التعيين",
    waitMoment: "لحظة…",
    forgotPassword: "هل نسيت كلمة المرور؟",
    backToSignIn: "العودة لتسجيل الدخول",
    noAccountSignUp: "ليس لديك حساب؟ اشترك",
    alreadyRegistered: "مسجل بالفعل؟ سجل الدخول",
    verifyEmailSent: "أرسلنا بريداً للتأكيد. اضغط على الرابط لتسجيل الدخول.",

    myAccount: "حسابي",
    displayName: "اسم العرض",
    saveName: "حفظ الاسم",
    saving: "جارٍ الحفظ…",
    currentPlan: "الخطة الحالية",
    freePlan: "الخطة المجانية",
    leavePurchaseDetails: "طلب الترقية",
    upgradeTitle: "واصل الإبداع بلا حدود",
    upgradeSubtitle: "اختر الخطة واترك بياناتك. لا يتم خصم أي مبلغ في هذا النموذج.",
    upgradeAdminNote: "مدير النظام 👑 — لديك وصول غير محدود.",
    detailsSaved: "تم حفظ البيانات",
    backToChat: "العودة للدردشة",
    leaveDetailsFor: "طلب خطة",
    fullName: "الاسم الكامل",
    phone: "الهاتف",
    sending: "جارٍ الإرسال…",

    studioHeadingPrefix: "استوديو ",
    studioHeadingAccent: "الإبداع الكامل",
    studioSubtitle: "أنشئ وعدّل مباشرة وحمّل نتائج حقيقية — صور، منشورات، مواقع، ألعاب، فيديو وموسيقى.",
    adminUnlimited: "مدير 👑 · غير محدود",
    remainingUses: (left, total) => `تبقّى ${left} من أصل ${total} استخدامات اليوم`,
    whatToCreate: "ماذا سنبدع؟",
    inspirationOptional: "إرفاق صورة إلهام (اختياري)",
    removeInspiration: "إزالة صورة الإلهام",
    uploadPhotosDevice: "رفع صور من الجهاز",
    uploadPhotosHint: "اختر عدة صور لتحويلها فوراً إلى فيديو عرض شرائح سينمائي مع موسيقى وتنزيل WebM.",
    usageCountNote: "يتم احتساب الاستخدام عند نجاح الإنشاء فقط.",
    resultPlaceholder: "ستظهر النتيجة هنا.",
    downloadImage: "تنزيل الصورة",
    presentationsNote: "العروض التقديمية متاحة كنص وسيناريو في الدردشة.",
    goToChat: "الذهاب للدردشة",
    creatingNow: "جارٍ الإنشاء…",
    kinds: {
      image: { title: "صور", description: "صورة AI حقيقية للتنزيل", placeholder: "مثال: خلفية فاخرة لمقهى بإضاءة دافئة وطاولة خشبية…", button: "إنشاء صورة" },
      flyer: { title: "منشورات", description: "ملصق 3:4 للتنزيل كصورة PNG", placeholder: "مثال: منشور ترويجي لمقهى بخصم 20% ومعلومات التواصل…", button: "تصميم منشور" },
      website: { title: "مواقع", description: "بناء حي وتعديل مستمر", placeholder: "مثال: موقع لمكتب محاماة مع الخدمات ونموذج تواصل…", button: "بناء موقع" },
      game: { title: "ألعاب", description: "لعبة حية برسوميات مطورة", placeholder: "مثال: لعبة فضاء سريعة بالليزر والنقاط والمراحل والمؤثرات الصوتية…", button: "بناء لعبة" },
      video: { title: "فيديو متحرك", description: "مشاهد AI وعرض صور وWebM", placeholder: "مثال: فيديو قصير عن رحلة رائدة فضاء بين النجوم…", button: "إنشاء فيديو AI" },
      music: { title: "موسيقى", description: "لحن وكوردات وتنزيل WAV", placeholder: "مثال: أغنية إيقاعية متفائلة عن بداية صباح جديد…", button: "تأليف كلمات ولحن" },
    },
    sizes: { square: "مربع", landscape: "أفقي", portrait: "عمودي" },

    liveView: "معاينة حية",
    liveGame: "لعبة حية",
    flyerView: "معاينة المنشور (3:4)",
    versionOf: (current, total) => `الإصدار ${current} من ${total}`,
    desktop: "حاسوب",
    mobile: "جوال",
    fullscreen: "ملء الشاشة",
    exitFullscreen: "خروج من ملء الشاشة",
    code: "الكود",
    hideCode: "إخفاء الكود",
    copyCode: "نسخ الكود",
    copied: "تم النسخ",
    downloadHtmlWebsite: "تنزيل الموقع (HTML)",
    downloadHtmlGame: "تنزيل اللعبة (HTML)",
    downloadFlyerPng: "تنزيل المنشور كصورة (PNG)",
    openNewWindow: "فتح في نافذة جديدة",
    improvePlaceholder: "ما الذي تود تغييره أو إصلاحه أو إضافته؟",
    updateCreation: "تحديث الإبداع",
    updating: "جارٍ التحديث…",
    autoFixBtn: "إصلاح وتحسين تلقائي",
    autoFixingBtn: "جارٍ التحسين…",
    prevVersion: "الإصدار السابق",
    nextVersion: "الإصدار التالي",
    quickSuggestionsLabel: "اقتراحات تحسين سريعة:",
    gameSuggestions: ["أضف مراحل وصعوبة أكثر", "طوّر الرسوميات والمؤثرات", "أضف مؤثرات صوتية", "تكييف الأزرار للجوال"],
    websiteSuggestions: ["طوّر التصميم والألوان", "أضف حركات سلسة", "تكييف الأزرار للجوال", "أضف نموذج تواصل ومزايا"],
    flyerSuggestions: ["طوّر الرسوميات والألوان", "أضف شارة عرض بارزة", "حسّن الخطوط والتنسيق", "أبرز بيانات التواصل"],

    plannerWaiting: "قيد الانتظار",
    plannerWorking: "يعمل على ذلك الآن...",
    plannerDone: "مكتمل ✓",
    plannerCollapse: "طي",
    plannerSummary: "تم إكمال 4/4 مراحل عمل بنجاح ✓ — اضغط لعرض المراحل",
    plannerStepOf: (step) => `المرحلة ${step} من 4`,
    plannerCompletedAll: "اكتملت 4/4 مراحل",
    plannerSteps: [
      { title: "المرحلة 1 — التخطيط وبنية الصفحة", detail: "تنظيم الشاشات والقوائم وتجربة المستخدم..." },
      { title: "المرحلة 2 — التصميم البصري والحركات", detail: "ضبط الألوان والخطوط والأزرار والمؤثرات..." },
      { title: "المرحلة 3 — تطوير المنطق والتفاعل", detail: "كتابة الكود الحي والاستجابات والمزايا الأساسية..." },
      { title: "المرحلة 4 — فحص الجودة واللمسات الأخيرة", detail: "التحقق من العرض على الحاسوب والجوال وتجهيز التشغيل..." },
    ],

    livePreviewBtn: "معاينة حية",
    closeLivePreviewBtn: "إغلاق المعاينة",
    windowBtn: "نافذة",
    copyBtn: "نسخ",
    shareWhatsApp: "مشاركة عبر واتساب",
    openInEmail: "فتح في البريد",
    myListTitle: "قائمتي",
    completedOfList: (done, total) => `${done} من ${total} مكتمل`,
    shareListWhatsApp: "مشاركة القائمة عبر واتساب",

    generatingAiScenes: (loaded, total) => `جارٍ إنشاء صور AI للمشاهد (${loaded}/${total})`,
    exportingWebm: (pct) => `جارٍ تصدير فيديو WebM… ${pct}%`,
    keepWindowOpen: "يرجى عدم إغلاق النافذة حتى اكتمال التصدير",
    sceneOf: (current, total) => `المشهد ${current} من ${total}`,
    videoFeaturesNote: "حركة Ken Burns، تعليق صوتي 0.85x وتصدير WebM",
    playBtn: "تشغيل",
    pauseBtn: "إيقاف مؤقت",
    downloadWebm: "تنزيل الفيديو (WebM)",
    digitalMelody: "لحن وإيقاع رقمي",
    playMusic: "تشغيل اللحن",
    stopMusic: "إيقاف",
    downloadWav: "تنزيل الصوت (WAV)",
    lyricsAndChords: "الكلمات والكوردات",
  },


};

type LanguageContextValue = {
  lang: AppLang;
  dir: "rtl" | "ltr";
  setLang: (next: AppLang) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "he",
  dir: "rtl",
  setLang: () => {},
  t: DICTIONARY.he,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLang>(() => {
    if (typeof window === "undefined") return "he";
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (isAppLang(saved)) return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return "he";
  });

  const dir = languageDirection(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang, dir]);

  const setLang = (next: AppLang) => {
    setLangState(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang, t: DICTIONARY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
