# 🏛️ Banking Management System

[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)](https://github.com/features/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## 📖 Project Overview
The **Banking Management System** is a full-stack, production-grade financial technology application designed to demonstrate rigorous backend architecture and premium frontend engineering. Built as a comprehensive monorepo, the system handles secure internal money transfers, dynamic loan processing, and strict role-based access control (RBAC). 

It was engineered with a primary focus on **data integrity, security, and scalability**—showcasing enterprise-level patterns such as double-entry accounting, ACID transactions, and pessimistic concurrency control to prevent race conditions during concurrent financial mutations.

## 🏗️ Architecture & Engineering Rigor
This project goes beyond standard CRUD operations by implementing critical backend concepts required in mission-critical environments:
- **Transactional Integrity**: Financial transfers and loan approvals are wrapped in strict Prisma `$transaction` blocks to ensure atomicity. If a single step fails, the entire transaction rolls back securely.
- **Concurrency Control**: Implemented pessimistic row locking (`SELECT FOR UPDATE`) within the transfer service to prevent race conditions and double-spending anomalies.
- **Double-Entry Accounting**: Maintains exact historical records by creating linked debit and credit transaction logs for every transfer.
- **Immutable Audit Trails**: Utilizes a Global NestJS Interceptor to automatically capture and store immutable logs (including IP, User-Agent, and diffs) of all sensitive mutations across the platform.
- **Algorithmic Complexity**: Features an automated amortization engine that calculates precise EMI schedules (`P * r * (1+r)^n / ((1+r)^n - 1)`) using robust decimal arithmetic to avoid floating-point inaccuracies.

## ✨ Key Features
- **Secure Authentication & RBAC**: JWT-based session management, bcrypt password hashing, and endpoint protection for distinct roles (`CUSTOMER`, `EMPLOYEE`, `MANAGER`, `ADMIN`).
- **Customer Dashboard**: A responsive, modern UI built with Next.js App Router and Tailwind CSS, featuring smooth micro-interactions powered by Framer Motion.
- **Admin Control Center**: A dedicated portal for employees to review KYC applications, monitor real-time fraud alerts, and process loan queues.
- **Statement Generation**: Automated aggregation of historical transaction data, cleanly formatted for PDF/CSV consumption.
- **CI/CD Pipeline**: GitHub Actions workflow orchestrating parallel linting, automated unit testing, and Docker build verifications to ensure mainline stability.

## 📡 API Structure
The NestJS backend exposes a strictly typed RESTful API categorized into distinct domain modules:
- `/api/v1/auth`: Registration and JWT token generation.
- `/api/v1/accounts`: Account creation, balance retrieval, and KYC verification.
- `/api/v1/transfers`: Internal money transfers enforcing ACID compliance and locking.
- `/api/v1/loans`: Application endpoints for customers and review/amortization endpoints for admins.
- `/api/v1/statements`: Date-filtered transaction aggregations.
- `/api/v1/admin/audit-logs`: Highly restricted endpoint for security audits.

## 🚀 Setup Instructions
The entire application infrastructure (Frontend, Backend, PostgreSQL, Redis, and Nginx Reverse Proxy) is containerized and orchestrated via Docker Compose.

### Prerequisites
- [Docker](https://www.docker.com/products/docker-desktop) and `docker-compose` installed.

### Quick Start
1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd banking-management-system
   ```

2. **Boot the Infrastructure:**
   ```bash
   # This will build the multi-stage images, apply database migrations, and boot the proxy.
   docker-compose up --build -d
   ```

3. **Access the Application:**
   - **Frontend UI**: Navigate to `http://localhost`
   - **Backend API**: Accessible natively or via the proxy at `http://localhost/api/v1`

4. **Run API Tests (Optional):**
   Execute the automated QA testing suite to verify system integrity:
   ```bash
   bash scripts/test-api.sh
   ```

---
*Designed & Engineered as a comprehensive showcase of modern full-stack web development and secure software architecture.*
