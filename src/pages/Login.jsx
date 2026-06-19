import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import supabase from '../lib/supabase';

function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  async function handleLogin(event) {
  event.preventDefault()

  if (!form.email || !form.password) {
    window.alert('Fill in all details')
    return;
  }

  setLoading(true);
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email: form.email,
    password: form.password,
  });

  setLoading(false);
  if (error) {
    window.alert(`Login Error: ${error.message || 'Login Failed'}`);
    return;
  }

  navigate('/')
 }

 return (
  <div className='h-fit mt-28 bg-white flex justify-center items-center'>
    <div className='bg-white border-gray-300 shadow-md rounded-3xl w-4/5 md:w-3/5 lg:w-2/5'>
      <h2 className='text-black font-bold text-3xl text-center mt-8'>Welcome Back</h2>
        <h2 className='text-black font-semibold text-md text-center'>Log in to continue</h2>

        <form className='p-4' onSubmit={handleLogin}>
          <input
          className='border border-gray-300 rounded-3xl p-2 w-11/12 outline-none pl-4 items-center flex justify-center mx-auto'
          type='email'
          placeholder='Enter your Email Address...'
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          />

          <input
          className='border border-gray-300 rounded-3xl p-2 w-11/12 outline-none pl-4 items-center flex justify-center mx-auto mt-4'
          type='password'
          placeholder='Enter your Password...'
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value})}
          required
          />

          <button disabled={loading} className='p-2 text-center rounded-full mt-4 ml-4 w-11/12 bg-emerald-600 text-white font-semibold 
          mx-auto cursor-pointer hover:bg-emerald-700 transition-all ease-in-out mb-4'>{loading ? 'Logging in' : 'Log In'}</button>

          <p className='text-center flex justify-center gap-1 font-semibold mb-2'>Don't have an account?<p onClick={() => navigate('/register')} className='text-emerald-600 cursor-pointer hover:text-emerald-700'>Sign Up!</p></p>
        </form>
      </div>
    </div>
  )
}

export default Login;