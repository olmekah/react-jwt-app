import { useState } from "react";
import {
    getToken,
    isAuthenticated,
    logout,
} from "./auth";
import { Login } from "./Login";

export default function App() {
    const [authenticated, setAuthenticated] = useState<boolean>(isAuthenticated());
    const [token, setToken] = useState<string | null>(getToken());
    
    const handleLogin = (jwt: string) => {
        setToken(jwt);
        setAuthenticated(true);
    };
    const handleLogout = () => {
        logout();
        setToken(null);
        setAuthenticated(false);
    };
    return (
        <div style={{ padding: "2rem" }}>
            <h1>React 19 JWT Login Demo</h1>
            {!authenticated ? (
                <Login onLogin={handleLogin} />
            ) : (
                <>
                    <h2>Authenticated</h2>
                    <p>
                        <strong>JWT Token:</strong>
                    </p>
                    <pre>{token}</pre>
                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </>
            )}
        </div>
    );
}

