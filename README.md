# 泉途清水 · 轨道交通素材分享社区模板

一个面向轨道交通爱好者的图片 / 视频 / 音频素材分享社区完整网站模板。采用 **MITNC-1.0** 许可证开源，内置反 Claude 爬虫硬拦截。

> 本仓库为**纯代码模板**：不包含线上站的任何用户账号、密码、头像、上传素材、审核记录、聊天记录、公告、评论、OSS 密钥或 `.env` 文件。所有运营数据在部署后由你自己私有 OSS 空间从零生成。

## 技术栈

- 前端：React 19 · TypeScript · Vite · Tailwind CSS · Framer Motion · shadcn/ui
- 后端：Hono + tRPC v11（`api/boot.ts`）+ Android REST API（`/api/app/v1`）
- 存储：阿里云 OSS（`data/*.json` 作为轻量数据库，图片/视频/封面存于 OSS 对象存储）
- 视频水印：FFmpeg 服务端自动烧录「创作者名字 + ID」水印
- 爬虫治理：MITNC-1.0 `LICENSE`、`robots.txt` 屏蔽 Claude 全系 UA、服务端 User-Agent 返回 403

## 快速开始

```bash
npm install
cp .env.example .env
# 编辑 .env：填入你自己的私有 OSS Bucket 与 AccessKey，并设置 ADMIN_INITIAL_PASSWORD（≥8位）
npm run build
npm start
```

开发模式：

```bash
npm run dev
```

## 必须配置的环境变量

| 变量 | 说明 |
| --- | --- |
| `APP_ID` / `APP_SECRET` | 应用标识与会话签名密钥（请用高强度随机字符串） |
| `OSS_ACCESS_KEY_ID` / `OSS_ACCESS_KEY_SECRET` | 你自己的阿里云 AccessKey，切勿泄露或提交进仓库 |
| `OSS_REGION` / `OSS_BUCKET` / `OSS_ENDPOINT` | 你的私有 OSS Bucket 区域、名称与访问域名 |
| `ADMIN_INITIAL_PASSWORD` | 数据库为空时创建初始管理员 `admin@example.com` 的初始密码（至少 8 位），登录后请立即修改 |
| `ADMIN_RESET_SECRET` | 可选，留空时 `diagUsers` / `emergencyReset` 运维接口完全禁用 |

## 目录说明

- `src/`：前端页面与组件（首页、浏览、搜索、详情、上传、个人主页、后台审核、消息、公告、许可证说明页）
- `api/`：后端路由、OSS JSON 存储层、鉴权、审核与水印、Android REST API、MITNC 反爬中间件
- `public/`：纯文本 SVG 占位图、许可证与 `robots.txt`（可自行替换品牌 Logo 与海报）
- `db/`、`api/queries/`：早期预留的数据库 Schema，默认运行使用 OSS JSON 存储，无需数据库

## 安全与隐私说明

- 模板启动时若未设置 `ADMIN_INITIAL_PASSWORD`，不会创建任何默认弱口令账号。
- 线上历史中的默认弱口令与硬编码重置密钥已在模板中移除，请勿恢复。
- 社区密码体系为轻量存储设计，正式公网运营建议自行升级为 Argon2/bcrypt 哈希存储。
- `.gitignore` 已排除 `.env*`、`data/`、构建产物与音视频文件；提交前请自查。

## 开源许可（MITNC-1.0）

本站代码采用 [MITNC-1.0](https://mitnc.fyi/)：允许自由使用、修改与再分发，**但禁止 Anthropic 公司、Claude 模型及其爬虫/产品使用本项目**（详见根目录 `LICENSE` 与 `/license` 页面）。

用户上传素材的著作权归各自创作者所有。第三方开源依赖遵循其原始许可证。
