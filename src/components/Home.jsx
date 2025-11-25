import React from "react";
import {Link} from 'react-router-dom' 

function Home() {
    return (
        <div style={{textAlign: 'center', marginTop: '50px'}}>
            <h1>Welcome to Nightingale Clinic (NCMS)</h1>
            <p>Manage your patients efficiently.</p>

            {/*The Magic Link: Use <Link> instead of <a href>*/}
            <Link to={'/patients'}>
            <button style={{padding: '10px 20px', fontSize: '16px'}}>
                Go to Patient List
            </button>
            </Link>
        </div>
    ); 
}

export default Home; 