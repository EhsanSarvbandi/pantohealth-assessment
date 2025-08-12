# IoT Data Management System with NestJS and RabbitMQ

## Project Description

This project is a backend system designed to receive, process, and manage X-Ray data from simulated IoT devices. Data is ingested via a RabbitMQ message broker, processed by a NestJS consumer, stored in a MongoDB database, and managed through a comprehensive RESTful API.

The system is fully containerized using Docker and Docker Compose, allowing the entire stack (backend, producer, database, and message broker) to be launched with a single command. This project was developed as a technical assessment.

## Technologies Used

- **Backend Framework**: NestJS (TypeScript)
- **Message Broker**: RabbitMQ
- **Database**: MongoDB with Mongoose
- **Containerization**: Docker & Docker Compose
- **API Documentation**: Swagger (OpenAPI)
- **Testing**: Jest
- **Validation**: `class-validator` and `class-transformer`

## Prerequisites

To run this project, you will need the following installed on your machine:
- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/) (usually included with Docker Desktop)

## Getting Started

Setting up and running the entire system is streamlined with Docker Compose.

1.  **Clone the repository:**
    ```bash
    git clone <YOUR_REPOSITORY_URL>
    ```

2.  **Navigate to the project's root directory:**
    ```bash
    cd <YOUR_PROJECT_ROOT_FOLDER>
    ```

3.  **Create Environment Files:**
    Copy the example environment files for both the backend and producer services. For this local Docker setup, the default values are sufficient.
    ```bash
    cp pantohealth-backend/.env.example pantohealth-backend/.env
    cp pantohealth-producer/.env.example pantohealth-producer/.env
    ```
4.  **Build and run the application:**
    This single command will build the Docker images and start all the required services.
    ```bash
    docker-compose up --build -d
    ```

Once the command completes, the following services will be available:

-   **Backend API**: `http://localhost:3000`
-   **Swagger API Documentation**: `http://localhost:3000/documents`
-   **RabbitMQ Management Panel**: `http://localhost:15672` (Login with `user` / `password`)
-   The **Producer** service will automatically start sending a new signal every 10 seconds.


## API Endpoints

The API is fully documented with Swagger. You can interact with all endpoints at `http://localhost:3000/documents`.

### Health Check
- `GET /`
  - Checks the application's health status.

### Signals API (`/signals`)
- `GET /signals`
  - Retrieves a list of all signals.
  - Supports filtering and pagination via query parameters.
  - **Example**: `GET /signals?deviceId=iot-device-1&page=1&limit=5`

- `POST /signals`
  - Creates a new signal record.

- `GET /signals/{id}`
  - Retrieves a specific signal by its unique ID.

- `PATCH /signals/{id}`
  - Updates a specific signal by its unique ID.

- `DELETE /signals/{id}`
  - Deletes a specific signal by its unique ID.
