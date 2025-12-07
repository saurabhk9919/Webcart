import React, { use } from 'react'
import { signupStyles } from '../assets/dummyStyles';
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaCheck, FaEnvelope, FaEyeSlash, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { FaUser } from 'react-icons/fa';
import { FaEye } from 'react-icons/fa';



function Signup() {

  const [formData, setFormData] = React.useState({
        email: '',
        password: '',
        remember: true,
    });

    const [showPassword, setShowPassword] = React.useState(false);
    const [showToast, setShowToast] = React.useState(false);
    const [errors, setErrors] = React.useState({});
    const navigate = useNavigate();

    useEffect(() => {
      if(showToast) {
        const timer = setTimeout(() => {
          setShowToast(false);
          navigate('/login');
        }, 2000)
        return () => clearTimeout(timer);
      }
      }, [showToast, navigate])

      // signup form change handler

      const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    
    if(errors[name]){
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
};


  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.password) newErrors.password = 'Password is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setShowToast(true);
    }
    }
    const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({ ...prev, [field]: !prev[field]}));
  };



 



  return (
    <div className={signupStyles.page}>
      <Link to="/login" className={signupStyles.backLink}>
      <FaArrowLeft className='mr-2'/>
        Back to Login
    </Link>

    {showToast && (
      <div className={signupStyles.toast}>
        <FaCheck className='mr-2'/>
        Account created successfully! Redirecting to login...
      </div>
    )}

    {/* signup form */}
    <div className={signupStyles.signupCard}>
      <div className={signupStyles.logoContainer}>
        <div className={signupStyles.logoOuter}>
          <div className={signupStyles.logoInner}>
            <FaUser className={signupStyles.logoIcon}/>
          </div>
        </div>
      </div>
    <h2 className={signupStyles.title}>Create Your Account
</h2>
<form onSubmit={handleSubmit} className={signupStyles.form} >
  <div className={signupStyles.inputContainer}>
    <FaUser className={signupStyles.inputIcon}/>
    <input 
      type="text"
      name="name"
      placeholder="Name"
      value={formData.name}
      onChange={handleChange}
      className={signupStyles.input}
    />
    {errors.name && <p className={signupStyles.error}>{errors.name}</p>}
  </div>
  <div className={signupStyles.inputContainer}>
    <FaEnvelope className={signupStyles.inputIcon}/>
    <input 
      type="email"
      name="email"
      placeholder="Email"
      value={formData.email}
      onChange={handleChange}
      className={signupStyles.input}
    />
    {errors.email && <p className={signupStyles.error}>{errors.email}</p>}
  </div>
  <div className={signupStyles.inputContainer}>
    <FaLock className={signupStyles.inputIcon}/>
    <input 
      type="password"
      name="password"
      placeholder="Password"
      value={formData.password}
      onChange={handleChange}
      className={signupStyles.input}
    />
    {errors.password && <p className={signupStyles.error}>{errors.password}</p>}

    <button type='button' onClick={() => togglePasswordVisibility('password')} className={signupStyles.toggleButton} aria-label={showPassword.password ? 'Hide password' : 'Show password'}>
  {showPassword.password ? <FaEyeSlash/> : <FaEye/>}
    </button>
    {errors.password && <p className={signupStyles.error}>{errors.password}</p>}

  </div>
 <div className={signupStyles.termsContainer}>
  <label className={signupStyles.termsLabel}>
    <input 
      type="checkbox" 
      name="terms" 
      checked={formData.terms} 
      onChange={handleChange} 
      className={signupStyles.checkbox}
    />
    I agree to the terms and conditions
  </label>
  {errors.terms && <p className={signupStyles.error}>{errors.terms}</p>}
 </div>
  <button type="submit" className={signupStyles.submitButton}>Sign Up</button>


</form>
<p className={signupStyles.signinText}>
  Already have an account? 
  <Link to="/login" className={signupStyles.signinLink}>Sign In</Link>

</p>



</div>


    </div>
  )
}

export default Signup