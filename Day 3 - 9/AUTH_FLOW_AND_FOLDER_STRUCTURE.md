# Simple User Authentication

## Flowchart

```mermaid
flowchart TD
    A[Start] --> B{What does the user want to do?}

    B -->|Register| C[Enter name, email, password]
    C --> D{Are the details valid?}
    D -->|No| E[Show an error]
    D -->|Yes| F[Hash password with bcrypt]
    F --> G[Save user in MongoDB]
    G --> H[Registration complete]

    B -->|Login| I[Enter email and password]
    I --> J[Find user by email in MongoDB]
    J --> K{Was the user found?}
    K -->|No| L[Show login error]
    K -->|Yes| M[Compare password with bcrypt]
    M --> N{Does the password match?}
    N -->|No| L
    N -->|Yes| O[Create a JWT]
    O --> P[Save JWT in an HttpOnly cookie]
    P --> Q[User is logged in]

    Q --> R[Open a protected route]
    R --> S[Read and verify JWT from cookie]
    S --> T{Is the JWT valid?}
    T -->|No| U[Return unauthorized]
    T -->|Yes| V[Identify the logged-in user]
    V --> W{Does the user's role allow access?}
    W -->|No| X[Return forbidden]
    W -->|Yes| Y[Show the protected page or data]

    Q --> Z[Logout]
    Z --> AA[Clear the cookie]
    AA --> AB[User is logged out]
```

## Beginner-friendly folder structure

```text
Backend/
├── server.js
├── .env
├── package.json
├── config/
│   └── db.js
├── model/
│   └── UserModel.js
├── Routes/
│   └── UserRoots.js
├── controller/
│   └── authController.js
└── middleware/
    ├── authMiddleware.js
    └── roleMiddleware.js
```

## What each file does

- `server.js` — Starts Express, connects to MongoDB, and sets up middleware and routes.
- `.env` — Holds private settings such as the MongoDB URL and JWT secret. Do not commit this file.
- `config/db.js` — Connects the app to MongoDB.
- `model/UserModel.js` — Defines the user fields, including email, hashed password, and role.
- `Routes/UserRoots.js` — Lists the register, login, logout, and protected route URLs.
- `controller/authController.js` — Handles registration, login, and logout.
- `middleware/authMiddleware.js` — Reads the cookie, verifies the JWT, and identifies the logged-in user.
- `middleware/roleMiddleware.js` — Allows or blocks access based on the user's role.

## Simple route map

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/auth/register` | Create a user and save a bcrypt-hashed password |
| `POST` | `/auth/login` | Check the password and set the JWT cookie |
| `POST` | `/auth/logout` | Clear the JWT cookie |
| `GET` | `/auth/me` | Example protected route for a logged-in user |
| `GET` | `/auth/admin` | Example protected route for an admin |

## Run and try it

1. Make sure MongoDB is running and `MONGO_URI` is set in `.env`.
2. Set a private `JWT_SECRET` value in `.env`.
3. In the project folder, run `npm start`.
4. Use Postman or another API client at `http://localhost:5000` (the port configured for this project):
   - `POST /auth/register` with JSON: `{"name":"Sam","email":"sam@example.com","password":"password123"}`
   - `POST /auth/login` with the same email and password. Keep cookies enabled in the client.
   - `GET /auth/me` to see the logged-in user.
   - `GET /auth/admin` as a regular user to see the `403` role check.
   - `POST /auth/logout`, then `GET /auth/me` again to see the `401` response.

New users get the `user` role. To test successful admin access, change that user's `role` to `admin` in MongoDB, log in again, and request `/auth/admin`.
