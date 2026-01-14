import React from "react";

const EmployeeCard = ({ emp, onDelete, onUpdate }) => {
  return (
    <div style={styles.card}>
      <img
        src={emp.img_url}
        alt={emp.EmpName}
        style={styles.image}
      />
      <h3>{emp.EmpName}</h3>
      <p>KL Number: {emp.empId}</p>
      <div>
        <button onClick={() => onUpdate(emp.empId)} style={styles.buttonUpdate}>Update</button>
        <button onClick={() => onDelete(emp.empId)} style={styles.buttonDelete}>Delete</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "1rem",
    borderRadius: "8px",
    width: "200px",
    textAlign: "center",
    margin: "1rem",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "auto",
    borderRadius: "50%",
    marginBottom: "0.5rem",
  },
  buttonUpdate: {
    marginRight: "8px",
    padding: "5px 10px",
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  buttonDelete: {
    padding: "5px 10px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default EmployeeCard;
