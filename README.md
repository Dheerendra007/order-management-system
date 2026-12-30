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
| Spring Boot
