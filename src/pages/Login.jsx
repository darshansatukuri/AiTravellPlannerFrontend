import  { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaRegEyeSlash } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import { post } from '../utils/api';





const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
      alert('Login successfully! Welcome back.');
    } catch (err) {
      setError(err.message || 'Login failed!');
    }
  };


  


  return (
    
    
    <div className="login-container ">
      <div className="auth-card  rotate-in-ver">
        <h2 >Login</h2>
    
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required  placeholder="Enter your email"/>
          <label>Password</label>
          <div className="passwordShower-container">
          <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required  placeholder="Enter your password"/>
          {showPassword ? (
            <FiEye onClick={() => setShowPassword(!showPassword)} />
          ) : (
            <FaRegEyeSlash onClick={() => setShowPassword(!showPassword)} />
          )}
          </div>
          <br/>
          <button type="submit" className="btn-primary">Login</button>
          <br/>
          {error && <div className="error">*{error}</div>}
        </form>
        <div className="link">
          Don't have an account? <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;