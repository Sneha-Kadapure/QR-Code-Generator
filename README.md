# QrCraft – QR Code Generator

A simple and intuitive QR Code Generator that converts website URLs into downloadable QR codes. Built using React and Node.js, with an Express backend and deployed using Vercel and Render.

## 🚀 Live Demo

**Frontend:** https://qr-code-generator-gamma-ruddy.vercel.app/

**Backend API:** https://qr-generator-api-eql9.onrender.com/

## ✨ Features

- Generate QR codes from website URLs.
- URL validation before generating QR codes.
- Instant QR code preview.
- Download generated QR codes as PNG images.
- Copy the original URL to the clipboard.
- Reset the generator and create new QR codes.
- Responsive and intuitive user interface.
- Separate frontend and backend architecture.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- qr-image
- CORS
- dotenv

### Deployment
- **Vercel:** Frontend hosting
- **Render:** Backend hosting
- **GitHub:** Version control and source code management

## 📁 Project Structure

```text
QR-Generator/
│
├── backend/
│   ├── node_modules/
│   ├── .env
│   ├── .gitignore
│   ├── index.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── frontend/
    ├── node_modules/
    ├── public/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── ...
    ├── .env
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

## ⚙️ How It Works

1. The user enters a website URL in the React frontend.
2. The frontend sends a POST request to the Express backend.
3. The backend validates the submitted URL.
4. The `qr-image` package generates a QR code in PNG format.
5. The backend sends the generated PNG image as the HTTP response.
6. The frontend receives the image as a Blob and displays it using `URL.createObjectURL()`.
7. The user can download the QR code or copy the original URL.

## 🔧 Local Installation and Setup

### Prerequisites

Make sure you have installed:
- Node.js
- npm
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd QR-Generator
```

### Step 2: Setup the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

The backend will run at:

```text
http://localhost:5000
```

### Step 3: Setup the Frontend

Open another terminal from the project root:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## 🔌 API Documentation

### 1. Health Check

**Endpoint:**

```http
GET /
```

Checks whether the backend server is running.

**Response:**

```json
{
  "message": "QR Generator API is running!"
}
```

### 2. Generate QR Code

**Endpoint:**

```http
POST /generate
```

**Request Body:**

```json
{
  "url": "https://www.youtube.com"
}
```

**Response:**

Returns the generated QR code as a PNG image with the following content type:

```http
Content-Type: image/png
```

**Error Handling:**

The API validates the submitted URL and returns appropriate error responses for missing or invalid URLs.

## ☁️ Deployment Process

The application is deployed using separate hosting platforms for the frontend and backend.

### Step 1: Push the Project to GitHub

Initialize Git in the project root:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

Connect the GitHub repository:

```bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Ensure `.env` files and `node_modules` are excluded using `.gitignore`.

### Step 2: Deploy the Backend on Render

1. Create an account on [Render](https://render.com/).
2. Select **New → Web Service**.
3. Connect the GitHub repository.
4. Configure the deployment:

| Setting | Value |
|---|---|
| Name | qr-generator-api |
| Runtime | Node |
| Root Directory | backend |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

5. Configure the environment variable:

```env
CLIENT_URL=https://your-vercel-frontend-url
```

Render automatically provides the `PORT` environment variable.

6. Deploy the web service.

**Backend URL:**

https://qr-generator-api-eql9.onrender.com/

### Step 3: Deploy the Frontend on Vercel

1. Create an account on [Vercel](https://vercel.com/).
2. Import the GitHub repository.
3. Configure the project:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | frontend |
| Build Command | npm run build |
| Output Directory | dist |

4. Add the following environment variable:

```env
VITE_API_URL=https://qr-generator-api-eql9.onrender.com
```

5. Click **Deploy**.

**Frontend URL:**

https://qr-code-generator-gamma-ruddy.vercel.app/

### Step 4: Configure CORS

After deploying the frontend, update the backend's `CLIENT_URL` environment variable in Render with the actual Vercel deployment URL.

This allows the deployed React frontend to communicate with the Express backend.

Redeploy the backend after saving the environment variable.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port (automatically assigned by Render in production) |
| CLIENT_URL | Allowed frontend origin for CORS |
| VITE_API_URL | Backend API base URL used by the frontend |

**Important:** Never commit `.env` files or sensitive environment variables to GitHub.

## 📌 Future Improvements

- Generate QR codes for text, email addresses and phone numbers.
- Customize QR code colors and sizes.
- Add logo support inside QR codes.
- Provide different download formats.
- Add QR code history.

## 👨‍💻 Author

**Sneha Kadapure**

Built as a full-stack web development project to explore frontend-backend integration, REST API development and cloud deployment.

---

⭐ If you find this project useful, consider giving the repository a star!