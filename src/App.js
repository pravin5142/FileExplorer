import React, { useState } from "react";
import fileSystem from "./data";
import Folder from "./Folder";
import FileViewer from "./FileViewer";

const initialFileSystemData = fileSystem;

function App() {
  const [fileSystemData, setFileSystemData] = useState(initialFileSystemData);
  const [selectedFile, setSelectedFile] = useState(null);

  const updateAtPath = (node, path, updater) => {
    if (!path || path.length === 0) {
      return updater(node);
    }

    const [nextName, ...rest] = path;

    if (!node.items) return node;

    const newItems = node.items.map((child) => {
      if (child.name === nextName && child.isFolder) {
        return updateAtPath(child, rest, updater);
      }
      return child;
    });

    return { ...node, items: newItems };
  };

  const createItem = (parentPath, newItem) => {
    setFileSystemData((prev) =>
      updateAtPath(prev, parentPath, (node) => {
        const items = node.items ? [...node.items] : [];
        const uniqueName = newItem.name + "-" + Date.now().toString().slice(-4);
        items.push({ ...newItem, name: uniqueName });
        return { ...node, items };
      })
    );
  };

  const deleteItem = (parentPath, nameToDelete) => {
    setFileSystemData((prev) =>
      updateAtPath(prev, parentPath, (node) => {
        const items = (node.items || []).filter((i) => i.name !== nameToDelete);
        return { ...node, items };
      })
    );

    setSelectedFile((prev) =>
      prev && prev.name === nameToDelete ? null : prev
    );
  };

  const renameItem = (parentPath, oldName, newName) => {
    setFileSystemData((prev) =>
      updateAtPath(prev, parentPath, (node) => {
        const items = (node.items || []).map((i) =>
          i.name === oldName ? { ...i, name: newName } : i
        );
        return { ...node, items };
      })
    );

    setSelectedFile((prev) =>
      prev && prev.name === oldName ? { ...prev, name: newName } : prev
    );
  };

  const handleFileClick = (fileData) => {
    setSelectedFile(fileData);
  };

  return (
    <div style={{ padding: 20, display: "flex", gap: 20 }}>
      <div
        style={{ width: 360, borderRight: "1px solid #ddd", paddingRight: 20 }}
      >
        <h2>File Explorer</h2>
        <Folder
          data={fileSystemData}
          parentPath={[]}
          onFileClick={handleFileClick}
          onCreate={createItem}
          onDelete={deleteItem}
          onRename={renameItem}
        />
      </div>

      <div style={{ flex: 1 }}>
        <FileViewer selectedFile={selectedFile} />
      </div>
    </div>
  );
}

export default App;
