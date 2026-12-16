import React, { useState } from 'react'
export default function Form() {
    let [formData, setFormData] = useState({
        fullName: '',
        email: ''
    })
    let [fullName, setFullName] = useState('')
    let [email, setEmail] = useState('')

    function handleNameChange(event) {
        // console.log(event.target.value)
        setFullName(event.target.value)
    }
   
    function handleEmailChange(event) {
        // console.log(event.target.value)
        setEmail(event.target.value)
    }

    function handleSubmit(event) {
        event.preventDefault()
        console.log('Form submitted:', { fullName, email })
        // Reset form fields after submission
        setFullName('')
        setEmail('')
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
           <label htmlFor="fullName">Full Name:</label>
        <input 
            type="text" 
            placeholder='Enter your name' 
            value={fullName}
            onChange={handleNameChange}
            id="fullName"
        />
        <br></br>
        <label htmlFor="email">Email:</label>
        <input 
            type="email" 
            placeholder='Enter your email' 
            id="email"
            value={email}
            onChange={handleEmailChange}
        />
        <br></br>
        <button> Submit</button>
        </form>
        </>
    )
    }