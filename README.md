# TappyType 웹사이트

한글 손글씨를 폰트로 만드는 TappyType의 공식 홈페이지입니다. [한국어](https://tappytype.com/) · [English](https://tappytype.com/en)

## 로컬에서 확인하기

```sh
pnpm install --frozen-lockfile
pnpm dev
```

배포용 빌드를 확인하려면 `pnpm build`를 실행한 뒤 `pnpm preview`로 엽니다.

## 운영 배포

PR을 `main`에 머지하면 Cloudflare Workers가 운영 사이트를 자동 배포합니다. 일반 배포는 별도로 Cloudflare에 로그인하거나 `wrangler deploy`를 실행할 필요가 없습니다.

머지한 뒤에는 배포가 끝났는지 변경한 운영 URL을 직접 열어 확인합니다. 영문 홈페이지 변경은 [tappytype.com/en](https://tappytype.com/en)에서 확인합니다.
