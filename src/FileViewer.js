import React from "react";

function FileViewer({ selectedFile }) {
  if (!selectedFile) {
    return (
      <div style={{ padding: 20 }}>
        <h3>No file selected</h3>
        <p>Click a file to view its details.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h3>{selectedFile.name}</h3>
      <p>Showing file content for: {selectedFile.name}</p>
    </div>
  );
}

export default FileViewer;
