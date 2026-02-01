# Mini‑Nest (Educational Framework)

A minimal, **NestJS‑inspired backend framework** built on top of **Express** to deeply understand how Nest works internally.

This project was created as an **educational assignment**, but it goes beyond the minimum requirements and implements a full request lifecycle similar to NestJS core.

---

## Instalation

```bash
npm i       # install deps
npm run dev # start dev server on http://localhost:8081/api/books
```

## Goals

- Understand **IoC / DI** and metadata‑driven architecture
- Recreate the **NestJS request pipeline** step by step
- Learn how **guards, pipes, interceptors and filters** interact
- Separate **platform (Express)** from **framework logic**

---

## Features

### Dependency Injection (IoC)

- Custom DI container
- `@Injectable()` decorator
- Constructor‑based injection
- Singleton scope (by default)
- Circular dependency detection

### Controllers & Routing

- `@Controller(prefix)`
- HTTP method decorators: `@Get`, `@Post`, `@Put`, `@Delete`
- Metadata‑based route registration
- Express adapter layer

### Pipes

- `PipeTransform` interface
- `@UsePipes()` (global / controller / method)
- Parameter‑level pipes: `@Body('field', Pipe)`
- Automatic pipe execution per argument
- Validation example using Zod
- Examples:
  - `CreateBookPipe`
  - `IdToNumberPipe`
  - `TitlePipe`

### Guards

- `CanActivate` interface
- `@UseGuards()` (global / controller / method)
- `ExecutionContext` abstraction
- Role‑based authorization example
- Examples:
  - `ApiKeyGuard`
  - `RolesGuard`

### Interceptors

- `Interceptor`‑like abstraction
- Before / after handler execution
- Fully async interceptor chain
- Examples:
  - `TimingInterceptor`
  - `WrapResponseInterceptor`

### Exception Filters

- `ExceptionFilter` interface
- Global exception filter
- Unified HTTP error response format
- Custom `HttpException` + subclasses
- Safe handling of unknown errors (500)
- Examples:
  - `GlobalExceptionFilter`

---

## Request Lifecycle

Each HTTP request goes through the following pipeline:

```
Request
  ↓
Guards
  ↓
Interceptors (before)
  ↓
Pipes (per parameter)
  ↓
Controller Handler
  ↓
Interceptors (after)
  ↓
Exception Filters (if error)
  ↓
HTTP Response
```

This closely mirrors the real NestJS internal flow.

---

## ExecutionContext

A minimal abstraction compatible with NestJS concepts:

```ts
interface ExecutionContext {
  getClass(): Function;
  getHandler(): Function;
  switchToHttp(): {
    getRequest(): Request;
    getResponse(): Response;
  };
}
```

Allows guards, interceptors and filters to be platform‑agnostic.

---

## Error Handling Philosophy

- Business logic **throws exceptions** (`HttpException` or subclasses)
- Guards, pipes, services and controllers are free to `throw`
- A **global exception filter** converts errors into HTTP responses
- Express `errorMiddleware` is kept only as a last‑resort fallback

---

## Example: Not Found Handling

```ts
if (!book) {
  throw new NotFoundException({ message: "Book not found", id });
}
```

Handled automatically by the global exception filter → `404` response.

---

## Tech Stack

- Node.js
- TypeScript
- Express
- reflect‑metadata
- Zod (for validation example)

---

## What This Project Is NOT

- Not a full NestJS replacement
- No RxJS / Observables
- No module imports/exports graph
- No request‑scoped providers

These were intentionally skipped to keep focus on **core concepts**.

---

## Assignment Status

✔ Dependency Injection
✔ Controllers & Routing
✔ Pipes
✔ Guards
✔ Interceptors
✔ Exception Filters

**Assignment completed and exceeded.**

---

## 📌 Key Takeaway

This project demonstrates **understanding of NestJS architecture**, not just usage of decorators.

> The goal was to learn _why_ Nest works — not just _how_ to use it.

---

## 📄 License

Educational / learning purpose.
