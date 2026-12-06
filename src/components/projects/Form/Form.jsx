import React from 'react'
import { useState } from 'react'
import './Form.css'
const Form = () => {

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [errorUserName, setErrorUserName] = useState('')
    const [errorEmail, setErrorEmail] = useState('')
    const [errorPassword, setErrorPassword] = useState('')
    const [errorConfirmPassword, setErrorConfirmPassword] = useState('')

    const [userColor, setUserColor] = useState('')
    const [emailColor, setEmailColor] = useState('')
    const [passwordColor, setPasswordColor] = useState('')
    const [confirmPasswordColor, setConfirmPasswordColor] = useState('')

    const [success, setSuccess] = useState(false);


    const validate = (e) => {
        e.preventDefault();

        setSuccess(false);


        if (username.length > 8) {
            setErrorUserName('')
            setUserColor('green')
        }

        else {
            setErrorUserName('Username must be 8 letters long.')
            setUserColor('red')
        }


        if (email.includes('@gmail.com')) {
            setErrorEmail('')
            setEmailColor('green')
        }

        else {
            setEmailColor('red')
            setErrorEmail('Email should have @gmail.com')
        }


        if (password.length > 8) {
            setErrorPassword('')
            setPasswordColor('green')
        }
        else {
            setErrorPassword('Password should be 8 letters long')
            setPasswordColor('red')
        }

        if (password !== '' && password == confirmPassword) {
            setErrorConfirmPassword('')
            setConfirmPasswordColor('green')
        }
        else {
            setErrorConfirmPassword("Passwords didn't match")
            setConfirmPasswordColor('red');
        }

        if (
            username.length >= 8 &&
            email.includes('@gmail.com') &&
            password.length >= 8 &&
            password === confirmPassword &&
            password !== ''
        ) {
            setSuccess(true);
        }

    };


    return (
        <>

            <div className="card">
                <div className="card-image">

                    <img
                        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                        alt="Registration"
                    />
                    <form>
                        <input type="text"
                            placeholder='Name'
                            style={{ borderColor: userColor }}
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                        />

                        <p className="error">
                            {errorUserName}
                        </p>

                        <input type="email"
                            placeholder='Email'
                            style={{ borderColor: emailColor }}
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />

                        <p className="error">
                            {errorEmail}
                        </p>

                        <input type="password"
                            placeholder='Password'
                            style={{ borderColor: passwordColor }}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />

                        <p className="error">{errorPassword}</p>

                        <input type="password"
                            placeholder='Confirm Password'
                            style={{ borderColor: confirmPasswordColor }}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />

                        <p className="error">{errorConfirmPassword}</p>

                        <button className='submit-btn' onClick={validate}>Submit</button>
                        {success && (
                            <div className="success-message">
                                <span className="success-icon">✓</span>
                                Submitted Successfully!
                            </div>
                        )}
                    </form>
                </div>
            </div>

        </>
    )
}

export default Form