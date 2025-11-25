import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function PatientDetails() {
  const { id } = useParams(); //2. Grab the ID from the URL
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  //fetch only 1 patient by its id
  useEffect(() => {
    const fetchSinglePatient = async () => {
      //try-catch block
      try {
        //fetch
        const res = await fetch(`http://localhost:8080/api/patient/${id}`);
        //check if res existed
        if (res.ok) {
          //get data
          const data = await res.json();
          //set patient
          setPatient(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    //fetch single patient
    fetchSinglePatient();
  }, [id]);

  //handle case loading
  if (loading) return <h2>Loading profile...</h2>;
  //handle case not found
  if (!patient) return <h2>Patient not found!</h2>;

  return (
    <div
      style={{ padding: "20px", border: "1px solid #ccc", maxWidth: "600px" }}
    >
      <h2>Patient Profile: {patient.name}</h2>
      <p>
        <strong>ID: </strong>{patient.id}
      </p>
      <p>
        <strong>Diagnosis: </strong> {patient.diagnosis}
      </p>

      {/*Imagine we had more data in the DB... */}
      <p>
        <strong>Status: </strong> Active
      </p>

      <Link to={"/patients"}>
        <button>Back to List</button>
      </Link>
    </div>
  );
}; 

export default PatientDetails; 
