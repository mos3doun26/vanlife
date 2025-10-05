import { useOutletContext } from "react-router-dom"

export default function Pricing() {
    const van = useOutletContext()

    return (
        <div className="pricing">
            <p><span className="price">${van.price.toFixed(2)}</span>/day</p>
        </div>
    )

}