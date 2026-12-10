import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type AppLang = "he" | "en" | "ru" | "ar" | "fr" | "es";

export const LANGUAGES: Array<{ code: AppLang; label: string; dir: "rtl" | "ltr" }> = [
  { code: "he", label: "עברית", dir: "rtl" },
  { code: "en", label: "English", dir: "ltr" },
  { code: "ru", label: "Русский", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "es", label: "Español", dir: "ltr" },
];

export const LANG_STORAGE_KEY = "super_ai_lang";

export function isAppLang(value: string | null | undefined): value is AppLang {
  return value === "he" || value === "en" || value === "ru" || value === "ar" || value === "fr" || value === "es";
}

export function languageDirection(lang: AppLang): "rtl" | "ltr" {
  return lang === "he" || lang === "ar" ? "rtl" : "ltr";
}

export function languageName(lang: AppLang): string {
  return LANGUAGES.find((item) => item.code === lang)?.label ?? "עברית";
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

  ru: {
    newChat: "Новый чат",
    createStudio: "Студия творчества",
    accountAndPlan: "Аккаунт и тариф",
    chatHistory: "История чатов",
    noChatsYet: "Пока нет диалогов",
    signOut: "Выйти",
    adminBadge: "Администратор 👑",
    adminFullAccess: "Администратор 👑 · Безлимитный доступ",
    deleteChat: "Удалить чат",
    menu: "Меню",
    historyAndMenu: "История и меню",
    languageLabel: "Язык",

    welcomeBadge: "Ваш умный AI-помощник на любом языке",
    welcomeHeadline: "Я здесь, чтобы помочь во всём — с чего начнём?",
    welcomeSubtitle: "Тексты, код, создание сайтов и игр, изображения, видео и идеи. Просто напишите, что вам нужно.",
    examples: [
      { title: "Анализ фото, товара или авто", description: "Документы, чеки, поломки и штрихкоды", prompt: "Я прикреплю фото или документ. Проанализируй детали и объясни, что стоит сделать." },
      { title: "Профессиональные тексты", description: "Письма, статьи, контент и код", prompt: "Напиши короткое профессиональное письмо клиенту, который попросил перенести встречу." },
      { title: "План дня, задачи и покупки", description: "Удобный чек-лист с отметками", prompt: "Составь аккуратный чек-лист дел и покупок на насыщенный день." },
      { title: "Совет экспертов", description: "Практичный, осторожный и финансовый взгляд", prompt: "Я выбираю между двумя предложениями о работе. Дай 3 взгляда: практичный, осторожный и финансовый." },
    ],

    fastMode: "Быстрый ответ",
    builderMode: "Режим Супер-Билдер (Super Builder)",
    builderHint: "Полноценные сайты, приложения и живые игры",
    placeholderDefault: "Спрашивайте, пишите или прикрепляйте файлы…",
    placeholderBuilder: "Опишите сайт, приложение или игру для создания в Super Builder…",
    placeholderDisabled: "Зарегистрируйтесь, чтобы продолжить",
    attachTip: "Фото, PDF или текст",
    attachTitle: "Камера или загрузка файла",
    voiceTitle: "Голосовой ввод",
    enhancePrompt: "Улучшить запрос",
    enhancingPrompt: "Улучшаю…",
    send: "Отправить",
    stop: "Стоп",
    removeFile: "Удалить файл",

    newChatTitle: "Новый чат",
    aiDisclaimer: "SUPER AI может ошибаться. Проверяйте важную информацию.",
    thinking: "Думаю…",
    generatingImage: "🎨 Создаю настоящее AI-изображение...",
    guestBannerPrefix: "Гостевой режим: переписка не сохраняется. Осталось ",
    guestBannerMiddle: " из ",
    guestBannerOf: "",
    guestBannerSuffix: " сообщений.",
    guestFinishedText: "Пробный лимит исчерпан. Создайте бесплатный аккаунт для продолжения.",
    createAccountBtn: "Создать аккаунт",
    signInRegisterBtn: "Вход / Регистрация",

    welcomeBack: "С возвращением",
    createAccountTitle: "Создать аккаунт",
    resetPasswordTitle: "Сброс пароля",
    tryWithoutSignup: "Попробовать без регистрации",
    instantChatSub: "Мгновенный вход в чат · Без пароля",
    orWithAccount: "или через аккаунт",
    continueGoogle: "Войти через Google",
    continueLovable: "Войти через Lovable",
    orEmail: "или по email",
    email: "Email",
    password: "Пароль",
    signIn: "Войти",
    signUp: "Регистрация",
    sendResetLink: "Отправить ссылку",
    waitMoment: "Секунду…",
    forgotPassword: "Забыли пароль?",
    backToSignIn: "Вернуться ко входу",
    noAccountSignUp: "Нет аккаунта? Зарегистрироваться",
    alreadyRegistered: "Уже есть аккаунт? Войти",
    verifyEmailSent: "Мы отправили письмо для подтверждения. Перейдите по ссылке внутри.",

    myAccount: "Мой аккаунт",
    displayName: "Имя",
    saveName: "Сохранить имя",
    saving: "Сохранение…",
    currentPlan: "Текущий тариф",
    freePlan: "Бесплатный тариф",
    leavePurchaseDetails: "Оставить заявку",
    upgradeTitle: "Творите без ограничений",
    upgradeSubtitle: "Выберите тариф и оставьте контакты. Оплата в этой форме не списывается.",
    upgradeAdminNote: "Администратор 👑 — У вас безлимитный доступ.",
    detailsSaved: "Данные сохранены",
    backToChat: "Вернуться в чат",
    leaveDetailsFor: "Заявка на тариф",
    fullName: "Полное имя",
    phone: "Телефон",
    sending: "Отправка…",

    studioHeadingPrefix: "Полная ",
    studioHeadingAccent: "Студия творчества",
    studioSubtitle: "Создавайте, редактируйте в реальном времени и скачивайте — фото, флаеры, сайты, игры, видео и музыку.",
    adminUnlimited: "Админ 👑 · Без лимита",
    remainingUses: (left, total) => `Осталось ${left} из ${total} генераций сегодня`,
    whatToCreate: "Что создадим?",
    inspirationOptional: "Прикрепить фото-референс (по желанию)",
    removeInspiration: "Убрать референс",
    uploadPhotosDevice: "Загрузить фото с устройства",
    uploadPhotosHint: "Выберите несколько фото, чтобы сделать видео-слайдшоу с музыкой и экспортом в WebM.",
    usageCountNote: "Лимит списывается только при успешном результате.",
    resultPlaceholder: "Результат появится здесь.",
    downloadImage: "Скачать изображение",
    presentationsNote: "Презентации доступны как структура и текст в чате.",
    goToChat: "Перейти в чат",
    creatingNow: "Создаю…",
    kinds: {
      image: { title: "Изображения", description: "AI-картинка для скачивания", placeholder: "Напр.: Уютная кофейня, тёплый свет на деревянном столе…", button: "Создать фото" },
      flyer: { title: "Флаеры", description: "Постер 3:4 (PNG)", placeholder: "Напр.: Рекламный флаер кофейни со скидкой 20% и контактами…", button: "Создать флаер" },
      website: { title: "Сайты", description: "Живой конструктор и правки", placeholder: "Напр.: Сайт юридической фирмы с услугами и формой связи…", button: "Создать сайт" },
      game: { title: "Игры", description: "Игра с улучшенной графикой", placeholder: "Напр.: Космический шутер с лазерами, счётом, уровнями и звуком…", button: "Создать игру" },
      video: { title: "Анимация / Видео", description: "AI-сцены, слайд-шоу и WebM", placeholder: "Напр.: Короткий фильм о путешествии среди звёзд…", button: "Создать AI-видео" },
      music: { title: "Музыка", description: "Мелодия, аккорды и WAV", placeholder: "Напр.: Бодрая вдохновляющая песня о новом утре…", button: "Создать музыку" },
    },
    sizes: { square: "Квадрат", landscape: "Альбомная", portrait: "Портрет" },

    liveView: "Предпросмотр",
    liveGame: "Живая игра",
    flyerView: "Флаер (3:4)",
    versionOf: (current, total) => `Версия ${current} из ${total}`,
    desktop: "ПК",
    mobile: "Моб.",
    fullscreen: "На весь экран",
    exitFullscreen: "Свернуть",
    code: "Код",
    hideCode: "Скрыть код",
    copyCode: "Копировать код",
    copied: "Скопировано",
    downloadHtmlWebsite: "Скачать сайт (HTML)",
    downloadHtmlGame: "Скачать игру (HTML)",
    downloadFlyerPng: "Скачать флаер (PNG)",
    openNewWindow: "Открыть в новом окне",
    improvePlaceholder: "Что изменить, исправить или добавить?",
    updateCreation: "Обновить",
    updating: "Обновляю…",
    autoFixBtn: "Авто-исправление и улучшение",
    autoFixingBtn: "Улучшаю…",
    prevVersion: "Пред. версия",
    nextVersion: "След. версия",
    quickSuggestionsLabel: "Быстрые улучшения:",
    gameSuggestions: ["Добавить уровни и сложность", "Улучшить графику и эффекты", "Добавить звуковые эффекты", "Адаптировать кнопки под мобильный"],
    websiteSuggestions: ["Улучшить дизайн и цвета", "Добавить плавные анимации", "Адаптировать кнопки под мобильный", "Добавить форму связи и функции"],
    flyerSuggestions: ["Улучшить графику и цвета", "Добавить яркий бейдж акции", "Улучшить шрифты и композицию", "Выделить контакты"],

    plannerWaiting: "Ожидает",
    plannerWorking: "В работе...",
    plannerDone: "Готово ✓",
    plannerCollapse: "Свернуть",
    plannerSummary: "Выполнено 4/4 этапов работы ✓ — Нажмите для просмотра",
    plannerStepOf: (step) => `Этап ${step} из 4`,
    plannerCompletedAll: "4/4 этапов выполнено",
    plannerSteps: [
      { title: "Этап 1 — Архитектура и структура", detail: "Организую экраны, меню и удобство интерфейса..." },
      { title: "Этап 2 — Визуальный дизайн и анимации", detail: "Подбираю цвета, типографику, кнопки и эффекты..." },
      { title: "Этап 3 — Логика и интерактив", detail: "Пишу живой код, реакции и ключевые функции..." },
      { title: "Этап 4 — Проверка качества и полировка", detail: "Проверяю ПК и мобильную версию и готовлю запуск..." },
    ],

    livePreviewBtn: "Предпросмотр",
    closeLivePreviewBtn: "Закрыть",
    windowBtn: "Окно",
    copyBtn: "Копировать",
    shareWhatsApp: "Поделиться в WhatsApp",
    openInEmail: "Открыть в почте",
    myListTitle: "Мой список",
    completedOfList: (done, total) => `${done} из ${total} выполнено`,
    shareListWhatsApp: "Отправить список в WhatsApp",

    generatingAiScenes: (loaded, total) => `Создаю AI-кадры для сцен (${loaded}/${total})`,
    exportingWebm: (pct) => `Экспорт видео WebM… ${pct}%`,
    keepWindowOpen: "Не закрывайте окно до окончания рендера",
    sceneOf: (current, total) => `Сцена ${current} из ${total}`,
    videoFeaturesNote: "Эффект Ken Burns, озвучка 0.85x и экспорт WebM",
    playBtn: "Играть",
    pauseBtn: "Пауза",
    downloadWebm: "Скачать видео (WebM)",
    digitalMelody: "Цифровая мелодия и ритм",
    playMusic: "Воспроизвести",
    stopMusic: "Стоп",
    downloadWav: "Скачать аудио (WAV)",
    lyricsAndChords: "Текст и аккорды",
  },

  ar: {
    newChat: "محادثة جديدة",
    createStudio: "استوديو الإبداع",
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

  fr: {
    newChat: "Nouvelle discussion",
    createStudio: "Studio de création",
    accountAndPlan: "Compte & Offre",
    chatHistory: "Historique",
    noChatsYet: "Aucune discussion",
    signOut: "Déconnexion",
    adminBadge: "Admin 👑",
    adminFullAccess: "Admin 👑 · Accès illimité",
    deleteChat: "Supprimer",
    menu: "Menu",
    historyAndMenu: "Historique et menu",
    languageLabel: "Langue",

    welcomeBadge: "Votre assistant IA intelligent, dans toutes les langues",
    welcomeHeadline: "Je suis là pour tout — par quoi commençons-nous ?",
    welcomeSubtitle: "Rédaction, code, sites web & jeux en direct, images, vidéo et idées. Écrivez simplement votre besoin.",
    examples: [
      { title: "Analyser une image ou un document", description: "Factures, pannes, produits et codes-barres", prompt: "Je vais joindre une image ou un document. Analyse le contenu et explique quoi faire." },
      { title: "Rédaction professionnelle", description: "E-mails, lettres, contenu et code", prompt: "Rédige un e-mail court et professionnel à un client qui souhaite reporter notre réunion." },
      { title: "Organiser sa journée ou ses courses", description: "Check-list interactive à partager", prompt: "Crée-moi une check-list claire de tâches et courses pour une journée chargée." },
      { title: "Salle des experts", description: "Points de vue pratique, prudent et financier", prompt: "J'hésite entre deux offres d'emploi. Donne trois avis courts : pratique, prudent et financier." },
    ],

    fastMode: "Réponse rapide",
    builderMode: "Mode Super Builder",
    builderHint: "Sites web, applications et jeux interactifs complets",
    placeholderDefault: "Posez une question, écrivez ou joignez un fichier…",
    placeholderBuilder: "Décrivez le site, l'application ou le jeu à construire…",
    placeholderDisabled: "Inscrivez-vous pour continuer",
    attachTip: "Image, PDF ou texte",
    attachTitle: "Caméra ou fichier",
    voiceTitle: "Dictée vocale",
    enhancePrompt: "Améliorer la demande",
    enhancingPrompt: "Amélioration…",
    send: "Envoyer",
    stop: "Arrêter",
    removeFile: "Retirer le fichier",

    newChatTitle: "Nouvelle discussion",
    aiDisclaimer: "SUPER AI peut faire des erreurs. Vérifiez les informations importantes.",
    thinking: "Réflexion…",
    generatingImage: "🎨 Génération de l'image IA...",
    guestBannerPrefix: "Mode invité : discussions non sauvegardées. ",
    guestBannerMiddle: " sur ",
    guestBannerOf: "",
    guestBannerSuffix: " messages restants.",
    guestFinishedText: "Limite d'essai atteinte. Créez un compte gratuit pour continuer.",
    createAccountBtn: "Créer un compte",
    signInRegisterBtn: "Connexion / Inscription",

    welcomeBack: "Bon retour",
    createAccountTitle: "Créer un compte",
    resetPasswordTitle: "Réinitialiser le mot de passe",
    tryWithoutSignup: "Essayer sans inscription",
    instantChatSub: "Accès immédiat · Sans mot de passe",
    orWithAccount: "ou avec un compte",
    continueGoogle: "Continuer avec Google",
    continueLovable: "Continuer avec Lovable",
    orEmail: "ou par e-mail",
    email: "E-mail",
    password: "Mot de passe",
    signIn: "Se connecter",
    signUp: "S'inscrire",
    sendResetLink: "Envoyer le lien",
    waitMoment: "Un instant…",
    forgotPassword: "Mot de passe oublié ?",
    backToSignIn: "Retour à la connexion",
    noAccountSignUp: "Pas de compte ? S'inscrire",
    alreadyRegistered: "Déjà inscrit ? Se connecter",
    verifyEmailSent: "Un e-mail de confirmation a été envoyé.",

    myAccount: "Mon compte",
    displayName: "Nom affiché",
    saveName: "Enregistrer",
    saving: "Enregistrement…",
    currentPlan: "Offre actuelle",
    freePlan: "Offre gratuite",
    leavePurchaseDetails: "Demander une mise à niveau",
    upgradeTitle: "Créez sans limites",
    upgradeSubtitle: "Choisissez une offre et laissez vos coordonnées. Aucun paiement requis ici.",
    upgradeAdminNote: "Admin 👑 — Accès illimité activé.",
    detailsSaved: "Coordonnées enregistrées",
    backToChat: "Retour au chat",
    leaveDetailsFor: "Demande pour",
    fullName: "Nom complet",
    phone: "Téléphone",
    sending: "Envoi…",

    studioHeadingPrefix: "Studio de ",
    studioHeadingAccent: "Création complet",
    studioSubtitle: "Créez, modifiez en direct et téléchargez — images, flyers, sites, jeux, vidéo et musique.",
    adminUnlimited: "Admin 👑 · Illimité",
    remainingUses: (left, total) => `${left} sur ${total} créations restantes aujourd'hui`,
    whatToCreate: "Que créons-nous ?",
    inspirationOptional: "Joindre une image d'inspiration (optionnel)",
    removeInspiration: "Retirer l'image",
    uploadPhotosDevice: "Importer des photos",
    uploadPhotosHint: "Sélectionnez plusieurs photos pour créer un diaporama vidéo WebM avec musique.",
    usageCountNote: "Compté uniquement en cas de succès.",
    resultPlaceholder: "Votre création apparaîtra ici.",
    downloadImage: "Télécharger l'image",
    presentationsNote: "Les présentations sont disponibles sous forme de script dans le chat.",
    goToChat: "Aller au chat",
    creatingNow: "Création…",
    kinds: {
      image: { title: "Images", description: "Image IA téléchargeable", placeholder: "Ex : Arrière-plan luxueux pour un café, lumière chaude…", button: "Créer l'image" },
      flyer: { title: "Flyers", description: "Affiche 3:4 en PNG", placeholder: "Ex : Flyer promo café avec titre fort, -20% et contacts…", button: "Créer le flyer" },
      website: { title: "Sites web", description: "Éditeur en direct & versions", placeholder: "Ex : Site pour cabinet d'avocats avec services et contact…", button: "Créer le site" },
      game: { title: "Jeux", description: "Jeu jouable haute qualité", placeholder: "Ex : Jeu spatial rapide avec lasers, score, niveaux et sons…", button: "Créer le jeu" },
      video: { title: "Vidéo animée", description: "Scènes IA, diaporama & WebM", placeholder: "Ex : Court film sur une astronaute explorant les étoiles…", button: "Créer la vidéo IA" },
      music: { title: "Musique", description: "Mélodie, accords & WAV", placeholder: "Ex : Chanson entraînante et optimiste sur un nouveau matin…", button: "Composer" },
    },
    sizes: { square: "Carré", landscape: "Paysage", portrait: "Portrait" },

    liveView: "Aperçu en direct",
    liveGame: "Jeu en direct",
    flyerView: "Aperçu Flyer (3:4)",
    versionOf: (current, total) => `Version ${current} sur ${total}`,
    desktop: "Ordinateur",
    mobile: "Mobile",
    fullscreen: "Plein écran",
    exitFullscreen: "Quitter le plein écran",
    code: "Code",
    hideCode: "Masquer le code",
    copyCode: "Copier le code",
    copied: "Copié",
    downloadHtmlWebsite: "Télécharger le site (HTML)",
    downloadHtmlGame: "Télécharger le jeu (HTML)",
    downloadFlyerPng: "Télécharger le flyer (PNG)",
    openNewWindow: "Ouvrir dans une fenêtre",
    improvePlaceholder: "Que voulez-vous modifier, corriger ou ajouter ?",
    updateCreation: "Mettre à jour",
    updating: "Mise à jour…",
    autoFixBtn: "Corriger et améliorer",
    autoFixingBtn: "Amélioration…",
    prevVersion: "Version précédente",
    nextVersion: "Version suivante",
    quickSuggestionsLabel: "Suggestions rapides :",
    gameSuggestions: ["Ajouter des niveaux et difficulté", "Améliorer graphismes et effets", "Ajouter des effets sonores", "Adapter les contrôles mobile"],
    websiteSuggestions: ["Améliorer design et couleurs", "Ajouter animations fluides", "Adapter les boutons mobile", "Ajouter formulaire de contact"],
    flyerSuggestions: ["Améliorer graphismes et couleurs", "Ajouter badge promo visible", "Améliorer la typographie", "Mettre en avant le contact"],

    plannerWaiting: "En attente",
    plannerWorking: "En cours...",
    plannerDone: "Terminé ✓",
    plannerCollapse: "Réduire",
    plannerSummary: "4/4 étapes terminées avec succès ✓ — Cliquer pour voir",
    plannerStepOf: (step) => `Étape ${step} sur 4`,
    plannerCompletedAll: "4/4 étapes terminées",
    plannerSteps: [
      { title: "Étape 1 — Architecture et structure", detail: "Organisation des écrans, menus et expérience utilisateur..." },
      { title: "Étape 2 — Design visuel et animations", detail: "Couleurs, typographie, boutons et effets spéciaux..." },
      { title: "Étape 3 — Logique et interactions", detail: "Écriture du code interactif et fonctionnalités clés..." },
      { title: "Étape 4 — Contrôle qualité et finition", detail: "Vérification ordinateur/mobile et préparation finale..." },
    ],

    livePreviewBtn: "Aperçu en direct",
    closeLivePreviewBtn: "Fermer",
    windowBtn: "Fenêtre",
    copyBtn: "Copier",
    shareWhatsApp: "Partager sur WhatsApp",
    openInEmail: "Ouvrir par e-mail",
    myListTitle: "Ma liste",
    completedOfList: (done, total) => `${done} sur ${total} terminés`,
    shareListWhatsApp: "Partager sur WhatsApp",

    generatingAiScenes: (loaded, total) => `Génération des scènes IA (${loaded}/${total})`,
    exportingWebm: (pct) => `Export vidéo WebM… ${pct}%`,
    keepWindowOpen: "Ne fermez pas la fenêtre pendant le rendu",
    sceneOf: (current, total) => `Scène ${current} sur ${total}`,
    videoFeaturesNote: "Effet Ken Burns, voix 0.85x & export WebM",
    playBtn: "Lire",
    pauseBtn: "Pause",
    downloadWebm: "Télécharger vidéo (WebM)",
    digitalMelody: "Mélodie et rythme numériques",
    playMusic: "Jouer",
    stopMusic: "Arrêter",
    downloadWav: "Télécharger audio (WAV)",
    lyricsAndChords: "Paroles et accords",
  },

  es: {
    newChat: "Nuevo chat",
    createStudio: "Estudio de creación",
    accountAndPlan: "Cuenta y plan",
    chatHistory: "Historial",
    noChatsYet: "Sin conversaciones aún",
    signOut: "Cerrar sesión",
    adminBadge: "Admin 👑",
    adminFullAccess: "Admin 👑 · Acceso ilimitado",
    deleteChat: "Eliminar chat",
    menu: "Menú",
    historyAndMenu: "Historial y menú",
    languageLabel: "Idioma",

    welcomeBadge: "Tu asistente de IA inteligente, en cualquier idioma",
    welcomeHeadline: "Estoy aquí para ayudarte en todo — ¿por dónde empezamos?",
    welcomeSubtitle: "Redacción, código, creación de sitios y juegos en vivo, imágenes, video e ideas. Solo escribe lo que necesitas.",
    examples: [
      { title: "Analizar imagen, producto o auto", description: "Documentos, facturas, fallas y códigos", prompt: "Adjuntaré una imagen o documento. Analiza su contenido y explica qué conviene hacer." },
      { title: "Redacción profesional", description: "Correos, cartas, contenido y código", prompt: "Escribe un correo corto y profesional a un cliente que pidió reprogramar nuestra reunión." },
      { title: "Organizar el día o las compras", description: "Checklist interactivo para compartir", prompt: "Créame una lista ordenada de tareas y compras para un día ocupado." },
      { title: "Sala de expertos", description: "Mirada práctica, prudente y financiera", prompt: "Dudo entre dos ofertas de trabajo. Dame tres vistas breves: práctica, prudente y financiera." },
    ],

    fastMode: "Respuesta rápida",
    builderMode: "Modo Super Builder",
    builderHint: "Sitios web, apps y juegos completos en vivo",
    placeholderDefault: "Pregunta, escribe o adjunta lo que quieras…",
    placeholderBuilder: "Describe el sitio web, app o juego que quieres construir…",
    placeholderDisabled: "Regístrate para continuar",
    attachTip: "Imagen, PDF o texto",
    attachTitle: "Cámara o subir archivo",
    voiceTitle: "Dictado por voz",
    enhancePrompt: "Mejorar petición",
    enhancingPrompt: "Mejorando…",
    send: "Enviar",
    stop: "Detener",
    removeFile: "Quitar archivo",

    newChatTitle: "Nuevo chat",
    aiDisclaimer: "SUPER AI puede cometer errores. Verifica la información importante.",
    thinking: "Pensando…",
    generatingImage: "🎨 Generando imagen real de IA...",
    guestBannerPrefix: "Modo prueba: el chat no se guarda al salir. Quedan ",
    guestBannerMiddle: " de ",
    guestBannerOf: "",
    guestBannerSuffix: " mensajes.",
    guestFinishedText: "Alcanzaste el límite de prueba. Crea una cuenta gratis para continuar.",
    createAccountBtn: "Crear cuenta",
    signInRegisterBtn: "Iniciar sesión / Registrarse",

    welcomeBack: "Bienvenido de nuevo",
    createAccountTitle: "Crear cuenta",
    resetPasswordTitle: "Restablecer contraseña",
    tryWithoutSignup: "Probar sin registrarse",
    instantChatSub: "Acceso inmediato · Sin contraseña",
    orWithAccount: "o con una cuenta",
    continueGoogle: "Continuar con Google",
    continueLovable: "Continuar con Lovable",
    orEmail: "o por correo",
    email: "Correo",
    password: "Contraseña",
    signIn: "Iniciar sesión",
    signUp: "Registrarse",
    sendResetLink: "Enviar enlace",
    waitMoment: "Un momento…",
    forgotPassword: "¿Olvidaste tu contraseña?",
    backToSignIn: "Volver al inicio",
    noAccountSignUp: "¿No tienes cuenta? Regístrate",
    alreadyRegistered: "¿Ya registrado? Inicia sesión",
    verifyEmailSent: "Enviamos un correo de confirmación.",

    myAccount: "Mi cuenta",
    displayName: "Nombre visible",
    saveName: "Guardar nombre",
    saving: "Guardando…",
    currentPlan: "Plan actual",
    freePlan: "Plan gratuito",
    leavePurchaseDetails: "Solicitar mejora",
    upgradeTitle: "Sigue creando sin límites",
    upgradeSubtitle: "Elige un plan y deja tus datos. No se realiza cobro en este formulario.",
    upgradeAdminNote: "Admin 👑 — Tienes acceso ilimitado.",
    detailsSaved: "Datos guardados",
    backToChat: "Volver al chat",
    leaveDetailsFor: "Solicitar plan",
    fullName: "Nombre completo",
    phone: "Teléfono",
    sending: "Enviando…",

    studioHeadingPrefix: "Estudio de ",
    studioHeadingAccent: "Creación completo",
    studioSubtitle: "Crea, edita en vivo y descarga resultados reales — imágenes, folletos, sitios, juegos, video y música.",
    adminUnlimited: "Admin 👑 · Ilimitado",
    remainingUses: (left, total) => `Quedan ${left} de ${total} creaciones hoy`,
    whatToCreate: "¿Qué creamos?",
    inspirationOptional: "Adjuntar imagen de inspiración (opcional)",
    removeInspiration: "Quitar imagen",
    uploadPhotosDevice: "Subir fotos del dispositivo",
    uploadPhotosHint: "Elige varias fotos para convertirlas en un video cinematográfico WebM con música.",
    usageCountNote: "Solo cuenta si se completa la creación.",
    resultPlaceholder: "Tu resultado aparecerá aquí.",
    downloadImage: "Descargar imagen",
    presentationsNote: "Las presentaciones están disponibles como guion en el chat.",
    goToChat: "Ir al chat",
    creatingNow: "Creando…",
    kinds: {
      image: { title: "Imágenes", description: "Imagen de IA para descargar", placeholder: "Ej.: Fondo de cafetería de lujo con luz cálida sobre madera…", button: "Crear imagen" },
      flyer: { title: "Folletos", description: "Póster 3:4 en PNG", placeholder: "Ej.: Folleto promocional de cafetería con 20% dto. y contacto…", button: "Diseñar folleto" },
      website: { title: "Sitios web", description: "Constructor vivo y edición continua", placeholder: "Ej.: Sitio web para estudio jurídico con servicios y contacto…", button: "Crear sitio" },
      game: { title: "Juegos", description: "Juego con gráficos mejorados", placeholder: "Ej.: Juego espacial rápido con láseres, puntaje, niveles y sonido…", button: "Crear juego" },
      video: { title: "Video animado", description: "Escenas IA, fotos y WebM", placeholder: "Ej.: Cortometraje sobre una joven astronauta entre estrellas…", button: "Crear video IA" },
      music: { title: "Música", description: "Melodía, acordes y WAV", placeholder: "Ej.: Canción alegre y optimista sobre un nuevo amanecer…", button: "Componer música" },
    },
    sizes: { square: "Cuadrado", landscape: "Horizontal", portrait: "Vertical" },

    liveView: "Vista en vivo",
    liveGame: "Juego en vivo",
    flyerView: "Vista Folleto (3:4)",
    versionOf: (current, total) => `Versión ${current} de ${total}`,
    desktop: "Escritorio",
    mobile: "Móvil",
    fullscreen: "Pantalla completa",
    exitFullscreen: "Salir de pantalla completa",
    code: "Código",
    hideCode: "Ocultar código",
    copyCode: "Copiar código",
    copied: "Copiado",
    downloadHtmlWebsite: "Descargar sitio (HTML)",
    downloadHtmlGame: "Descargar juego (HTML)",
    downloadFlyerPng: "Descargar folleto (PNG)",
    openNewWindow: "Abrir en nueva ventana",
    improvePlaceholder: "¿Qué te gustaría cambiar, corregir o añadir?",
    updateCreation: "Actualizar",
    updating: "Actualizando…",
    autoFixBtn: "Corregir y mejorar",
    autoFixingBtn: "Mejorando…",
    prevVersion: "Versión anterior",
    nextVersion: "Siguiente versión",
    quickSuggestionsLabel: "Sugerencias rápidas:",
    gameSuggestions: ["Añadir más niveles y dificultad", "Mejorar gráficos y efectos", "Añadir efectos de sonido", "Adaptar controles al móvil"],
    websiteSuggestions: ["Mejorar diseño y colores", "Añadir animaciones fluidas", "Adaptar botones al móvil", "Añadir formulario de contacto"],
    flyerSuggestions: ["Mejorar gráficos y colores", "Añadir insignia de oferta", "Mejorar tipografía y diseño", "Destacar datos de contacto"],

    plannerWaiting: "En espera",
    plannerWorking: "Trabajando en ello...",
    plannerDone: "Completado ✓",
    plannerCollapse: "Contraer",
    plannerSummary: "Completados 4/4 pasos con éxito ✓ — Haz clic para ver",
    plannerStepOf: (step) => `Paso ${step} de 4`,
    plannerCompletedAll: "4/4 pasos completados",
    plannerSteps: [
      { title: "Paso 1 — Arquitectura y estructura", detail: "Organizando pantallas, menús y experiencia de usuario..." },
      { title: "Paso 2 — Diseño visual y animaciones", detail: "Ajustando colores, tipografía, botones y efectos..." },
      { title: "Paso 3 — Lógica e interacciones", detail: "Escribiendo código vivo y funciones principales..." },
      { title: "Paso 4 — Control de calidad y pulido", detail: "Revisando escritorio/móvil y preparando ejecución..." },
    ],

    livePreviewBtn: "Vista en vivo",
    closeLivePreviewBtn: "Cerrar vista",
    windowBtn: "Ventana",
    copyBtn: "Copiar",
    shareWhatsApp: "Compartir en WhatsApp",
    openInEmail: "Abrir en correo",
    myListTitle: "Mi lista",
    completedOfList: (done, total) => `${done} de ${total} completados`,
    shareListWhatsApp: "Compartir lista en WhatsApp",

    generatingAiScenes: (loaded, total) => `Generando imágenes IA (${loaded}/${total})`,
    exportingWebm: (pct) => `Exportando video WebM… ${pct}%`,
    keepWindowOpen: "No cierres la ventana hasta finalizar",
    sceneOf: (current, total) => `Escena ${current} de ${total}`,
    videoFeaturesNote: "Movimiento Ken Burns, narración 0.85x y descarga WebM",
    playBtn: "Reproducir",
    pauseBtn: "Pausa",
    downloadWebm: "Descargar video (WebM)",
    digitalMelody: "Melodía y ritmo digitales",
    playMusic: "Reproducir",
    stopMusic: "Detener",
    downloadWav: "Descargar audio (WAV)",
    lyricsAndChords: "Letra y acordes",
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
