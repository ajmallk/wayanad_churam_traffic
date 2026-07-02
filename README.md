# Wayanad Churam Live Traffic Web Application

This project is a web application built using Django (backend) and React (frontend) to display the live traffic of Wayanad Churam (Thamarassery Churam) using the Google Maps API.

## Architecture
- **Backend**: Django & Django REST Framework (Provides location coordinates API)
- **Frontend**: React (Vite) & `@vis.gl/react-google-maps` (Displays Google Map with Traffic Layer)

## Local Development Setup

### Backend (Django)
1. Open a terminal and navigate to the `backend` directory.
2. Activate the virtual environment (if you created one): `.\venv\Scripts\activate`
3. Run migrations: `python manage.py migrate`
4. Start the Django development server: `python manage.py runserver`
   The backend API will be available at `http://localhost:8000/api/location/`.

### Frontend (React)
1. Open a new terminal and navigate to the `frontend` directory.
2. Install dependencies (already done if set up): `npm install`
3. Set up your Google Maps API Key (see below).
4. Start the React development server: `npm run dev`

---

## Google Maps Integration & API Key Configuration (Production & Local)

To use the Google Maps API, you need a valid API key with the correct permissions. Follow these steps:

### 1. Generate an API Key
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (e.g., "Wayanad Churam Traffic") or select an existing one.
3. In the sidebar, navigate to **APIs & Services** > **Library**.
4. Search for **Maps JavaScript API** and click **Enable**.
5. Go to **APIs & Services** > **Credentials**.
6. Click **+ CREATE CREDENTIALS** and select **API key**.
7. Your new API key will be generated. Keep this secure.

### 2. Restrict the API Key (Crucial for Production)
For security, you must restrict your API key to prevent unauthorized use.
1. In the **Credentials** page, click the pencil icon next to your new API key to edit it.
2. Under **Application restrictions**, select **HTTP referrers (web sites)**.
3. Add the URLs where your application will be hosted (e.g., `https://yourdomain.com/*`). For local development, you can add `http://localhost:5173/*`.
4. Under **API restrictions**, select **Restrict key** and check **Maps JavaScript API**.
5. Click **Save**.

### 3. Configure the Application
#### For Local Development:
1. In the `frontend` directory, create a file named `.env`
2. Add the following line to the `.env` file:
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
   ```
3. Restart your React development server (`npm run dev`).

#### For Production Deployment:
1. **Frontend Hosting (e.g., Vercel, Netlify):**
   - Go to your project settings in your hosting provider's dashboard.
   - Navigate to **Environment Variables**.
   - Add a new variable with the name `VITE_GOOGLE_MAPS_API_KEY` and your actual API key as the value.
   - Trigger a new deployment for the changes to take effect.
2. **Backend Hosting (e.g., Render, Heroku):**
   - Deploy your Django backend. Ensure CORS is configured properly in `settings.py` (we've set `CORS_ALLOW_ALL_ORIGINS = True` for testing, but in production, you should set `CORS_ALLOWED_ORIGINS` to your frontend's production URL).

## Code Comments & Modularity
- The React code is heavily modularized. The map component (`MapComponent.jsx`) and the header (`Header.jsx`) are kept in separate files with their own scoped CSS.
- Instructions for Google Maps setup are also embedded as comments directly inside `MapComponent.jsx` for developer reference.
