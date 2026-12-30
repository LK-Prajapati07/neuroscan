# NeuroScan

## 1. Model file
Notebook mein training ke baad `best_brain_tumor_cnn.pth` banti hai. Colab se download karein:

    from google.colab import files
    files.download("best_brain_tumor_cnn.pth")

Ise `backend/` folder mein rakhein.

## 2. Backend (terminal 1)
    cd backend
    python -m venv venv
    venv\Scripts\activate        # Mac/Linux: source venv/bin/activate
    pip install -r requirements.txt
    uvicorn main:app --reload

API docs: http://localhost:8000/docs

## 3. Frontend (terminal 2, Node 18+)
    cd frontend
    npm install
    npm run dev

Browser mein http://localhost:5173 kholein.

## Deploy karte waqt
Frontend mein `VITE_API_URL` set karein aur `main.py` ke `allow_origins` mein apna frontend URL add karein.
