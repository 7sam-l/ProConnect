# ProConnect

ProConnect is a full-stack professional networking web application inspired by LinkedIn. It allows users to build professional profiles, connect with other users, share posts, leave comments, and dynamically download profile resumes in PDF format.

---

## 🚀 Features

- **User Authentication**: Secure register and login.
- **Professional Profiles**: Custom user profiles showcasing bio, education, current post, and work history.
- **Dynamic Resume Builder**: Generate and download a PDF resume from user profile data using `pdfkit`.
- **Connections & Network Management**:
  - Discover other professionals.
  - Send, receive, accept, or decline connection requests.
  - Direct links to connected user profiles.
- **Interactive Feed**: Share updates, upload post media, and comment on other posts.

---

## 🛠️ Tech Stack

**Frontend:**
- [Next.js](https://nextjs.org/) (React Framework)
- Redux Toolkit (State Management)
- Vanilla CSS & CSS Modules

**Backend:**
- Node.js & Express
- MongoDB & Mongoose (Database)
- [PDFKit](https://pdfkit.org/) (PDF Generation)
- Multer (Local Media Uploads)

---

## 📂 Project Structure

```
ProConnect/
├── frontend/             # Next.js frontend application
│   ├── src/
│   │   ├── pages/        # Dashboard, Login, Connections, Profiles, Discover
│   │   ├── components/   # Reusable UI components (Navbar, cards, etc.)
│   │   └── config/       # Redux actions, reducers, and server configurations
│   └── public/           # Static assets
└── backend/              # Node.js + Express API backend
    ├── controllers/      # Route controllers (Users, Posts)
    ├── models/           # Mongoose Database schemas (Users, Comments, Connections, Profiles)
    ├── routes/           # API endpoints routing
    └── uploads/          # Local media and PDF resume uploads
```

---

## ⚙️ Getting Started

To run the project locally, make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed.

### 1. Clone the repository
```bash
git clone https://github.com/7sam-l/ProConnect.git
cd ProConnect
```

### 2. Set up the Backend
```bash
cd backend
npm install
```

Make sure your MongoDB server is running. Start the backend developer server:
```bash
npm run dev
```
The backend server will launch on `http://localhost:9090`.

### 3. Set up the Frontend
Open a new terminal session, navigate to the frontend folder, install dependencies, and start Next.js:
```bash
cd frontend
npm install
npm run dev
```
The frontend application will launch on `http://localhost:3000`.

---

## 📝 License

This project is licensed under the MIT License.
