import React from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

const DiagramViewer = ({ image, components, selected }) => {

  const activeComponent = components?.find((c) => c.id === selected);

  if (!image) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400 text-lg">
        Upload a diagram to view
      </div>
    );
  }

  return (
    <TransformWrapper
      initialScale={1}
      minScale={0.5}
      maxScale={5}
      centerOnInit
    >
      {({ zoomIn, zoomOut, resetTransform }) => (
        <div className="relative h-full w-full">

          {/* Floating Controls */}
          <div className="absolute top-4 left-4 z-10 flex gap-2 bg-white shadow-lg rounded-lg p-2">

            <button
              onClick={() => zoomIn()}
              className="px-3 py-1 text-sm font-medium bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              +
            </button>

            <button
              onClick={() => zoomOut()}
              className="px-3 py-1 text-sm font-medium bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              -
            </button>

            <button
              onClick={() => resetTransform()}
              className="px-3 py-1 text-sm font-medium bg-gray-500 text-white rounded hover:bg-gray-600 transition"
            >
              Reset
            </button>

          </div>

          {/* Diagram Container */}
          <div className="h-full w-full border rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">

            <TransformComponent>

              <div className="relative">

                <img
                  src={image}
                  alt="diagram"
                  className="max-w-full max-h-full object-contain"
                />

                {/* Highlight Selected Component */}
                {activeComponent && (
                  <>
                    <div
                      className="absolute w-6 h-6 bg-red-500 rounded-full animate-ping"
                      style={{
                        left: `${activeComponent.x}%`,
                        top: `${activeComponent.y}%`,
                        transform: "translate(-50%, -50%)"
                      }}
                    />

                    <div
                      className="absolute w-4 h-4 bg-red-600 rounded-full"
                      style={{
                        left: `${activeComponent.x}%`,
                        top: `${activeComponent.y}%`,
                        transform: "translate(-50%, -50%)"
                      }}
                    />
                  </>
                )}

              </div>

            </TransformComponent>

          </div>

        </div>
      )}
    </TransformWrapper>
  );
};

export default DiagramViewer;