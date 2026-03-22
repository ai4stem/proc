# ⚛ 물리 힘 다이어그램 학습 앱

AI(Google Gemini)가 생성한 힘 다이어그램으로 물리 개념을 인터랙티브하게 학습하는 교육용 웹앱입니다.

## 주요 기능
- **5가지 물리 시나리오**: 빗면, 줄 연결 물체, 도르래, 자유낙하, 마찰력
- **Gemini AI 이미지 생성**으로 힘 다이어그램 자동 생성
- **단계별 퀴즈** — 정답/오답 피드백, 힌트, 재도전
- **힘 분석 패널** — 작용하는 힘, 합력, 작용-반작용 설명

## 로컬 실행
```bash
npm install
npm run dev
```

## Netlify 배포

### 방법 1: 드래그앤드롭 (가장 빠름)
1. `npm run build` 실행
2. netlify.com → 새 사이트 → `dist` 폴더 드래그앤드롭

### 방법 2: Git 연동 (권장)
1. GitHub에 레포 생성 및 코드 푸시
2. Netlify → "Import from Git"
3. Build command: `npm run build` / Publish directory: `dist`

### 방법 3: CLI
```bash
npm install -g netlify-cli
netlify login && netlify deploy --prod
```

## Gemini API 키 발급
[Google AI Studio](https://aistudio.google.com/app/apikey)에서 무료로 발급
> API 키는 sessionStorage에만 저장되며 서버로 전송되지 않습니다.

## 시나리오 추가
`src/data/scenarios.ts`에 새 항목을 추가하면 자동으로 목록에 표시됩니다.
