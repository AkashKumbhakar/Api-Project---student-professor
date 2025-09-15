import React from 'react'
import { useForm } from 'react-hook-form'
import '../components/css/file.css'
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchLogin } from './redux/slice/crudSlice';

const Login = () => {
     const form = useForm();
        const {register, handleSubmit, formState} = form;
        const {errors} = formState;
        const navigate = useNavigate();
          const dispatch=useDispatch()
         const loginHandler = (data)=>{
            console.log("Form Submitted : ", data);
             let loginData={
                email : data.email,
                password : data.password,
            }
             dispatch(fetchLogin(loginData))
            navigate('/dashboard');
        }
    
        const RegistrationButtonClick = () => {
            navigate('/registration'); 
          };
  return (
    <div className='container'>
        <h2>Login</h2>
          <form className='form-cls' onSubmit={handleSubmit(loginHandler)}>
                {/* <label>Email : </label> */}
                <input className='form-input' type="email" placeholder="Email" {...register("email")}/>
                {/* <label>Password : </label> */}
                <input className='form-input' type="password" placeholder="Password" {...register("password")}/>
                
                <button className='submit-btn' type="submit">Submit</button>
                <button className='submit-btn' type="button" onClick={RegistrationButtonClick} >Don't have an account? Register</button>
              </form>
    </div>
  )
}

export default Login