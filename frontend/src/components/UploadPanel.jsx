import { useState, useRef, useCallback } from "react";

export default function UploadPanel({ onAnalyze, isLoading }) {
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = (f) => {
    if (!f || !f.type.startsWith("image/")) return;
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreview(url);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    handleFile(f);
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleSubmit = () => {
    if (file && !isLoading) {
      onAnalyze(file, patientName);
    }
  };

  const clearImage = () => {
    setPreview(null);
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="flex flex-col gap-4 h-full">

      {/* Patient Name */}
      <div className="bg-[#111318] rounded-2xl border border-white/[0.07] p-4">
        <p className="text-white/40 text-xs mb-2">Patient Name</p>
        <input
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          placeholder="Enter patient name"
          className="w-full bg-white/[0.03] text-white text-sm p-3 rounded-xl outline-none border border-white/[0.05]"
        />
      </div>

      {/* Upload card */}
      <div className="bg-[#111318] rounded-2xl border border-white/[0.07] p-5 flex-1 flex flex-col">

        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-white font-semibold text-sm">Upload Image</h2>
            <p className="text-white/30 text-xs mt-0.5">
              JPEG, PNG or WEBP • Max 10MB
            </p>
          </div>

          {preview && (
            <button onClick={clearImage} className="text-white/30 text-xs">
              Clear
            </button>
          )}
        </div>

        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => !preview && fileInputRef.current?.click()}
          className={`flex-1 rounded-xl border-2 border-dashed cursor-pointer ${
            isDragging ? "border-emerald-400/60" : "border-white/10"
          }`}
          style={{ minHeight: "220px" }}
        >
          {preview ? (
            <img src={preview} className="w-full h-full object-cover rounded-xl" />
          ) : (
            <div className="flex items-center justify-center h-full text-white/30">
              Upload Image
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={!file || isLoading}
        className="bg-emerald-500 text-white p-3 rounded-xl"
      >
        Analyze
      </button>
    </div>
  );
}
