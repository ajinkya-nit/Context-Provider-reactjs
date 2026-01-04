import React from 'react'

// In this we will learn to pass the data to usercontextprovider
import { useState,useContext } from 'react'
import UserContext from '../context/UserContext'

function Login() {
    const [username,setUsername] = useState('')
    const [password,setPassword] = useState('')

    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()  // This prevent the web page from refreshing when the user clicks the submit button
        setUser({username,password})
    }

    return (
    <div>
        <h2>Login</h2>
        <input type="text" id="username" placeholder='username' value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="password" placeholder='password' id='password' value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login
