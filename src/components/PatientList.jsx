import { useState } from "react";
import styles from "./PatientList.module.css";
import { usePatients } from "../hooks/usePatients";
import { Link } from "react-router-dom";
function PatientList() {
  //1. State for all
  const {
    patients,
    isLoading,
    error,
    addPatient,
    deletePatient,
    updatePatient,
  } = usePatients();
  //2. Local UI State
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [tempName, setTempName] = useState("");

  //Wrappers to handle UI cleanup (clearing inputs)
  const handleAdd = async () => {
    const success = await addPatient(newName);
    //clean up
    if (success) setNewName("");
  };

  const handleSave = async (id) => {
    const success = await updatePatient(id, tempName);
    if (success) setEditingId(null);
  };

  const startEdit = (patient) => {
    setEditingId(patient.id);
    setTempName(patient.name);
  };

  //---Render Logic
  if (isLoading) return <h2>Loading patients...</h2>;
  if (error) return <h2 style={{ color: "red" }}>Error: {error}</h2>;

  return (
    <div>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Patient List (from Spring Boot)</h2>
          <span>{patients.length} active patients.</span>
        </div>

        <div className={styles.inputGroup}>
          <input
            type="text"
            placeholder="Enter new patient name..."
            value={newName}
            onChange={(e) => {
              setNewName(e.target.value);
            }}
          />
          <>
            <button
              className={`${styles.button} ${styles.btnAdd}`}
              onClick={handleAdd}
            >
              Add new Patient
            </button>
          </>
        </div>
        <ul className={styles.patientList}>
          {patients.map((p) => (
            //this is list for showing and deleting
            // <li key={p.id}>
            //     <strong>{p.name}</strong> - {p.diagnosis} <button onClick={() => deletePatient(p.id)}>Admit</button>
            // </li>
            <li key={p.id} className={styles.patientCard}>
              {/*Conditional rendering*/}
              {editingId === p.id ? (
                //--- EDIT MODE ---
                <>
                  <input
                    className={styles.input}
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                  />
                  <button
                    className={`${styles.button} ${styles.btnSave}`}
                    onClick={() => handleSave(p.id)}
                  >
                    Save
                  </button>
                  <button
                    className={styles.button}
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                //--- VIEW MODE ---
                <>
                  <div>
                    <span className={styles.patientName}>
                      <Link to={`/patient/${p.id}`}>{p.name}</Link>
                    </span>
                    <span style={{ color: "gray", marginLeft: "10px" }}>
                      - {p.diagnosis}
                    </span>
                  </div>
                  <div>
                    {/*Edit button */}
                    <button
                      className={`${styles.button} ${styles.btnEdit}`}
                      onClick={() => startEdit(p)}
                    >
                      Edit
                    </button>
                    {/*Delete button */}
                    <button
                      className={`${styles.button} ${styles.btnDelete}`}
                      onClick={() => deletePatient(p.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default PatientList;
