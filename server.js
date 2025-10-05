import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3000;

const publicDir = path.join(__dirname, 'jeju');

app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

app.use('/jeju', express.static(publicDir, {
  index: ['index.json'],
  extensions: ['json'],
  setHeaders: (res) => {
    res.type('application/json');
  }
}));

app.get('/', (req, res) => {
  res.json({
    message: 'Jeju.AI JSON 디렉토리 서버입니다.',
    entry: './jeju/index.json',
    description: 'LLM이 /jeju 경로 하위의 JSON 파일을 탐색할 수 있습니다.'
  });
});

app.listen(PORT, () => {
  console.log(`Jeju.AI JSON 디렉토리를 http://localhost:${PORT}/jeju 에서 제공 중`);
});
