import { FaStar } from "react-icons/fa";
import { Link, useOutletContext } from "react-router-dom";

export default function Dashboard() {
    const vans = useOutletContext()

    const vansEls = vans.slice(0, 3).map(van => {
        return (
            <div className="van">
                <img src={van.imageUrl} />
                <div className="van-info">
                    <span className="van-name">{van.name}</span>
                    <span>${van.price}/day</span>
                </div>
                <Link to={`vans/${van.id}`} className="edit-van">Edit</Link>
            </div>
        )
    })

    return (
        <div className="dashboard">

            <div className="income-section">
                <h1>Welcome!</h1>
                <div className="month-income">
                    <div>
                        <span>Income last </span>
                        <span className="thirty-days">30 days</span>
                    </div>
                    <Link to='income' >Details</Link>
                </div>
                <span className="income">$2,250</span>
            </div>

            <div className="reviews-section">
                <h2>Review score</h2>
                <div className="host-review-score">
                    <FaStar />
                    <span className="score">5.0</span>
                    <span>/5</span>
                </div>
                <Link to='reviews' className="reviews">Details</Link>
            </div>

            <div className="listed-host-vans">
                <div className="title">
                    <h2>Your listed vans</h2>
                    <Link to='vans' >View all</Link>
                </div>
                {vansEls}
            </div>
        </div>
    )
}