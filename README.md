# TravelLens AI – Intelligent Heritage Tourism Platform

TravelLens AI is a modern, full-stack intelligent tourism application. It leverages artificial intelligence to help users discover Tamil Nadu's architectural wonders, generate customized daily itineraries, get photography composition tips, and record memories in a personal travel scrapbook.

---

## 🌟 Key Features

- **User Authentication**: Secure Register, Login, and profile avatar edits.
- **Dravidian Heritage Database**: 15 pre-loaded historical landmarks in Tamil Nadu with histories, architectural notes, timings, and coordinates.
- **AI Trip Planner**: Uses Gemini AI to build daily itineraries, budget allocations, travel cost breakdowns, and photography guides.
- **PDF Downloads**: Export generated travel plans directly to PDF documents.
- **Interactive Maps**: Full OpenStreetMap integration via Leaflet to pinpoint monument locations.
- **Memory Lane Scrapbook**: Upload custom travel photos with captions and share/download options.
- **Floating AI Chatbot**: Real-time dialogue with an AI guide powered by Google's Gemini models.
- **Admin Dashboard**: Full CRUD panel to manage monuments, reviews, and registered users.
- **Dark Mode**: Complete responsive theme support.

---

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), Bootstrap 5, Leaflet, Axios, Lucide Icons.
- **Backend**: Django, Django REST Framework, ReportLab (PDF), Pillow.
- **AI Engine**: Google Gemini Pro (via Generative AI SDK).
- **Database**: SQLite (default fallback) or MySQL (recommended for production).

---

## 📂 Project Structure

```text
TravelLens_AI/
├── venv/                       # Python Virtual Environment
├── backend/                    # Django Backend Project
│   ├── backend/                # Project Settings and Routing
│   ├── users/                  # App: User Registration & Profile
│   ├── heritage/               # App: Destinations & Wishlists
│   ├── planner/                # App: Gemini AI & Itinerary PDF
│   ├── gallery/                # App: Photo Scrapbook
│   ├── reviews/                # App: Ratings & Comments
│   ├── adminpanel/             # App: Admin Dashboard Statistics
│   ├── requirements.txt        # Backend Requirements
│   ├── schema.sql              # Raw MySQL Schema
│   └── .env                    # Configuration Variables
├── TravelLens/                 # React Frontend Project
│   ├── src/
│   │   ├── assets/             # General assets and styles
│   │   ├── components/         # Navbar, Footer, Chatbot, ReviewSection
│   │   ├── context/            # AuthContext, ThemeContext
│   │   ├── services/           # api.js (Axios API calls)
│   │   ├── routing/            # AppRoutes.jsx
│   │   └── pages/              # Home, Destinations, Planner, Gallery, Profile...
│   ├── package.json            # Frontend Requirements
│   └── index.html              # Main HTML entry
```

---

## 🚀 Setup & Execution Instructions

### Prerequisite Checklist
- **Python 3.10+**
- **Node.js 18+**
- **Gemini API Key** (Get a free API key at [Google AI Studio](https://aistudio.google.com/))

---

### Step 1: Set Up Backend

1. Navigate to the workspace root directory and activate the virtual environment:
   ```bash
   # Windows PowerShell
   .\venv\Scripts\Activate.ps1
   
   # Linux/macOS
   source venv/bin/activate
   ```
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Install dependencies (if not pre-installed):
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables. Edit `backend/.env` and paste your Gemini API Key:
   ```env
   GEMINI_API_KEY="your-google-ai-studio-api-key"
   ```
5. Apply database migrations (this automatically seeds the 15 Tamil Nadu heritage monuments):
   ```bash
   python manage.py migrate
   ```
6. Run the Django API Server:
   ```bash
   python manage.py runserver
   ```
   *The API will start running at `http://127.0.0.1:8000/`*

---

### Step 2: Set Up Frontend

1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd TravelLens
   ```
2. Install NPM packages:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   *The application will open locally at `http://localhost:5173/`*

---

## 🛢️ Database Custom Configuration (Optional)

### Using MySQL
To switch from SQLite to MySQL:
1. Ensure a local MySQL server is running.
2. Edit `backend/.env` to configure connection details:
   ```env
   DB_ENGINE=mysql
   DB_NAME=travellens
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_HOST=127.0.0.1
   DB_PORT=3306
   ```
3. Run the migrations to seed the tables in MySQL:
   ```bash
   python manage.py migrate
   ```
*(A reference raw MySQL script is also provided in [schema.sql](file:///c:/Users/aarth/OneDrive/Documents/TravelLens_AI/backend/schema.sql) for direct server imports).*

---

## 🧑‍💻 Default Accounts

- **Admin Account (Superuser)**:
  - **Username**: `admin`
  - **Password**: `adminpassword`
- **Visitor Test Account**:
  - You can register a new account on the **Sign Up** page.
