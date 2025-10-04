import React, { useState } from "react";

function Folder({
  data,
  parentPath = [],
  onFileClick,
  onCreate,
  onDelete,
  onRename,
}) {
  const [expand, setExpand] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [createName, setCreateName] = useState("");
  const [createType, setCreateType] = useState("file");

  const [renamingName, setRenamingName] = useState(null);
  const [renameValue, setRenameValue] = useState("");

  const currentPath = data.name === "root" ? [] : [...parentPath, data.name];

  const handleCreate = (e) => {
    e.preventDefault();
    if (!createName.trim()) {
      alert("Name required");
      return;
    }

    const newItem =
      createType === "folder"
        ? { name: createName.trim(), isFolder: true, items: [] }
        : { name: createName.trim(), isFolder: false };

    onCreate(currentPath, newItem);
    setCreateName("");
    setShowCreate(false);
    setExpand(true);
  };

  const handleDelete = (itemName) => {
    const ok = window.confirm(`Delete '${itemName}'?`);
    if (!ok) return;
    onDelete(currentPath, itemName);
  };

  const startRename = (oldName) => {
    setRenamingName(oldName);
    setRenameValue(oldName);
  };

  const applyRename = (oldName) => {
    if (!renameValue.trim()) {
      alert("Name required");
      return;
    }
    onRename(currentPath, oldName, renameValue.trim());
    setRenamingName(null);
    setRenameValue("");
  };

  if (!data.isFolder) {
    return (
      <div
        style={{
          marginLeft: 20,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{ cursor: "pointer", flex: 1 }}
          onClick={() => onFileClick(data)}
        >
          {data.name}
        </div>
        <button onClick={() => startRename(data.name)}>Rename</button>
        <button onClick={() => handleDelete(data.name)}>Delete</button>

        {renamingName === data.name && (
          <div style={{ marginLeft: 8 }}>
            <input
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              placeholder="New name"
            />
            <button onClick={() => applyRename(data.name)}>OK</button>
            <button onClick={() => setRenamingName(null)}>Cancel</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ marginLeft: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          onClick={() => setExpand(!expand)}
          style={{ cursor: "pointer", fontWeight: "bold", flex: 1 }}
        >
          {data.name}
        </div>

        <button onClick={() => setShowCreate((s) => !s)}>
          {showCreate ? "Cancel" : "New"}
        </button>

        {parentPath.length >= 0 && data.name !== "root" && (
          <>
            <button onClick={() => startRename(data.name)}>Rename</button>
            <button onClick={() => handleDelete(data.name)}>Delete</button>
          </>
        )}
      </div>

      {/* create form */}
      {showCreate && (
        <form style={{ marginLeft: 12, marginTop: 6 }} onSubmit={handleCreate}>
          <input
            placeholder="name"
            value={createName}
            onChange={(e) => setCreateName(e.target.value)}
            style={{ marginRight: 6 }}
          />
          <select
            value={createType}
            onChange={(e) => setCreateType(e.target.value)}
          >
            <option value="file">File</option>
            <option value="folder">Folder</option>
          </select>
          <button type="submit" style={{ marginLeft: 6 }}>
            Create
          </button>
        </form>
      )}

      {renamingName === data.name && (
        <div style={{ marginLeft: 12, marginTop: 6 }}>
          <input
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            placeholder="New name"
          />
          <button onClick={() => applyRename(data.name)}>OK</button>
          <button onClick={() => setRenamingName(null)}>Cancel</button>
        </div>
      )}

      {expand &&
        (data.items || []).map((item, index) => (
          <Folder
            key={index}
            data={item}
            parentPath={data.name === "root" ? [] : currentPath}
            onFileClick={onFileClick}
            onCreate={onCreate}
            onDelete={onDelete}
            onRename={onRename}
          />
        ))}
    </div>
  );
}

export default Folder;
