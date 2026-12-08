"use client"

import { useEffect, useState } from "react"
import { Post } from "../ssr/page"
import axios from "axios"


export default function CSR() {

    let [posts, setPosts] = useState<Post[]>([])


    let [btnState, setBtnState] = useState<number>(0)
    function updateBtnState() {
        setBtnState(btnState++)
        setLoadState(true)
    }

    let [loadState, setLoadState] = useState<boolean>(false)
    useEffect(() => {
        async function loadData() {
            const response = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts")
            setPosts(response.data)
        }

        loadData()

    }, [loadState])

    return (
        <>
            <button onClick={updateBtnState}> Click to load Data</button>

            {
                (loadState == true) ? (
                    posts.map((p, index) => (
                        <div key={index}>
                            <p>
                                UserId: {p.userId}
                            </p>

                            <p>
                                Id: {p.id}
                            </p>

                            <p>
                                title: {p.title}
                            </p>

                            <p>
                                Body: {p.body}
                            </p>
                        </div>
                    ))
                ) : (<p>no data to show</p>)
            }


        </>
    )
}