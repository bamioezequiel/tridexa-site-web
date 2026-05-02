import React from "react";

const ColorSelector = ({ colors, selectedColor, onSelect }) => {
  return (
    <div className="flex gap-2 mt-2">
      {colors.map((color) => (
        <button
          key={color.name}
          onClick={() => onSelect(color)}
          className={`w-5 h-5 rounded-full border-1 transition-all
            ${
              selectedColor?.name === color.name
                ? "border-primary scale-110 shadow-glow"
                : "border-gray-300"
            }`}
          style={{ backgroundColor: color.hex }}
        />
      ))}
    </div>
  );
};

export default ColorSelector;