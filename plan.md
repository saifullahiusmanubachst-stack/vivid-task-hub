# Implementation Plan - Naija Connect

Naija Connect is a modern, real-time social messaging platform focused on Nigerian and African identity. It features private messaging, group chats, public communities, voice/video calls, and a comprehensive admin system.

## Scope Summary
- **Auth:** Registration, login, password reset, profile setup.
- **Messaging:** 1:1 and Group chats with multimedia support (text, images, voice notes).
- **Social:** Friend system, user search, status/stories.
- **Advanced UI:** Voice chat rooms (Discord-style), Public community discovery.
- **Admin:** User management and moderation dashboard.
- **Visuals:** Modern UI with "Nigerian Green" branding, dark/light mode, and smooth animations.

**Non-Goals:**
- Real server-side media processing (will use client-side mocks/placeholders for voice/video data).
- Real WebRTC signaling (will mock the call interface and state).
- Production-grade email server (will mock email verification).

## Assumptions & Open Questions
- **Persistence:** Since no Supabase is available, all data will persist in `localStorage` using a custom `storage` utility to simulate a database.
- **Real-time:** Real-time behavior (typing indicators, new messages) will be simulated using local events or timers within the browser tab session.
- **Media Storage:** Multimedia uploads will be converted to Base64 or use object URLs for local session persistence.

## Affected Areas
- **Frontend UI:** Complete set of pages (Landing, Auth, Dashboard, Chat, Communities, Profile, Admin).
- **State Management:** Centralized state for users, messages, and calls (using React context or simple hooks + storage).
- **Components:** High-fidelity chat bubbles, video call overlays, and discovery cards.

## Implementation Phases

### Phase 1: Foundation & Branding (frontend_engineer)
- Setup theme configuration (Nigerian Green palette) in `index.css` or Tailwind config.
- Create core layout components (Sidebar, Bottom Nav for mobile).
- Implement the Landing Page with Hero and Features.

### Phase 2: Mock Data Layer & Auth (frontend_engineer)
- Create `src/lib/storage.ts` to manage `localStorage` for all "Data Collections" defined in the request.
- Build Login, Signup, and Profile Setup pages.
- Implement Auth context to track current user.

### Phase 3: Messaging & Social Core (frontend_engineer)
- Build the Home Dashboard and Private Messaging UI.
- Implement the Friend System (requests, search).
- Add support for different message types (text, emoji) and basic reactions.

### Phase 4: Groups & Communities (frontend_engineer)
- Build Group Chat management and Public Community browsing.
- Implement "Voice Rooms" UI (the Discord-style layout).
- Add "Stories" component for the home dashboard.

### Phase 5: Voice/Video Call Simulation (frontend_engineer)
- Create the calling overlay/screens (Voice and Video).
- Implement call history and simulated incoming call notifications.
- Add "Speaker" and "Camera" toggle logic (UI state only).

### Phase 6: Admin Dashboard & Polish (frontend_engineer)
- Build the Admin Dashboard with user lists and analytics charts.
- Finalize Dark/Light mode transitions.
- Add smooth animations (Framer Motion or CSS transitions).

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the entire frontend application and mock data layer.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1-6
- **Scope:** Complete implementation of Naija Connect. Since no Supabase is available, you must build a robust `localStorage` wrapper to handle the "Data Collections" (Users, Conversations, Messages, etc.).
- **Files:**
  - `src/lib/storage.ts`: For mock DB logic.
  - `src/App.tsx`: Routing for all 12+ pages.
  - `src/components/*`: Reusable UI components.
  - `src/pages/*`: All functional pages.
- **Depends on:** none
- **Acceptance criteria:**
  - Users can sign up and "log in" (persisted in local storage).
  - Users can send messages to "friends" (mocked or other local storage entries).
  - Nigerian Green branding is consistent.
  - Responsive design works on mobile and desktop.
  - Voice/Video call UI screens are navigable and visually functional.
  - Admin dashboard displays mock analytics.

**Do not dispatch:**
- supabase_engineer (No database connection available)
