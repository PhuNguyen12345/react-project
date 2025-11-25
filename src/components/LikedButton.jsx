import { useState } from "react";  

function LikedButton({data: {label}}) {
    //initialize state 
    const [liked, setIsLiked] = useState(false); 
    //return button 
    return (
        <>
        <button onClick={() => setIsLiked(!liked)}>{ liked===true ? 'Liked 💝': 'Like '+label}</button>
        </>
    );
}

export default LikedButton; 