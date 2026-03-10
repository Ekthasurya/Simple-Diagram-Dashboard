import React, { useRef } from "react";

const UploadBox = ({ setImage, setFileName }) => {
  const inputRef = useRef();

  const handleFile = (file) => {
    if (!file) return;

    setFileName(file.name);
    setImage(URL.createObjectURL(file));
  };

  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 bg-white hover:border-blue-500 transition cursor-pointer flex flex-col items-center justify-center text-center"
      onClick={() => inputRef.current.click()}
    >
      {/* Icon */}
      <div className="text-4xl mb-2">📤</div>

      {/* Title */}
      <p className="text-lg font-semibold text-gray-700">
        Upload Diagram
      </p>

      {/* Description */}
      <p className="text-sm text-gray-500 mt-1">
        Drag & drop your PNG or JPG file here, or click to browse
      </p>

      <input
        type="file"
        accept="image/png,image/jpeg"
        ref={inputRef}
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
};

export default UploadBox;