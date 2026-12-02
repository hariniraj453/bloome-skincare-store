# BLOOMÉ — Skincare & Makeup Store

A pastel cherry-blossom-inspired beauty e-commerce demo built with Flask, HTML, CSS and JavaScript.

## Features
- Responsive pastel pink storefront
- Skincare and makeup product catalogue
- Category filters and product search
- Shopping cart with quantity controls and remove option
- Cart persists in the browser using localStorage
- Demo checkout message (no real payment processing)
- Small Flask backend serving the page and product JSON API

## Technology split
- Frontend: HTML, CSS, JavaScript
- Backend: Python + Flask (small API and page route)

## Run locally
1. Install Python 3.10 or newer.
2. Open a terminal in this project folder.
3. Create and activate a virtual environment (optional but recommended):

   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .venv\Scripts\Activate.ps1
   ```

4. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

5. Start the app:

   ```bash
   python app.py
   ```

6. Open http://127.0.0.1:5000

## Deploy on Render
1. Push this project to a GitHub repository.
2. Sign in to Render and choose **New + → Web Service**.
3. Connect the GitHub repository.
4. Render detects `render.yaml`; use:
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn app:app`
5. Deploy. Render will provide a public `onrender.com` URL.

## Push to GitHub
Create an empty GitHub repository named `bloome-skincare-store`, then run:

```bash
git init
git add .
git commit -m "Build BLOOME skincare and makeup storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/bloome-skincare-store.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Important
This is a portfolio/demo storefront. Product content and prices are sample data, product photos load from Unsplash, and checkout does not collect payments. Add a payment provider and secure order backend before accepting real orders.
