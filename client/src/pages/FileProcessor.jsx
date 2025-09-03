import { useState } from "react";

export default function FileProcessor() {
    const [docs, setDocs] = useState(null);
    const [pdfs, setPdfs] = useState(null);

    const handleUpload = async () => {
        const formData = new FormData();
        if (docs) Array.from(docs).forEach(f => formData.append("docs", f));
        if (pdfs) Array.from(pdfs).forEach(f => formData.append("pdfs", f));

        const res = await fetch("http://127.0.0.1:8000/process-files/", {
            method: "POST",
            body: formData,
        });

        // Descargar archivo resultado
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "resultado.txt";
        a.click();
        a.remove();
    };

    return (
        <div className="p-6 flex flex-col items-center gap-4">
            <h1 className="text-2xl font-bold">Procesador de Documentos</h1>

            <input type="file" accept=".docx" multiple onChange={e => setDocs(e.target.files)} />
            <input type="file" accept=".pdf" multiple onChange={e => setPdfs(e.target.files)} />

            <button
                onClick={handleUpload}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
            >
                Procesar Archivos
            </button>
        </div>
    );
}
