

export default async function StudentDetails({ params }: {
    params: Promise<{
        id: string;
    }>;
}) {

    const { id } = await params
    return (

        <>
            <p>Dynamic Page with id {id}</p>
        </>
    )
}