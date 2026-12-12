# my-api-starter-kit

Express 5 + TypeScript 백엔드 API 시작 템플릿입니다.

## 실행

Node.js 26 이상이 필요합니다.

```bash
npm install
cp .env.example .env
npm run dev
```

상태 확인: `GET http://localhost:4000/api/v1/health`

| 명령어                            | 설명                  |
| --------------------------------- | --------------------- |
| `npm run dev`                     | 개발 서버(watch)      |
| `npm run build` / `npm start`     | 빌드 / 빌드 결과 실행 |
| `npm test`                        | 테스트                |
| `npm run typecheck`               | 타입 검사             |
| `npm run lint` / `npm run format` | 린트 / 자동 수정      |

## 환경 변수

| 이름          | 기본값                  | 설명                                |
| ------------- | ----------------------- | ----------------------------------- |
| `NODE_ENV`    | `production`            | `development`, `test`, `production` |
| `PORT`        | `4000`                  | 서버 포트                           |
| `LOG_LEVEL`   | `info`                  | Pino 로그 레벨                      |
| `CORS_ORIGIN` | `http://localhost:3000` | 허용 출처(쉼표로 구분)              |

새 변수는 `src/config/env.ts`의 스키마에 추가합니다.

## 구조

```
src/
├── config/       환경 변수
├── errors/       AppError
├── lib/          로거, 응답 형식
├── middlewares/  에러 처리, 404, 요청 검증
├── modules/      기능별 route → controller → service
├── routes/       /api/v1 라우터 모음
├── app.ts        앱 조립
└── server.ts     실행과 정상 종료
```

## 응답 형식

```json
{ "success": true, "data": {} }
{ "success": false, "error": { "code": "NOT_FOUND", "message": "..." } }
```

## 모듈 추가

1. `src/modules/<이름>/`에 route, controller, service를 만듭니다. DB를 쓰면 repository를 추가합니다.
2. `src/routes/index.ts`에 라우터를 등록합니다.
3. 입력은 `validate({ body, params, query })`로 검증하고 `res.locals.validated`에서 읽습니다.
4. 예상된 실패는 `throw new AppError(상태, 코드, 메시지)`로 처리합니다.

## 배포 전 확인

- 프록시나 로드밸런서 뒤에서는 `app.set('trust proxy', ...)`를 설정해야 rate limit이 사용자별로 적용됩니다.
- rate limit은 메모리에 저장하므로 서버가 여러 대면 공유 저장소가 필요합니다.
