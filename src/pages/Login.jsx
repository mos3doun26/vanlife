import { useForm } from "react-hook-form"
import { loginUser } from "../../api"
import { useState } from "react"
import { replace, useNavigate } from "react-router-dom"

export default function Login({ setLoggedIn }) {
    const [status, setStatus] = useState(null)
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({ mode: "onChange" })

    async function onSubmit(data) {
        try {
            const userData = await loginUser(data)
            setLoggedIn(true)
            navigate('/host', { replace: true })
        } catch (err) {
            setLoggedIn(false)
            setStatus("unauthorized")
        }

    }

    return (
        <main className="login-page">
            <div className="container">
                <h1>Sign in to your account</h1>
                <form onSubmit={handleSubmit(onSubmit)} method="post">

                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email address"
                        {...register('email', {
                            required: "Email is required"
                        })} />
                    {errors.email && <span className="error">{errors.email.message}</span>}

                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Password"
                        {...register('password', {
                            required: "Password is required"
                        })} />
                    {errors.password && <span className="error">{errors.password.message}</span>}

                    <button className="login-btn">Sign in</button>
                </form>
                {
                    status === "unauthorized" ? <p className="error">Sorry, There is no user with this data, Try again.</p> : null
                }
                <p>Don't have an account? <span className="create-new-account">Create one now</span></p>
            </div>
        </main>
    )
}