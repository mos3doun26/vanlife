import { Link } from "react-router-dom"

export default function NotFound() {

    return (
        <main className="not-found">
            <div className="container">
                <h1>Sorry, the page you were Looking for was not found.</h1>
                <Link to='/' className="back-to-home">Return to home</Link>
            </div>
        </main>
    )
}