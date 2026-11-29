# The [TEAM] Awards 2026 — 송년 어워즈 초대 사이트

React + TypeScript(Vite) 정적 사이트. Docker 이미지(nginx)로 빌드해서 k8s에 배포합니다.

```
frontend/
  src/content.ts      ← 사이트 문구는 여기만 고치면 됨 (팀명, 일시, 시상 부문, 숫자, 연혁…)
  src/routes.ts       ← 페이지 목록 (Nav + 라우트가 여기서 같이 생성됨)
  src/pages/          ← HomePage(/), ReviewPage(/review)
  src/components/     ← Nav, Footer, Hero, AwardsCarousel, DotTimeline, Stats, HistoryTimeline
  src/styles.css      ← 시안(reference/styles.css) 그대로
  Dockerfile, nginx.conf
docker-compose.yml
k8s/                  ← namespace, deployment+service, ingress (kustomize)
```

## 로컬 개발

```bash
cd frontend && npm install && npm run dev
```

http://localhost:5173

## Docker

```bash
docker compose up -d --build
```

http://localhost:8080 (포트 변경: `WEB_PORT=3000 docker compose up -d`)

## Kubernetes

1. 이미지 빌드 & 레지스트리 푸시

```bash
docker build -t <registry>/invitation-web:v1 ./frontend
docker push <registry>/invitation-web:v1
```

2. `k8s/kustomization.yaml` 의 `images.newName/newTag` 를 위 이미지로, `k8s/ingress.yaml` 의 `host` 를 실제 도메인으로 수정
3. 배포

```bash
kubectl apply -k k8s
kubectl -n invitation get pods,svc,ingress
```

Docker Desktop k8s / kind 에서 로컬 이미지(`invitation-web:local`)로 바로 테스트하려면 2번은 건너뛰고(kind는 `kind load docker-image invitation-web:local` 먼저), ingress 대신:

```bash
kubectl -n invitation port-forward svc/frontend 8080:80
```

## 페이지 추가 (RSVP, 투표 등)

1. `frontend/src/pages/RsvpPage.tsx` 작성
2. `frontend/src/routes.ts` 의 `ROUTES` 에 `{ path: '/rsvp', label: '참석 회신', title: '참석 회신', Component: RsvpPage }` 추가

응답 저장이 필요해지면 그때 API 서버를 붙이면 됩니다.
