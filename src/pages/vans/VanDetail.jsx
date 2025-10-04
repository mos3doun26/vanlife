import { useEffect, useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import { getVans } from "../../../api"
import { FaArrowLeft } from "react-icons/fa6";

export default function VanDetail() {
    const [van, setVan] = useState({})
    const params = useParams()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const location = useLocation()
    console.log(location)

    useEffect(() => {
        async function loadVan() {
            setLoading(true)
            try {
                const data = await getVans(params.id)
                setVan(data)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }

        loadVan()
    }, [])

    if (loading) {
        return (
            <main className="loading">
                <h1>Loading</h1>
            </main>
        )
    }

    if (error) {
        return (
            <main className="loading">
                <h1>This van not found</h1>
            </main>
        )
    }

    const from = location.state?.from
    const type = location.state?.type
    return (
        <div className="container">
            <Link className="back-to-vans" to={from || "/vans"}>
                <FaArrowLeft style={{ color: "#858585" }} />
                Back to {type ? type : "all"} vans
            </Link>
            <div className="van-detail">
                <img src={van.imageUrl} />
                <span className={`van-type ${van.type}`}>{van.type}</span>
                <h1>{van.name}</h1>
                <span className="per-day"><span className="price">${van.price}</span>/day</span>
                <p>{van.description}</p>
                <button className="rent-van-btn">Rent this van</button>
            </div>
        </div>
    )
}