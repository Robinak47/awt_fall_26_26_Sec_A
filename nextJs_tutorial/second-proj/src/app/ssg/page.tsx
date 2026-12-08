

import axios from "axios"
import { cacheLife } from "next/cache";
import { Post } from "../ssr/page";





export default async function SSG() {

    'use cache'
    cacheLife('max')
    const response = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts");
    const posts: Post[] = response.data

    return (
        <>
            {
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
            }
        </>
    )
}