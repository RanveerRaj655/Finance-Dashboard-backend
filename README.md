# Finance Dashboard Backend API

The Finance Dashboard API is a structured, robust, RBAC-protected backend service built for financial analytics. It provides comprehensive income and expense tracking modules enabling distinct user role architectures to investigate financial activities via analytic dashboard trends, paginated queries, and extensive administrative tooling securely hidden behind universally validated constraints.

## Tech Stack
- **JavaScript Runtime:** Node.js
- **Routing Engine:** Express Server (Utilizing ES Modules)
- **Database:** PostgreSQL
- **Schema & SQL Manager:** Prisma ORM
- **Security Protocols:** JSON Web Tokens (JWT), BCryptJS
- **Validation Wrapper:** Zod schema validation

---

## Local Setup

Execute the following actions locally to fully provision your runtime footprint:

1. **Clone the Repo and Install Node Dependencies**
   ```bash
   git clone <repo-url>
   cd finance-dashboard
   npm install
   ```

2. **Connect the Runtime Configuration**
   Build a localized `.env` configuration reflecting the provided placeholder logic:
   ```bash
   DATABASE_URL="postgresql://user:password@localhost:5432/finance_dashboard?schema=public"
   JWT_SECRET="your_highly_secure_randomly_generated_jwt_secret"
   PORT=3000
   ```

3. **Migrate the Database Schemas**
   Force Prisma to construct SQL tables mapping directly to your specified `DATABASE_URL`:
   ```bash
   npm run migrate
   ```

4. **Seed the Network**
   Run the procedural generator. It outputs Admin, Analyst, and Viewer dummy accounts populated alongside 20 unique financial records mapping across the preceding 6 months.
   ```bash
   npm run seed
   ```

5. **Start Dev Server**
   Start listening!
   ```bash
   npm run dev
   ```

*Note: For testing the endpoints below, wait until the app reports `Server listening on port 3000` via your bash execution log.*

---

## Endpoints

| Method | Route | Authorizations | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/health` | *Public* | Validates server runtime heartbeat checks natively. |
| **POST** | `/api/auth/register` | *Public* | Inserts safely hashed accounts internally tracking emails. |
| **POST** | `/api/auth/login` | *Public* | Secures network via returned JWT mapping standard emails and passwords. |
| **GET** | `/api/records` | VIEWER, ANALYST, ADMIN | List paginated financial histories mapping parameter filters (`type`,`category`). |
| **GET** | `/api/records/:id` | VIEWER, ANALYST, ADMIN | Fetches precise active ledger identities explicitly. |
| **POST** | `/api/records` | ADMIN | Installs individual records targeting the active token creator logic. |
| **PUT** | `/api/records/:id` | ADMIN | Modifies fields partially ensuring safety parameter bounds. |
| **DELETE**| `/api/records/:id` | ADMIN | Operates utilizing a native **Soft Delete mechanism** avoiding physical DB loss. |
| **GET** | `/api/dashboard/summary` | VIEWER, ANALYST, ADMIN | Yields sums aggregating net-balances across requested query spans. |
| **GET** | `/api/dashboard/categories`| ANALYST, ADMIN | Pulls categorical metrics grouping expenditures and revenues distinctively. |
| **GET** | `/api/dashboard/trends` | ANALYST, ADMIN | Reconfigures history spanning normalized 12-month string configurations natively inline. |
| **GET** | `/api/dashboard/recent-activity` | VIEWER, ANALYST, ADMIN | Top-down limits directly mirroring recent chronological ledger entries. |
| **GET** | `/api/users` | ADMIN | Admin portal mapping internal paginated role tables. |
| **GET** | `/api/users/:id` | ADMIN | Direct query returning stripped password structures per single user format. |
| **PATCH** | `/api/users/:id/role` | ADMIN | Esculates privileges directly mapping enumerations. |
| **PATCH** | `/api/users/:id/status` | ADMIN | Operates toggling active security access manually ensuring internal lockouts. |
| **DELETE**| `/api/users/:id` | ADMIN | Instantly executes native strict physical deletions bypassing guards natively (cannot lock yourself out). |

---

## Architectural Assumptions 

1. **Soft Delete Protocol (`isDeleted`)**: Individual log deletions via the Record routes operate non-destructively; flipping boolean markers silently ensures historical analytical tables bypass active filters while protecting internal ledgers unconditionally. User removals (`/api/users/:id`), however, are permanently hard-deleted natively against physical tables out of necessity.
2. **Access Hierarchy Levels (RBAC)**: VIEWER tokens process exclusively benign fetches checking overviews and recent analytics isolated firmly behind GET paths. ANALYST scopes append additional dashboard trends extraction without compromising table stability. ADMIN permissions govern unlimited creation formats natively wrapping cross-component deletion and creation arrays globally. 
3. **Session Timing Vectors**: Default configurations automatically expire internal JWT footprints dynamically exactly at `1d` intervals rendering token-strings entirely dead functionally afterward returning `401 Unauthorized` unconditionally. 
4. **The Universal Fallback Layer**: An underlying structural implementation globally routes unhandled errors natively mapped against known Prisma constraints (`P2002/P2025`); yielding strictly predictable `{ error: string, details?: any }` definitions automatically formatting API-level returns identically bypassing redundant controller code logic loops safely out of the box dynamically mapping against a catch-all 404 Route configuration effectively.
