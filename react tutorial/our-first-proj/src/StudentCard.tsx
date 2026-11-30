import { useEffect, useState } from "react"


interface student {
    id: string,
    name: string,
    cgpa: number
}

const student1: student =
{
    id: "23-9909-3",
    name: "Mr. Mewo",
    cgpa: 3.0
}

const student2: student =
{
    id: "23-78789-3",
    name: "Mr. Tom",
    cgpa: 4.0
}

export default function StudentCard() {

    let [stu, setStu] = useState<student>(student1)


    //useEffect(() => { console.log("student card reRendered") })

    function changeStudent() {
        setStu(student2)
    }

    return (
        <>
            <h1>Student Info</h1>
            <p>Student Id: {stu.id}</p>
            <p>Student Name: {stu.name}</p>
            <p>Student Cgpa: {stu.cgpa}</p>

            <button className="myButton" onClick={changeStudent}> changeStudent</button>
        </>
    )

}