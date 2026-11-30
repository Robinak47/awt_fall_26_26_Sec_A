import { useEffect, useState } from "react";
import Box from "./Box.tsx";
import Card from "./card.tsx";
import Footer from "./footer.tsx";
import Header from "./Header.tsx"
import MyButton from "./MyButton.tsx";
import NamePlate from "./NamePlate.tsx";
import StudentCard from "./StudentCard.tsx";
import LoginPage from "./LoginPage.tsx";
import AdminHome from "./AdminHome.tsx";
import axios from "axios";


export type cardObj = {

    name: string,
    designation: string,
    organisation: string
}

type postType = {
    userId: number,
    id: number,
    title: string,
    body: string
}

const obj: cardObj = {
    name: "Mr. meow",
    designation: "CEO",
    organisation: "Nvida"
}

const obj1: cardObj = {
    name: "Mr. Tom",
    designation: "CFO",
    organisation: "Google"
}

const obj3: cardObj = {
    name: "Mr. Sam",
    designation: "CFO",
    organisation: "OpenAI"
}

const objArr: cardObj[] = [obj, obj1, obj3]






export default function Home() {

    let [posts, setPosts] = useState<postType[]>([])

    useEffect(() => {
        console.log("page mount ")
    }, [])

    useEffect(() => {

        async function callApi() {
            const response = await axios.get<postType[]>("https://jsonplaceholder.typicode.com/posts");
            setPosts(response.data);

        }

        callApi();

    })



    let isAdminLogged = false;
    return (
        <div>
            <Header></Header>
            <h1>Hello Student</h1>
            <Box ></Box><br></br>

            <Card obj={obj}></Card>
            <Card obj={obj1}></Card>

            <MyButton></MyButton>
            <MyButton></MyButton>
            <NamePlate></NamePlate>

            <StudentCard></StudentCard>

            {
                (isAdminLogged) ? (<AdminHome></AdminHome>) : (<LoginPage></LoginPage>)
            }


            {
                objArr.map((o, index) => (
                    <div key={index}>
                        <p> obj name: {o.name}</p>
                        <p> obj designation: {o.designation}</p>
                        <p> obj organisation: {o.organisation}</p>
                    </div>
                ))
            }

            <p> posts:</p>
            {
                posts.map((p, index) => (
                    <div className="myPost" key={index}>
                        <p> user Id: {p.userId}</p>
                        <p> Id: {p.id}</p>
                        <p> body: {p.body}</p>
                        <p> title: {p.title}</p>
                    </div>
                ))
            }




            <Footer></Footer>
        </div >
    );
}