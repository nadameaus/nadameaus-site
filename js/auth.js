(function () {
  const cfg = window.NADEMSTECH_SUPABASE || {};
  const ready = !!(window.supabase && cfg.url && cfg.anonKey &&
    !cfg.url.includes("YOUR-PROJECT-REF") && !cfg.anonKey.includes("YOUR_SUPABASE"));
  const $ = (id) => document.getElementById(id);
  const modal = $("accountModal");
  if (!modal) return;
  const status = $("accountStatus");
  const message = $("accountMessage");
  const authPanel = $("authPanel");
  const signedPanel = $("signedInPanel");
  let client = null;
  let currentUser = null;
  let mode = "email";
  let pendingIdentity = "";
  let editingArchiveId = null;

  function say(text, error) {
    message.textContent = text || "";
    message.style.color = error ? "#c03950" : "";
  }
  function setMode(next) {
    mode = next;
    $("identityLabel").textContent = mode === "email" ? "邮箱地址" : "手机号码（含国家区号）";
    const input = $("authIdentity");
    input.type = mode === "email" ? "email" : "tel";
    input.autocomplete = mode === "email" ? "email" : "tel";
    input.placeholder = mode === "email" ? "name@example.com" : "+86 13800138000";
    input.value = "";
    $("otpVerifyForm").classList.add("hidden");
    $("otpRequestForm").classList.remove("hidden");
    say("");
  }
  function showSession(session) {
    const user = session && session.user;
    currentUser = user || null;
    authPanel.classList.toggle("hidden", !!user);
    signedPanel.classList.toggle("hidden", !user);
    if (user) {
      $("accountIdentity").textContent = user.email || user.phone || user.id;
      loadArchives();
    }
    const trigger = $("accountOpen");
    if (trigger) {
      trigger.setAttribute("aria-label", user ? "个人账户与存档" : "登录 / 个人存档");
      trigger.title = user ? "个人账户与存档" : "登录 / 个人存档";
    }
  }
  function open() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    if (!ready) {
      status.textContent = "认证服务尚未配置：请先填写 js/supabase-config.js，并完成 AUTH_SETUP.md 中的 Supabase 设置。";
      return;
    }
    status.textContent = "安全认证服务已连接。选择一种方式登录。";
    client.auth.getSession().then(({data}) => showSession(data.session));
  }
  function close() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
  $("accountOpen").addEventListener("click", open);
  $("accountClose").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  $("emailMode").addEventListener("click", () => setMode("email"));
  $("phoneMode").addEventListener("click", () => setMode("phone"));

  if (!ready) {
    status.textContent = "待配置 Supabase。界面已就绪，但当前不会发送验证码或创建假账户。";
    $("googleLogin").disabled = true;
    $("sendOtp").disabled = true;
    $("sendOtp").textContent = "等待配置认证服务";
    return;
  }

  client = window.supabase.createClient(cfg.url, cfg.anonKey);
  client.auth.onAuthStateChange((_event, session) => showSession(session));
  $("googleLogin").addEventListener("click", async () => {
    say("正在前往 Google 安全授权……");
    const {error} = await client.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.href.split("#")[0] }
    });
    if (error) say(error.message, true);
  });

  $("otpRequestForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const identity = $("authIdentity").value.trim();
    if (!identity) return;
    pendingIdentity = identity;
    $("sendOtp").disabled = true;
    $("sendOtp").textContent = "正在发送……";
    const result = mode === "email"
      ? await client.auth.signInWithOtp({ email: identity, options: { shouldCreateUser: true } })
      : await client.auth.signInWithOtp({ phone: identity, options: { shouldCreateUser: true } });
    $("sendOtp").disabled = false;
    $("sendOtp").textContent = "重新发送验证码";
    if (result.error) { say(result.error.message, true); return; }
    $("otpRequestForm").classList.add("hidden");
    $("otpVerifyForm").classList.remove("hidden");
    say("验证码请求已提交，请检查收件箱或短信。");
  });

  $("otpVerifyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const token = $("authCode").value.trim();
    const params = mode === "email"
      ? { email: pendingIdentity, token, type: "email" }
      : { phone: pendingIdentity, token, type: "sms" };
    const {data, error} = await client.auth.verifyOtp(params);
    if (error) { say(error.message, true); return; }
    showSession(data.session);
    say("登录成功。");
  });

  async function loadArchives() {
    if (!client) return;
    const {data, error} = await client.from("user_archives")
      .select("id, story_id, title, content, updated_at")
      .order("updated_at", {ascending:false});
    const list = $("archiveList");
    list.replaceChildren();
    if (error) { list.textContent = "存档加载失败：" + error.message; return; }
    if (!data || !data.length) {
      const empty = document.createElement("p");
      empty.className = "text-sm opacity-60";
      empty.textContent = "还没有存档。创建第一份故事存档吧。";
      list.append(empty);
      return;
    }
    data.forEach((archive) => {
      const row = document.createElement("article");
      row.className = "archive-row";
      const head = document.createElement("div");
      head.className = "flex items-center justify-between gap-2";
      const title = document.createElement("strong");
      title.textContent = archive.title;
      const date = document.createElement("span");
      date.className = "text-[11px] opacity-60";
      date.textContent = new Date(archive.updated_at).toLocaleDateString();
      head.append(title, date);
      const story = document.createElement("p");
      story.className = "text-[11px] opacity-55 mt-1";
      story.textContent = "故事编号：" + archive.story_id;
      const body = document.createElement("p");
      body.className = "text-sm opacity-80 mt-2 whitespace-pre-wrap break-words";
      const content = archive.content && archive.content.notes ? archive.content.notes : "";
      body.textContent = content || "（空存档，可用于未来独立聊天记录）";
      const actions = document.createElement("div");
      actions.className = "flex justify-end gap-2 mt-3";
      const edit = document.createElement("button");
      edit.type = "button"; edit.textContent = "载入编辑";
      edit.addEventListener("click", () => {
        editingArchiveId = archive.id;
        $("archiveTitle").value = archive.title;
        $("archiveContent").value = content;
        $("archiveForm").querySelector("button[type=submit]").textContent = "保存存档修改";
        $("archiveTitle").focus();
      });
      const del = document.createElement("button");
      del.type = "button"; del.textContent = "删除";
      del.addEventListener("click", async () => {
        if (!confirm("确定删除这份存档吗？此操作不可撤销。")) return;
        const {error: deleteError} = await client.from("user_archives").delete().eq("id", archive.id);
        if (deleteError) say(deleteError.message, true); else { say("存档已删除。"); loadArchives(); }
      });
      actions.append(edit, del);
      row.append(head, story, body, actions);
      list.append(row);
    });
  }

  $("archiveForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = $("archiveTitle").value.trim();
    const notes = $("archiveContent").value;
    if (!title) return;
    const button = $("archiveForm").querySelector("button[type=submit]");
    button.disabled = true;
    if (!currentUser) { say("请先登录后再创建存档。", true); button.disabled = false; return; }
    const payload = {
      user_id: currentUser.id,
      title,
      story_id: editingArchiveId ? undefined : (window.crypto && crypto.randomUUID ? crypto.randomUUID() : "story-" + Date.now()),
      content: { version: 1, kind: "oc_story_archive", messages: [], notes }
    };
    let result;
    if (editingArchiveId) {
      result = await client.from("user_archives").update({title, content: payload.content}).eq("id", editingArchiveId);
    } else {
      result = await client.from("user_archives").insert(payload);
    }
    button.disabled = false;
    if (result.error) { say(result.error.message, true); return; }
    editingArchiveId = null;
    $("archiveForm").reset();
    button.textContent = "创建云端存档";
    say("云端存档已保存。");
    loadArchives();
  });

  $("signOut").addEventListener("click", async () => {
    const {error} = await client.auth.signOut();
    if (error) say(error.message, true); else { say("已退出登录。"); showSession(null); }
  });
  client.auth.getSession().then(({data}) => showSession(data.session));
})();