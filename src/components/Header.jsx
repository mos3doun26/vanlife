import { Link, NavLink } from "react-router-dom";

export default function Header() {
    const activeStyle = {
        borderBottom: "3px solid",
        fontWeight: "600",
        color: "#161616"
    }
    return (
        <header>
            <Link to="/" className="logo">#VANLIFE</Link>
            <nav>
                <NavLink
                    to="/host"
                    style={({ isActive }) => isActive ? activeStyle : null}
                >Host</NavLink>
                <NavLink
                    to="/vans"
                    style={({ isActive }) => isActive ? activeStyle : null}
                >Vans</NavLink>
                <NavLink
                    to="/about"
                    style={({ isActive }) => isActive ? activeStyle : null}
                >About</NavLink>
            </nav>
        </header>
    )
}