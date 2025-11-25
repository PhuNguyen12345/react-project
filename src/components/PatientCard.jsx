
//easy way - easy to remember 
// function PatientCard(props) {
//     const {name, age, diagnose} = props.patient
//     return (
//         <>
//         <h3>{name}</h3> 
//         <p>{age}</p> 
//         <p>{diagnose}</p>
//         </>
//     )
// }

//destructure from destructure 
// function PatientCard({patient}) {
//     const {name, age, diagnose} = patient
//     return (
//         <>
//         <h3>{name}</h3> 
//         <p>{age}</p> 
//         <p>{diagnose}</p>
//         </>
//     )
// }


//nested destructure 
function PatientCard({patient: {name, age, diagnose}}) {
    return (
        <>
        <h3>{name}</h3> 
        <p>{age}</p> 
        <p>{diagnose}</p>
        </>
    )
}

export default PatientCard; 