/* =====================================================================
   Rise · Optional accounts (sign up / sign in / sync / delete)

   Accounts are OPTIONAL. Anyone can "Continue without an account" and
   everything stays on their device, exactly as before.

   Cloud mode  – set RISE_CONFIG.accounts.supabaseUrl and supabaseAnonKey
                 (index.html). Uses Supabase Auth: email + password,
                 Google and Apple sign-in, password reset, and a private
                 "profiles" row per user protected by Row Level Security
                 (see supabase/schema.sql).
   Demo mode   – when Supabase isn't set, accounts are saved on this
                 device only, so you can test the whole flow. Nothing is
                 uploaded. Google / Apple need cloud mode.
   ===================================================================== */
const AUTH = (() => {
  const cfg = () => (window.RISE_CONFIG && window.RISE_CONFIG.accounts) || {};
  const cloud = () => !!(cfg().supabaseUrl && cfg().supabaseAnonKey);
  const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  const DEMO_ACC = 'rise.demo.accounts', DEMO_SES = 'rise.demo.session', DEMO_DATA = 'rise.demo.data.';
  let sb = null, user = null, readyP = null, pushT = null, lastSync = 0;
  const subs = [];
  const emit = ev => subs.forEach(f => { try { f(ev, user); } catch(e){ console.error(e); } });
  const ls = { get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch(e){ return d; } },
               set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} },
               del(k){ try { localStorage.removeItem(k); } catch(e){} } };
  const here = () => location.href.split('#')[0].split('?')[0];
  const normEmail = e => String(e || '').trim().toLowerCase();

  function loadSDK(){
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise((ok, bad) => { const s = document.createElement('script'); s.src = SDK; s.onload = ok; s.onerror = () => bad(new Error('Could not load the sign-in service')); document.head.appendChild(s); });
  }
  async function hash(salt, pw){
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pw));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  const friendly = e => {
    const m = (e && (e.message || e.error_description || e)) + '';
    if (/invalid login|invalid credentials/i.test(m)) return 'Email or password is not right.';
    if (/already registered|already exists/i.test(m)) return 'There is already an account with this email. Try signing in.';
    if (/email not confirmed/i.test(m)) return 'Please confirm your email first (check your inbox).';
    if (/password/i.test(m) && /6|8|short|weak/i.test(m)) return 'Please choose a longer password (8 or more characters).';
    if (/rate|too many/i.test(m)) return 'Too many tries. Please wait a minute and try again.';
    if (/fetch|network|load/i.test(m)) return 'No connection. Check your internet and try again.';
    return m || 'Something went wrong. Please try again.';
  };

  /* ---------- start ---------- */
  function init(){
    if (readyP) return readyP;
    readyP = (async () => {
      if (cloud()) {
        try {
          await loadSDK();
          sb = window.supabase.createClient(cfg().supabaseUrl, cfg().supabaseAnonKey,
            { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
          const { data } = await sb.auth.getSession();
          user = data.session ? data.session.user : null;
          sb.auth.onAuthStateChange((ev, ses) => {
            const was = user && user.id; user = ses ? ses.user : null;
            if (ev === 'PASSWORD_RECOVERY') emit('recovery');
            else if ((user && user.id) !== was) emit(user ? 'signed-in' : 'signed-out');
          });
        } catch(e){ console.warn('Accounts offline:', e.message); }
      } else {
        const s = ls.get(DEMO_SES, null), acc = ls.get(DEMO_ACC, {});
        user = s && acc[s.email] ? { id: acc[s.email].id, email: s.email, user_metadata: { name: acc[s.email].name }, demo: true } : null;
      }
      emit('ready');
    })();
    return readyP;
  }

  /* ---------- sign up / in / out ---------- */
  async function signUp({ email, password, name }){
    email = normEmail(email);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please enter a valid email address.');
    if (!password || password.length < 8) throw new Error('Please choose a password with 8 or more characters.');
    await init();
    if (sb) {
      const { data, error } = await sb.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: here() } });
      if (error) throw new Error(friendly(error));
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) throw new Error(friendly('already registered'));
      if (!data.session) return { confirm: true };          // email confirmation is switched on
      user = data.user; emit('signed-in'); return { ok: true };
    }
    const acc = ls.get(DEMO_ACC, {});
    if (acc[email]) throw new Error(friendly('already registered'));
    const salt = Math.random().toString(36).slice(2);
    acc[email] = { id: 'demo-' + Math.random().toString(36).slice(2, 10), name, salt, hash: await hash(salt, password), created: new Date().toISOString() };
    ls.set(DEMO_ACC, acc); ls.set(DEMO_SES, { email });
    user = { id: acc[email].id, email, user_metadata: { name }, demo: true }; emit('signed-in'); return { ok: true };
  }
  async function signIn({ email, password }){
    email = normEmail(email); await init();
    if (sb) {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw new Error(friendly(error));
      user = data.user; emit('signed-in'); return { ok: true };
    }
    const a = ls.get(DEMO_ACC, {})[email];
    if (!a || a.hash !== await hash(a.salt, password)) throw new Error(friendly('invalid login'));
    ls.set(DEMO_SES, { email }); user = { id: a.id, email, user_metadata: { name: a.name }, demo: true }; emit('signed-in'); return { ok: true };
  }
  async function oauth(provider){
    await init();
    if (!sb) throw new Error(`${provider === 'apple' ? 'Apple' : 'Google'} sign-in works once the app owner connects Supabase. In this demo, use email instead.`);
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: here() } });
    if (error) throw new Error(friendly(error));       // the browser now leaves for Google / Apple and comes back signed in
  }
  async function resetPassword(email){
    email = normEmail(email); await init();
    if (!sb) throw new Error('Password reset emails work once the app owner connects Supabase.');
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: here() });
    if (error) throw new Error(friendly(error));
  }
  async function setNewPassword(password){
    if (!password || password.length < 8) throw new Error('Please choose a password with 8 or more characters.');
    const { error } = await sb.auth.updateUser({ password }); if (error) throw new Error(friendly(error));
  }
  async function signOut(){
    await init(); clearTimeout(pushT);
    if (sb) await sb.auth.signOut(); else ls.del(DEMO_SES);
    user = null; emit('signed-out');
  }
  /** Permanently deletes the account and its cloud data (required by the App Store and Google Play). */
  async function deleteAccount(){
    await init(); if (!user) return;
    if (sb) {
      const { error } = await sb.rpc('delete_my_account'); if (error) throw new Error(friendly(error));
      await sb.auth.signOut();
    } else {
      const acc = ls.get(DEMO_ACC, {}); delete acc[user.email]; ls.set(DEMO_ACC, acc);
      ls.del(DEMO_DATA + user.id); ls.del(DEMO_SES);
    }
    user = null; emit('deleted');
  }

  /* ---------- sync ---------- */
  const strip = s => { const c = { ...s }; delete c.lastFired; return c; };   // device-only fields stay on the device
  async function pull(){
    await init(); if (!user) return null;
    if (sb) {
      const { data, error } = await sb.from('profiles').select('data, updated_at').eq('id', user.id).maybeSingle();
      if (error) throw new Error(friendly(error));
      return data ? { data: data.data, at: Date.parse(data.updated_at) } : null;
    }
    const d = ls.get(DEMO_DATA + user.id, null); return d ? { data: d.data, at: d.at } : null;
  }
  async function push(state){
    await init(); if (!user) return;
    const at = new Date().toISOString(), data = strip(state);
    if (sb) {
      const { error } = await sb.from('profiles').upsert({ id: user.id, data, updated_at: at });
      if (error) throw new Error(friendly(error));
    } else ls.set(DEMO_DATA + user.id, { data, at: Date.parse(at) });
    lastSync = Date.now(); emit('synced');
  }
  /** Called on every save: uploads a few seconds later, so quick changes go up together. */
  function queue(state){
    if (!user) return; clearTimeout(pushT);
    pushT = setTimeout(() => push(state).catch(e => console.warn('Sync later:', e.message)), 2500);
  }

  return { init, signUp, signIn, oauth, resetPassword, setNewPassword, signOut, deleteAccount, pull, push, queue,
    on: f => subs.push(f), get user(){ return user; }, get cloud(){ return cloud(); }, get lastSync(){ return lastSync; },
    get providers(){ return { google: cfg().google !== false, apple: cfg().apple !== false }; } };
})();
window.AUTH = AUTH;   // let the app (and save()) find the account system
