export default function Login() {
    return (
        <main className="login-page">
            <div className="container">
                <h1>Sign in to your account</h1>
                <form method="post">
                    <input type="email" id="email" name="email" placeholder="Email address" />
                    <input type="password" id="password" name="password" placeholder="Password" />
                    <button className="login-btn">Sign in</button>
                </form>
                <p>Don't have an account? <span className="create-new-account">Create one now</span></p>
            </div>
        </main>
    )
}