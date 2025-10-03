import { Link } from "react-router-dom"
import aboutImg from "../assets/images/about-hero.png"

export default function About() {
    return (
        <main className="about-page">
            <div className="about-hero"></div>
            <div className="container">
                <h1>Don’t squeeze in a sedan when you could relax in a van.</h1>
                <p>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
                    (Hitch costs extra 😉)</p>
                <br></br>
                <p>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</p>

                <div className="explore-card">
                    <h2>our destination is waiting.<br />
                        Your van is ready.</h2>
                    <Link to="/vans" className="explore-btn">Explore our vans</Link>
                </div>
            </div>
        </main>
    )
}