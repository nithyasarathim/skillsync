// src/components/Login.jsx
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import React,{useState} from 'react';

const Login = () => {
    const [name,setName]=useState("");
    const onSuccess = (credentialResponse) => {
        const user = jwtDecode(credentialResponse.credential);
        setName(user.name);

    };
    const onError = () => {
        console.log('Login Failed');
    };
    return (
        <div>
            <h2>Sign in with Google</h2>
            <p>{name}</p>
            <GoogleLogin
                onSuccess={onSuccess}
                onError={onError}
            />
        </div>
    );
};

export default Login;