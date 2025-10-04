import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useSearchParams } from "react-router-dom";
import { getVans } from "../../../api";

export default function Vans() {
    const [vans, setVans] = useState([])
    const [search, setSearch] = useSearchParams()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const locaion = useLocation()
    console.log(locaion)
    const type = search.get('type')

    useEffect(() => {

        async function fetchVans() {
            setLoading(true)
            try {
                const data = await getVans()
                setVans(data)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        fetchVans()

    }, [])

    function filterVans(type) {
        setSearch((prevSearch) => {
            const newSearch = new URLSearchParams(prevSearch)
            if (!type) {
                newSearch.delete('type')
            } else {
                newSearch.set('type', type)
            }
            return newSearch
        })
    }

    const displayedVans = type ? vans.filter(van => van.type === type) : vans

    const selectedStyle = {
        color: "#FFEAD0",
        background: type === "simple" ? "#E17654" : type === "luxury" ? "#161616" : "#115E59"
    }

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
                <h1>Sorry, there is error.</h1>
            </main>
        )
    }

    const vansEls = displayedVans.map(van => {

        return (
            <Link state={{ from: locaion.pathname + locaion.search, type: type }} className="van-detail-link" to={`${van.id}`}>
                <div key={van.id} className="van">
                    <img src={van.imageUrl} />
                    <div className="van-info">
                        <div>
                            <h3 className="name">{van.name}</h3>
                            <span className={`van-type ${van.type}`}>
                                {van.type.charAt(0).toUpperCase() + van.type.slice(1)}
                            </span>
                        </div>
                        <div>
                            <span className="price">${van.price}</span>
                            <span className="per-day">/day</span>
                        </div>
                    </div>
                </div>
            </Link >
        )
    })

    return (
        <main className="vans-page">
            <div className="container">
                <h1>Explore our van options</h1>
                <div className="van-options">
                    <button
                        className="option"
                        onClick={(e) => filterVans("simple")}
                        style={type === 'simple' ? selectedStyle : {}}
                    >Simple</button>
                    <button
                        className="option"
                        onClick={() => filterVans('luxury')}
                        style={type === 'luxury' ? selectedStyle : {}}
                    >Luxury</button>
                    <button
                        className="option"
                        onClick={() => filterVans('rugged')}
                        style={type === 'rugged' ? selectedStyle : {}}
                    >Rugged</button>
                    <button
                        className="clear-filters"
                        onClick={() => filterVans(null)}
                    >Clear filters</button>
                </div>
                <div className="vans">
                    {vansEls}
                </div>
            </div>
        </main>
    )
}