require('dotenv').config();
const express = require('express');
const { TwitterApi } = require('twitter-api-v2');

const app = express();
app.use(express.json());
app.use(express.static('public'));

function getTwitterClient() {
  const { TWITTER_API_KEY, TWITTER_API_SECRET, TWITTER_ACCESS_TOKEN, TWITTER_ACCESS_TOKEN_SECRET } = process.env;
  if (!TWITTER_API_KEY || !TWITTER_API_SECRET || !TWITTER_ACCESS_TOKEN || !TWITTER_ACCESS_TOKEN_SECRET) {
    return null;
  }
  return new TwitterApi({
    appKey: TWITTER_API_KEY,
    appSecret: TWITTER_API_SECRET,
    accessToken: TWITTER_ACCESS_TOKEN,
    accessSecret: TWITTER_ACCESS_TOKEN_SECRET,
  });
}

app.post('/api/post', async (req, res) => {
  const text = (req.body.text || '').trim();
  if (!text) {
    return res.status(400).json({ error: '投稿内容を入力してください。' });
  }
  if (text.length > 280) {
    return res.status(400).json({ error: '投稿内容は280文字以内にしてください。' });
  }

  const client = getTwitterClient();
  if (!client) {
    return res.status(500).json({
      error: 'API認証情報が設定されていません。.envにTWITTER_API_KEY等を設定してください。',
    });
  }

  try {
    const { data } = await client.v2.tweet(text);
    res.json({ id: data.id });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: '投稿に失敗しました。' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
