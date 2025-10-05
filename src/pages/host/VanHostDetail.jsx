import { useEffect, useState } from "react"
import { Link, NavLink, Outlet, useLocation, useParams } from "react-router-dom"
import { getHostVans } from "../../../api"
import { FaArrowLeft, FaLeaf } from "react-icons/fa6";

export default function VanHostDetail() {
    const location = useLocation()
    const params = useParams()
    const [van, setVan] = useState({})
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        setLoading(true)

        async function loadVan() {
            const currentVan = location.state?.van || await getHostVans(params.id)
            setVan(currentVan)
            setLoading(false)
            console.log(currentVan)
        }

        loadVan()
    }, [])

    if (loading) {
        return <div className="container">
            <h1>Loading...</h1>
        </div>
    }

    const activeStyle = {
        borderBottom: "3px solid",
        fontWeight: "600",
        color: "#161616"
    }

    return (
        <div className="container">
            <Link className="back-to-vans" to="../vans">
                <FaArrowLeft style={{ color: "#858585" }} />
                Back to all vans
            </Link>

            <div className="host-van-detail-page">
                <div className="host-van-detail">

                    <img src={van.imageUrl} />
                    <div className="van-info">
                        <span className={`van-type ${van.type}`}>
                            {van.type?.charAt(0).toUpperCase() + van.type?.slice(1)}
                        </span>
                        <h2>{van.name}</h2>
                        <div>
                            <span className="price">${van.price}</span>/day
                        </div>
                    </div>
                </div>
                <nav>
                    <NavLink
                        to="."
                        style={({ isActive }) => isActive ? activeStyle : null}
                        end
                    >Details</NavLink>

                    <NavLink
                        to="pricing"
                        style={({ isActive }) => isActive ? activeStyle : null}
                    >Pricing</NavLink>

                    <NavLink
                        to="photos"
                        style={({ isActive }) => isActive ? activeStyle : null}
                    >Photos</NavLink>
                </nav>
                <Outlet context={van} />
            </div>

        </div>
    )
}