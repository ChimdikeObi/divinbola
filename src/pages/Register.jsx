import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import supabase from '../lib/supabase'

function Register() {
   const navigate = useNavigate();
   const [form, setForm] = useState({
      name: '',
      email: '',
      password: ''
   })

   async function handleRegister(event) {
    event.preventDefault()

    if (!form.name || !form.email || !form.password) {
      window.alert('Please fill in all fields.')
      return
    }

    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    })

    if (error) {
      window.alert(`Sign Up Error: ${error.message}`)
      return
    }

    const userId = data?.user?.id
    if (!userId) {
      window.alert('User ID not found after signup')
      return
    }

    const { error: profileError } = await supabase.from('class').insert([
      {
        id: userId,
        email: form.email,
        name: form.name,
      },
    ])

    if (profileError) {
      window.alert(`Profile Error: ${profileError.message}`)
      return
    }

    navigate('/')
   }


  return (
    <div className='h-fit mt-20 flex justify-center items-center'>
        <div className='bg-white border-gray-300 shadow-md rounded-md w-2/5'>
          <h2 className='text-black font-bold text-3xl text-center mt-8'>Create Account</h2>
          <h2 className='text-black font-semibold text-md text-center'>Sign up to get started</h2>

          <form className='p-4' onSubmit={handleRegister}>
            <input
            className='border border-gray-300 rounded-md p-2 w-11/12 outline-none pl-4 items-center flex justify-center mx-auto'
            type='text'
            placeholder='Enter your Name...'
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            />

            <input
            className='border border-gray-300 rounded-md p-2 w-11/12 outline-none pl-4 items-center flex justify-center mx-auto mt-4'
            type='email'
            placeholder='Enter your Email Address...'
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            />

            <input
            className='border border-gray-300 rounded-md p-2 w-11/12 outline-none pl-4 items-center flex justify-center mx-auto mt-4'
            type='password'
            placeholder='Enter your Password...'
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value})}
            required
            />

            <button
              type='submit'
              className='p-2 text-center rounded-full mt-4 ml-4 w-11/12 bg-emerald-600 text-white font-semibold mx-auto cursor-pointer hover:bg-emerald-700 transition-all ease-in-out mb-4'
            >
              Create account
            </button>

            <p className='text-center flex justify-center gap-1 font-semibold mb-2'>
              Already have an account?
              <span onClick={() => navigate('/login')} className='text-emerald-600 cursor-pointer hover:text-emerald-700'>
                Log in!
              </span>
            </p>

          </form>
        </div>
      </div>
  )
}

export default Register
