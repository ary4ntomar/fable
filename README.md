# Fable — Autonomous Media generation studio

**Fable** is a full-stack AI application for creating personalized avatars and generating videos from them. Users upload a reference image, generate three professional avatar headshots, select a saved avatar, and turn it into a video using a text prompt.

The application connects AI generation services with a persistent media library, user authentication, and cloud storage.

> **Status:** Core functionality is implemented. Fable is actively maintained, with continued improvements to the application and deployment.

## Demo

<!-- Add the recorded end-to-end walkthrough here after deployment. -->

The walkthrough will cover authentication, avatar creation, video generation, and accessing previously generated media.

## Features

| Feature | Description |
|---|---|
| **Authentication** | Signup, signin, JWT access and refresh tokens, HTTP-only cookies, and logout. |
| **Avatar Studio** | Upload one reference image and generate three professional AI headshots using Gemini. |
| **My Avatars** | Browse previously generated avatars and their associated images. |
| **Video Studio** | Select a saved avatar and submit a prompt to generate an AI video through OpenRouter. |
| **My Videos** | Browse and play previously generated videos. |
| **Media Storage** | Store images and videos in Cloudflare R2 and access them through temporary signed URLs. |
| **User Data Isolation** | Retrieve avatar and video records belonging to the authenticated user. |

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI | Tailwind CSS, shadcn/ui, Lucide React |
| Backend | Bun, Express.js, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT, bcrypt, HTTP-only Cookies |
| Validation | Zod |
| File Uploads | Multer |
| Image Generation | Google Gemini API |
| Video Generation | OpenRouter API |
| Object Storage | Cloudflare R2 |
| API Client | Axios |
| Server State | TanStack Query |

## How Fable Works

Fable separates application logic, AI generation, database records, and media storage.

### Avatar Generation

1. The user uploads a reference image and provides an avatar name.
2. The frontend submits the image as a multipart request.
3. The backend uses Multer to process the uploaded file and validates the request.
4. The original reference image is uploaded to Cloudflare R2.
5. The Gemini API generates three professional headshots using the reference image.
6. Generated images are uploaded to R2.
7. Prisma saves the avatar and its associated image records in PostgreSQL.
8. The backend returns the saved avatar information and image access URLs.

The generated headshots become the visual references for subsequent video generation.

### Video Generation

1. The user selects an existing avatar from My Avatars.
2. The user enters a prompt describing the desired video.
3. The frontend sends the avatar ID and prompt to the backend.
4. The backend verifies that the selected avatar belongs to the authenticated user.
5. The associated avatar images are retrieved and converted into signed URLs.
6. The video generation service sends the reference images and prompt through the OpenRouter API.
7. Once generation completes, the resulting video is retrieved and uploaded to Cloudflare R2.
8. Prisma saves the generated video record in PostgreSQL.
9. The frontend receives the video information and playback URL.

## Architecture & Engineering Decisions

### Authentication

Fable uses JWT-based authentication with separate access and refresh tokens.

- Passwords are hashed and verified using bcrypt.
- Authentication tokens are delivered through HTTP-only cookies.
- The backend uses authentication middleware to protect user-specific routes.
- Refresh-token records are maintained in PostgreSQL and support revocation.
- Ownership checks ensure users can access their own avatars and videos.

### Database & Media Storage

Fable uses PostgreSQL for application data and Cloudflare R2 for media files.

The database maintains records and relationships for:

- Users
- Avatars
- Avatar images
- Generated avatar videos
- Refresh tokens

Actual image and video files are stored in R2 rather than directly in PostgreSQL. The database maintains the corresponding storage references.

When saved media is requested, the backend generates temporary signed URLs. This avoids exposing permanent public links to stored files.

### Frontend & Backend Communication

The Next.js client communicates with the Express REST API through Axios.

TanStack Query manages server-side data fetching and mutations, including retrieving avatars, retrieving videos, and submitting generation requests.

Zod handles request and form validation, while authentication cookies are included in API requests through Axios credential configuration.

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

Fable integrates external AI generation services that can incur usage-based API costs. For a portfolio demonstration, deployment will use a controlled demo-first approach.

### Deployment Targets

| Application | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | PostgreSQL |
| Media Storage | Cloudflare R2 |

### 1. Record an End-to-End Demo

With the required Gemini and OpenRouter API credentials temporarily configured in the backend's Render environment, run and record a complete application walkthrough.

The recording will demonstrate:

- User signup and signin.
- Uploading a reference image and generating avatar headshots.
- Selecting an existing avatar and generating a video.
- Viewing saved avatars and generated videos.

The recorded walkthrough will be available through this README and the application's **Watch Demo** section.

### 2. Disable Paid Generation Credentials

After recording, remove the active Gemini and OpenRouter API credentials from the deployed backend environment when live generation is not required.

The purpose is to prevent public access to the deployed application from consuming paid generation API usage through those credentials.

Database and R2 configuration can remain available so existing application records and stored media can still be accessed.

### 3. On-Demand Live Demonstrations

For a recruiter or reviewer requesting a live demonstration:

1. Temporarily configure the required AI service credentials on Render.
2. Perform the requested generation workflow.
3. Remove the credentials again after the demonstration.

### 4. Local Testing

The project can also be run locally. Reviewers can provide their own credentials using the environment templates supplied in both the `client/` and `server/` directories.

This provides a way to test the complete application independently of the deployed demo environment.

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

### 2. Configure the Backend

```bash
cd server
bun install
```

Create the backend environment file:

```bash
cp .env.example .env
```

Fill in the required values for:

- PostgreSQL connection
- JWT authentication
- Cloudflare R2
- Gemini API
- OpenRouter API

### 3. Configure the Database

From the `server/` directory:

```bash
bunx prisma generate
bunx prisma db push
```

### 4. Start the Backend

```bash
bun run dev
```

### 5. Configure the Frontend

Open a separate terminal:

```bash
cd client
bun install
```

Create the frontend environment file:

```bash
cp .env.example .env.local
```

Configure the backend API URL and any other variables listed in the template.

### 6. Start the Frontend

```bash
bun run dev
```

The frontend and backend will now run locally in separate development servers.

**Note:** The `.env.example` files contain configuration templates, not API credentials. Supply valid credentials for your own accounts. AI image and video generation may incur charges according to provider usage and pricing.

## Documentation

For implementation details, refer to the documentation within each application:

- **[Frontend Documentation](apps/client/client.md)** — Next.js application structure, pages, UI, and API integration.
- **[Backend Documentation](apps/server/server.md)** — Express architecture, API endpoints, authentication, AI generation, database, and storage.

---

**Fable** — From a reference image to an AI-generated avatar and video.