# DOCX to PDF Converter (FastAPI + Aspose.Words)

A lightweight **DOCX → PDF** conversion service built with **FastAPI**.  
Upload a `.docx` file and receive a converted `.pdf` as a streamed download.

> ✅ Works on **Windows / Linux / macOS** (any OS that can run Python).  
> ⚠️ Uses **Aspose.Words for Python via .NET** (`aspose-words`) — this is a commercial library. Without a license, output may contain evaluation limitations/watermarks.

---

## Features

- Convert **DOCX to PDF** via a simple HTTP API
- Streams the generated PDF back to the client
- Temporary file handling (auto cleanup)
- CORS enabled (`allow_origins=["*"]`) for easy frontend integration
- Includes simple frontend files:
  - `docx_to_pdf.html`
  - `docx_to_pdf.js`
  - `docx_to_pdf.css`

---

## Project Structure

```
.
├── main.py
├── requirements.txt
├── docx_to_pdf.html
├── docx_to_pdf.js
├── docx_to_pdf.css
└── README.md
```

---

## Requirements

- Python **3.9+** recommended
- pip / venv
- Internet access for installing dependencies
- Aspose.Words dependency (installed via `requirements.txt`)

---

## Clone the Repository

```bash
git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git
cd DOCX_to_PDF_converter
```

---

## Setup (Windows / Linux / macOS)

### 1) Create & Activate Virtual Environment

#### ✅ Windows (PowerShell)
```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

#### ✅ Windows (CMD)
```bat
python -m venv .venv
.venv\Scripts\activate.bat
```

#### ✅ Linux / macOS (bash/zsh)
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 2) Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Run the API Server

### Option A: Run using Python (as in `main.py`)

```bash
python main.py
```

Server will run on:
- `http://127.0.0.1:8500`

### Option B: Run using Uvicorn directly

```bash
uvicorn main:app --host 127.0.0.1 --port 8500 --reload
```

---

## API Endpoint

### `POST /convert-docx/`

**Request:** `multipart/form-data` with a file field named `file`  
**Response:** `application/pdf` streamed as `converted.pdf`

---

## Test with cURL

### Linux / macOS
```bash
curl -X POST "http://127.0.0.1:8500/convert-docx/" \
  -F "file=@/path/to/your-file.docx" \
  --output converted.pdf
```

### Windows (PowerShell)
```powershell
curl.exe -X POST "http://127.0.0.1:8500/convert-docx/" `
  -F "file=@C:\path\to\your-file.docx" `
  --output converted.pdf
```

---

## Use from Browser (Frontend)

This repo contains a simple frontend (`docx_to_pdf.html` + JS/CSS).  
Typical usage:

1. Clone and run the backend:
   ```bash
   git clone https://github.com/CyberBros435/DOCX_to_PDF_converter.git
   cd DOCX_to_PDF_converter
   uvicorn main:app --host 127.0.0.1 --port 8500 --reload
   ```
2. Open `docx_to_pdf.html` in your browser (double click), or serve it using a simple local server:
   ```bash
   python -m http.server 5500
   ```
3. Then open:
   - `http://127.0.0.1:5500/docx_to_pdf.html`

---

## Notes & Limitations

- Only `.docx` files are accepted. If a different file is uploaded, the API returns:
  ```json
  {"error": "Only .docx files allowed"}
  ```
- Output filename is always returned as:
  - `converted.pdf`
- Temporary files are created and automatically removed after streaming finishes.
- Aspose.Words may apply evaluation restrictions if you do not provide a license.

---

## Aspose.Words License (Optional)

If you have an Aspose license, you can apply it before converting documents.  
Typically you would load a license early in your app startup (example location: top of `main.py`).

(Implementation depends on your license file type and how you want to store it.)

---

## Security Considerations (Production)

If deploying publicly:
- Restrict CORS origins (don’t use `*` in production)
- Add file size limits (e.g., via reverse proxy like Nginx)
- Add authentication / rate limiting if needed
- Validate file content (not only extension)

---

## Contributing

Pull requests are welcome. For major changes, open an issue first to discuss what you’d like to change.

---

## License

No license file is currently included in this repository.  
If you want this project to be open-source, consider adding an MIT / Apache-2.0 license file.

---
