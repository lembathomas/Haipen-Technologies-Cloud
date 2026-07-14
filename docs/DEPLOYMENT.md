# Deployment & Production Guide

This document outlines the deployment strategy, testing requirements, and production infrastructure for the Haipen Cloud ecosystem.

## Docker & Local Development
All services include a standard `Dockerfile` for containerization.
To run the platform locally using Docker Compose, navigate to the root directory and run:
```bash
docker-compose up --build
```
This will spin up all microservices, API Gateway, and frontend UI in an isolated network.

## Kubernetes Architecture
Production deployments are managed via Kubernetes. The `k8s/` directory contains standard manifests:
- **Deployments**: Definitions for scaling microservice pods.
- **Services**: ClusterIP and NodePort definitions for internal networking.
- **Ingress**: NGINX Ingress Controller configuration for routing external traffic based on subdomains and paths.
- **ConfigMaps & Secrets**: Management of environment variables, database URLs, and API keys.
- **HPA**: Horizontal Pod Autoscalers configured to scale services based on CPU/Memory utilization.

## CI/CD Pipeline
Continuous Integration and Deployment are managed via GitHub Actions (`.github/workflows/`).
- **Test Pipeline**: Runs linting (`npm run lint`), unit tests, and integration tests on every PR.
- **Build Pipeline**: Builds Docker images and publishes them to the Container Registry on merge to `main`.
- **Deploy Pipeline**: Updates Kubernetes deployment manifests and applies them to the staging/production clusters.

## Monitoring & Observability
- **Prometheus & Grafana**: Configured to scrape metrics from Node.js applications and Kubernetes components.
- **Loki**: Centralized log aggregation for all microservices.
- **Tracing**: OpenTelemetry configured for distributed tracing across the API Gateway and microservices.

## Testing Strategy
1. **Unit Tests**: Run locally and in CI to validate business logic isolation.
2. **Integration Tests**: Tests database connections and inter-service communication.
3. **E2E Tests**: Cypress configured to test user workflows across the frontend.
4. **Load Testing**: k6 scripts available to simulate high-traffic scenarios on the API Gateway.
