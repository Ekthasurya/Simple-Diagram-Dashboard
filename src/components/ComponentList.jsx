import React from "react";

const ComponentList = ({ components, selected, setSelected }) => {
  return (
    <div className="h-full flex flex-col">

      {/* Header */}
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-700">
          Components
        </h2>
        <p className="text-sm text-gray-400">
          Detected elements in diagram
        </p>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        <ul className="space-y-2">

          {components.map((c) => {
            const isSelected = selected === c.id;

            return (
              <li
                key={c.id}
                onClick={() => setSelected(c.id)}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200
                ${
                  isSelected
                    ? "bg-blue-500 text-white shadow-md"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                <span className="font-medium">
                  {c.name}
                </span>

                {isSelected && (
                  <span className="text-xs bg-white text-blue-500 px-2 py-1 rounded">
                    Selected
                  </span>
                )}
              </li>
            );
          })}

        </ul>
      </div>

    </div>
  );
};

export default ComponentList;