import { useState } from "react";

const Fifthcomponent = () => {
    //The useState Hook enables us to create dynamic websites whereby it usually has a start/initial state followed by a state that is shown when some effects happen on our websites.

    const[number, setNumber] = useState(10);
    return(
        <div className="Fifthcomponent">

            {/* Below we bind our value for number */}
            <h1>Welcome to my fifth component</h1>

            <h2>Current value  is: {number}</h2>

            {/* call the set function to update the number after a click function*/}
            <button onClick={() => setNumber(20)}>Click to update the number</button>

        </div>
    )
}


export default Fifthcomponent;

// create a sixth component .Inside of it have the useState hook with the initial value of weight being 50 kgs have a button to update the weight to 55 kgs when the button is clicked.
//Render to app.js

//Reasearch on routing in react js
