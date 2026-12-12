# Fable Frontend

The frontend application for **Fable**, an AI-powered avatar and video generation platform.

Built with Next.js, React, and TypeScript, the frontend provides an interface for users to create AI-generated avatars, generate videos using their saved avatars, and manage their generated media.

The application communicates with the Fable backend through REST APIs and uses TanStack Query for server-state management.

## Tech Stack

- **Framework:** Next.js
- **Library:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Server State Management:** TanStack Query
- **HTTP Client:** Axios
- **Validation:** Zod
- **Package Manager:** Bun

## Project Structure

```text
client/
├── app/
│   ├── (workspace)/
│   │   ├── avatar/          # Avatar Studio
│   │   ├── myavatars/       # Saved avatars
│   │   ├── myvideos/        # Generated videos
│   │   └── videos/          # Video Studio
│   │
│   ├── signup/              # User registration
│   ├── signin/              # User login
│   └── ...                  # Next.js app files
│
├── components/              # Reusable UI components
├── hooks/                   # Custom React hooks
├── lib/                     # Shared utilities and configurations
├── public/                  # Static assets
├── services/                # API communication
├── validation/              # Zod validation schemas
│
├── .env.local               # Local environment variables
├── .env.example             # Environment variable template
├── package.json             # Dependencies and scripts
├── bun.lock                 # Dependency lockfile
└── ...                      # Other Next.js configuration files
```

## Core Features

### 1. Avatar Studio

Allows authenticated users to create AI-generated avatars using a reference image.

1. The user uploads a reference image and provides an avatar name.
2. The frontend handles the image input.
3. The request is sent to the backend using Axios.
4. The backend generates three AI avatar headshots.
5. The generated avatar images are displayed in the application.

### 2. My Avatars

Displays previously generated avatars belonging to the authenticated user.

- Fetches saved avatar information from the backend.
- Uses signed image URLs to display stored images.
- Allows users to browse their generated avatar collections.

### 3. Video Studio

Allows users to generate AI videos using their saved avatars.

1. The frontend fetches the user's saved avatars.
2. The user selects an avatar.
3. The user enters a video prompt.
4. The frontend sends the selected avatar ID and prompt to the backend.
5. The backend handles video generation.
6. The generated video is displayed in the interface.

### 4. My Videos

Provides access to previously generated videos.

- Fetches the authenticated user's video records.
- Displays videos using their signed playback URLs.
- Provides a place to browse previously generated content.

### 5. Authentication

Fable uses JWT-based authentication with access and refresh tokens managed through HTTP-only cookies.

The frontend communicates with the backend authentication endpoints for:

- User registration.
- User login.
- Token refreshing.
- User logout.

Axios is configured to send credentials with API requests so authentication cookies can be included in cross-origin requests.

### 6.API Client & Automatic Token Refresh 

Instead of calling raw axios with repeated base URLs or credential flags in individual service files, services import the shared api client from @/lib/api:

Centralized Configuration: Sets baseURL (NEXT_PUBLIC_API_URL) and withCredentials: true so session/refresh cookies are sent automatically.

401 Refresh & Retry Flow:

A request goes out using api (for example, api.get("/api/v1/videos")).

If the backend responds with 401 (expired access token) and the request hasn't already been retried, the response interceptor calls POST /api/v1/refresh once.

Once refreshed, the original request is retried automatically.

If /api/v1/refresh itself fails (missing or expired refresh token), the user is redirected to /signin.

## State Management & API Communication

### TanStack Query

Fable uses TanStack Query to manage server state.

It handles operations such as:

- Fetching saved avatars.
- Fetching generated videos.
- Managing avatar generation requests.
- Managing video generation requests.
- Updating the interface based on loading and request states.

### Axios

Axios is used to communicate with the backend REST API.

It handles:

- Sending API requests.
- Uploading reference images.
- Sending authentication credentials.
- Retrieving generated avatar and video data.

### Zod

Zod is used to validate user input before submitting relevant forms.

## UI & Styling

The application uses Tailwind CSS for styling and shadcn/ui for reusable interface components.

Lucide React provides icons throughout the interface.

The UI is organized into reusable components to maintain consistency across the different workspace pages.

## Environment Variables

The frontend uses environment variables for application configuration.

Create a `.env.local` file using `.env.example` as a reference and configure the required values.

Never expose private API keys or backend secrets through frontend environment variables. Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

---

**Fable Frontend** — The interface for creating AI avatars and videos.