# 기여 안내

체무는 아르바이트 임금 체불을 막는 일당 보관 서비스입니다. 이슈, 문서 고침, 코드 모두 환영합니다.

## 시작하기

Node.js 22 이상이 필요합니다.

```bash
cd frontend
npm ci
npm run dev        # http://127.0.0.1:3000
```

- 기본 화면은 지갑 없이 쓰는 목데이터 시연입니다.
- `/sepolia`는 Sepolia 테스트넷에 배포된 컨트랙트에 연결합니다. 실제 돈은 오가지 않습니다.
- 자세한 시연 순서는 [frontend/README.md](frontend/README.md)에 있습니다.

## 고치기 전에 확인할 것

```bash
cd frontend
npm run typecheck
npm test           # 금액 규칙과 Sepolia 연동 단위 테스트
npm run build
npm run test:e2e   # 브라우저 테스트, Microsoft Edge 필요
```

풀 리퀘스트를 열면 GitHub Actions가 타입 검사, 단위 테스트, 빌드를 돌립니다.

## 작업 규칙

1. 이슈를 먼저 만들고 브랜치를 따서 작업합니다.
2. 커밋 메시지는 `feat`, `fix`, `docs`, `test`, `chore` 중 하나로 시작합니다.
3. 금액 규칙(`frontend/src/lib/domain.ts`)이나 컨트랙트를 바꾸면 테스트를 함께 올립니다.
4. 병합 전에 다른 파트 한 명 이상의 리뷰를 받습니다.
5. `main`에 직접 푸시하지 않습니다.
6. 개인키, 니모닉, `.env.local`은 올리지 않습니다. 테스트에는 공개 Hardhat 개발 계정만 씁니다.

## 문구와 화면

화면 문구는 [문구와 그림 원칙](docs/문구와_그림_원칙.md)과 [화면기획서](docs/화면기획서.md)를 따릅니다. 알바생 화면과 사장님 화면의 말이 서로 어긋나지 않게 맞춥니다.

## English

Issues and pull requests in English are welcome. Run `npm run typecheck`, `npm test` and `npm run build` in `frontend/` before opening a pull request. Never commit private keys, mnemonics or `.env.local`.
