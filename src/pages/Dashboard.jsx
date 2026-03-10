import React, { useEffect, useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { fetchComponents } from "../services/api";

const Dashboard = () => {
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchComponents().then(setComponents);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Diagram Dashboard
        </h1>
        <p className="text-slate-500 mt-1">
          Upload a diagram and explore detected components
        </p>
      </div>

      {/* Upload Card */}
      <div className="bg-white shadow-xl rounded-xl p-5 border border-gray-100">
        <UploadBox
          setImage={setImage}
          setFileName={setFileName}
        />

        {fileName && (
          <div className="mt-3 text-sm text-gray-600">
            Uploaded File:
            <span className="ml-2 font-medium text-blue-600">
              {fileName}
            </span>
          </div>
        )}
      </div>

      {/* Dashboard Layout */}
      <div className="mt-6 grid md:grid-cols-3 gap-6">

        {/* Diagram Viewer */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-xl p-4 border border-gray-100 h-[600px]">

          <div className="mb-3">
            <h2 className="font-semibold text-slate-700">
              Diagram Viewer
            </h2>
          </div>

          <DiagramViewer
  image={image}
  components={components}
  selected={selected}
/>

        </div>

        {/* Components Panel */}
        <div className="bg-white rounded-xl shadow-xl p-4 border border-gray-100 h-[600px] overflow-y-auto">

          <ComponentList
            components={components}
            selected={selected}
            setSelected={setSelected}
          />

        </div>

      </div>

    </div>
  );
};

export default Dashboard;