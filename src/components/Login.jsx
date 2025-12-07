import React from 'react'
import { loginStyles } from '../assets/dummyStyles'
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaCheck, FaEye, FaUser } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import Logout from './Logout'
import { useEffect } from 'react'
import { FaLock } from 'react-icons/fa'

const Login = () => {

    const [isAuthenticated, setIsAuthenticated] = React.useState(
        Boolean(localStorage.getItem('authToken'))
    );

    const [formData, setFormData] = React.useState({
        email: '',
        password: '',
        remember: false
    });

    const [showPassword, setShowPassword] = React.useState(false);
    const [showToast, setShowToast] = React.useState(false);
    const [error, setError] = React.useState('');
    const navigate = useNavigate();

    useEffect(() => {
      const handler = () => {
        setIsAuthenticated(Boolean(localStorage.getItem('authToken')));
      };
      window.addEventListener('authStateChanged', handler);
      return () => {
        window.removeEventListener('authStateChanged', handler);
      };
    }, []);

    if (isAuthenticated) {
      return <Logout />;
    }

    // login form submit handler
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('You must agree to the terms and conditions to login.');
        
        // ⬇⬇ FIXED — this entire block now runs ONLY on submit
        const token = 'mock_token_123456';
        const userData = {
            email: formData.email,
            token,
            timestamp: new Date().toISOString(),
        };

        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));

        setError('');
        setShowToast(true);
        window.dispatchEvent(new Event('authStateChanged'));

        setTimeout(() => {
            navigate('/');
        }, 1000);
        // ⬆⬆ FIXED
    };

    return (
        <div className={loginStyles.page}>
            <Link to='/' className={loginStyles.backLink}>
                <FaArrowLeft className='mr-2' />
                Back to Home
            </Link>

            {showToast && (
                <div className={loginStyles.toast}>
                    <FaCheck className='mr-2' />
                    Login Successful!
                </div>
            )}

            <div className={loginStyles.loginCard}>
                <div className={loginStyles.logoContainer}>
                    <div className={loginStyles.logoOuter}>
                        <div className={loginStyles.logoInner}>
                            <FaUser className={loginStyles.logoIcon} />
                        </div>
                    </div>
                </div>

                <h2 className={loginStyles.title}>Login to Your Account</h2>

                <form onSubmit={handleSubmit} className={loginStyles.form}>

                    {/* email */}
                    <div className={loginStyles.inputContainer}>
                        <FaUser className={loginStyles.inputIcon} />
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            name="email"
                            required
                            className={loginStyles.input}/>
                    </div>
                     <div className={loginStyles.inputContainer}>
                        <FaLock className={loginStyles.inputIcon} />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            name="password"
                            required
                            className={loginStyles.input} />
                        <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                                className={loginStyles.toggleButtonButton}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    {/* remember me */}

                    <div className={loginStyles.rememberContainer}>
                    <label className={loginStyles.rememberLabel}>
                        <input type="checkbox" name="rememberMe" checked={formData.rememberMe} 
                        onChange={handleChange} className={loginStyles.rememberCheckbox}
                        required />Remember me</label>
                       <Link to='#' className={loginStyles.forgotLink}>Forgot Password?</Link>
                         </div>
                       {error && <p className={loginStyles.error}>{error}</p>}
                    <button type="submit" className={loginStyles.submitButton}>
                        Sign In
                    </button>
                 </form>
                 <p className={loginStyles.signupText}>
                Don't have an account?{' '}
                <Link to='/signup' className={loginStyles.signupLink}>
                    Sign Up
                </Link>
                 </p>

            </div>
        </div>
    );
};

export default Login;
