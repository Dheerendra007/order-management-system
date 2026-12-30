# Order Management System (OMS)

A scalable, cloud-ready Order Management System built using Java, Spring Boot and Microservices Architecture.

The project demonstrates backend engineering concepts, REST API development, service-to-service communication and distributed system design.

## 🚀 Project Overview

The Order Management System manages the complete order lifecycle, from order creation to notification processing.

The application follows a microservices architecture, where each service is independently developed and deployed.

## 🏗️ Architecture

```text
                 Client
                   |
                   v
             REST APIs
                   |
          +--------+--------+
          |                 |
          v                 v
     Order Service    Notification Service
          |                 |
          v                 |
       Database             |
          |                 |
          +--------+--------+
                   |
                  Kafka
             (Integration)
```

*Architecture will evolve as additional components are implemented.*

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java 21 | Programming language |
| Spring Boot | Backend framework |
| Spring Web | REST API development |
| Spring Actuator | Health monitoring |
| Maven | Build management |
| PostgreSQL | Relational database (planned) |
| Apache Kafka | Event-driven communication (planned) |
| Docker | Containerization (planned) |
| AWS | Cloud deployment (planned) |
| Git & GitHub | Version control |

## 📦 Microservices

### 1. Order Service

Responsible for managing customer orders.

Responsibilities:
- Create new orders.
- Retrieve order details.
- Update order status.
- Manage order lifecycle.
- Publish order events for downstream processing.

### 2. Notification Service

Responsible for processing order-related notifications.

Responsibilities:
- Receive order events.
- Process notification requests.
- Send order confirmation notifications.
- Handle notification failures and retries.

## 📁 Project Structure

```text
order-management-system/
│
├── backend/
│   │
│   ├── order-service/
│   │   ├── src/
│   │   ├── pom.xml
│   │   └── mvnw
│   │
│   └── notification-service/
│       ├── src/
│       ├── pom.xml
│       └── mvnw
│
├── .gitignore
└── README.md
```

## ⚙️ Prerequisites

Install the following tools:

- Java JDK 21
- Maven
- Git
- IntelliJ IDEA or VS Code
- PostgreSQL (when database integration is added)
- Docker (for containerization)

## ▶️ Getting Started

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/order-management-system.git
```

Navigate to the backend:

```bash
cd order-management-system/backend
```

### Run Order Service

```bash
cd order-service
./mvnw spring-boot:run
```

### Run Notification Service

Open another terminal:

```bash
cd notification-service
./mvnw spring-boot:run
```

## 🩺 Health Monitoring

Spring Boot Actuator provides health monitoring endpoints.

```bash
curl http://localhost:8080/actuator/health
```

Expected response:

```json
{
  "status": "UP"
}
```

## 🎯 Key Engineering Concepts

The project will progressively demonstrate:

- Microservices Architecture
- RESTful API Design
- Event-Driven Architecture
- Apache Kafka Messaging
- Database Design and Optimization
- Distributed Transactions and Saga Pattern
- Exception Handling and Resilience
- Logging and Monitoring
- Docker Containerization
- AWS Cloud Deployment
- Scalability and High Availability

## 🗺️ Development Roadmap

- [x] Create backend project structure.
- [x] Generate Order Service.
- [x] Generate Notification Service.
- [ ] Implement Order CRUD APIs.
- [ ] Integrate PostgreSQL.
- [ ] Implement Kafka producer and consumer.
- [ ] Implement notification processing.
- [ ] Add API Gateway.
- [ ] Implement authentication and authorization using JWT.
- [ ] Add Docker and Docker Compose.
- [ ] Deploy microservices on AWS.
- [ ] Implement monitoring and distributed tracing.
- [ ] Add unit and integration tests.

## 👨‍💻 Author

**Dheerendra Kapariya**

Java Backend Developer | Technical Lead | Microservices Architect

**Core Expertise:** Java, Spring Boot, Microservices, Kafka, AWS, Docker and Distributed Systems.
