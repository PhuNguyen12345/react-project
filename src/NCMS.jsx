import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import PatientList from "./components/PatientList";
import Home from "./components/Home";
import PatientDetails from "./components/PatientDetails";

function NCMS() {
    return (
        //1. Wrap whole app in BrowserRouter 
        <BrowserRouter>
        {/*2. Create a Naviagation Bar (Visible on All Pages)*/}
        <nav style={{padding: '10px', borderBottom: '1px solid #ccc', background: '#f0f0f0'}}>
            {/*Use Link to navigate without reloading*/}
            <Link to={"/"} style={{marginRight: '10px'}}>Home</Link>
            <Link to={"/patients"}>Patient List</Link>
        </nav>

        {/*3. Define the Route ("TV Screen" Area)*/}
        <div style={{padding: '20px'}}>
            <Routes>
                {/*When URL is "/", show Home*/}
                <Route path="/" element={<Home></Home>}></Route>
                {/*When URL is "/patients", show PatientList*/}
                <Route path="/patients" element={<PatientList></PatientList>}></Route>
                {/*Patient details by id*/}
                <Route path="/patient/:id" element={<PatientDetails></PatientDetails>}></Route>
            </Routes>
        </div>
        </BrowserRouter>
    ); 
}

export default NCMS; 