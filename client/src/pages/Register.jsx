import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';
import './Login.css';

function Register() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [uniqueID, setUniqueID] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Student');
    const [className, setClassName] = useState('');
    const [cabin, setCabin] = useState(''); // ✅ NEW
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    try {

        const payload = {
            uniqueID,
            name,
            email,
            password,
            role
        };

        // ✅ Add only if Student
        if (role === "Student") {
            payload.className = className;
        }

        // ✅ Add only if Teacher
        if (role === "Teacher") {
            payload.cabin = cabin;
        }

        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok) {
            alert("Account created successfully! Please log in.");
            navigate('/');
        } else {
            setError(data.message);
        }

    } catch (err) {
        setError("Cannot connect to server.");
    }
};

    return (
        <div className="register-bg">
            <div className="glass-card">
                <h2>Create Account</h2>
                <p className="subtitle">Join the UniVerse platform</p>

                {error && <div className="error-message">{error}</div>}

                <form className="login-form" onSubmit={handleRegister}>

                    <div className="input-group">
                        <label>Full Name</label>
                        <div className="input-wrapper">
                            <input type="text" className="glass-input"
                                placeholder="e.g. Vivek"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>
                        <div className="input-wrapper">
                            <input type="email" className="glass-input"
                                placeholder="name@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Unique ID</label>
                        <div className="input-wrapper">
                            <input type="text" className="glass-input"
                                placeholder="e.g. ADT23/24/25"
                                value={uniqueID}
                                onChange={(e) => setUniqueID(e.target.value)}
                                required />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <div className="input-wrapper">
                            <input type="password" className="glass-input"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Role</label>
                        <div className="input-wrapper">
                            <select className="glass-select"
                                value={role}
                                onChange={(e) => {
                                    setRole(e.target.value);
                                    setClassName("");
                                    setCabin(""); // ✅ reset cabin
                                }}>
                                <option value="Student">Student</option>
                                <option value="Teacher">Teacher</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    {/* ✅ STUDENT CLASS */}

                    {role === "Student" && (
                        <div className="input-group">
                            <label>Class</label>
                            <div className="input-wrapper">
                                <select className="glass-select"
                                    value={className}
                                    onChange={(e) => setClassName(e.target.value)}
                                    required>

                                    <option value="">Select Class</option>
                                    <option value="TYCORE 1">TYCORE 1</option>
                                    <option value="TYCORE 2">TYCORE 2</option>
                                    <option value="TYCORE 3">TYCORE 3</option>
                                    <option value="TYCORE 4">TYCORE 4</option>
                                    <option value="TYCORE 5">TYCORE 5</option>
                                    <option value="TYCORE 6">TYCORE 6</option>

                                </select>
                            </div>
                        </div>
                    )}

                    {/* ✅ TEACHER CABIN */}

                    {role === "Teacher" && (
                        <div className="input-group">
                            <label>Cabin Number</label>
                            <div className="input-wrapper">
                                <input
                                    type="text"
                                    className="glass-input"
                                    placeholder="e.g. C-204"
                                    value={cabin}
                                    onChange={(e) => setCabin(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <button type="submit" className="sign-in-btn">
                        Sign Up
                    </button>

                </form>

                <div className="card-footer" style={{ justifyContent: 'center' }}>
                    <span className="footer-link" onClick={() => navigate('/')}>
                        Already have an account? Sign in
                    </span>
                </div>

            </div>
        </div>
    );
}

export default Register;    