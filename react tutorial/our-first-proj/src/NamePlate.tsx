import { useState } from "react"



export default function NamePlate() {

    let [name, setName] = useState<string>("Mr. Tom")

    function updateName() {
        setName("Mr. meow")
    }

    return (


        <>


            <p> Name:{name}</p>
            <button className="myButton" onClick={updateName}>Update Name</button>
        </>
    )
}