# Quizzion

Quizzion is a collaborative study platform for creating, discovering, and practicing question sets. Learners can revise with flashcards, a matching game, or a quiz with answer feedback and a results recap.

This full-stack team project was developed with [@Alexandre2M](https://github.com/Alexandre2M) and combines an Angular frontend, a Spring Boot API, and a MySQL database. The [original team repository](https://github.com/Alexandre2M/Quizzion) contains the shared source and project history.

## Features

- Search public question sets and user profiles.
- Create, save, and review question sets.
- Study with flip-through flashcards.
- Match question-and-answer pairs in Memory (sets need at least 12 questions).
- Take a quiz with immediate answer feedback and a results recap.

## Demo

### Sign in

![Quizzion sign-in flow](docs/demo/login.webp)

### Explore sets and create questions

![Browse question sets and create questions](docs/demo/menu.webp)

### Memory

![Match question-and-answer cards in Memory](docs/demo/memory.webp)

### Quiz

![Answer questions in a quiz](docs/demo/exam.webp)

### Flashcards

![Review a question with flashcards](docs/demo/flashcards.webp)

## Stack

- **Frontend:** Angular 20, Angular Material, TypeScript, RxJS
- **API:** Java 21, Spring Boot 3.5
- **Database:** MySQL

## Run locally

> **Security warning — local development only:** The MySQL container publishes host port `7070`, the API listens on `8090`, and the Angular development server uses `4200`. Depending on host binding and firewall rules, these ports may be reachable from other devices on your network. Do not expose or port-forward them to the Internet; use only on a trusted network and stop the services when finished. The included database and seeded account credentials are demo-only, and this prototype stores and checks passwords in plaintext. Never use real or reused passwords.

### Prerequisites

- Node.js 20.19+ (or 22.12+ / 24+) and npm
- Java 21
- Docker with the Compose plugin

### 1. Start MySQL

From the repository root:

```bash
cd Code/SpringBoot
docker compose up -d mysqldb
```

### 2. Start the API

In a second terminal:

```bash
cd Code/SpringBoot
SPRING_DATASOURCE_URL=jdbc:mysql://127.0.0.1:7070/quizziondb \
SPRING_DOCKER_COMPOSE_ENABLED=false \
bash ./mvnw -Dmaven.compiler.proc=full spring-boot:run
```

The API listens on `http://localhost:8090`.

### 3. Start the frontend

In a third terminal:

```bash
cd Code/Angular/Quizzion
npm ci
npm start
```

Open `http://localhost:4200` and register a local account to use the protected pages. The backend initializes example question sets for local exploration.

> **Database note:** The current Spring configuration uses `create-drop`, so database contents are recreated when the API starts and discarded when it stops.
