# Nademstech 登录与云端存档配置

当前仓库是静态 GitHub Pages 前端。认证与存档使用 Supabase Auth + Postgres，并由 Row Level Security (RLS) 限制每位用户只能访问自己的存档。

## 1. 创建 Supabase 项目
1. 在 https://supabase.com/dashboard 创建项目。
2. 打开 Project Settings → API，复制 Project URL 与 publishable key（旧项目也可能显示 anon key）。
3. 将两项填入 `js/supabase-config.js`。**不要使用 service_role / secret key。**

## 2. 创建存档表
在 Supabase → SQL Editor 执行仓库中的 `supabase/schema.sql`。该表以 `auth.uid()` 作为所有权边界，开启 RLS 并只允许本人增删改查。

## 3. 配置邮箱验证码
在 Authentication → Providers → Email 启用 Email。将邮件模板调整为发送数字验证码（模板使用 `{{ .Token }}`），而不是只发 magic link。按需配置 SMTP，避免默认邮件发送额度/投递限制。

## 4. 配置 Google 登录
1. 在 Google Cloud Console 创建 OAuth Web Client。
2. 在 Supabase Authentication → Providers → Google 中启用并填写 Client ID / Secret。
3. Google Authorized JavaScript origin 填入网站域名。
4. 将 Supabase 显示的 Callback URL 加入 Google Authorized redirect URIs。
5. 在 Supabase URL Configuration 中将网站地址加入 Redirect URLs。

## 5. 配置手机号短信验证码
在 Supabase Authentication → Providers → Phone 启用 Phone，并接入支持的 SMS 服务商（如 Twilio、Vonage 或 MessageBird）。在服务商控制台配置模板、签名、发送区域和余额。
- 大陆手机号通常需要供应商支持中国大陆路由及当地合规审核；不要假设国际短信服务默认可投递。
- `Nademstech` 是否能作为短信签名/发送方名称由短信服务商、运营商和当地监管审核决定。若不支持，可用服务商批准的签名/默认发送名称。**网站 UI 不会伪造短信发送方。**

## 6. 安全与上线检查
- 保留 RLS，不要关闭策略。
- 为 Auth 配置 CAPTCHA、合理的 OTP 发送频率限制及邮箱/短信反滥用规则。
- Google、邮箱、手机号都必须在 Supabase 控制台完成启用后才会真实可用。
- 登录后可创建、查看、编辑、删除个人云端存档。每份存档具有独立 `story_id`，内容为 JSON：`{ version, kind, messages, notes }`，为以后接入单一 AI 智能体、多个独立故事存档预留结构。
- 本阶段不包含 AI 对话，也不包含聊天消息自动保存；只搭建用户身份和故事存档基础。

## 7. 发布
提交以上配置后，在 Supabase URL Configuration 中确认生产域名正确。若网站使用 GitHub Pages，请使用实际 Pages 域名或自定义域名作为 Site URL。
