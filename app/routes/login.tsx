import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useAppDispatch } from "~/hooks";
import { loginUser } from "~/features/userSlice";

export default function Login() {
    const dispatch = useAppDispatch();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    async function login(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        console.log("Login form submitted for", username);

        try {
            // Dispatch the async thunk to login
            const result = await dispatch(loginUser({ email: username, password })).unwrap();
            console.log("Login successful:", result);

            // Navigate to medicines page on success
            navigate("/medicines");
        } catch (err) {
            const errorMsg = typeof err === "string" ? err : "Login failed. Please try again.";
            console.error("Login failed:", errorMsg);
            setError(errorMsg);
        }
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}
            <form className="flex flex-col gap-4 max-w-md" onSubmit={login}>
                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                        Username
                    </label>
                    <input
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        type="text"
                        name="username"
                        id="username"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    />
                </div>
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        name="password"
                        id="password"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Login
                </button>
            </form>
        </div>
    );
}