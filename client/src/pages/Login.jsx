import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../api';
export default function Login({onLogin}){
 const [email,E]=useState(''),[password,P]=useState(''),[msg,M]=useState('');
 async function submit(e){e.preventDefault();try{onLogin(await api('/auth/login','POST',{email,password}));}catch(err){M(err.message);}}
 return <section><h1>Login</h1><form onSubmit={submit}><label>Email<input type="email" required value={email} onChange={e=>E(e.target.value)}/></label><label>Password<input type="password" required value={password} onChange={e=>P(e.target.value)}/></label><button>Login</button></form><p>{msg}</p><Link to="/register">Create account</Link></section>;
}
