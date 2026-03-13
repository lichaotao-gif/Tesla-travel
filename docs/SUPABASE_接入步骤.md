# Supabase 接入具体步骤

按顺序完成下面步骤，即可把 Tesla Travel 的登录/注册接到 Supabase。

---

## 步骤 1：配置环境变量

1. 在 Supabase 打开你的项目 → 左侧 **Project Settings**（齿轮）→ **API**。
2. 复制这两项：
   - **Project URL**（例如 `https://xxxx.supabase.co`）
   - **anon public**（在 Project API keys 里）
3. 在 Tesla Travel 项目根目录创建 `.env.local`（没有的话），内容：

```env
NEXT_PUBLIC_SUPABASE_URL=这里粘贴_Project_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=这里粘贴_anon_public_key
```

4. 保存后**重启一次** `npm run dev`，环境变量才会生效。

---

## 步骤 2：安装依赖

在项目根目录执行：

```bash
npm install @supabase/supabase-js @supabase/ssr
```

---

## 步骤 3：已为你创建好的文件

以下文件已存在，无需自己新建：

| 文件 | 作用 |
|------|------|
| `lib/supabase/client.ts` | 浏览器里用的 Supabase 客户端（登录、读 session、查 profile）。 |
| `lib/supabase/server.ts` | 服务端/SSR 用的 Supabase 客户端（按需在服务端读用户）。 |
| `contexts/AuthContext.tsx` | 已改为：有 `.env.local` 时走 Supabase，没有时走本地 Mock。 |
| `app/login/page.tsx` | 登录页已接 `sendPhoneCode`、邮箱密码登录。 |
| `app/register/page.tsx` | 注册页已接 `sendPhoneCode`、手机号+验证码+密码注册。 |

---

## 步骤 4：认证方式说明（Supabase 与前端对应）

| 前端入口 | Supabase 用法 | 你在 Dashboard 要开的 |
|----------|----------------|------------------------|
| **短信验证码登录** | `signInWithOtp({ phone })` → 用户收到短信后 → `verifyOtp({ phone, token, type: 'sms' })` | Authentication → Providers → **Phone** 开启，并配置 SMS（如 Twilio） |
| **密码登录** | `signInWithPassword({ email, password })` | 使用 **Email** 提供商即可，无需额外配置 |
| **注册** | 手机号：先 `signInWithOtp`，再 `verifyOtp`，再 `updateUser({ password })`；邮箱：`signUp({ email, password })` | 同上是 Phone + Email |
| **微信登录** | `signInWithOAuth({ provider: 'wechat' })` 或自定义 Provider | 需在 Auth → Providers 里配置微信 OAuth（暂无则先保留 Mock） |

当前代码里：

- **密码登录**：账号栏请填**邮箱**，密码栏填密码（Supabase 密码登录只支持 email）。
- **短信登录**：需在 Supabase 里开启 Phone 并配置好 SMS 后才会有真实短信；未配置前可先用 **Email + 密码** 测试。

---

## 步骤 5：在 Supabase 开启 Email 登录（建议先做）

1. 左侧 **Authentication** → **Providers**。
2. 找到 **Email**，打开 **Enable Email provider**。
3. 可选：勾选 **Confirm email**（要求用户点邮件里的链接才生效）；测试阶段可先不勾选，方便直接用邮箱+密码注册/登录。

这样你就可以用「邮箱 + 密码」完成注册和登录。

---

## 步骤 6：本地验证

1. 终端在项目根目录执行：`npm run dev`。
2. 浏览器打开 `http://localhost:3000`。
3. 点击 **注册** → 用**邮箱 + 密码**注册（例如 `test@test.com` / `123456`）。
4. 注册成功后会跳回首页，右上角应显示昵称（或邮箱前缀）。
5. 点击 **退出** 再点 **登录**，用同一邮箱+密码登录，能进即表示 Supabase 认证已打通。

---

## 步骤 7（可选）：开启手机号登录

1. **Authentication** → **Providers** → **Phone** 开启。
2. **Project Settings** → **Auth** → 找到 Phone / SMS 相关配置，按 Supabase 文档接入 Twilio（或其它支持的 SMS 服务）。
3. 配置好后，前端「短信验证码登录」会发真实短信；未配置前该入口可能报错或走测试模式（视 Supabase 当前策略而定）。

---

## 常见问题

- **登录/注册没反应或报错**  
  - 检查 `.env.local` 里 `NEXT_PUBLIC_SUPABASE_URL` 和 `NEXT_PUBLIC_SUPABASE_ANON_KEY` 是否正确、是否重启过 `npm run dev`。  
  - 在浏览器控制台看是否有 CORS 或 401/403，在 Supabase Dashboard → Authentication → Users 看是否已创建用户。

- **“用户已存在”或“Invalid login credentials”**  
  - 邮箱已注册过时用**登录**而不是注册；密码错误时检查是否填对。

- **想清空测试用户**  
  - Supabase → **Authentication** → **Users**，删除对应用户即可；`public.profiles` 里对应行会因外键级联一起删掉。

---

完成步骤 1～6 后，注册/登录/登出都会走 Supabase；行程数据仍可在下一步改为从 Supabase 的 `trips` / `trip_spots` 读写。
