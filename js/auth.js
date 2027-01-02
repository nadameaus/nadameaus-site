(function () {
  const cfg = window.NADEMSTECH_SUPABASE || {};
  const ready = !!(window.supabase && cfg.url && cfg.anonKey);
  const $ = (id) => document.getElementById(id);
  const message = $("accountMessage");
  const authPanel = $("otpRequestForm");
  const verifyPanel = $("otpVerifyForm");
  const signedPanel = $("signedInPanel");
  let client = null, mode = "email", pendingIdentity = "";

  function say(text, error) { message.textContent = text || ""; message.classList.toggle("error", !!error); }
  function loading(button, active, label) {
    button.disabled = active;
    button.classList.toggle("is-loading", active);
    if (label) button.querySelector(".button-label").textContent = label;
  }
  function setMode(next) {
    mode = next;
    $("emailMode").classList.toggle("active", mode === "email");
    $("qqMode").classList.toggle("active", mode === "qq");
    $("emailMode").setAttribute("aria-selected", String(mode === "email"));
    $("qqMode").setAttribute("aria-selected", String(mode === "qq"));
    $("emailInputWrap").classList.toggle("hidden", mode !== "email");
    $("qqInputWrap").classList.toggle("hidden", mode !== "qq");
    $("identityLabel").textContent = mode === "email" ? "邮箱地址" : "QQ 号码";
    $("authIdentity").required = mode === "email";
    $("qqNumber").required = mode === "qq";
    say("");
  }
  function showSession(session) {
    const user = session && session.user || null;
    authPanel.classList.toggle("hidden", !!user);
    $("googleLogin").classList.toggle("hidden", !!user);
    document.querySelector(".login-divider").classList.toggle("hidden", !!user);
    document.querySelector(".or-line").classList.toggle("hidden", !!user);
    document.querySelector(".method-tabs").classList.toggle("hidden", !!user);
    verifyPanel.classList.toggle("hidden", !!user || !pendingIdentity);
    signedPanel.classList.toggle("hidden", !user);
    $("accountStatus").classList.toggle("hidden", !!user);
    if (user) $("accountIdentity").textContent = user.email || user.id;
  }
  $("emailMode").addEventListener("click", () => setMode("email"));
  $("qqMode").addEventListener("click", () => setMode("qq"));
  $("changeEmail").addEventListener("click", () => { pendingIdentity = ""; verifyPanel.classList.add("hidden"); authPanel.classList.remove("hidden"); say(""); });

  const phrases = ["化身任何人，创造任何事。", "Devenez qui vous voulez. Créez sans limites.", "Become anyone. Create anything."];
  const typed = $("typedHeading");
  let phraseIndex = 0, charIndex = 0, deleting = false;
  function typeNext() {
    const phrase = phrases[phraseIndex];
    charIndex += deleting ? -1 : 1;
    typed.textContent = phrase.slice(0, charIndex);
    let delay = deleting ? 34 : 66;
    if (!deleting && charIndex === phrase.length) { deleting = true; delay = 1550; }
    else if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 320; }
    window.setTimeout(typeNext, delay);
  }
  typeNext();

  if (!ready) {
    $("googleLogin").disabled = true; $("sendOtp").disabled = true;
    say("登录服务暂不可用，请稍后再试。", true);
    return;
  }
  client = window.supabase.createClient(cfg.url, cfg.anonKey);
  $("googleLogin").addEventListener("click", async () => {
    const button = $("googleLogin"); button.disabled = true; button.classList.add("is-loading");
    const {error} = await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.href.split("#")[0]}});
    if (error) { button.disabled = false; button.classList.remove("is-loading"); say(error.message,true); }
  });
  $("otpRequestForm").addEventListener("submit", async e => {
    e.preventDefault();
    const identity = mode === "qq" ? $("qqNumber").value.trim() + "@qq.com" : $("authIdentity").value.trim();
    if (mode === "qq" && !/^\d{5,12}@qq\.com$/.test(identity)) { say("请输入正确的 QQ 号码。",true); return; }
    if (!identity) return;
    pendingIdentity = identity;
    const button = $("sendOtp"); loading(button,true);
    const {error} = await client.auth.signInWithOtp({email:identity,options:{shouldCreateUser:true}});
    loading(button,false,"发送验证码");
    if (error) { pendingIdentity=""; say(error.message,true); return; }
    authPanel.classList.add("hidden"); verifyPanel.classList.remove("hidden");
    say("验证码已发送，请检查邮箱。"); $("authCode").focus();
  });
  $("otpVerifyForm").addEventListener("submit", async e => {
    e.preventDefault();
    const button=$("verifyOtp"), token=$("authCode").value.trim();
    loading(button,true);
    const {data,error}=await client.auth.verifyOtp({email:pendingIdentity,token,type:"email"});
    loading(button,false,"验证并登录");
    if(error){say(error.message,true);return;}
    pendingIdentity=""; showSession(data.session); say("登录成功。");
  });
  $("signOut").addEventListener("click",async()=>{const {error}=await client.auth.signOut();if(error)say(error.message,true);else{pendingIdentity="";showSession(null);say("已退出登录。");}});
  client.auth.onAuthStateChange((_event,session)=>showSession(session));
  client.auth.getSession().then(({data})=>showSession(data.session));
})();