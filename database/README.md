# LinguaGo Database (PostgreSQL 22 Bảng + Bộ Dữ Liệu TOEIC)

## 1. Khởi chạy PostgreSQL 16 + Adminer bằng Docker
Từ thư mục `linguago-web/`:
```powershell
docker compose up -d postgres adminer
```
- **PostgreSQL:** `localhost:5432` · DB: `linguago` · User: `linguago` · Pass: `linguago123` (kết nối trực tiếp bằng DBeaver / pgAdmin / VS Code).
- **Adminer Web UI:** `http://localhost:8080` (System: `PostgreSQL`, Server: `postgres`, User: `linguago`, Pass: `linguago123`, DB: `linguago`).

## 2. Chạy ETL tạo bộ seed TOEIC & nạp vào PostgreSQL
```powershell
python database/scripts/fetch_datasets.py
python database/scripts/build_toeic_seed.py
python database/scripts/verify_db.py --apply-seeds
```
