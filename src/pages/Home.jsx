import { Link } from "react-router-dom";

export default function Home() {
    return (
        <main className="home-page">
            <div className="hero">
                <div className="container">
                    <h1>You got the travel plans, we go the travel vans.</h1>
                    <p>Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.</p>
                    <Link to="/vans" className="find-van-btn">Find Your van</Link>
                </div>
            </div>
        </main>
    )
}