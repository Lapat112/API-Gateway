# API Gateway & Load Balancer

API Gateway serves as a central component for receiving and managing Requests from Clients before forwarding them to Backend Services. It is developed using **Node.js, Express, and TypeScript**, handling Routing, Security, Request Validation, and communication between Clients and Backend Services.

The system is designed to work with **Nginx Load Balancer**, using three API Gateway Servers that simulate separate servers (Simulated Servers) running independently through Ports 8001, 8002, and 8003, respectively. This allows testing of Request distribution from Nginx to each API Gateway Server and supports testing multi-server operations, as well as exploring future system scalability.

Next.js monitoring dashboard for checking the status of the three API Gateway servers—specifically, identifying active servers and any servers .

## System Architecture

The system architecture is designed with Nginx acting as a Load Balancer, while API Gateway serves as an intermediary for managing Requests before forwarding them to Backend Services.

<img width="1048" height="429" alt="image" src="https://github.com/user-attachments/assets/feefcab2-d46d-4bb0-a929-af55a6d68813" />

### Architecture Components

- **Client:** Responsible for sending Requests from the Frontend, such as React, to the API Gateway.
- **Nginx Load Balancer:** Distributes Requests to all three API Gateway Servers through Upstream Configuration.
- **API Gateway:** Acts as a central point for Request validation, Security, Routing, and communication management with the Backend.
- **Backend Services:** Services responsible for the Business Logic of each system, such as CareerHub and WarehouseManager.
- **Database:** Stores data for each Backend Service using PostgreSQL and MySQL.

## API Gateway Responsibilities

### 1. Request Routing

Manages API routes to forward Requests to the relevant Backend Services based on the Endpoints called by the Client.

<img width="1217" height="481" alt="image" src="https://github.com/user-attachments/assets/7b72c1d3-6e81-4072-b968-db3c91043f59" />

The system uses separate Routing files for each Gateway Server to manage routes and forward Requests.

### 2. Security Management

Manages Request security before forwarding them to Backend Services using Middleware and data validation mechanisms.

Security capabilities include:

- **CORS:** Defines access permissions for API requests from authorized Frontend applications.
- **Helmet:** Adds Security Headers to help protect against HTTP security risks.
- **Rate Limiting:** Limits the number of Requests from Clients to prevent excessive Request submissions.
- **Validation:** Validates incoming data to reduce the risk of invalid or unsafe data before forwarding it to the Backend.
- **DataStore:** Stores data in shared variables for further use.

### 3. Request Management

Manages Request data before forwarding it to Backend Services. Its main responsibilities include:

- Receiving Requests from Clients.
- Validating and managing Request data.
- Passing data through Validation.
- Selecting routes based on Endpoints.
- Forwarding Requests to the relevant Backend.
- Managing Responses received from the Backend.

## Load Balancing

Uses Nginx as a Load Balancer to distribute Requests across all three API Gateway Servers:

- Gateway 1: Port 8001
- Gateway 2: Port 8002
- Gateway 3: Port 8003

This helps reduce the workload on each Gateway and supports service operations across multiple Instances.

## Request Workflow

The following steps describe the system workflow when a Client sends a Request:

1. The Client sends an HTTP Request to Nginx through Port 80.
2. Nginx distributes the Request to the three API Gateway Servers.
3. API Gateway receives the Request and validates the data through Middleware.
4. Security and Validation checks are performed according to the Request type.
5. Routing selects the Backend Service based on the Endpoint.
6. API Gateway forwards the Request to the Backend Service.
7. The Backend processes the Business Logic and communicates with the Database.
8. The Backend sends the Response back to API Gateway.
9. API Gateway sends the Response back to the Client.

## Technologies Used

| Technology | Description |
|---|---|
| Node.js | Runtime for executing JavaScript |
| TypeScript | Used to develop the API Gateway structure |
| Express.js | Framework for managing HTTP Requests and Routing |
| Nginx | Reverse Proxy and Load Balancer |
| CORS | Manages Cross-Origin Resource Sharing |
| Helmet | Adds HTTP Security Headers |
| Express Rate Limit | Limits the number of Requests |
| FastAPI | Backend Services |
| PostgreSQL | Database |
| MySQL | Database |

## Installation

Install the required project dependencies.

**Install Dependencies**

```bash
npm install express express-rate-limit cors helmet
```

**Install TypeScript Type Definitions**

```bash
npm install -D @types/express @types/cors
```

**Install Next.js**

```npm install next react react-dom```

## Running the API Gateway

Use the following command to start all 3 API Gateway Servers.

```bash
npm run APIgateway
```

The system starts all three Gateway Instances through the Script defined in `package.json`.

**Run Next.js**
```bash
npm run dev
```

**Run Nginx**
```bash
start nginx
```

## Nginx Configuration

Configure the Upstream for all three API Gateway Servers so that Nginx can distribute Requests to each Instance.

```nginx
upstream backend_servers {
    server localhost:8001;
    server localhost:8002;
    server localhost:8003;
}

server {
    listen 80;

    location / {
        proxy_pass http://backend_servers;
    }
}
```

## Summary

API Gateway & Load Balancer is an important component of Microservices Architecture. It separates the responsibilities between Clients and Backend Services, allowing Requests, Security, and Routing to be managed centrally. Meanwhile, Nginx distributes Requests across all three API Gateway Servers to improve service flexibility and support future system scalability.
