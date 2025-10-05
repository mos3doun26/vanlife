import { useOutletContext } from "react-router-dom"
import { Link } from "react-router-dom"

export default function HostVans() {
    const vans = useOutletContext()

    const vansEls = vans.map(van => {
        return (
            <Link to={`${van.id}`} state={{ van }}>

                <div className="van">
                    <img src={van.imageUrl} />
                    <div className="van-info">
                        <h2 className="van-name">{van.name}</h2>
                        <span>${van.price}/day</span>
                    </div>
                </div>
            </Link>
        )
    })

    return (
        <div className="host-vans-section">
            <div className="listed-host-vans">
                <h1>Your listed vans</h1>
                {vansEls}
            </div>
        </div>
    )
}