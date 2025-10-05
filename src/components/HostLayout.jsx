import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { getHostVans, loginUser } from "../../api";

export default function HostLayout() {
    const [hostVans, setHostVans] = useState([])

    useEffect(() => {
        async function loadHost() {
            const data = await getHostVans()
            setHostVans(data)
        }
        loadHost()
    }, [])

    const activeStyle = {
        borderBottom: "3px solid",
        fontWeight: "600",
        color: "#161616"
    }

    return (
        <main className="host-page">
            <div className="container">
                <nav>
                    <NavLink
                        to=""
                        style={({ isActive }) => isActive ? activeStyle : null}
                        end
                    >Deshaboard
                    </NavLink>

                    <NavLink
                        to="income"
                        style={({ isActive }) => isActive ? activeStyle : null}
                    >Income
                    </NavLink>

                    <NavLink
                        to="vans"
                        style={({ isActive }) => isActive ? activeStyle : null}
                    >Vans
                    </NavLink>

                    <NavLink
                        to="reviews"
                        style={({ isActive }) => isActive ? activeStyle : null}
                    >Reviews
                    </NavLink>

                </nav>
                <Outlet context={hostVans} />
            </div>
        </main>
    )
}