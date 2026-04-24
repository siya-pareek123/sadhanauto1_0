# Sadhan - Multi-Service Booking Platform

Sadhan is a modern, premium multi-service booking SaaS built with React, Vite, Tailwind CSS, and Supabase.

## 🚀 Quick Start

1. **Clone and Install Dependencies**
   ```bash
   cd sadhan-web
   npm install
   ```

2. **Setup Environment Variables**
   Create a `.env` file from `.env.example` and add your Supabase and Google Maps keys.

3. **Run Development Server**
   ```bash
   npm run dev
   ```

## 🏗️ Project Structure

- `src/components`: UI components (Layout, Booking, Map, etc.)
- `src/lib`: External library configurations (Supabase client)
- `src/store`: Global state management with Zustand
- `src/pages`: Application screens (Home, Login, Profile, etc.)
- `src/services`: Business logic (Pricing, API calls)
- `src/utils`: Helper functions

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Backend**: Supabase (Auth, Postgres, Realtime)
- **State**: Zustand
- **Forms**: React Hook Form, Zod

## 📐 Implementation Progress

- [x] Phase 0: Project Initialization
- [x] Phase 1: Supabase & Auth Integration
- [x] Phase 2: UI Foundation & Routing
- [x] Phase 3: Dynamic Booking Flow
- [ ] Phase 4: Maps & Location Integration (Logic ready)
- [ ] Phase 5: Pricing Engine (Logic ready)
- [ ] Phase 6-9: Realtime, Profile, Testing, Deployment
