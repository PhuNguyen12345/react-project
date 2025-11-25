
function DumbLikedButton({onLike}) {
    //return button 
    //counter for like 
    
    return (
        <>
        <button onClick={() => onLike()}>Like</button>
        </>
    );
}

export default DumbLikedButton; 