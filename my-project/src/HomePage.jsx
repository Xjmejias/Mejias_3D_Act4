import { useEffect } from "react";

function HomePage() {
    useEffect(() => {
        document.title = "Home Page";
    }, []);

    return (
        <div>
            <h1>React Concepts</h1>

            <h3>Conditional Rendering</h3>
            <p>Allows components to display UI based on conditions.</p>

            <h3>useEffect</h3>
            <p>Handles side effects like API calls or updating document title.</p>

            <h3>Routing</h3>
            <p>
                BrowserRouter manages routes, Routes defines them, Route maps paths,
                and Link allows navigation.
            </p>
        </div>
    );
}

export default HomePage;