import { useState } from "react";

function EditableTable() {
  const [tableData, setTableData] = useState([
    { id: 1, name: "rubia", age: 22 },
    { id: 2, name: "aisha", age: 23 },
    { id: 3, name: "dev", age: 25 },
  ]);
  const [editingCell, setEditingCell] = useState(null);
  const [inputValue, setInputValue] = useState("");

  const handleEdit = (rowIndex, column, value) => {
    setEditingCell({ rowIndex, column });
    setInputValue(String(value));
  };

  const saveCell = () => {
    if (!editingCell) return;

    const { rowIndex, column } = editingCell;
    const updatedData = [...tableData];

    updatedData[rowIndex] = {
      ...updatedData[rowIndex],
      [column]: column === "age" ? Number(inputValue) : inputValue,
    };

    setTableData(updatedData);
    setEditingCell(null);
    setInputValue("");
  };

  const cancelEdit = () => {
    setEditingCell(null);
    setInputValue("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      saveCell();
    }

    if (event.key === "Escape") {
      cancelEdit();
    }
  };

  const isEditing = (rowIndex, column) =>
    editingCell?.rowIndex === rowIndex && editingCell?.column === column;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Database</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, rowIndex) => (
            <tr key={row.id}>
              <td onDoubleClick={() => handleEdit(rowIndex, "name", row.name)}>
                {isEditing(rowIndex, "name") ? (
                  <input
                    autoFocus
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={saveCell}
                  />
                ) : (
                  row.name
                )}
              </td>
              <td onDoubleClick={() => handleEdit(rowIndex, "age", row.age)}>
                {isEditing(rowIndex, "age") ? (
                  <input
                    autoFocus
                    type="number"
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={saveCell}
                  />
                ) : (
                  row.age
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EditableTable;
