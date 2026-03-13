# Tesla Travel × Supabase 接入说明

用 [Supabase](https://supabase.com/) 为项目提供数据库和认证（注册/登录）。按下面步骤在 Supabase 创建项目并执行建表，再在本项目里配置环境变量即可对接。

---

## 一、在 Supabase 创建项目

1. 打开 **https://supabase.com/**，登录后点击 **Start your project**。
2. 新建 Organization（没有的话）→ **New project**。
3. 填写：
   - **Name**：例如 `tesla-travel`
   - **Database Password**：设一个强密码并保存好
   - **Region**：选离你用户近的
4. 创建完成后进入项目 **Dashboard**。

---

## 二、开启认证方式（登录/注册）

在左侧 **Authentication** → **Providers** 中按需开启：

| 方式       | 说明 |
|------------|------|
| **Phone**  | 短信验证码登录。需在 **Project Settings → Auth → Phone** 里配置 SMS 提供商（如 Twilio），否则先用 Mock/测试模式。 |
| **Email**  | 邮箱+密码 或 邮箱 Magic Link。对应前端的「密码登录」可用 Email + Password。 |
| **WeChat** | 微信登录需在 **Providers** 里添加自定义 OAuth（或第三方 WeChat Provider），按 Supabase 文档配置。 |

建议先开 **Email**，用「邮箱 + 密码」完成注册/登录联调，再配置 Phone / 微信。

---

## 三、执行建表 SQL

1. 在 Supabase Dashboard 左侧点 **SQL Editor**。
2. 点 **New query**，把项目里的 `supabase/migrations/001_initial.sql` 整段复制进去。
3. 若你还没建过 `profiles`，可直接执行整段；若已存在表，可只执行缺失部分或先删表再执行（注意会清空数据）。
4. 点击 **Run** 执行。

执行后会得到：

- **profiles**：用户扩展表（手机号、昵称），与 `auth.users` 一对一。
- **trips**：行程表，字段与前端 `Trip` 对应（含 `request`、`status`、`visibility`、费用与目的地攻略等）。
- **trip_spots**：每条行程的推荐点（景点/美食），含到达时间与真实花销。
- **RLS 策略**：用户只能读写自己的行程与 profile；其他人只能读「公开且已完成」的行程及对应 spots。

---

## 四、本机环境变量

在项目根目录创建 `.env.local`（不要提交到 Git），填入 Supabase 项目地址和 anon key：

```env
# Supabase（在 Dashboard -> Project Settings -> API 里复制）
NEXT_PUBLIC_SUPABASE_URL=https://你的项目id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 anon key
```

- **NEXT_PUBLIC_SUPABASE_URL**：Project Settings → API → Project URL  
- **NEXT_PUBLIC_SUPABASE_ANON_KEY**：Project Settings → API → Project API keys → `anon` `public`

---

## 五、表结构与当前前端的对应关系

| 前端（当前 Mock） | Supabase |
|-------------------|----------|
| 用户 id / phone / nickname | `auth.users` + `public.profiles`（id 同 auth.users） |
| 行程 Trip（id, request, status, visibility, 费用, equipment, destinationGuide, spots） | `public.trips`（request 等为 jsonb）+ `public.trip_spots` |
| 攻略广场「公开攻略」 | 查询 `trips` 且 `visibility = 'public'` 且 `status = 'completed'` |

后续把前端的「登录/注册」改为调用 Supabase Auth（见下方参考），把「我的行程」和攻略生成改为读写 `trips` / `trip_spots` 即可。

---

## 六、后续：在前端接 Supabase Auth 与数据库

1. **安装依赖**  
   ```bash
   npm install @supabase/supabase-js @supabase/ssr
   ```

2. **创建 Supabase 客户端**  
   - 浏览器用：`@supabase/supabase-js` 的 `createBrowserClient`（或项目内已有的 `lib/supabase/client.ts`）。  
   - 服务端/SSR 用：`@supabase/ssr` 的 `createServerClient`，在 Next.js 的 cookie 中读写 session。

3. **认证对接**  
   - **短信验证码**：`supabase.auth.signInWithOtp({ phone: '+86...' })`，用户输入验证码后用 `supabase.auth.verifyOtp({ phone, token, type: 'sms' })`。  
   - **密码登录**：`supabase.auth.signInWithPassword({ email, password })`；注册：`supabase.auth.signUp({ email, password })`。  
   - **微信**：使用 Supabase 的 OAuth 或自定义 Provider（若已配置）。

4. **同步 profile**  
   建表 SQL 里已通过触发器在 `auth.users` 插入时自动插入 `public.profiles`。前端登录后用 `auth.getUser()` 的 `id` 查/更新 `profiles` 表即可展示昵称、手机号。

5. **行程读写**  
   - 生成攻略：`insert` 到 `trips`，再批量 `insert` 到 `trip_spots`。  
   - 我的行程：`select * from trips where user_id = auth.uid()`。  
   - 攻略广场：`select * from trips where visibility = 'public' and status = 'completed'`（可连表 `trip_spots` 算 spotsCount 等）。

按上述步骤创建 Supabase 项目、执行 `001_initial.sql`、配置 `.env.local` 后，就具备了和当前项目对应的注册登录与行程/攻略数据表，再按第六步接前端即可。
