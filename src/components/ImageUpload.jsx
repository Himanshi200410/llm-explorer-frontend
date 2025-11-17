import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';

const ImageUpload = ({ onImageSelect, isDisabled }) => {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        onImageSelect(file, reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setPreview(null);
    onImageSelect(null, null);
  };

  return (
    <div className="relative">
      {!preview ? (
        <label className={`p-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition duration-300 cursor-pointer inline-block ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <Upload className="w-5 h-5" />
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isDisabled}
            className="hidden"
          />
        </label>
      ) : (
        <div className="relative inline-block">
          <img src={preview} alt="Upload preview" className="h-12 w-12 rounded-lg object-cover border-2 border-indigo-500" />
          <button
            onClick={clearImage}
            className="absolute -top-2 -right-2 bg-red-600 rounded-full p-1 hover:bg-red-700 transition"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;