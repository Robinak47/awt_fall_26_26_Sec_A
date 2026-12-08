import Header from "../components/Header";

export default function Layout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"

        >
            <body className="min-h-full flex flex-col">
                <Header></Header>
                {children}</body>
        </html>
    );
}