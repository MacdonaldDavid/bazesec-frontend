import React from "react";

const ImagePreview = ({ images, onRemove }) => {
  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-4 mt-4">
      {images.map((img, index) => (
        <div
          key={index}
          className="
            relative 
            w-28 h-28 
            rounded-xl 
            border border-gray-700 
            overflow-hidden 
            shadow-md 
            bg-gray-800
            hover:shadow-lg
            transition
          "
        >
          {/* Image */}
          <img
            src={img}
            alt={`preview-${index}`}
            className="object-cover w-full h-full"
          />

          {/* Remove Button */}
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="
              absolute top-1 right-1 
              bg-red-600/90 
              text-white 
              rounded-full 
              w-6 h-6 
              flex items-center justify-center 
              text-sm
              hover:bg-red-500 
              transition
            "
            title="Remove"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default ImagePreview;