(function () {
  const cfg = window.NADEMSTECH_SUPABASE || {};
  const ready = !!(window.supabase && cfg.url && cfg.anonKey);
  const $ = (id) => document.getElementById(id);
  const message = $("accountMessage");
  const authPanel = $("otpRequestForm");
  const verifyPanel = $("otpVerifyForm");
  const signedPanel = $("signedInPanel");
  let client = null, currentUser = null, mode = "email", pendingIdentity = "", editingArchiveId = null;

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
    currentUser = session && session.user || null;
    authPanel.classList.toggle("hidden", !!currentUser);
    $("googleLogin").classList.toggle("hidden", !!currentUser);
    document.querySelector(".separator").classList.toggle("hidden", !!currentUser);
    document.querySelector(".method-tabs").classList.toggle("hidden", !!currentUser);
    verifyPanel.classList.toggle("hidden", !!currentUser || !pendingIdentity);
    signedPanel.classList.toggle("hidden", !currentUser);
    if (currentUser) {
      $("accountIdentity").textContent = currentUser.email || currentUser.id;
      loadArchives();
    }
  }
  $("emailMode").addEventListener("click", () => setMode("email"));
  $("qqMode").addEventListener("click", () => setMode("qq"));
  $("changeEmail").addEventListener("click", () => { pendingIdentity = ""; verifyPanel.classList.add("hidden"); authPanel.classList.remove("hidden"); say(""); });

  if (!ready) {
    $("accountStatus").textContent = "认证服务尚未配置。";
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
    $("accountStatus").textContent = "验证码已发送至 " + identity;
    say("验证码已发送，请检查邮箱。");
    $("authCode").focus();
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
  client.auth.onAuthStateChange((_event,session)=>showSession(session));
  client.auth.getSession().then(({data})=>showSession(data.session));

  async function loadArchives() {
    const list=$("archiveList"); list.replaceChildren();
    const {data,error}=await client.from("user_archives").select("id,story_id,title,content,updated_at").order("updated_at",{ascending:false});
    if(error){list.textContent="存档加载失败："+error.message;return;}
    if(!data || !data.length){list.textContent="暂无存档。";return;}
    data.forEach(archive=>{
      const row=document.createElement("article");row.className="archive-row";
      const title=document.createElement("strong");title.textContent=archive.title;
      const note=document.createElement("p");note.textContent=(archive.content&&archive.content.notes)||"暂无备注";
      const actions=document.createElement("div");actions.style.cssText="display:flex;justify-content:flex-end;gap:7px;margin-top:9px";
      const edit=document.createElement("button");edit.type="button";edit.textContent="编辑";
      edit.onclick=()=>{editingArchiveId=archive.id;$("archiveTitle").value=archive.title;$("archiveContent").value=(archive.content&&archive.content.notes)||"";$("archiveForm").querySelector("button .button-label").textContent="保存修改";};
      const del=document.createElement("button");del.type="button";del.textContent="删除";
      del.onclick=async()=>{if(!confirm("确定删除这份存档吗？"))return;const {error}=await client.from("user_archives").delete().eq("id",archive.id);if(error)say(error.message,true);else loadArchives();};
      actions.append(edit,del);row.append(title,note,actions);list.append(row);
    });
  }
  $("archiveForm").addEventListener("submit",async e=>{
    e.preventDefault();const title=$("archiveTitle").value.trim(),notes=$("archiveContent").value,button=$("archiveForm").querySelector("button");
    if(!title||!currentUser)return;loading(button,true);
    const content={version:1,kind:"oc_story_archive",messages:[],notes};
    const result=editingArchiveId
      ? await client.from("user_archives").update({title,content}).eq("id",editingArchiveId)
      : await client.from("user_archives").insert({user_id:currentUser.id,title,story_id:crypto.randomUUID?crypto.randomUUID():"story-"+Date.now(),content});
    loading(button,false,editingArchiveId?"保存修改":"创建存档");
    if(result.error){say(result.error.message,true);return;}
    editingArchiveId=null;$("archiveForm").reset();say("已保存。");loadArchives();
  });
  $("signOut").addEventListener("click",async()=>{const {error}=await client.auth.signOut();if(error)say(error.message,true);else{pendingIdentity="";showSession(null);say("已退出登录。");}});
})();