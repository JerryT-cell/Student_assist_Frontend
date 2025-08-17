# 🎨 Student Assistant – Frontend

The **Student Assistant frontend** is a [Next.js](https://nextjs.org/) web application that provides Saarland University students with a user-friendly interface to interact with the Student Assistant system. It connects to the Flask backend API, which powers the Retrieval-Augmented Generation (RAG) with LLMs.

---

## 🚀 Technologies Used

* **Next.js** – React framework with server-side rendering
* **React** – UI component library
* **OpenAI GPT-3.5** (via backend) – Natural language processing
* **ChromaDB** (via backend) – Vector database for semantic search
* **Docker & Docker Compose** – Containerization and orchestration

---

## ✨ Features

* Clean and simple interface for student queries
* Multilingual support (German and English)
* Connects seamlessly with the Flask backend API
* Runs locally or in Docker

---

## ⚙️ Installation

### 🟢 The Easy Way (Docker Compose)

If you want frontend + backend together, use Docker Compose (see the [backend README](../backend/README.md)).

---

### 🔧 The Manual Way (local setup)

1. **Navigate to the frontend directory**

   ```bash
   cd frontend
   ```

2. **Check prerequisites**
   Make sure you have Node.js installed:

   ```bash
   node -v
   ```

   If not, download from [nodejs.org](https://nodejs.org/).

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Set up environment variables**
   In the `frontend/` folder, create a `.env.local` file:

   ```env
   NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
   ```

   This tells the frontend where to reach the Flask backend.

5. **Run the development server**

   ```bash
   npm run dev
   ```

   Visit the app at [http://localhost:3000](http://localhost:3000).

---

## 🌐 Environment Variables

The frontend relies on environment variables for configuration:

* **`NEXT_PUBLIC_BACKEND_URL`**
  The URL of the backend API.

  * For local dev: `http://localhost:5000`
  * For Docker: use the container hostname if needed
  * For production: your deployed backend URL

---

## 📌 Example Queries

Once connected to the backend, you can ask:

* **German**

  * „Was sind die Voraussetzungen für ein Masterstudium in Informatik?“
* **English**

  * “How good is Computer Science at Saarland University?”

---

## 📚 Resources

* [Next.js Docs](https://nextjs.org/docs)
* [Node.js Downloads](https://nodejs.org/)
* [Backend Repo](../backend/README.md)

---

✅ This README is tailored for the **frontend** repo.

Would you like me to also include a **section on deploying the frontend to Vercel** (since it’s Next.js) so the README is production-ready, not just local-dev?
