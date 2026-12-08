import Link from "next/link";


export default function NextLink() {
    return (
        <nav>
            <Link href="../about" prefetch={false}>click to navigate</Link>
        </nav>
    )
}