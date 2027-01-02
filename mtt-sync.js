/* =====================================================================
 * Matter That Thinks — Optional Cross-Device Sync (Supabase Free Tier)
 * ---------------------------------------------------------------------
 * • Zero impact for signed-out visitors: Supabase CDN JS is ONLY loaded
 *   when the user clicks the Sync button or already has an active session.
 * • Works 100% on static GitHub Pages using the public publishable key
 *   (safe when Row Level Security is enabled on `user_state` and
 *   `newsletter_opt_in`).
 * • Never overwrites local progress destructively on first login:
 *   merges mock history by timestamp, meta by key, and keeps local when
 *   cloud is empty.
 * ===================================================================== */
(function () {
  "use strict";
  if (window.__MTT_SYNC_INIT__) return;
  window.__MTT_SYNC_INIT__ = true;

  const SUPABASE_URL = "https://cqzwwvlmrzhvxjjartzp.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_p4TaXriCFqbuh5T3JXgOVQ_k1f1BYjg";
  const SDK_CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
  const SUBSTACK_URL = "https://matterthathinks.substack.com";

  const LAST_SYNC_KEY = "mtt.sync.lastAt";
  const OPT_IN_PENDING_KEY = "mtt.sync.newsletterPending";
  const SUB_DISMISSED_KEY = "mtt-sub-dismissed";
  const AUTH_HINT_KEY = "sb-cqzwwvlmrzhvxjjartzp-auth-token";

  function getUtmSource() {
    const p = (window.location.pathname || "").toLowerCase();
    if (p.includes("/mock-tests")) return "mtt_mocks";
    if (p.includes("/english")) return "mtt_english";
    if (p.includes("/quants")) return "mtt_quants";
    if (p.includes("/reasoning")) return "mtt_reasoning";
    if (p.includes("/gk")) return "mtt_gk";
    return "mtt_site";
  }

  function getSubstackUrl(medium) {
    const params = new URLSearchParams({ utm_source: getUtmSource() });
    if (medium) params.set("utm_medium", medium);
    return `${SUBSTACK_URL}/subscribe?${params.toString()}`;
  }

  function isSubDismissed() {
    try { return localStorage.getItem(SUB_DISMISSED_KEY) === "1"; } catch (e) { return false; }
  }

  function dismissSubNudge() {
    try { origSetItem.call(localStorage, SUB_DISMISSED_KEY, "1"); } catch (e) {}
    const el = document.getElementById("mtt-sub-nudge");
    if (el) el.classList.remove("show");
  }

  const PLAIN_STRING_KEYS = new Set([
    "mtt-theme",
    "english.theme", "english.scale",
    "quants.theme", "quants.scale",
    "reasoning.theme", "reasoning.scale",
    "gk.theme", "gk.scale",
    "wordTrainer.theme"
  ]);
  const THEME_KEYS = new Set([
    "mtt-theme", "mockTestThemeV1", "english.theme",
    "quants.theme", "reasoning.theme", "gk.theme", "wordTrainer.theme"
  ]);

  const SYNC_KEYS = [
    // Root
    "mtt-theme",
    // Mock Tests Portal
    "mockTestHistoryV1", "mockTestMetaV1", "mockTestAutosaveV1", "mockTestThemeV1", "mockTestPrefsV1",
    // English
    "wordTrainer.v1", "grammar.v1", "idioms.v1", "reading.v1", "english.descriptive.v1", "englishMock.v1",
    "english.daily", "english.theme", "english.scale",
    // Quants
    "quants.arithmetic.v1", "quants.algebra.v1", "quants.geometry.v1", "quants.number-system.v1",
    "quants.modern-maths.v1", "quants.data-interpretation.v1", "quantsMock.v1", "quants.daily", "quants.theme", "quants.scale",
    "numberLedgerState_v3",
    // Reasoning
    "reasoning.puzzles-seating.v1", "reasoning.verbal-logic.v1", "reasoning.analytical-lr.v1",
    "reasoning.critical-reasoning.v1", "reasoning.decision-making.v1", "reasoningMock.v1",
    "reasoning.daily", "reasoning.theme", "reasoning.scale",
    // GA, GK & Computer Aptitude
    "gk.banking-economy.v1", "gk.current-schemes.v1", "gk.static-xat.v1",
    "gk.computer-aptitude.v1", "gkMock.v1",
    "gk.daily", "gk.theme", "gk.scale"
  ];
  const SYNC_KEY_SET = new Set(SYNC_KEYS);

  const origSetItem = Storage.prototype.setItem;
  const origRemoveItem = Storage.prototype.removeItem;
  let sbClient = null;
  let sdkPromise = null;
  let currentUser = null;
  let isApplyingRemote = false;
  let syncStatus = "idle"; // idle | syncing | ok | err
  let lastError = "";
  let dirtyKeys = new Set();
  let dirtyDeletes = new Set();
  let pushTimer = null;

  /* ---------- Safe localStorage helpers ---------- */
  function readKeyForCloud(k) {
    try {
      const raw = localStorage.getItem(k);
      if (raw === null) return { exists: false, val: null };
      if (PLAIN_STRING_KEYS.has(k)) return { exists: true, val: raw };
      try { return { exists: true, val: JSON.parse(raw) }; }
      catch (e) { return { exists: true, val: raw }; }
    } catch (e) { return { exists: false, val: null }; }
  }

  function writeKeyFromCloud(k, val) {
    if (val === undefined || val === null) return;
    isApplyingRemote = true;
    try {
      const out = PLAIN_STRING_KEYS.has(k)
        ? String(val).replace(/^"(.*)"$/, "$1")
        : (typeof val === "string" ? val : JSON.stringify(val));
      origSetItem.call(localStorage, k, out);
    } catch (e) {
      console.warn("mtt-sync write failed:", k, e);
    } finally {
      isApplyingRemote = false;
    }
  }

  function countLocalKeys() {
    let n = 0;
    for (const k of SYNC_KEYS) {
      try { if (localStorage.getItem(k) !== null) n++; } catch (e) {}
    }
    return n;
  }

  function getLastSyncLabel() {
    try {
      const ts = Number(localStorage.getItem(LAST_SYNC_KEY) || 0);
      if (!ts) return "Not synced yet";
      return "Synced " + new Date(ts).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return ""; }
  }

  function hasStoredSessionHint() {
    try {
      if (localStorage.getItem(AUTH_HINT_KEY)) return true;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("sb-") && k.endsWith("-auth-token")) return true;
      }
    } catch (e) {}
    return false;
  }

  function loadDeletedAttempts() {
    try {
      const raw = JSON.parse(localStorage.getItem("mtt.sync.deletedAttempts") || "[]");
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) { return new Set(); }
  }
  window.mttRecordDeletedAttempt = function (testId, ts) {
    if (!testId || !ts) return;
    try {
      const s = loadDeletedAttempts();
      s.add(`${testId}::${ts}`);
      origSetItem.call(localStorage, "mtt.sync.deletedAttempts", JSON.stringify([...s].slice(-200)));
      if (currentUser) {
        dirtyKeys.add("mockTestHistoryV1");
        clearTimeout(pushTimer);
        pushTimer = setTimeout(flushDirtyKeys, 400);
      }
    } catch (e) {}
  };

  /* ---------- Merge Logic ---------- */
  function mergeMockHistory(localVal, cloudVal) {
    const out = {};
    const l = (localVal && typeof localVal === "object") ? localVal : {};
    const c = (cloudVal && typeof cloudVal === "object") ? cloudVal : {};
    const tomb = loadDeletedAttempts();
    const ids = new Set([...Object.keys(l), ...Object.keys(c)]);
    ids.forEach(tid => {
      const map = new Map();
      (Array.isArray(c[tid]) ? c[tid] : []).forEach(a => {
        if (a && a.timestamp && !tomb.has(`${tid}::${a.timestamp}`)) map.set(a.timestamp, a);
      });
      (Array.isArray(l[tid]) ? l[tid] : []).forEach(a => {
        if (a && a.timestamp && !tomb.has(`${tid}::${a.timestamp}`)) map.set(a.timestamp, a);
      });
      const arr = [...map.values()].sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
      if (arr.length) out[tid] = arr;
    });
    return out;
  }

  function mergeMockMeta(localVal, cloudVal) {
    const out = {};
    const l = (localVal && typeof localVal === "object") ? localVal : {};
    const c = (cloudVal && typeof cloudVal === "object") ? cloudVal : {};
    const ids = new Set([...Object.keys(l), ...Object.keys(c)]);
    ids.forEach(tid => {
      const lm = l[tid] || {}, cm = c[tid] || {};
      out[tid] = {
        bookmarks: { ...(cm.bookmarks || {}), ...(lm.bookmarks || {}) },
        tags: { ...(cm.tags || {}), ...(lm.tags || {}) },
        notes: { ...(cm.notes || {}), ...(lm.notes || {}) }
      };
    });
    return out;
  }

  function mergeKeyValue(k, localVal, cloudVal) {
    if (k === "mockTestHistoryV1") return mergeMockHistory(localVal, cloudVal);
    if (k === "mockTestMetaV1") return mergeMockMeta(localVal, cloudVal);
    if (localVal && cloudVal && typeof localVal === "object" && typeof cloudVal === "object" && !Array.isArray(localVal) && !Array.isArray(cloudVal)) {
      // For pillar progress objects, union answers/history/bookmarks/notes/cards cleanly
      const out = { ...cloudVal, ...localVal };
      ["answers", "history", "bookmarks", "guesses", "notes", "cards", "readTopics", "course", "days", "p", "drafts", "titles", "done", "rubrics"].forEach(sub => {
        if (cloudVal[sub] && typeof cloudVal[sub] === "object" && localVal[sub] && typeof localVal[sub] === "object") {
          out[sub] = { ...cloudVal[sub], ...localVal[sub] };
        } else if (cloudVal[sub] && !localVal[sub]) {
          out[sub] = cloudVal[sub];
        }
      });
      if (Array.isArray(cloudVal.examHistory) || Array.isArray(localVal.examHistory)) {
        const seen = new Set();
        const combined = [];
        [...(cloudVal.examHistory || []), ...(localVal.examHistory || [])].forEach(item => {
          const sig = JSON.stringify([item.date, item.scope || item.scopeLabel, item.score, item.total]);
          if (!seen.has(sig)) { seen.add(sig); combined.push(item); }
        });
        out.examHistory = combined;
      }
      return out;
    }
    return localVal;
  }

  /* ---------- Lazy SDK Loader ---------- */
  function loadSupabase() {
    if (sbClient) return Promise.resolve(sbClient);
    if (sdkPromise) return sdkPromise;
    sdkPromise = new Promise((resolve, reject) => {
      if (window.supabase && typeof window.supabase.createClient === "function") {
        sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        return resolve(sbClient);
      }
      const s = document.createElement("script");
      s.src = SDK_CDN;
      s.async = true;
      s.onload = () => {
        if (!window.supabase || typeof window.supabase.createClient !== "function") {
          return reject(new Error("Supabase SDK failed to initialize."));
        }
        sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        resolve(sbClient);
      };
      s.onerror = () => reject(new Error("Could not load Supabase SDK (check internet)."));
      document.head.appendChild(s);
    }).then(client => {
      client.auth.onAuthStateChange(async (event, session) => {
        const prevId = currentUser ? currentUser.id : null;
        currentUser = session ? session.user : null;
        updateFabUI();
        if (event === "SIGNED_IN" && currentUser && currentUser.id !== prevId) {
          const isFirstSync = !localStorage.getItem(LAST_SYNC_KEY);
          let wasPending = false;
          try {
            wasPending = sessionStorage.getItem("mtt-sync-signin-pending") === "1";
            sessionStorage.removeItem("mtt-sync-signin-pending");
          } catch (e) {}
          await handlePendingOptIn();
          await syncAll("merge");
          if ((isFirstSync || wasPending) && !isSubDismissed()) {
            setTimeout(() => showSubNudge(), 900);
          }
        }
        renderModal();
      });
      return client;
    }).catch(err => {
      sdkPromise = null;
      throw err;
    });
    return sdkPromise;
  }

  /* ---------- Cloud Sync Operations ---------- */
  async function handlePendingOptIn() {
    try {
      if (localStorage.getItem(OPT_IN_PENDING_KEY) !== "1" || !currentUser || !sbClient) return;
      localStorage.removeItem(OPT_IN_PENDING_KEY);
      await sbClient.from("newsletter_opt_in").upsert({
        user_id: currentUser.id,
        email: currentUser.email,
        opted_in: true,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
    } catch (e) {
      console.warn("newsletter_opt_in skipped:", e.message || e);
    }
  }

  function setStatus(st, errMsg) {
    syncStatus = st;
    lastError = errMsg || "";
    updateFabUI();
    renderModalMsg();
  }

  async function syncAll(mode) {
    // mode: "merge" | "push" | "pull"
    if (!currentUser || !sbClient) return;
    setStatus("syncing", "");
    try {
      const uid = currentUser.id;
      const nowIso = new Date().toISOString();
      const { data: rows, error } = await sbClient
        .from("user_state")
        .select("key, value, updated_at")
        .eq("user_id", uid);

      if (error) {
        if (String(error.message || "").toLowerCase().includes("user_state")) {
          throw new Error("Run the user_state SQL table setup in Supabase SQL Editor first.");
        }
        throw error;
      }

      const cloudMap = {};
      (rows || []).forEach(r => { if (SYNC_KEY_SET.has(r.key)) cloudMap[r.key] = r.value; });

      const upserts = [];
      const deletes = [];
      let pulled = 0;

      for (const k of SYNC_KEYS) {
        const loc = readKeyForCloud(k);
        const hasCloud = Object.prototype.hasOwnProperty.call(cloudMap, k);
        const cld = cloudMap[k];

        if (mode === "push") {
          if (loc.exists) upserts.push({ user_id: uid, key: k, value: loc.val, updated_at: nowIso });
          else if (hasCloud) deletes.push(k);
        } else if (mode === "pull") {
          if (hasCloud) { writeKeyFromCloud(k, cld); pulled++; }
        } else {
          // If user intentionally removed a key locally (e.g., discarded autosave), delete in cloud instead of resurrecting!
          if (!loc.exists && dirtyDeletes.has(k)) {
            if (hasCloud) deletes.push(k);
            continue;
          }
          // Smart merge
          if (loc.exists && !hasCloud) {
            upserts.push({ user_id: uid, key: k, value: loc.val, updated_at: nowIso });
          } else if (!loc.exists && hasCloud) {
            // Respect persistent discard tombstone for mockTestAutosaveV1
            if (k === "mockTestAutosaveV1" && Number(localStorage.getItem("mtt.sync.autosaveClearedAt") || 0) > 0) {
              const cloudSavedAt = Number((cld && cld.savedAt) || 0);
              const clearedAt = Number(localStorage.getItem("mtt.sync.autosaveClearedAt") || 0);
              if (!cloudSavedAt || clearedAt >= cloudSavedAt) {
                if (hasCloud) deletes.push(k);
                continue;
              }
            }
            writeKeyFromCloud(k, cld);
            pulled++;
          } else if (loc.exists && hasCloud) {
            const merged = mergeKeyValue(k, loc.val, cld);
            const locStr = JSON.stringify(loc.val);
            const mrgStr = JSON.stringify(merged);
            const cldStr = JSON.stringify(cld);
            if (mrgStr !== locStr) { writeKeyFromCloud(k, merged); pulled++; }
            if (mrgStr !== cldStr) { upserts.push({ user_id: uid, key: k, value: merged, updated_at: nowIso }); }
          }
        }
      }

      if (upserts.length) {
        const { error: upErr } = await sbClient
          .from("user_state")
          .upsert(upserts, { onConflict: "user_id,key" });
        if (upErr) throw upErr;
      }
      if (deletes.length) {
        const { error: delErr } = await sbClient
          .from("user_state")
          .delete()
          .eq("user_id", uid)
          .in("key", deletes);
        if (delErr) throw delErr;
      }

      isApplyingRemote = true;
      try { origSetItem.call(localStorage, LAST_SYNC_KEY, String(Date.now())); } finally { isApplyingRemote = false; }
      dirtyKeys.clear();
      dirtyDeletes.clear();
      setStatus("ok", "");
      if (pulled > 0 && mode !== "push") {
        // Trigger subtle notice so user knows fresh data pulled in
        showSyncBanner(`Synced ${pulled} updated item${pulled > 1 ? "s" : ""} — reload to refresh counts.`);
      }
      renderModal();
    } catch (e) {
      setStatus("err", e.message || String(e));
    }
  }

  async function flushDirtyKeys() {
    if (!currentUser || !sbClient || (!dirtyKeys.size && !dirtyDeletes.size)) return;
    const keys = [...dirtyKeys];
    const delKeys = [...dirtyDeletes];
    dirtyKeys.clear();
    dirtyDeletes.clear();
    const uid = currentUser.id;
    const nowIso = new Date().toISOString();
    const upserts = [];
    for (const k of keys) {
      const loc = readKeyForCloud(k);
      if (loc.exists) upserts.push({ user_id: uid, key: k, value: loc.val, updated_at: nowIso });
    }
    if (!upserts.length && !delKeys.length) return;
    setStatus("syncing", "");
    try {
      if (upserts.length) {
        const { error } = await sbClient.from("user_state").upsert(upserts, { onConflict: "user_id,key" });
        if (error) throw error;
      }
      if (delKeys.length) {
        const { error: delErr } = await sbClient.from("user_state").delete().eq("user_id", uid).in("key", delKeys);
        if (delErr) throw delErr;
      }
      isApplyingRemote = true;
      try { origSetItem.call(localStorage, LAST_SYNC_KEY, String(Date.now())); } finally { isApplyingRemote = false; }
      setStatus("ok", "");
    } catch (e) {
      keys.forEach(k => dirtyKeys.add(k));
      delKeys.forEach(k => dirtyDeletes.add(k));
      setStatus("err", e.message || String(e));
    }
  }

  /* ---------- Debounced localStorage watcher ---------- */
  let mirroringTheme = false;
  Storage.prototype.setItem = function (k, v) {
    origSetItem.apply(this, arguments);
    if (this === localStorage && !isApplyingRemote && !mirroringTheme && THEME_KEYS.has(k)) {
      const norm = String(v || "").replace(/"/g, "").trim();
      if (norm === "dark" || norm === "light") {
        mirroringTheme = true;
        try {
          THEME_KEYS.forEach(tk => { if (tk !== k) origSetItem.call(localStorage, tk, norm); });
          if (currentUser) dirtyKeys.add("mtt-theme");
        } finally {
          mirroringTheme = false;
        }
      }
    }
    if (this === localStorage && !isApplyingRemote && SYNC_KEY_SET.has(k)) {
      if (k === "mockTestAutosaveV1") {
        try { origRemoveItem.call(localStorage, "mtt.sync.autosaveClearedAt"); } catch (e) {}
      }
      dirtyDeletes.delete(k);
      if (currentUser) {
        dirtyKeys.add(k);
        clearTimeout(pushTimer);
        pushTimer = setTimeout(flushDirtyKeys, 4000);
      }
    }
  };
  Storage.prototype.removeItem = function (k) {
    origRemoveItem.apply(this, arguments);
    if (this === localStorage && !isApplyingRemote && SYNC_KEY_SET.has(k)) {
      if (k === "mockTestAutosaveV1") {
        try { origSetItem.call(localStorage, "mtt.sync.autosaveClearedAt", String(Date.now())); } catch (e) {}
      }
      dirtyKeys.delete(k);
      if (currentUser) {
        dirtyDeletes.add(k);
        clearTimeout(pushTimer);
        pushTimer = setTimeout(flushDirtyKeys, k === "mockTestAutosaveV1" ? 400 : 2000);
      }
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && (dirtyKeys.size || dirtyDeletes.size)) flushDirtyKeys();
  });

  /* ---------- Auth Actions ---------- */
  async function signInGoogle() {
    const optChk = document.getElementById("mtt-sync-optin");
    if (optChk && optChk.checked) {
      try { origSetItem.call(localStorage, OPT_IN_PENDING_KEY, "1"); } catch (e) {}
    }
    try {
      try { sessionStorage.setItem("mtt-sync-signin-pending", "1"); } catch (e) {}
      setStatus("syncing", "");
      const sb = await loadSupabase();
      const { error } = await sb.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin + window.location.pathname }
      });
      if (error) throw error;
    } catch (e) {
      setStatus("err", e.message || String(e));
    }
  }

  async function signInMagicLink() {
    const inp = document.getElementById("mtt-sync-email");
    const email = (inp ? inp.value : "").trim();
    if (!email || !email.includes("@")) return setStatus("err", "Enter a valid email address.");
    const optChk = document.getElementById("mtt-sync-optin");
    if (optChk && optChk.checked) {
      try { origSetItem.call(localStorage, OPT_IN_PENDING_KEY, "1"); } catch (e) {}
    }
    try {
      try { sessionStorage.setItem("mtt-sync-signin-pending", "1"); } catch (e) {}
      setStatus("syncing", "");
      const sb = await loadSupabase();
      const { error } = await sb.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: window.location.origin + window.location.pathname }
      });
      if (error) throw error;
      setStatus("ok", "");
      const msg = document.getElementById("mtt-sync-msg");
      if (msg) {
        msg.style.color = "var(--mtt-sync-ok)";
        msg.textContent = "Check your inbox for the sign-in link.";
      }
    } catch (e) {
      setStatus("err", e.message || String(e));
    }
  }

  async function signOut() {
    if (!sbClient) return;
    await sbClient.auth.signOut();
    currentUser = null;
    dirtyKeys.clear();
    setStatus("idle", "");
    renderModal();
  }

  /* ---------- Minimalist Editorial Styles & UI ---------- */
  function injectStyles() {
    if (document.getElementById("mtt-sync-css")) return;
    const st = document.createElement("style");
    st.id = "mtt-sync-css";
    st.textContent = `
      :root {
        --mtt-sync-bg: #fffdfa; --mtt-sync-ink: #1c2128; --mtt-sync-muted: #6e7682;
        --mtt-sync-line: #e4ded3; --mtt-sync-subtle: #f2ede4; --mtt-sync-acc: #1d5c56;
        --mtt-sync-on-acc: #ffffff; --mtt-sync-ok: #1c7a47; --mtt-sync-warn: #8f6200; --mtt-sync-err: #b23b2e;
      }
      [data-theme="dark"] {
        --mtt-sync-bg: #171b21; --mtt-sync-ink: #eae7e1; --mtt-sync-muted: #8b93a0;
        --mtt-sync-line: #282e37; --mtt-sync-subtle: #1e232b; --mtt-sync-acc: #79c7bc;
        --mtt-sync-on-acc: #0c1716; --mtt-sync-ok: #6fd39a; --mtt-sync-warn: #e0b868; --mtt-sync-err: #f08a7e;
      }
      #mtt-sync-fab {
        position: fixed; right: 16px; bottom: 16px; z-index: 160;
        width: 40px; height: 40px; border-radius: 50%;
        border: 1px solid var(--mtt-sync-line); background: var(--mtt-sync-bg);
        color: var(--mtt-sync-ink); display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; box-shadow: 0 6px 20px rgba(0,0,0,.14); transition: transform .14s, border-color .14s;
        padding: 0;
      }
      body.has-bottom-tabs #mtt-sync-fab, body:has(.bottom-tabs) #mtt-sync-fab, body:has(#tabs) #mtt-sync-fab { bottom: 68px; }
      body.in-drill #mtt-sync-fab, body:has(.drill-footer) #mtt-sync-fab { bottom: 72px; right: 12px; }
      @media (max-width: 640px) {
        body.has-bottom-tabs #mtt-sync-fab, body:has(.bottom-tabs) #mtt-sync-fab, body:has(#tabs) #mtt-sync-fab { bottom: 72px; right: 12px; }
        body.in-drill #mtt-sync-fab, body:has(.drill-footer) #mtt-sync-fab { bottom: 76px; right: 10px; width: 36px; height: 36px; }
      }
      body.locked-viewport #mtt-sync-fab { display: none; }
      #mtt-sync-fab:hover { border-color: var(--mtt-sync-acc); transform: translateY(-1px); }
      #mtt-sync-fab svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
      #mtt-sync-dot {
        position: absolute; top: 1px; right: 1px; width: 9px; height: 9px; border-radius: 50%;
        border: 1.5px solid var(--mtt-sync-bg); background: transparent; display: none;
      }
      #mtt-sync-dot.ok { display: block; background: var(--mtt-sync-ok); }
      #mtt-sync-dot.syncing { display: block; background: var(--mtt-sync-warn); }
      #mtt-sync-dot.err { display: block; background: var(--mtt-sync-err); }
      #mtt-sync-overlay {
        position: fixed; inset: 0; z-index: 220; background: rgba(12,14,18,.52);
        display: none; align-items: center; justify-content: center; padding: 16px;
        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      #mtt-sync-overlay.open { display: flex; }
      #mtt-sync-box {
        width: 100%; max-width: 390px; background: var(--mtt-sync-bg); color: var(--mtt-sync-ink);
        border: 1px solid var(--mtt-sync-line); border-radius: 18px; padding: 20px;
        box-shadow: 0 24px 60px rgba(0,0,0,.28);
      }
      .ms-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
      .ms-head h2 { font-family: Fraunces, Georgia, serif; font-size: 1.25rem; font-weight: 600; margin: 0; }
      .ms-x { width: 30px; height: 30px; border-radius: 50%; border: 1px solid transparent; background: transparent; color: var(--mtt-sync-muted); cursor: pointer; font-size: 1rem; }
      .ms-x:hover { background: var(--mtt-sync-subtle); color: var(--mtt-sync-ink); }
      .ms-sub { font-size: 0.82rem; color: var(--mtt-sync-muted); margin: 0 0 14px; line-height: 1.5; }
      .ms-btn {
        width: 100%; padding: 10px 14px; border-radius: 11px; border: 1px solid var(--mtt-sync-line);
        background: var(--mtt-sync-bg); color: var(--mtt-sync-ink); font-size: 0.86rem; font-weight: 600;
        cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        font-family: inherit; transition: all .14s; text-decoration: none; box-sizing: border-box;
      }
      .ms-btn:hover:not(:disabled) { border-color: var(--mtt-sync-acc); background: var(--mtt-sync-subtle); }
      .ms-btn.pri { background: var(--mtt-sync-acc); border-color: var(--mtt-sync-acc); color: var(--mtt-sync-on-acc); }
      .ms-btn.pri:hover:not(:disabled) { filter: brightness(0.95); }
      .ms-btn.dng { color: var(--mtt-sync-err); }
      .ms-btn.sm { padding: 7px 11px; font-size: 0.79rem; font-weight: 500; }
      .ms-inp {
        width: 100%; box-sizing: border-box; padding: 9px 12px; border-radius: 10px;
        border: 1px solid var(--mtt-sync-line); background: var(--mtt-sync-subtle);
        color: var(--mtt-sync-ink); font-size: 0.86rem; font-family: inherit; margin-bottom: 8px; outline: none;
      }
      .ms-inp:focus { border-color: var(--mtt-sync-acc); }
      .ms-div { display: flex; align-items: center; gap: 8px; margin: 12px 0; font-size: 0.72rem; color: var(--mtt-sync-muted); }
      .ms-div::before, .ms-div::after { content: ""; flex: 1; height: 1px; background: var(--mtt-sync-line); }
      .ms-chk { display: flex; align-items: flex-start; gap: 7px; font-size: 0.75rem; color: var(--mtt-sync-muted); margin-top: 10px; cursor: pointer; line-height: 1.4; }
      .ms-chk input { margin-top: 2px; accent-color: var(--mtt-sync-acc); }
      .ms-row { display: flex; gap: 7px; margin-top: 8px; }
      .ms-msg { font-size: 0.78rem; margin-top: 10px; min-height: 16px; color: var(--mtt-sync-muted); line-height: 1.4; }
      .ms-pill { display: inline-block; font-size: 0.75rem; padding: 3px 9px; border-radius: 99px; background: var(--mtt-sync-subtle); color: var(--mtt-sync-muted); margin-bottom: 10px; }
      .ms-cats { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
      .ms-cat {
        padding: 4px 9px; border-radius: 99px; border: 1px solid var(--mtt-sync-line);
        background: transparent; color: var(--mtt-sync-muted); font-size: 0.74rem;
        cursor: pointer; font-family: inherit; transition: all .14s;
      }
      .ms-cat.on, .ms-cat:hover { border-color: var(--mtt-sync-acc); color: var(--mtt-sync-ink); background: var(--mtt-sync-subtle); }
      textarea.ms-inp { min-height: 82px; resize: vertical; line-height: 1.45; }
      #mtt-sync-banner {
        position: fixed; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 230;
        background: var(--mtt-sync-ink); color: var(--mtt-sync-bg); font-size: 0.78rem; font-weight: 600;
        padding: 8px 15px; border-radius: 99px; box-shadow: 0 8px 24px rgba(0,0,0,.22);
        display: none; align-items: center; gap: 10px; font-family: Inter, system-ui, sans-serif;
      }
      #mtt-sync-banner.show { display: inline-flex; }
      #mtt-sync-banner button { background: none; border: none; color: inherit; text-decoration: underline; cursor: pointer; font-weight: 700; font-size: 0.78rem; }
      #mtt-sub-nudge {
        position: fixed; right: 16px; bottom: 66px; z-index: 215;
        width: min(340px, calc(100vw - 32px));
        background: var(--mtt-sync-bg); color: var(--mtt-sync-ink);
        border: 1px solid var(--mtt-sync-line); border-left: 3px solid var(--mtt-sync-acc);
        border-radius: 14px; padding: 13px 14px;
        box-shadow: 0 12px 32px rgba(0,0,0,.18);
        display: none; flex-direction: column; gap: 9px;
        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      body.has-bottom-tabs #mtt-sub-nudge, body:has(.bottom-tabs) #mtt-sub-nudge, body:has(#tabs) #mtt-sub-nudge, body.in-drill #mtt-sub-nudge { bottom: 122px; }
      body.locked-viewport #mtt-sub-nudge { display: none !important; }
      #mtt-sub-nudge.show { display: flex; }
      .msn-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
      .msn-top p { margin: 0; font-size: 0.81rem; line-height: 1.45; color: var(--mtt-sync-ink); }
      .msn-top strong { font-weight: 600; }
      .msn-x {
        border: none; background: transparent; color: var(--mtt-sync-muted);
        cursor: pointer; font-size: 0.95rem; line-height: 1; padding: 2px 4px; border-radius: 6px;
      }
      .msn-x:hover { background: var(--mtt-sync-subtle); color: var(--mtt-sync-ink); }
      .msn-actions { display: flex; align-items: center; gap: 10px; }
      .msn-cta {
        display: inline-flex; align-items: center; gap: 5px;
        padding: 6px 12px; border-radius: 9px;
        background: var(--mtt-sync-acc); color: var(--mtt-sync-on-acc);
        text-decoration: none; font-size: 0.78rem; font-weight: 600;
      }
      .msn-cta:hover { filter: brightness(0.95); }
      .msn-later {
        background: none; border: none; color: var(--mtt-sync-muted);
        font-size: 0.76rem; cursor: pointer; padding: 4px; font-family: inherit;
      }
      .msn-later:hover { color: var(--mtt-sync-ink); }
      @media print { #mtt-sync-fab, #mtt-sync-overlay, #mtt-sync-banner, #mtt-sub-nudge { display: none !important; } }
    `;
    document.head.appendChild(st);
  }

  function showSyncBanner(text) {
    const b = document.getElementById("mtt-sync-banner");
    if (!b) return;
    b.innerHTML = `<span>${text}</span><button type="button" id="ms-reload-btn">Reload</button>`;
    b.classList.add("show");
    document.getElementById("ms-reload-btn").onclick = () => window.location.reload();
    setTimeout(() => b.classList.remove("show"), 7000);
  }

  function showSubNudge() {
    if (isSubDismissed()) return;
    let el = document.getElementById("mtt-sub-nudge");
    if (!el) {
      el = document.createElement("div");
      el.id = "mtt-sub-nudge";
      el.setAttribute("role", "status");
      el.innerHTML = `
        <div class="msn-top">
          <p><strong>Progress synced across devices!</strong> Want my new essays delivered to your inbox too?</p>
          <button type="button" class="msn-x" id="msn-close" aria-label="Dismiss">✕</button>
        </div>
        <div class="msn-actions">
          <a class="msn-cta" id="msn-sub" href="${getSubstackUrl("sync_nudge")}" target="_blank" rel="noopener">Subscribe on Substack ↗</a>
          <button type="button" class="msn-later" id="msn-later">No thanks</button>
        </div>`;
      document.body.appendChild(el);
      document.getElementById("msn-close").onclick = dismissSubNudge;
      document.getElementById("msn-later").onclick = dismissSubNudge;
      document.getElementById("msn-sub").onclick = dismissSubNudge;
    }
    el.classList.add("show");
  }

  function updateFabUI() {
    const dot = document.getElementById("mtt-sync-dot");
    const fab = document.getElementById("mtt-sync-fab");
    if (!dot || !fab) return;
    dot.className = "";
    if (syncStatus === "syncing") dot.classList.add("syncing");
    else if (syncStatus === "err") dot.classList.add("err");
    else if (currentUser) dot.classList.add("ok");
    fab.title = currentUser ? `Synced (${currentUser.email})` : "Cloud Sync (Sign in)";
  }

  function renderModalMsg() {
    const el = document.getElementById("mtt-sync-msg");
    if (!el) return;
    if (syncStatus === "syncing") { el.style.color = "var(--mtt-sync-muted)"; el.textContent = "Syncing…"; }
    else if (syncStatus === "err") { el.style.color = "var(--mtt-sync-err)"; el.textContent = lastError; }
    else { el.style.color = "var(--mtt-sync-muted)"; el.textContent = ""; }
  }

  let modalView = "sync";
  let fbCategory = "Bug / Typo";

  function detectActiveQuestionId() {
    try {
      const qs = new URLSearchParams(window.location.search);
      if (qs.get("q")) return qs.get("q");
      const el = document.querySelector("[data-qid], [data-question-id]");
      if (el) return el.getAttribute("data-qid") || el.getAttribute("data-question-id");
    } catch (e) {}
    return null;
  }

  async function submitFeedback() {
    const ta = document.getElementById("mtt-fb-note");
    const msg = document.getElementById("mtt-fb-msg");
    const btn = document.getElementById("ms-fb-send");
    const note = (ta ? ta.value : "").trim();
    if (!note) {
      if (msg) { msg.style.color = "var(--mtt-sync-err)"; msg.textContent = "Write a short note first."; }
      return;
    }
    if (btn) btn.disabled = true;
    if (msg) { msg.style.color = "var(--mtt-sync-muted)"; msg.textContent = "Saving…"; }
    try {
      const payload = {
        page_url: window.location.pathname + window.location.search,
        question_id: detectActiveQuestionId(),
        category: fbCategory,
        note,
        user_id: currentUser ? currentUser.id : null,
        user_email: currentUser ? currentUser.email : null
      };
      const headers = {
        "Content-Type": "application/json",
        "apikey": SUPABASE_ANON_KEY,
        "Prefer": "return=minimal"
      };
      if (sbClient) {
        try {
          const { data } = await sbClient.auth.getSession();
          if (data && data.session && data.session.access_token) {
            headers["Authorization"] = `Bearer ${data.session.access_token}`;
          }
        } catch (e) {}
      }
      const res = await fetch(`${SUPABASE_URL}/rest/v1/feedback`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (ta) ta.value = "";
      if (msg) { msg.style.color = "var(--mtt-sync-ok)"; msg.textContent = "Saved. Thank you."; }
    } catch (e) {
      if (msg) { msg.style.color = "var(--mtt-sync-err)"; msg.textContent = "Could not save yet — check the Supabase feedback table."; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function renderModal() {
    const box = document.getElementById("mtt-sync-box");
    if (!box) return;
    if (modalView === "feedback") {
      const cats = ["Bug / Typo", "Wrong Answer", "Feature Idea", "Other"];
      const qid = detectActiveQuestionId();
      box.innerHTML = `<div class="ms-head"><h2>Feedback</h2><button class="ms-x" id="ms-close" aria-label="Close">✕</button></div>
        <p class="ms-sub" style="margin-bottom:10px;">Saved quietly to your database${qid ? ` · Q: <strong>${qid}</strong>` : ""}.</p>
        <div class="ms-cats">${cats.map(c => `<button type="button" class="ms-cat${c === fbCategory ? " on" : ""}" data-cat="${c}">${c}</button>`).join("")}</div>
        <textarea class="ms-inp" id="mtt-fb-note" placeholder="Note a typo, wrong key, or feature idea…"></textarea>
        <button class="ms-btn pri" id="ms-fb-send">Send</button>
        <div class="ms-row"><button class="ms-btn sm" id="ms-fb-back">← Back to Cloud Sync</button></div>
        <div class="ms-msg" id="mtt-fb-msg"></div>`;
      document.getElementById("ms-close").onclick = closeModal;
      document.getElementById("ms-fb-back").onclick = () => { modalView = "sync"; renderModal(); };
      document.getElementById("ms-fb-send").onclick = submitFeedback;
      box.querySelectorAll(".ms-cat").forEach(b => {
        b.onclick = () => {
          fbCategory = b.dataset.cat;
          box.querySelectorAll(".ms-cat").forEach(x => x.classList.toggle("on", x === b));
        };
      });
      return;
    }
    const head = `<div class="ms-head"><h2>Cloud Sync</h2><button class="ms-x" id="ms-close" aria-label="Close">✕</button></div>`;
    if (currentUser) {
      box.innerHTML = `${head}
        <div class="ms-pill">${currentUser.email}</div>
        <p class="ms-sub">${getLastSyncLabel()} · ${countLocalKeys()} local keys tracked across Mock Portal, English, Quants, Reasoning &amp; GA/GK.</p>
        <button class="ms-btn pri" id="ms-sync-now">Sync Now (Merge)</button>
        <div class="ms-row">
          <button class="ms-btn sm" id="ms-push">Push Local → Cloud</button>
          <button class="ms-btn sm" id="ms-pull">Pull Cloud → Local</button>
        </div>
        <div class="ms-div">more</div>
        <div class="ms-row">
          <button class="ms-btn sm" id="ms-open-fb">Send Feedback</button>
          <a class="ms-btn sm" href="${getSubstackUrl("sync_modal")}" target="_blank" rel="noopener">Substack ↗</a>
        </div>
        <div class="ms-row" style="margin-top:8px;">
          <button class="ms-btn sm dng" id="ms-signout">Sign Out</button>
        </div>
        <div class="ms-msg" id="mtt-sync-msg"></div>`;
      document.getElementById("ms-close").onclick = closeModal;
      document.getElementById("ms-sync-now").onclick = () => syncAll("merge");
      document.getElementById("ms-push").onclick = () => syncAll("push");
      document.getElementById("ms-pull").onclick = () => { if (confirm("Replace local progress with your saved cloud backup?")) syncAll("pull"); };
      document.getElementById("ms-open-fb").onclick = () => { modalView = "feedback"; renderModal(); };
      document.getElementById("ms-signout").onclick = signOut;
    } else {
      box.innerHTML = `${head}
        <p class="ms-sub">Sync mock attempts, bookmarks, notes, and pillar progress across phone &amp; laptop. Optional — everything still saves locally.</p>
        <button class="ms-btn" id="ms-google">
          <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.5 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.2-.4-4.7H24v9h12.4c-.5 2.9-2.1 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.7 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A23.9 23.9 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>
          Continue with Google
        </button>
        <div class="ms-div">or email link</div>
        <input class="ms-inp" type="email" id="mtt-sync-email" placeholder="you@example.com" autocomplete="email" />
        <button class="ms-btn pri" id="ms-magic">Send Sign-In Link</button>
        <label class="ms-chk"><input type="checkbox" id="mtt-sync-optin" /><span>Optional: save my email for new Matter That Thinks essays</span></label>
        <div class="ms-div">feedback</div>
        <button class="ms-btn sm" id="ms-open-fb">Send Feedback / Report Issue</button>
        <div class="ms-msg" id="mtt-sync-msg"></div>`;
      document.getElementById("ms-close").onclick = closeModal;
      document.getElementById("ms-google").onclick = signInGoogle;
      document.getElementById("ms-magic").onclick = signInMagicLink;
      document.getElementById("ms-open-fb").onclick = () => { modalView = "feedback"; renderModal(); };
    }
    renderModalMsg();
  }

  function openModal() {
    modalView = "sync";
    document.getElementById("mtt-sync-overlay").classList.add("open");
    renderModal();
    if (!sbClient && hasStoredSessionHint()) {
      loadSupabase().then(async sb => {
        const { data } = await sb.auth.getSession();
        currentUser = data && data.session ? data.session.user : null;
        updateFabUI();
        renderModal();
      }).catch(() => {});
    }
  }
  function closeModal() {
    document.getElementById("mtt-sync-overlay").classList.remove("open");
  }

  function hydrateFeaturedEssays() {
    const strips = document.querySelectorAll(".mtt-essay-strip[data-mtt-essay]");
    if (!strips.length) return;
    let jsonUrl = "/mtt-featured.json";
    try {
      const sc = document.querySelector('script[src*="mtt-sync.js"]');
      if (sc && sc.src) jsonUrl = new URL("mtt-featured.json", sc.src).href;
    } catch (e) {}
    fetch(jsonUrl, { cache: "no-store" })
      .then(r => r.ok ? r.json() : null)
      .then(cfg => {
        if (!cfg || typeof cfg !== "object") return;
        const latest = cfg.latest || {};
        const slots = cfg.slots || {};
        strips.forEach(el => {
          const key = el.dataset.mttEssay;
          const slot = slots[key] || {};
          const useLatest = slot.useLatest === true || !slot.url;
          const url = useLatest ? latest.url : slot.url;
          if (!url) return;
          const utm = slot.utm || getUtmSource();
          const sep = url.includes("?") ? "&" : "?";
          el.setAttribute("href", `${url}${sep}utm_source=${encodeURIComponent(utm)}&utm_medium=curated_link`);
          const metaEl = el.querySelector(".es-meta");
          const titleEl = el.querySelector(".es-title");
          const ctaEl = el.querySelector(".es-cta");
          const metaTxt = slot.meta || latest.meta;
          const ctaTxt = slot.cta || latest.cta;
          let titleTxt = useLatest ? latest.title : slot.title;
          if (useLatest && latest.subtitle && key === "mocks") titleTxt = `${latest.title} — ${latest.subtitle}`;
          if (metaEl && metaTxt) metaEl.textContent = metaTxt;
          if (titleEl && titleTxt) titleEl.textContent = titleTxt;
          if (ctaEl && ctaTxt) ctaEl.textContent = ctaTxt;
        });
      })
      .catch(() => {});
  }

  function mount() {
    injectStyles();
    hydrateFeaturedEssays();
    if (!document.getElementById("mtt-sync-fab")) {
      const fab = document.createElement("button");
      fab.type = "button";
      fab.id = "mtt-sync-fab";
      fab.title = "Cloud Sync (Sign in)";
      fab.setAttribute("aria-label", "Cloud Sync");
      fab.innerHTML = `<svg viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><span id="mtt-sync-dot"></span>`;
      fab.onclick = openModal;
      document.body.appendChild(fab);
    }
    if (!document.getElementById("mtt-sync-overlay")) {
      const ov = document.createElement("div");
      ov.id = "mtt-sync-overlay";
      ov.innerHTML = `<div id="mtt-sync-box" role="dialog" aria-modal="true" aria-label="Cloud Sync"></div>`;
      ov.onclick = e => { if (e.target === ov) closeModal(); };
      document.body.appendChild(ov);
    }
    if (!document.getElementById("mtt-sync-banner")) {
      const b = document.createElement("div");
      b.id = "mtt-sync-banner";
      document.body.appendChild(b);
    }
    // Only auto-load SDK if user already has a saved session or just came back from OAuth redirect
    const oauthHash = /access_token=|code=/.test(window.location.hash + window.location.search);
    if (hasStoredSessionHint() || oauthHash) {
      loadSupabase().then(async sb => {
        const { data } = await sb.auth.getSession();
        currentUser = data && data.session ? data.session.user : null;
        updateFabUI();
        if (currentUser) await syncAll("merge");
      }).catch(err => setStatus("err", err.message || String(err)));
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
