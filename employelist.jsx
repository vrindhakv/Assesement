import React, { useState } from "react";

const initialEmployees = [
  {
    id: 1,
    name: "Margret John",
    title: "Knowledge Officer",
    code: "KO 551",
    img: "https://cdn-icons-png.flaticon.com/512/194/194938.png",
  },
  {
    id: 2,
    name: "Shankaran T",
    title: "Lead Knowledge Officer",
    code: "LKO 123",
    img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  },
  {
    id: 3,
    name: "Ameen M",
    title: "HR",
    code: "IN 54",
    img: "https://cdn-icons-png.flaticon.com/512/194/194935.png",
  },
];

export default function EmployeeApp() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({ name: "", title: "", code: "" });

  // Delete employee handler
  function handleDelete(id) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  }

  // Start editing employee
  function handleEdit(employee) {
    setEditingEmployee(employee.id);
    setFormData({
      name: employee.name,
      title: employee.title,
      code: employee.code,
    });
  }

  // Update form inputs
  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  // Save updated employee info
  function handleSave() {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === editingEmployee ? { ...emp, ...formData } : emp
      )
    );
    setEditingEmployee(null);
  }

  // Cancel editing
  function handleCancel() {
    setEditingEmployee(null);
  }

  return (
    <>
      <header
        style={{
          backgroundColor: "#8e24aa",
          padding: "1rem",
          color: "white",
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "1.25rem",
        }}
      >
        Employee App
      </header>
      <main
        style={{
          display: "flex",
          gap: "1rem",
          padding: "1rem",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {employees.map(({ id, name, title, code, img }) => (
          <div
            key={id}
            style={{
              boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
              borderRadius: "8px",
              padding: "1rem",
              width: "220px",
              textAlign: "center",
            }}
          >
            <img
              src={img}
              alt={name}
              style={{ width: "120px", borderRadius: "50%", marginBottom: "1rem" }}
            />
            {editingEmployee === id ? (
              <>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  style={{ width: "100%", marginBottom: "0.25rem" }}
                />
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  style={{ width: "100%", marginBottom: "0.25rem" }}
                />
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  style={{ width: "100%", marginBottom: "0.5rem" }}
                />
              </>
            ) : (
              <>
                <h3 style={{ margin: "0.25rem 0" }}>{name}</h3>
                <p style={{ margin: "0.25rem 0", color: "#555" }}>{title}</p>
                <p style={{ margin: "0.25rem 0", fontWeight: "600" }}>{code}</p>
              </>
            )}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.5rem",
                marginTop: "1rem",
              }}
            >
              <button
                style={{
                  backgroundColor: "#8e24aa",
                  color: "white",
                  border: "none",
                  padding: "0.4rem 0.8rem",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
                onClick={() => {
                  if (editingEmployee === id) {
                    handleCancel();
                  } else {
                    handleDelete(id);
                  }
                }}
              >
                {editingEmployee === id ? "Cancel" : "Delete"}
              </button>

              {editingEmployee === id ? (
                <button
                  style={{
                    backgroundColor: "#8e24aa",
                    color: "white",
                    border: "none",
                    padding: "0.4rem 0.8rem",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                  onClick={handleSave}
                >
                  Save
                </button>
              ) : (
                <button
                  style={{
                    backgroundColor: "#8e24aa",
                    color: "white",
                    border: "none",
                    padding: "0.4rem 0.8rem",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleEdit({ id, name, title, code })}
                >
                  Update
                </button>
              )}
            </div>
          </div>
        ))}
      </main>
    </>
  );
}
