# Local PostgreSQL setup

Install PostgreSQL and start its local server. During installation, choose a
password for the `postgres` administrator account and keep the default port
`5432`, or set `DB_URL` to match your installation.

In the PowerShell terminal used to start the backend, set the database
credentials without putting the password in a file:

```powershell
$env:DB_USERNAME = "postgres"
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new("", (Read-Host "Database password" -AsSecureString)).Password
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

By default, the application connects to `jdbc:postgresql://localhost:5432/postgres`
and creates its own `products` table. Set `DB_URL` to use another database.
These environment variables apply only to the current terminal. Hibernate creates
or updates the schema on startup for local development; use a migration tool and
a dedicated, least-privileged database role instead before deploying to production.

`POST /api/products/add` accepts JSON such as `{"name":"Widget","quantity":3}`
and `GET /api/products/all` returns the stored products. The explicitly enabled
`local` profile binds the backend to localhost and allows unauthenticated access
to these two endpoints without a CSRF token. Use it only for local development.
Without that profile, Spring Security requires authentication and CSRF protection.
Run `npm run dev` in `frontend` to use the development proxy for API requests.

Run backend tests with `.\mvnw.cmd test`; they use a separate in-memory H2
database and do not need PostgreSQL.
