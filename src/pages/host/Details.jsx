import { useOutletContext } from "react-router-dom";

export default function Details() {
    const van = useOutletContext()

    return (
        <div className="details">
            <p><span className="bold">Name: </span>{van.name}</p>
            <p><span className="bold">Category: </span>{van.type}</p>
            <p><span className="bold">Description: </span>{van.description}</p>
            <p><span className="bold">Visiblity: </span>Public</p>
        </div>
    )
}