# CereVista

AI-assisted CT analysis platform inspired by [Methinks AI](https://www.methinks.ai/) — detect large vessel occlusion (LVO) and intracranial hemorrhage (ICH) from non-contrast CT scans.

Frontend follows the **Cohere** design system via [`DESIGN.md`](./DESIGN.md).

## Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 16, TypeScript, Tailwind CSS |
| Backend | FastAPI, Python 3.11+ |
| Design | Cohere DESIGN.md (getdesign) |

## Project structure

```
cerevista/
├── DESIGN.md          # Cohere design system (for AI + dev reference)
├── frontend/          # Next.js app
│   ├── src/app/       # Pages: /, /dashboard, /analyze
│   └── src/components/
└── backend/           # FastAPI API
    ├── main.py
    └── app/
        ├── api/       # REST routes
        ├── models/    # Pydantic schemas
        └── services/  # Analysis logic (mock ML for now)
```

## Quick start

### 1. Backend

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

### 2. Frontend

```bash
cd frontend
cp .env.local.example .env.local   # or copy on Windows
npm install
npm run dev
```

App: http://localhost:3000

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/v1/scans` | List all analyses |
| GET | `/api/v1/scans/{id}` | Get analysis detail |
| POST | `/api/v1/scans/analyze` | Upload CT file for analysis |

## Pages

- **/** — Marketing landing (workflow, features, testimonials)
- **/dashboard** — Scan history and stats
- **/analyze** — Upload CT + view AI predictions

## Current limitations (framework stage)

- ML inference is **mocked** — returns deterministic findings based on file hash
- No DICOM viewer yet
- No auth / multi-tenant support
- Research prototype — **not for clinical use**

## Next steps

1. Integrate real CT segmentation / classification model (PyTorch, MONAI)
2. Add DICOM parsing and slice viewer
3. User authentication and hospital tenant isolation
4. Real-time alerts (WebSocket / Teams integration)
5. Audit logging for regulatory compliance

## Design

UI follows tokens from `DESIGN.md` (Cohere): deep green feature bands, pill CTAs, editorial typography, data-rich dashboard aesthetic.

To regenerate or switch design:

```bash
npx getdesign@latest add <brand>
```
