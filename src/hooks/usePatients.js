import { useState, useEffect } from "react";

//custom hooks 
export function usePatients() {
    //1. State for data
  const [patients, setPatients] = useState([]);
  //2. state for ux (spinner)
  const [isLoading, setIsLoading] = useState(true);
  //3. State for errors
  const [error, setError] = useState(null);

  //define async function
    const fetchPatients = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/patients");
        //check if there is no response
        if (!response.ok) {
          //throw error
          throw new Error("Failed to connect to Server");
        }

        //get json from resoponse
        const data = await response.json();

        //Update state with real data
        setPatients(data);
        //set loading
        setIsLoading(false);
      } catch (err) {
        setError(err.message);
        setIsLoading(false);
      }
    };
    //fetch 
    useEffect(() => {fetchPatients(), []}); 

    //2. add 
    const addPatient = async(name) => {
        if (!name) return; 
        try {
            //fetch 
            const response = await fetch("http://localhost:8080/api/patients", {
                method: "POST", 
                headers: {"Content-Type": "application/json"}, 
                body: JSON.stringify({name, diagnosis: "Waiting"}), 
            }); 
            //Check response 
            if (response.ok) {
                //get patient 
                const savedPatient = await response.json(); 
                //add
                setPatients([...patients, savedPatient]); 
                //return 
                return true; //success 
            }
        } catch (err) {
            console.error("Cannot save patient: "+err); 
        }
        //unsuccess otherwise 
        return false; 
    }

    //3. delete 
    const deletePatient = async(id) => {
        //try-catch
         try {
            //fetch 
            await fetch(`http://localhost:8080/api/patient/${id}`, {
                method: "DELETE", 
            }); 
            //delete and filter away 
            setPatients(patients.filter(p => p.id !== id));  
            //return true 
            return true; 
         } catch (err) {
            //catch err 
            console.error("Delete unsuccessfully. +",err); 
         }
         return false; 
    }

    //Update 
    const updatePatient = async(id, newName) => {
        //case if found 
        //try-catch 
        try {
            //fetch 
           await fetch(`http://localhost:8080/api/patient/${id}`, {
                method: "PUT", 
                headers: {"Content-Type" : "application/json"}, 
                body: JSON.stringify({name: newName, diagnosis: "Updated"}), 
            }); 
            //optimistic update, locally 
            setPatients(patients.map(p => p.id === id ? {...p, name: newName} : p)); 
            //success flag 
            return true; 
        } catch (err) {
            console.error("Updated unsuccessfully."+err); 
        }
        //unsuccessful otherwise 
        return false; 
    }; 

    //return everything 
    return {
        patients, 
        isLoading, 
        error, 
        addPatient, 
        deletePatient, 
        updatePatient
    }; 
}