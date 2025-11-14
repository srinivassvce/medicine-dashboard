import { useState } from "react";
import { Form, redirect, useNavigate } from "react-router";

export default function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const signup = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log("Signup form submitted for", email);
        // Send signup data to the backend API server directly. Use JSON payload so
        // the Express server's `express.json()` middleware can parse it.
        // Important: use the backend origin (port 4000) so the React Router dev
        // server doesn't intercept the request for the front-end route `/login`.
        const response = await fetch("http://localhost:4000/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });
        if (response.ok) {
            // On successful signup, redirect to login page
            navigate("/login");
        } else {
            // Handle error (show message, etc.)
            const data = await response.json();
            console.error("Signup failed", data);
            // Optionally show an error to the user here
        }
    };
    // Client-side submission is handled by the router `action` below.
    return (
        <div className="gap-5">
            <h1 className="text-center text-xl padding-30">We are absolutely delighted to have you here. Proceed to enter the details and we are ready to roar!</h1>
            <br />
            <Form method="post" action="/login" className="flex flex-col gap-4 max-w-md" onSubmit={signup}>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Sign Up</button>  
            </Form>
        </div>
    );
}