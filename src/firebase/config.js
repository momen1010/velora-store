// src/firebase/config.js
// إعدادات Firebase تُقرأ من متغيرات البيئة (VITE_*) ولا تُكتب في الكود.
// ملاحظة: مفتاح apiKey الخاص بتطبيقات الويب ليس سرّاً؛ الحماية الحقيقية
// تأتي من firestore.rules ومن App Check. راجع README.
import { initializeApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";

// كل قيمة تُقرأ بمفتاحها لوحده. لا نستخدم import.meta.env ككائن كامل:
// فيت بيحقن كل متغيرات VITE_* جوّه الباندل، ومنها بيانات الريكو والنشر.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let app = null;
let db = null;
let auth = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);

  // App Check (reCAPTCHA v3): يمنع الطلبات القادمة من خارج موقعك. يتفعّل فقط
  // لو أضفت VITE_RECAPTCHA_SITE_KEY. لا يوجد مفتاح سرّي في الكود.
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  if (siteKey) {
    import("firebase/app-check").then(({ initializeAppCheck, ReCaptchaV3Provider }) => {
      if (import.meta.env.DEV && import.meta.env.VITE_APPCHECK_DEBUG_TOKEN) {
        self.FIREBASE_APPCHECK_DEBUG_TOKEN = import.meta.env.VITE_APPCHECK_DEBUG_TOKEN;
      }
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(siteKey),
        isTokenAutoRefreshEnabled: true,
      });
    });
  }

  db = getFirestore(app);
  auth = getAuth(app);

  // للاختبار المحلي فقط (VITE_USE_EMULATOR=1 وقت البناء، غير مستخدم في الإنتاج): لا يؤثر على الإنتاج
  if (import.meta.env.VITE_USE_EMULATOR) {
    connectFirestoreEmulator(db, "127.0.0.1", Number(import.meta.env.VITE_FIRESTORE_EMULATOR_PORT || 8099));
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  }
}

export { app, db, auth };
