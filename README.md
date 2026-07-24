# SNS投稿 (@mono_48)

X (Twitter) の @mono_48 アカウントへテキストを投稿するシンプルなWebアプリです。

## セットアップ

```bash
npm install
cp .env.example .env
```

`.env` に X Developer Portal (https://developer.x.com/en/portal/dashboard) で取得した
OAuth 1.0a User Context の認証情報を設定してください。

```
TWITTER_API_KEY=...
TWITTER_API_SECRET=...
TWITTER_ACCESS_TOKEN=...
TWITTER_ACCESS_TOKEN_SECRET=...
```

## 起動

```bash
npm start
```

`http://localhost:3000` を開き、テキストを入力して「投稿する」を押すと
@mono_48 のタイムラインに投稿されます。
