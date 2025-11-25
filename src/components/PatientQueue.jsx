import { useState } from "react";

//define function/ component 
function PatientQueue() {
    //define a state 
    const [patients, setPatient] = useState([
        {id: 1, name: "Phu"}, 
        {id: 2, name: 'Thiet'} 
    ]); 

    //state for input 
    const [newName, setNewName] = useState(""); 

    //function to add 
    const addPatient = () => {
        const newPatient = {
            id: Date.now(), 
            name: newName
        }
        //TODO: Update state 
        setPatient([...patients, newPatient]); 
        //clear the input field 
        setNewName(''); 
    }

    //function to remove 
    const admitPatient = (idToRemove) => {
        //set 
        setPatient(patients.filter(p => p.id !== idToRemove))
    }; 

    return (
        <>
        <div>
      <h2>Waiting Room: {patients.length}</h2>
      <input type="text" value={newName} onChange={(e) => {
        console.log("The Event: ", e); 
        console.log("The Target:", e.target); 
        console.log("The value: ", e.target.value); 

        //set value 
        setNewName(e.target.value); 
      }}/>
      <button onClick={addPatient}>Check In New Patient</button>
      
      <ul>
        {/* 4. Render the list here using .map() */
        patients.map((patient) => (
            <li key={patient.id}>{patient.name} <button onClick={() => admitPatient(patient.id)}>Admit</button></li>
        ))}
        {/* Remember: Use () for immediate return, or {} with 'return' keyword */}
      </ul>
    </div>
        </>
    ); 
}

export default PatientQueue; 