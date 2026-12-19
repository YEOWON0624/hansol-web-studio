/**
 * 한솔 웹스튜디오 (HANSOL WEB STUDIO) — 공용 연결 설정
 *
 * [중요 보안 원칙]
 * - 이 파일에는 실제 사업용 계좌번호나 비밀 열쇠를 절대 직접 적지 않습니다.
 * - 사업용 입금 계좌는 관리자 화면(admin.html → 04 입금 계좌·운영 설정)에서
 *   파이어베이스 보안 공간에 저장하면, 주문 완료 화면에서만 안전하게 불러와 표시됩니다.
 * - 새 파이어베이스 프로젝트(hansol-web-studio) 생성 후 받은 웹 앱 설정값만 아래 FIREBASE_CONFIG에 붙여넣으면
 *   메인(index.html) · 5단계 질문지(checklist.html) · 관리자 화면(admin.html)이 한 번에 연결됩니다.
 */
(function (global) {
  "use strict";

  const HANSOL_CONFIG = {
    studioName: "한솔 웹스튜디오",
    adminEmail: "admin@hansolwebstudio.example",
    kakaoOpenChatUrl: "https://pf.kakao.com/_htxbDX/chat",
    instagramUrl: "https://www.instagram.com/hansolweb/",
    threadsUrl: "https://www.threads.com/@hansolweb",
    business: {
      company: "한솔광고",
      owner: "이승자",
      regNo: "000-00-00000",
      address: "전남광주통합특별시 목포시 용당로 72(산정동)"
    },

    // ▼ 1단계: 한솔 웹스튜디오 전용 새 파이어베이스 연결 완료 (hansol-web-studio)
    firebaseConfig: {
      apiKey: "YOUR_FIREBASE_API_KEY",
      authDomain: "hansol-web-studio.firebaseapp.com",
      projectId: "hansol-web-studio",
      storageBucket: "hansol-web-studio.firebasestorage.app",
      messagingSenderId: "1090624739433",
      appId: "1:1090624739433:web:e8d0680436cad770a6aaf8"
    },

    // ▼ 2단계: admin@hansolwebstudio.example 양방향 자동 메일 발송기 연결 완료
    mailRelayUrl: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec",

    // ▼ 3단계: GA4 측정 ID (예: "G-XXXXXXXXXX" 입력 시 개인정보 제외 익명 전환 이벤트만 자동 집계)
    gaMeasurementId: "",

    // 공개 코드에는 실제 계좌번호를 넣지 않습니다 (관리자 화면 04 설정 탭에서 등록)
    fallbackBank: {
      bankName: "카카오뱅크",
      accountHolder: "한솔광고(이승자)",
      accountNumber: "",
      depositNotice: "입금 확인 후 제작 순서가 확정됩니다. 계좌가 표시되지 않으면 카톡으로 즉시 안내해 드립니다."
    }
  };

  function isFirebaseConfigured() {
    const c = HANSOL_CONFIG.firebaseConfig || {};
    return Boolean(c.apiKey && c.projectId && c.appId);
  }

  function isMailRelayConfigured() {
    const u = String(HANSOL_CONFIG.mailRelayUrl || "").trim();
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/i.test(u);
  }

  let _fbCache = null;

  async function initFirebase() {
    if (!isFirebaseConfigured()) {
      return { ready: false, app: null, db: null, auth: null };
    }
    if (_fbCache && _fbCache.ready) return _fbCache;

    if (!global.firebase || !global.firebase.apps) {
      return { ready: false, app: null, db: null, auth: null, reason: "sdk_missing" };
    }
    const app = global.firebase.apps.length
      ? global.firebase.app()
      : global.firebase.initializeApp(HANSOL_CONFIG.firebaseConfig);
    const db = global.firebase.firestore ? global.firebase.firestore() : null;
    const auth = global.firebase.auth ? global.firebase.auth() : null;
    _fbCache = { ready: Boolean(db), app, db, auth };
    return _fbCache;
  }

  async function fetchPublicBankSettings() {
    const fallback = Object.assign({}, HANSOL_CONFIG.fallbackBank, {
      kakaoUrl: HANSOL_CONFIG.kakaoOpenChatUrl,
      source: "fallback"
    });
    try {
      const fb = await initFirebase();
      if (!fb.ready || !fb.db) return fallback;
      const snap = await fb.db.collection("hansol_settings").doc("public_bank").get();
      if (!snap.exists) return fallback;
      const d = snap.data() || {};
      return {
        bankName: String(d.bankName || fallback.bankName).trim(),
        accountHolder: String(d.accountHolder || fallback.accountHolder).trim(),
        accountNumber: String(d.accountNumber || "").trim(),
        depositNotice: String(d.depositNotice || fallback.depositNotice).trim(),
        kakaoUrl: String(d.kakaoUrl || fallback.kakaoUrl).trim() || HANSOL_CONFIG.kakaoOpenChatUrl,
        source: "firestore"
      };
    } catch (err) {
      return fallback;
    }
  }

  async function sendMailRelay(payload) {
    if (!isMailRelayConfigured()) {
      return { ok: false, skipped: true, reason: "relay_not_configured" };
    }
    try {
      await fetch(HANSOL_CONFIG.mailRelayUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: String(err && err.message || err) };
    }
  }

  // 개인정보(이름·연락처·이메일·메모)를 절대 전송하지 않는 익명 전환 이벤트 측정기
  let _gaLoaded = false;
  function initAnalytics() {
    const id = String(HANSOL_CONFIG.gaMeasurementId || "").trim();
    if (!/^G-[A-Z0-9]{6,16}$/i.test(id) || _gaLoaded) return false;
    _gaLoaded = true;
    global.dataLayer = global.dataLayer || [];
    global.gtag = global.gtag || function () { global.dataLayer.push(arguments); };
    global.gtag("js", new Date());
    global.gtag("config", id, { anonymize_ip: true, allow_google_signals: false });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    return true;
  }

  function trackEvent(eventName, params) {
    try {
      initAnalytics();
      if (typeof global.gtag !== "function") return;
      const safeParams = {};
      if (params && typeof params === "object") {
        ["page", "plan", "target", "category", "source"].forEach(k => {
          if (params[k] != null) safeParams[k] = String(params[k]).slice(0, 60);
        });
      }
      global.gtag("event", String(eventName || "").slice(0, 40), safeParams);
    } catch (e) {}
  }

  global.HANSOL_CONFIG = HANSOL_CONFIG;
  global.HANSOL_NET = {
    isFirebaseConfigured,
    isMailRelayConfigured,
    initFirebase,
    fetchPublicBankSettings,
    sendMailRelay
  };
  global.HANSOL_TRACK = { initAnalytics, trackEvent };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAnalytics, { once: true });
  } else {
    initAnalytics();
  }
})(window);
