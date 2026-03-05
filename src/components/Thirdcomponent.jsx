const Thirdcomponent = () => {
    // variables enable us to create dynamic websites.(It means the contents of the website will be changing over time.)
    //Below we declare some variables ,NOTE; variables are usually declared just before the return statement in Reactjs.
    let name = "Bobo";
    let age = 18;
    let message = "I love programming"




    return(
        <div className="Thirdcomponent">
            <h1>Welcome to my Third component</h1>  
            <h5>My name is : {name}</h5>
            <h4>My age is : {age}</h4> 
            <h3>{message}</h3>



        </div>
    )
}


export default Thirdcomponent