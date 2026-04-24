# Project Directory Structure (Step 1)

```text
shiva-codes/
├── backend/
│   ├── db/
│   │   ├── init.sql
│   │   ├── migrations/
│   │   └── seeds/
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/
│       │   ├── env.js
│       │   ├── db.js
│       │   ├── redis.js
│       │   └── s3.js
│       ├── middleware/
│       │   ├── auth.middleware.js
│       │   ├── error.middleware.js
│       │   ├── rate-limit.middleware.js
│       │   ├── upload.middleware.js
│       │   └── validate.middleware.js
│       ├── modules/
│       │   ├── auth/
│       │   │   ├── auth.routes.js
│       │   │   ├── auth.controller.js
│       │   │   ├── auth.service.js
│       │   │   └── auth.validation.js
│       │   ├── organizations/
│       │   │   ├── organization.routes.js
│       │   │   ├── organization.controller.js
│       │   │   ├── organization.service.js
│       │   │   └── organization.validation.js
│       │   ├── photos/
│       │   │   ├── photos.routes.js
│       │   │   ├── photos.controller.js
│       │   │   ├── photos.service.js
│       │   │   └── photos.validation.js
│       │   ├── matches/
│       │   │   ├── matches.routes.js
│       │   │   ├── matches.controller.js
│       │   │   └── matches.service.js
│       │   └── health/
│       │       └── health.routes.js
│       ├── services/
│       │   ├── ai-client.service.js
│       │   ├── token.service.js
│       │   └── storage.service.js
│       ├── queues/
│       │   ├── photo-processing.queue.js
│       │   └── queue.events.js
│       ├── workers/
│       │   └── photo-processing.worker.js
│       ├── docs/
│       │   └── openapi.yaml
│       ├── tests/
│       │   ├── auth.test.js
│       │   ├── matches.test.js
│       │   └── health.test.js
│       └── utils/
│           ├── logger.js
│           ├── errors.js
│           └── constants.js
├── ai-service/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── routes_faces.py
│   │   │       └── routes_health.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── logging.py
│   │   ├── models/
│   │   │   ├── requests.py
│   │   │   └── responses.py
│   │   ├── services/
│   │   │   ├── deepface_service.py
│   │   │   └── rekognition_service.py
│   │   └── tests/
│   │       ├── test_faces.py
│   │       └── test_health.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── app/
│   │   │   ├── router.jsx
│   │   │   └── providers.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── OrganizationUploadPage.jsx
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── RegisterForm.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── MatchGrid.jsx
│   │   │   │   └── MatchCard.jsx
│   │   │   ├── organization/
│   │   │   │   ├── BulkUploadForm.jsx
│   │   │   │   └── UploadProgress.jsx
│   │   │   └── common/
│   │   │       ├── ProtectedRoute.jsx
│   │   │       ├── Spinner.jsx
│   │   │       └── EmptyState.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useMatches.js
│   │   ├── services/
│   │   │   ├── api-client.js
│   │   │   ├── auth.service.js
│   │   │   ├── matches.service.js
│   │   │   └── upload.service.js
│   │   ├── lib/
│   │   │   ├── validators.js
│   │   │   └── token-storage.js
│   │   └── styles/
│   │       └── index.css
│   └── package.json
├── infra/
│   ├── docker/
│   │   ├── docker-compose.yml
│   │   └── .env.example
│   ├── nginx/
│   │   └── default.conf
│   └── scripts/
│       ├── bootstrap.sh
│       └── wait-for-it.sh
├── PROJECT_STRUCTURE.md
├── feature.txt
└── hello.txt
```
