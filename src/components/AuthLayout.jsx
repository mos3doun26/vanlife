import { Outlet, Navigate } from "react-router-dom"

export default function AuthLayout({ loggedIn }) {

    if (!loggedIn) {
        return <Navigate to='/login' replace />
    }

    return <Outlet />
}