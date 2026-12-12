# Fable — Autonomous Media Generation Studio

Fable is a full-stack AI application that turns reference images into personalized AI avatars and uses those avatars to generate videos from text prompts.

Users can upload a single reference image, generate three professional avatar headshots, manage their generated avatars, and use them as visual references for AI video generation.

**Project Status:** Core functionality complete · Active development

The main application workflows are implemented. Development continues with improvements to reliability, user experience, and deployment.

## Live Application

**[Open Fable — Live Demo](https://fable-ai-studio.vercel.app/)**



https://github.com/user-attachments/assets/3d9b03ce-2f7f-4129-96db-a96e1635c3bc



The live application provides access to the Fable interface. Availability of new AI generations depends on whether the required provider credentials are enabled on the backend.

## Features

| Feature | Description |
|---|---|
| **Authentication** | User signup, signin, JWT access and refresh tokens, HTTP-only cookies, and logout. |
| **Avatar Studio** | Upload a reference image and generate three professional AI headshots using Google Gemini. |
| **My Avatars** | Browse previously generated avatars and their associated images. |
| **Video Studio** | Select a saved avatar and generate a video from a text prompt through OpenRouter. |
| **My Videos** | Browse and play previously generated videos. |
| **Private Media Storage** | Store images and videos in Cloudflare R2 and access them through temporary signed URLs. |
| **User Data Isolation** | Protect user-specific resources through authentication and ownership checks. |

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI & Styling | Tailwind CSS, shadcn/ui, Lucide React |
| Backend | Bun, Express.js, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT, bcrypt, HTTP-only Cookies |
| Validation | Zod |
| File Uploads | Multer |
| Image Generation | Google Gemini API |
| Video Generation | OpenRouter API |
| Object Storage | Cloudflare R2 |
| API Communication | Axios |
| Server State Management | TanStack Query |

## System Architecture

The application follows a client-server architecture. The Next.js frontend communicates with an Express REST API, which handles authentication, request validation, AI generation, database operations, and media storage.

### End-to-End Workflow

```mermaid
flowchart TD
    USER["User"] --> FE["Next.js Frontend"]
    FE -->|"Axios + HTTP-only cookies"| API["Express REST API"]

    API --> PUBLIC["Public Routes<br/>Health, Signup, Signin"]
    API --> SESSION["Session Routes<br/>Refresh, Logout"]
    API --> AUTH["Authentication Middleware"]
    
    AUTH --> ROUTES["Protected API Routes"]

    ROUTES --> AVATAR["Avatar Generation"]
    ROUTES --> VIDEO["Video Generation"]
    ROUTES --> LIBRARY["My Avatars / My Videos"]

    subgraph AVATAR_FLOW["Avatar Generation — Gemini"]
        AVATAR --> MULTER["Multer<br/>Process Uploaded Image"]
        MULTER --> ORIGINAL["Upload Reference Image"]
        ORIGINAL --> GEMINI["Google Gemini API"]
        GEMINI --> HEADSHOTS["Three Generated Headshots"]
        HEADSHOTS --> AVATAR_R2["Upload Images to R2"]
        AVATAR_R2 --> AVATAR_RECORD["Save Avatar & Image Records"]
    end

    subgraph VIDEO_FLOW["Video Generation — OpenRouter"]
        VIDEO --> OWNER["Verify Avatar Ownership"]
        OWNER --> REFS["Retrieve Avatar Reference Images"]
        REFS --> SIGNED["Generate Signed Reference URLs"]
        SIGNED --> OPENROUTER["OpenRouter API"]
        OPENROUTER --> POLL["Check Generation Status"]
        POLL --> OUTPUT["Retrieve Generated Video"]
        OUTPUT --> VIDEO_R2["Upload Video to R2"]
        VIDEO_R2 --> VIDEO_RECORD["Save Video Record"]
    end

    subgraph STORAGE["Data & Media Storage"]
        DB[("PostgreSQL")]
        R2[("Cloudflare R2")]
    end

    AVATAR_RECORD --> DB
    VIDEO_RECORD --> DB
    ORIGINAL --> R2
    AVATAR_R2 --> R2
    VIDEO_R2 --> R2

    LIBRARY --> DB
    LIBRARY --> URLS["Generate Signed Media URLs"]
    URLS --> R2
    URLS --> API

    AVATAR_RECORD --> API
    VIDEO_RECORD --> API
    API --> FE
    FE --> DISPLAY["Display Avatars & Play Videos"]
```

### Avatar Generation

1. The user uploads a reference image and provides an avatar name.
2. The frontend sends the image as a multipart request.
3. Multer processes the uploaded file.
4. The backend uploads the original reference image to Cloudflare R2.
5. The Gemini API generates three professional headshots using the reference image.
6. Generated images are uploaded to R2.
7. Prisma saves the avatar and associated image records in PostgreSQL.
8. The backend returns the saved avatar information and image access URLs.

### Video Generation

1. The user selects an existing avatar and enters a video prompt.
2. The frontend submits the avatar ID and prompt.
3. The backend verifies that the selected avatar belongs to the authenticated user.
4. The associated avatar images are retrieved from the database.
5. Signed URLs are generated for the reference images.
6. The video generation service sends the reference images and prompt through OpenRouter.
7. The backend checks the generation status until the video is ready.
8. The generated video is retrieved and uploaded to Cloudflare R2.
9. Prisma saves the video record in PostgreSQL.
10. The backend returns the generated video information and playback URL.

### Retrieving Saved Media

My Avatars and My Videos retrieve records belonging to the authenticated user. The backend fetches the associated database records, generates fresh signed URLs for stored media, and returns the information to the frontend.

## Key Engineering Decisions

### Authentication & Authorization

Fable uses JWT-based authentication with separate access and refresh tokens.

- Passwords are hashed and verified using bcrypt.
- Authentication tokens are managed through HTTP-only cookies.
- Middleware verifies access tokens before protected routes are executed.
- Refresh-token records are maintained in PostgreSQL and support revocation.
- Ownership checks restrict avatar and video access to their respective users.

### Database & Object Storage

PostgreSQL stores application data, while Cloudflare R2 stores uploaded and generated media.

The database maintains relationships between users, avatars, avatar images, generated videos, and refresh tokens.

Instead of storing the actual media files in PostgreSQL, the application stores their corresponding object-storage references.

The backend generates temporary signed URLs when the frontend needs to access stored images or videos. This allows media to remain private without exposing permanent public URLs.

### Frontend & API Communication

The frontend communicates with the backend REST API through Axios, with credentials enabled for cookie-based authentication.

TanStack Query manages server state, including fetching saved avatars, retrieving generated videos, and handling generation requests.

Zod is used for input validation on the frontend and backend, keeping request data validation close to the application boundaries.

## Repository Structure

```text
Fable/
│
├── client/
│   ├── app/
│   │   ├── (workspace)/
│   │   │   ├── avatar/          # Avatar Studio
│   │   │   ├── myavatars/       # Saved avatars
│   │   │   ├── videos/          # Video Studio
│   │   │   └── myvideos/        # Generated videos
│   │   ├── signup/
│   │   └── signin/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── validation/
│   └── public/
│
├── server/
│   ├── src/
│   │   ├── auth/
│   │   ├── config/
│   │   ├── database/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── types/
│   │   └── server.ts
│   ├── prisma/
│   ├── generated/
│   └── server.md
│
├── bun.lock
└── README.md
```

## Deployment & Demo-First Workflow

Image and video generation services can incur usage-based API costs. For a portfolio project, Fable follows a controlled demonstration approach.

### Hosting

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render (deployment target) |
| Database | PostgreSQL |
| Media Storage | Cloudflare R2 |

### Recorded Demonstration

With the required Gemini and OpenRouter credentials temporarily configured in the backend environment, an end-to-end walkthrough is recorded.

The walkthrough covers authentication, avatar creation, video generation, and accessing previously generated media.

The recording is intended to be available through this GitHub README and the application's Watch Demo section.

### Controlling API Costs

After recording, active AI generation credentials can be removed from the deployed backend environment when live generation is not required.

This prevents deployed requests from using those removed credentials to make new paid generation calls. Existing database records and previously generated media remain available as long as the database and R2 configuration remain active.

### On-Demand Live Demonstrations

When a  reviewer requests a live generation demonstration:

1. Temporarily configure the required Gemini and OpenRouter credentials on the Render backend.
2. Perform the requested generation workflow.
3. Remove the credentials after the demonstration.

Reviewers can also run the project locally using their own credentials and the provided environment templates.

## Run Locally

### Prerequisites

- [Bun](https://bun.sh/)
- PostgreSQL database
- Cloudflare R2 account and credentials
- Google Gemini API key
- OpenRouter API key

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Fable
```

### 2. Set Up the Backend

Open a terminal:

```bash
cd server
bun install
cp .env.example .env
```

Configure the required database, authentication, Cloudflare R2, Gemini, and OpenRouter environment variables.

### 3. Set Up the Database

From the `server/` directory:

```bash
bunx prisma generate
bunx prisma db push
```

### 4. Start the Backend

```bash
bun run dev
```

### 5. Set Up the Frontend

Open a separate terminal:

```bash
cd client
bun install
cp .env.example .env.local
```

Configure the frontend environment variables, including the backend API URL.

### 6. Start the Frontend

```bash
bun run dev
```

The frontend and backend will now run locally in separate development servers.

**Note:** The environment templates contain variable names, not working credentials. Provide valid credentials for your own PostgreSQL, Cloudflare R2, Gemini, and OpenRouter accounts. AI generation may incur charges according to provider usage and pricing.

## Project Documentation

- **[Frontend Documentation](apps/client/client.md)** — Frontend structure, application pages, UI components, and API integration.
- **[Backend Documentation](apps/server/server.md)** — Backend architecture, API endpoints, authentication, AI generation, database, and storage.

---

**Fable** — From a reference image to an AI-generated avatar and video.
