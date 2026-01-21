#!/usr/bin/env python3
import tempfile
import os
from fastapi import FastAPI, UploadFile, File
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
import aspose.words as aw

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/convert-docx/")
async def convert_docx(file: UploadFile = File(...)):

    if not file.filename.lower().endswith(".docx"):
        return {"error": "Only .docx files allowed"}

    # Save DOCX temp
    with tempfile.NamedTemporaryFile(delete=False, suffix=".docx") as tmp:
        content = await file.read()
        tmp.write(content)
        docx_path = tmp.name

    pdf_path = docx_path.replace(".docx", ".pdf")

    try:
        # Aspose conversion
        doc = aw.Document(docx_path)
        doc.save(pdf_path)

    except Exception as e:
        if os.path.exists(docx_path):
            os.remove(docx_path)
        return {"error": f"Conversion failed: {e}"}

    finally:
        if os.path.exists(docx_path):
            os.remove(docx_path)

    def iterfile():
        with open(pdf_path, "rb") as f:
            yield from f
        if os.path.exists(pdf_path):
            os.remove(pdf_path)

    return StreamingResponse(
        iterfile(),
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=converted.pdf"},
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="127.0.0.1", port=8500)
