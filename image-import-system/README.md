# Scalable Image Import System

## Live URL
(Not deployed due to local Docker/WSL limitations)

## Architecture
Frontend → API Gateway → Queue → Import Worker → S3 + PostgreSQL

## Services
- API Gateway (Node.js)
- Import Worker (Async)
- PostgreSQL
- Frontend (React)

## Scalability
- Async worker based import
- Horizontal scaling supported
- Retry & fault tolerance ready

## Docker
All services are dockerized.
Local Docker execution may fail on Windows due to WSL2 issues.
Design is cloud-ready (ECS / Kubernetes / Railway).

## APIs
POST /import/google-drive  
GET /images
