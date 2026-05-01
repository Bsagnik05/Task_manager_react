import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [user, setUser] = useState({ email: '', pass1: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:3000/api/user/login', user);
            if (response.data?.message === 'login successful') {
                localStorage.setItem('TOKEN', response.data.token);
                localStorage.setItem('USER', response.data.user.name);
                localStorage.setItem('EMAIL', response.data.user.email);
                navigate('/tasks');
                // force navbar to re-render
                window.location.href = '/tasks';
            } else {
                alert(response.data?.message);
            }
        } catch (error) {
            console.log(error);
            alert('Something went wrong!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-5">
                <div className="card shadow-sm">
                    <div className="card-header bg-primary text-white text-center">
                        <h4 className="mb-0">Welcome Back! Login</h4>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className="form-group mb-3">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    placeholder="Enter your email"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group mb-3">
                                <label>Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    name="pass1"
                                    placeholder="Enter your password"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </button>
                        </form>
                    </div>
                    <div className="card-footer text-center text-muted">
                        Don't have an account? <a href="/signup">Sign up here</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;