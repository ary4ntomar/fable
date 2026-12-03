# Fable Backend

The backend server for **Fable**, an AI-powered avatar and video generation application.

Fable's backend handles user authentication, avatar generation, video generation, database operations, and file storage. It connects the frontend to AI generation services, PostgreSQL, and Cloudflare R2.

## Tech Stack

- **Runtime:** Bun
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT (Access & Refresh Tokens), HTTP-only Cookies
- **Validation:** Zod
- **File Storage:** Cloudflare R2
- **AI Integration:** External AI services for image and video generation

## Project Structure

```text
src/
├── auth/           # Authentication and token handling
├── config/         # Environment and application configuration
├── database/       # Database connection
├── middleware/     # Authentication and request middleware
├── routes/         # API route definitions
├── services/       # AI generation and storage operations
├── validators/     # Request validation using Zod
├── types/          # TypeScript type definitions
└── server.ts       # Application entry point

prisma/             # Database schema
generated/          # Generated Prisma client
.env                # Local environment variables
.env.example        # Environment variable template
prisma.config.ts    # Prisma configuration
package.json        # Dependencies and scripts
tsconfig.json       # TypeScript configuration
```

### Folder Responsibilities

| Folder / File | Responsibility |
|---|---|
| `server.ts` | Initializes the Express application and starts the server |
| `auth/` | Handles authentication-related logic and token management |
| `config/` | Loads and validates application configuration |
| `database/` | Manages the PostgreSQL database connection |
| `prisma/` | Contains the database schema and models |
| `middleware/` | Handles authentication and other request-level operations |
| `routes/` | Defines API endpoints called by the frontend |
| `services/` | Contains avatar generation, video generation, and Cloudflare R2 operations |
| `validators/` | Validates incoming request data using Zod |
| `types/` | Contains reusable TypeScript types |
| `generated/` | Contains generated Prisma client code |

## API Endpoints

The backend exposes the following API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/health` | Checks backend health |
| POST | `/api/v1/signup` | Registers a new user |
| POST | `/api/v1/signin` | Authenticates a user |
| POST | `/api/v1/refresh` | Refreshes the access token |
| POST | `/api/v1/logout` | Logs out the user |
| POST | `/api/v1/avatar` | Generates an AI avatar |
| GET | `/api/v1/avatars` | Retrieves the user's saved avatars |
| POST | `/api/v1/video` | Generates a video using a selected avatar |
| GET | `/api/v1/videos` | Retrieves the user's generated videos |

## How It Works

### 1. User Authentication

Fable uses JWT-based authentication with access and refresh tokens.

1. A user submits their credentials through the frontend.
2. The backend validates the incoming data.
3. Passwords are handled using bcrypt.
4. After successful authentication, access and refresh tokens are issued through HTTP-only cookies.
5. Authentication middleware verifies the user's access token before allowing access to protected routes.

### 2. Refreshing Authentication Tokens

1. When the access token expires, the frontend can request a new one through the refresh endpoint.
2. The backend verifies the refresh token.
3. If valid, a new access token is issued.
4. The frontend can continue making authenticated requests without requiring the user to sign in again.

### 3. Logging Out

1. The frontend sends a logout request.
2. The backend handles refresh-token revocation.
3. Authentication cookies are cleared.
4. The user is logged out.

### 4. Avatar Generation

1. An authenticated user submits an avatar name and a reference image.
2. Authentication middleware verifies the user.
3. The uploaded image is processed by the upload middleware.
4. The original image is uploaded to Cloudflare R2.
5. The image generation service uses the reference image to generate AI avatar images.
6. Generated images are uploaded to Cloudflare R2.
7. Avatar information and associated image records are stored in PostgreSQL using Prisma.
8. The backend returns the generated avatar information to the frontend.

### 5. Retrieving Saved Avatars

1. The frontend requests the authenticated user's avatars.
2. The backend retrieves the user's avatar records from PostgreSQL.
3. Associated image records are fetched.
4. The backend generates signed URLs for the stored images.
5. The frontend receives the avatar information and image URLs.

### 6. Video Generation

1. An authenticated user selects an existing avatar and submits a video prompt.
2. The backend verifies that the selected avatar belongs to the authenticated user.
3. The associated avatar images are retrieved from the database.
4. Signed URLs are generated for the reference images.
5. The video generation service sends the reference images and prompt to the external AI video service.
6. After generation completes, the resulting video is retrieved and uploaded to Cloudflare R2.
7. The video record is saved in PostgreSQL and associated with the user.
8. The backend returns the generated video information to the frontend.

### 7. Retrieving Saved Videos

1. The frontend requests the authenticated user's generated videos.
2. The backend retrieves the video records from PostgreSQL.
3. Stored video locations are converted into signed URLs.
4. The frontend uses these URLs to display and play the generated videos.

## File Storage: Cloudflare R2 & Signed URLs

Fable uses Cloudflare R2 to store uploaded images, generated avatar images, and generated videos.

Instead of storing the actual files inside PostgreSQL, the database stores references to the files in object storage.

When the frontend needs to access a stored file, the backend generates a **signed URL**.

Signed URLs provide temporary access to private files without making the underlying storage publicly accessible.

This approach separates file storage from database operations and allows the frontend to access generated media directly through temporary links.

## Getting Started

### Prerequisites

- Bun
- pnpm
- PostgreSQL database
- Cloudflare R2 credentials
- Required AI service API credentials

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <backend-directory>
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env` file using `.env.example` as a reference.

Add the required database connection, authentication, Cloudflare R2, and AI service credentials.

Keep your `.env` file private. Never commit real secrets to GitHub.

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Sync the Database Schema

```bash
npx prisma db push
```

### 6. Start the Development Server

```bash
pnpm dev
```

The backend is now ready to receive API requests.

## Notes

- Authentication is required for protected avatar and video operations.
- User-generated media is stored in Cloudflare R2.
- PostgreSQL stores application records and relationships.
- Prisma is used for database queries and schema management.
- Signed URLs provide temporary access to stored media.

---

**Fable Backend** — Powering AI avatar and video generation.