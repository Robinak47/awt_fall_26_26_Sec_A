import axios from "axios"


export type Post = {
    userId: number,
    id: number,
    title: string,
    body: string
}
export const instant = false
export default async function SSR() {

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