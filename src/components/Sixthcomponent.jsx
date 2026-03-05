import { useState } from "react"

const Sixthcomponent = () => {
    const[number, setNumber] = useState(50)
    return(
        <div className="Sixthcomponent">
            <h3><i>Welcome to my Sixth Component</i></h3>

        <h3><i>Current weight is : {number} kg</i></h3>

        <button onClick={ () => setNumber(55) } >Click to update</button>






        </div>
        


    

    )
}

export default Sixthcomponent;