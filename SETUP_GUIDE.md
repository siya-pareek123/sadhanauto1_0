# 🚀 Sadhan Setup & Deployment Guide

Follow these steps to get your multi-service booking platform up and running for **FREE**.

---

## 1. ⚙️ Local Setup (How to Start)

Follow these exact commands in your terminal to start the project:

1.  **Enter the project folder**:
    ```bash
    cd sadhan-web
    ```

2.  **Install Dependencies** (Only needed the first time):
    ```bash
    npm install
    ```

3.  **Setup your Keys**:
    *   Open the `.env` file in your editor.
    *   Add your real Supabase and Razorpay keys (see Section 2).

4.  **Run the project**:
    ```bash
    npm run dev
    ```
5.  **Open the App**:
    After running the command above, press `o` in your terminal or go to:
    👉 **http://localhost:5173**

---

## 2. 🔑 Getting Your Free Keys

### A. Supabase (Database & Auth)
1.  Go to [Supabase.com](https://supabase.com/) and create a free project.
2.  Go to **Project Settings** (Gear icon) > **API**.
3.  Copy the **Project URL** into `VITE_SUPABASE_URL`.
4.  Copy the **anon public key** into `VITE_SUPABASE_ANON_KEY`.
5.  Go to **SQL Editor** and paste the content from `Sadhan_Database_Schema.md` to create your tables.

### B. Razorpay (Payments)
1.  Go to [Razorpay Dashboard](https://dashboard.razorpay.com/) and sign up.
2.  Ensure you are in **"Test Mode"** (toggle at the bottom left).
3.  Go to **Account & Settings** > **API Keys** > **Generate Key**.
4.  Copy the **Key ID** into `VITE_RAZORPAY_KEY_ID`.

---

## 3. ☁️ Direct Live Deployment (FREE)

To make your project live for everyone:

1.  **GitHub**:
    *   Upload your code to a GitHub repository.
    *   *Note: Your `.env` file is automatically ignored and will NOT be uploaded for safety.*

2.  **Vercel**:
    *   Go to [Vercel.com](https://vercel.com/) and import your GitHub repo.
    *   **Crucial Step**: In the "Environment Variables" section during setup, add the same 3 keys from your `.env` file.
    *   Click **Deploy**.

---

## 🛡️ Security Note
Your `.gitignore` file has been updated. The following files will **never** be pushed to GitHub to keep your project safe:
- `.env` (Contains your secret keys)
- `node_modules` (Heavy library files)
- `dist` (Temporary build files)

---

**You are all set! Your project is structured, secure, and ready for free hosting.**
