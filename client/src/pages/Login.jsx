import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
    const [uniqueID, setUniqueID] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ uniqueID, password })
            });

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem('token', data.token);
                localStorage.setItem('role', data.user.role);
                localStorage.setItem('userName', data.user.name);
                localStorage.setItem('userID', data.user.id);
                localStorage.setItem("className", data.user.className);

                if (data.user.role === 'Admin') navigate('/admin');
                else if (data.user.role === 'Teacher') navigate('/teacher');
                else navigate('/student');

            } else {
                setError(data.message || "Login failed");
            }

        } catch (err) {
            setError("Cannot connect to server.");
        }
    };

    return (
        <div className="login-bg">
            <div className="glass-card">

                <div className="icon-circle">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M12 3L1 9L5 11.18V17.18L12 21L19 17.18V11.18L21 10.09V17H23V9L12 3Z"/>
                    </svg>
                </div>

                <h1>UniVerse</h1>
                <h3>MIT-ADT University, Pune</h3>
                <p className="subtitle">Sign in to continue</p>

                {error && <div className="error-message">{error}</div>}

                <form className="login-form" onSubmit={handleLogin}>

                    <div className="input-group">
                        <label>Unique ID *</label>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                className="glass-input"
                                placeholder="Enter your ID"
                                value={uniqueID}
                                onChange={(e) => setUniqueID(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Password *</label>
                        <div className="input-wrapper">

                            <input
                                type={showPassword ? "text" : "password"}
                                className="glass-input"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <span
                                style={{ cursor: 'pointer' }}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                👁
                            </span>

                        </div>
                    </div>

                    <button type="submit" className="sign-in-btn">
                        Sign In
                    </button>

                </form>

                <div className="card-footer">
                    <span onClick={() => navigate('/register')}>
                        Create account
                    </span>
                </div>

                <div className="copyright">
                    © 2026 UniVerse
                </div>

            </div>
        </div>
    );
}

export default Login;