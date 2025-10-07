import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";

export default function Header({ loggedIn, setLoggedIn }) {
    const navigate = useNavigate();
    const activeStyle = {
        borderBottom: "3px solid",
        fontWeight: "600",
        color: "#161616"
    }

    function logout() {
        navigate("/", { replace: true });
        setLoggedIn(false);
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
                {
                    loggedIn ?
                        <button onClick={logout} className="logout-btn">Logout</button>
                        : <NavLink to="/login">
                            <FaRegUserCircle className="login-icon" />
                        </NavLink>
                }
            </nav>
        </header>
    )
}