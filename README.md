# Digital Wallet Platform

A comprehensive fintech platform for digital wallet management, featuring transaction handling, balance tracking, and financial dashboard capabilities.

## Table of Contents

- [Technology Stack](#technology-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Technical Decisions](#technical-decisions)
- [API Documentation](#api-documentation)
- [Error Handling](#error-handling)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security** (JWT authentication)
- **Spring Data JPA**
- **PostgreSQL 15**
- **Flyway** (Database migrations)
- **Swagger/OpenAPI** (API documentation)

### Frontend
- **React 18** with **TypeScript**
- **Vite** (Build tool)
- **React Router** (Routing)
- **Tailwind CSS** (utility-first styling)
- **Axios** (HTTP client)
- **Recharts** (Data visualisation)
- **React Hook Form + Zod** (Form validation)
- **React i18next** (Internationalisation - EN, PT-BR, PT-PT)
- **Vitest** (Testing framework)

## Features

### Authentication & User Management
- User registration with comprehensive form (14 countries supported)
- JWT-based authentication
- Multi-step registration process (Personal Data → Address → Security)
- Automatic postal code lookup (Brazil)
- Document, phone, and postal code formatting per country

### Wallet Management
- Real-time balance tracking
- Transaction history with filtering
- Income and expense categorisation
- Custom category creation
- Balance validation (prevents negative balances)

### Payments (Simulated)
- **PIX** payments (Brazil instant payment system)
- Bank transfers
- Bill payments (boleto)
- Payment history

### Financial Dashboard
- Income vs expense charts
- Category-based spending analysis
- Transaction trends over time
- Period filtering (current month, last month, custom range)

### User Experience
- **Mobile-first** responsive design
- **WCAG 2.1 AA** accessibility compliance (semantic HTML, ARIA, focus management, live regions for toasts)
- **Multi-language support** (English, Brazilian Portuguese, European Portuguese)
- Nubank-inspired modern UI
- Smooth animations and transitions
- Touch-friendly interface
- **Toast notifications** for success and error feedback (accessible, auto-dismiss)
- **404 page** for unknown routes with navigation options
- **Loading skeletons** for better perceived performance

## Project Structure

```
fintech-digital-wallet/
├── backend/                    # Spring Boot application
│   ├── src/main/java/com/fintech/wallet/
│   │   ├── domain/            # Domain entities, business rules, exceptions
│   │   ├── application/       # Use cases and business services
│   │   ├── infrastructure/    # Persistence, security, mappers, exception handler
│   │   └── interfaces/        # REST controllers and DTOs
│   └── src/main/resources/
│       ├── db/migration/      # Flyway migrations
│       └── application.yml
├── frontend/                   # React + TypeScript application
│   └── src/
│       ├── app/
│       │   ├── core/          # Services, auth, guards, context (toast)
│       │   ├── shared/        # Reusable components (Button, Card, Input, Toast, Skeleton)
│       │   ├── features/      # Feature-based modules
│       │   │   ├── auth/      # Authentication
│       │   │   ├── home/      # Home page
│       │   │   ├── payments/  # Payment processing
│       │   │   ├── transactions/ # Transaction management
│       │   │   ├── dashboard/ # Financial dashboard
│       │   │   └── wallet/    # Wallet balance
│       │   └── layouts/        # Application layouts
│       ├── i18n/              # Internationalisation config
│       └── styles/            # Global styles and tokens
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

- **Java 17+**
- **Node.js 18+**
- **Docker** and **Docker Compose** (for PostgreSQL)

### Backend Setup

1. **Start PostgreSQL using Docker:**
```bash
docker-compose up -d postgres
```

2. **Configure environment variables:**
Create a `.env` file in the `backend/` directory or configure in `application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/wallet_db
    username: wallet_user
    password: wallet_pass
  jpa:
    hibernate:
      ddl-auto: validate
```

3. **Run the backend:**
```bash
cd backend
./mvnw spring-boot:run
```

The backend will be available at `http://localhost:8080`

**Swagger UI:** `http://localhost:8080/swagger-ui/index.html`

### Frontend Setup

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Configure environment variables:**
Create a `.env` file in the `frontend/` directory:
```env
VITE_API_URL=http://localhost:8080/api
```

3. **Run in development mode:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Environment Variables

| Variable | Where | Description |
|----------|--------|-------------|
| `VITE_API_URL` | Frontend | Base URL da API (ex: `http://localhost:8080/api`). Em desenvolvimento, o proxy do Vite pode ser usado sem variável. |
| `spring.datasource.url` | Backend | JDBC URL do PostgreSQL (ex: `jdbc:postgresql://localhost:5432/wallet_db`) |
| `spring.datasource.username` | Backend | Usuário do banco |
| `spring.datasource.password` | Backend | Senha do banco |
| `jwt.secret` (opcional) | Backend | Chave secreta para assinatura do JWT (ver `application.yml`) |

### Running Tests

**Backend:**
```bash
cd backend
./mvnw test
```

**Frontend:**
```bash
cd frontend
npm test
```

## Technical Decisions

### Architecture

- **Backend:** Clean Architecture with clear separation between domain, application, infrastructure, and interfaces
- **Frontend:** Feature-based architecture with separation between core, shared, and feature modules

### Code Quality Principles

1. **Clarity over cleverness:** Simple, readable code
2. **Single responsibility:** Small, focused functions and components
3. **Readability over writability:** Prioritise code readability
4. **Component size:** Maximum 150 lines per component
5. **Function size:** Maximum 20-30 lines per function

### Security

- JWT token-based authentication
- Dual validation (frontend + backend)
- BCrypt password hashing
- CORS configuration
- Input validation with Bean Validation
- SQL injection prevention via JPA

### Accessibility

- Semantic HTML
- Labels on all inputs
- ARIA labels where necessary
- Visible focus indicators
- Minimum contrast ratio 4.5:1
- Keyboard navigation support
- Screen reader compatibility

### Business Rules

- **Balance cannot be negative:** Validation in `WalletService` before creating debit transactions
- **Valid transactions:** Amount > 0, Type required, category validation
- **Authentication required:** All routes (except auth) require valid JWT token

### Styling

- **100% Tailwind CSS:** Utility-first approach
- **Minimal custom CSS:** Only for complex animations and pseudo-elements
- **Design tokens:** CSS variables for consistent theming
- **Responsive design:** Mobile-first approach with breakpoints

## API Documentation

API documentation is available via Swagger:

- **Swagger UI:** `http://localhost:8080/swagger-ui/index.html`
- **OpenAPI JSON:** `http://localhost:8080/api-docs`

### Main Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

#### Wallet
- `GET /api/wallet/balance` - Get wallet balance (protected)

#### Transactions
- `POST /api/transactions` - Create transaction (protected)
- `GET /api/transactions` - List transactions with filters; query params: `type`, `categoryId`, `startDate`, `endDate`, `limit` (protected)

#### Categories
- `GET /api/categories` - List categories (protected)

#### Dashboard
- `GET /api/dashboard` - Get dashboard data (protected)

#### Payments
- `POST /api/payments` - Create payment (protected)
- `GET /api/payments` - List payments (protected)

### Error Handling

As respostas de erro da API seguem o formato padronizado `ApiErrorDTO`:

```json
{
  "timestamp": "2025-02-28T12:00:00Z",
  "status": 422,
  "error": "Unprocessable Entity",
  "message": "Saldo insuficiente. Saldo atual: 100.00",
Fix the following issues. The issues can be from different files or can overlap on same lines in one file.

- Verify each finding against the current code and only fix it if needed.

In @README.md around lines 158 - 162, The fenced code block that shows the environment variable (the block containing "VITE_API_URL=http://localhost:8080/api") is missing a language specifier; update the README.md code fence from ``` to a language-specified fence such as ```bash or ```env so the snippet renders with proper syntax highlighting and improved readability (update the specific fenced block shown in the diff).

- Verify each finding against the current code and only fix it if needed.

In @README.md around lines 82 - 110, The fenced code block in README.md that shows the project tree lacks a language specifier; update that block by adding an explicit language tag (e.g., use "text" or "bash") after the opening triple backticks so the snippet renders correctly (replace the existing "```" with "```text" or similar) while keeping the content of the directory tree unchanged.

- Verify each finding against the current code and only fix it if needed.

In @frontend/src/app/features/home/pages/HomePage.tsx around lines 71 - 76, The "Transfer" action object (icon: Send, label: t('home.transfer')) currently repeats the label in description and reuses the Pay route (onClick: () => navigate('/payments')); update the action so description uses the correct translation key (e.g., description: t('home.transferDescription') or the proper key your i18n uses) and/or point onClick to the correct route (e.g., navigate('/transfer')) as intended; also ensure the chosen translation key exists in the locale files and adjust tests/components that depend on this action if necessary.

- Verify each finding against the current code and only fix it if needed.

In @frontend/src/app/features/transactions/services/transactionService.ts around lines 37 - 46, The backend currently applies the `limit` in memory after fetching all rows; update the backend so the `limit` is pushed into the SQL query instead: change the repository method `findFilteredTransactions(...)` to accept a `limit` parameter and add `LIMIT :limit` (with the existing `ORDER BY t.createdAt DESC`) to the JPA/native query in `TransactionRepository`, update the service method `TransactionService.findFilteredTransactions` to forward the `limit` into that repository call (remove the `stream().limit()` usage), and ensure the controller reads the `limit` query param (which the frontend sends from `getTransactions` via params.limit) and passes it through to the service.  "path": "/api/transactions",
  "fieldErrors": null
}
```

Para erros de validação (400), o campo `fieldErrors` pode conter lista de `{ "field", "message", "rejectedValue" }`.

Exceções de domínio tratadas:
- `ResourceNotFoundException` → 404 Not Found
- `InsufficientBalanceException` → 422 Unprocessable Entity
- `BusinessException` → 422
- `MethodArgumentNotValidException` → 400 com fieldErrors
- `BadCredentialsException` → 401

O frontend exibe as mensagens de erro via toasts (interceptor Axios + `getToastRef`).

## Testing

### Backend
- Unit tests for critical services (`WalletService`, `TransactionService`)
- Integration tests for controllers
- In-memory H2 database for testing

### Frontend
- Component tests for critical components (`TransactionForm`, `BalanceCard`)
- Accessibility testing with `@axe-core/react`
- User interaction testing with `@testing-library/user-event`

## Troubleshooting

- **CORS / 401 ao chamar API no frontend:** Confirme que `VITE_API_URL` aponta para o backend (ex: `http://localhost:8080/api`) e que o backend está rodando. Em dev, o proxy do Vite (`/api` → `http://localhost:8080`) evita CORS se o frontend usar path relativo `/api`.
- **Flyway / migração:** O backend usa `ddl-auto: validate`; as tabelas devem ser criadas pelas migrations em `db/migration/`. Se o banco estiver vazio, rode o backend uma vez para aplicar Flyway.
- **Token expirado:** O interceptor redireciona para `/login` em 401 e remove token/user do `localStorage`.
- **Toasts não aparecem:** O `ToastProvider` deve envolver a árvore que usa o `apiClient`; o ref é registrado no mount do provider.

## Contributing

1. Follow the established code style and architecture
2. Write tests for new features
3. Ensure accessibility compliance (WCAG 2.1 AA)
4. Maintain mobile responsiveness
5. Update documentation as needed

## License

This project is proprietary software.
