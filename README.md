# DOCX to PDF Converter (FastAPI + Aspose.Words)  
**Made by Cyber Bro's**
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)
![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20Linux%20%7C%20macOS-blue?style=flat)


A lightweight **DOCX → PDF** conversion web application built with **FastAPI**.  
Users can upload a `.docx` file and instantly download a converted `.pdf` through a clean web interface or API.

> ✅ Works on **Windows / Linux / macOS**  
> ✅ Frontend served directly by FastAPI (single link, no extra server)  
> ⚠️ Uses **Aspose.Words for Python via .NET** (`aspose-words`) — a **commercial** library.  
> Without a license, output may contain evaluation limitations or watermarks.

---

## ⚡ Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git
cd DOCX_to_PDF_converter

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run the server
python main.py

# 4. Open browser
# Go to: http://127.0.0.1:8500/
```

---

## Key Update (Important)

Earlier, opening:

```bash
http://127.0.0.1:8500/
```

showed **404 Not Found** and CSS was not loading.

### ✅ This is now FIXED
- FastAPI now serves:
  - the **HTML page** at `/`
  - **CSS & JS** via `/static/`
- Users only need to:
  - run `python main.py`
  - open **one link**

This makes the project **non-developer friendly**.

---

## Features

- Convert **DOCX to PDF** via web UI or API
- Streams the generated PDF back to the user
- Automatic temporary file cleanup
- CORS enabled for easy frontend integration
- Fully working frontend:
  - `docx_to_pdf.html`
  - `docx_to_pdf.css`
  - `docx_to_pdf.js`
- Single-link execution (no `http.server` required)

---

## Tech Stack

- **Backend:** Python, FastAPI, Uvicorn
- **Document Engine:** Aspose.Words
- **Frontend:** HTML, CSS, JavaScript
- **Uploads:** python-multipart

---

## Project Structure

```
.
├── main.py
├── requirements.txt
├── docx_to_pdf.html
├── docx_to_pdf.css
├── docx_to_pdf.js
└── README.md
```

---

## Static File Serving (How It Works)

FastAPI is configured to serve static assets from the project root:

```bash
/static/docx_to_pdf.css
/static/docx_to_pdf.js
```

The homepage is available at:

```bash
http://127.0.0.1:8500/
```

### HTML linking (already fixed)

```bash
<link rel="stylesheet" href="/static/docx_to_pdf.css">
<script src="/static/docx_to_pdf.js" defer></script>
```

---

## requirements.txt

```bash
fastapi>=0.110.0
uvicorn[standard]>=0.27.0
python-multipart>=0.0.9
aspose-words
```

---

## Clone the Repository

```bash
git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git
cd DOCX_to_PDF_converter
```

---

## Setup & Run (Step-by-Step)

## ✅ Linux (Kali / Ubuntu / Debian)

### 1) Install prerequisites (if missing)
```bash
sudo apt update
sudo apt install -y python3 python3-venv python3-pip git
```

### 2) Create virtual environment
```bash
python3 -m venv venv
```

### 3) Activate virtual environment
```bash
source venv/bin/activate
```

### 4) Install dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 5) Run application
```bash
python3 main.py
```

### 6) Open in browser
```bash
http://127.0.0.1:8500/
```

---

## ✅ Windows (PowerShell)

```bash
git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git
cd DOCX_to_PDF_converter
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt
python main.py
```

Open:
```bash
http://127.0.0.1:8500/
```

---

## ✅ Windows (CMD)

```bash
git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git
cd DOCX_to_PDF_converter
python -m venv venv
venv\Scripts\activate.bat
pip install --upgrade pip
pip install -r requirements.txt
python main.py
```

---

## ✅ macOS

```bash
git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git
cd DOCX_to_PDF_converter
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
python3 main.py
```

---

## One-Command Installation

### Linux / macOS
```bash
git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git && cd DOCX_to_PDF_converter && python3 -m venv venv && source venv/bin/activate && pip install --upgrade pip && pip install -r requirements.txt
```

### Windows PowerShell
```bash
git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git; cd DOCX_to_PDF_converter; python -m venv venv; .\venv\Scripts\Activate.ps1; pip install --upgrade pip; pip install -r requirements.txt
```

---

## How to Use (UI)

1. Run:
```bash
python main.py
```

2. Open:
```bash
http://127.0.0.1:8500/
```

3. Upload a `.docx` file  
4. Click **Convert**  
5. PDF downloads automatically

---

## API Usage

### Endpoint
```bash
POST /convert-docx/
```

### Test with cURL (Linux/macOS)
```bash
curl -X POST "http://127.0.0.1:8500/convert-docx/" \
  -F "file=@/path/to/file.docx" \
  --output converted.pdf
```

---

## Common Issues (Solved)

### ❌ 404 on `/`
✔ Fixed by serving HTML via FastAPI

### ❌ CSS not loading
✔ Fixed by serving static files via `/static/`

### ❌ Browser cache
✔ Use **Ctrl + Shift + R**

---

## Aspose.Words License

Aspose.Words is **commercial software**.

Without a license:
- Watermarks or evaluation limits may appear

License can be loaded at app startup if available.

---

## Security Notes (Production)

- Restrict CORS origins
- Add file size limits
- Add authentication if exposed publicly
- Validate file content (not extension only)

---

## Credits

**Made by Cyber Bro's**  
GitHub: https://github.com/CyberBros435

---

