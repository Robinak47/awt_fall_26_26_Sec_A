import type { cardObj } from "./Home";
import './App.css'




interface cardobjProps {
    obj: cardObj
}

export default function Card({ obj }: cardobjProps) {

    return (

        <div className="myCard">

            <span>Name: {obj.name}</span>
            <br></br>
            <span>Designation: {obj.designation}</span>
            <br></br>
            <span>Organisation: {obj.organisation}</span>
            <br></br>
        </div >
    );
}