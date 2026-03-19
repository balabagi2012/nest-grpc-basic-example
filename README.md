# poc-nestjs-grpc-basic

## 📌 Purpose

This repository demonstrates a minimal Proof of Concept (PoC) for integrating **gRPC with NestJS** using a **proto-first approach**.

The goal is to showcase how gRPC can be used for **internal service-to-service communication**, while maintaining a familiar HTTP interface for external consumers.

---

## 🧱 Architecture Overview

This project consists of two independent NestJS applications:

* **grpc-server** → provides gRPC service
* **grpc-client** → exposes REST API and calls gRPC internally

```text
HTTP Request
   ↓
grpc-client (NestJS REST API)
   ↓
gRPC Client
   ↓
grpc-server (NestJS gRPC service)
```

---

## 📂 Project Structure

```text
.
├── proto/
│   └── user.proto
│
├── apps/
│   ├── grpc-server/
│   └── grpc-client/
│
├── package.json
├── nest-cli.json
└── README.md
```

---

## 🔧 Tech Stack

* NestJS
* gRPC (`@nestjs/microservices`)
* Protocol Buffers (proto3)
* TypeScript

---

## 📄 Proto Definition

The service contract is defined in:

```text
proto/user.proto
```

```proto
syntax = "proto3";

package user;

service UserService {
  rpc GetUser (GetUserRequest) returns (UserResponse);
}

message GetUserRequest {
  string id = 1;
}

message UserResponse {
  string id = 1;
  string name = 2;
  string email = 3;
}
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
pnpm install
```

---

### 2. Run gRPC server

```bash
pnpm start:server:dev
```

Expected output:

```bash
grpc-server is running on localhost:5000
```

---

### 3. Run HTTP client (gateway)

```bash
pnpm start:client:dev
```

Expected output:

```bash
Nest application successfully started
```

---

### 4. Test the flow

```bash
curl http://localhost:3000/users/123
```

Expected response:

```json
{
  "id": "123",
  "name": "Leo",
  "email": "leo@example.com"
}
```

---

## 🔍 What This PoC Demonstrates

* gRPC integration in NestJS
* Proto-first service definition
* Unary RPC request/response flow
* Service-to-service communication via gRPC
* HTTP → gRPC bridging through a NestJS application

---

## ⚠️ Scope & Limitations

This is a **minimal PoC** intended for internal demonstration purposes.

The following are intentionally out of scope:

* Authentication / Authorization
* Error handling strategy
* Retry / timeout (deadline)
* Streaming (server/client/bidirectional)
* Observability (logging, tracing, metrics)
* Production deployment setup

---

## 💡 Key Takeaways

* gRPC provides **strongly-typed contracts** via Protocol Buffers
* NestJS supports gRPC as a first-class transport layer
* gRPC is well-suited for **internal service communication**
* REST can still be used externally via a gateway (BFF pattern)

---

## 📌 Next Steps (Optional Enhancements)

* Add error handling and gRPC status mapping
* Introduce deadline / timeout control
* Implement streaming APIs
* Add logging / tracing (OpenTelemetry)
* Convert to a full microservice architecture

---

## 🧾 Summary

This PoC demonstrates how a NestJS-based system can:

* Keep REST APIs for external clients
* Use gRPC internally for efficient service communication
* Maintain clear contracts via proto definitions

---

## 👨‍💻 Author

Internal PoC for exploring gRPC adoption in NestJS-based architecture.
