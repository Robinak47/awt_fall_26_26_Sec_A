

export default async function DynamicName({ params }: {
    params: Promise<{
        name: string,
    }>
}) {
    const { name } = await params

    return (
        <>
            <p> The Given Name is: {name}</p>
        </>
    )

}