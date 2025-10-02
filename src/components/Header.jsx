import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header>
            <Link to="/" className="logo">#VANLIFE</Link>
            <nav>
                <Link to="/host">Host</Link>
                <Link to="/vans">Vans</Link>
                <Link to="/about">About</Link>
            </nav>
        </header>
    )
}