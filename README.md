# Express starter

[![Deploy on Weblines](https://img.shields.io/badge/Deploy%20on-Weblines-25e07a?style=for-the-badge)](https://console.weblines.ir/deploy?repo=https://github.com/weblines-cloud/express)

A minimal Node.js + Express 5 API, ready to deploy on [Weblines Cloud](https://weblines.ir).

- Listens on `0.0.0.0` and the `PORT` env var (default `3000`), which is what Weblines expects.
- `GET /health` answers `200` for health checks.
- Builds from the `Dockerfile` in this repo.
- Express 5, ES modules, no build step.
- Closes open requests on `SIGTERM`, so a redeploy does not cut requests in half.

## Deploy

Click **Deploy on Weblines** above, or in the console: **New service → Custom app → Git repo**, paste `https://github.com/weblines-cloud/express`, keep port `3000`.

## Run locally

```bash
npm install
npm run dev
```

---

<div dir="rtl">

## قالبِ API با Express

قالبِ آماده‌ی Node.js و Express 5 برای دیپلوی روی [ابر وب‌لاینز](https://weblines.ir).

- روی `0.0.0.0` و پورتِ متغیرِ `PORT` گوش می‌دهد (پیش‌فرض `3000`)؛ همان چیزی که وب‌لاینز انتظار دارد.
- مسیرِ `/health` برای بررسیِ سلامت جوابِ `200` می‌دهد.
- با `Dockerfile` ِ همین ریپو build می‌شود.
- Express 5 با ES modules، بدونِ مرحله‌ی build.
- با سیگنالِ `SIGTERM` درخواست‌های باز را تمام می‌کند و بعد بسته می‌شود.

### دیپلوی

روی دکمه‌ی **Deploy on Weblines** بزنید، یا در کنسول: **سرویس جدید ← اپلیکیشن ← گیت**، آدرسِ `https://github.com/weblines-cloud/express` را بدهید و پورت را `3000` بگذارید.

</div>
