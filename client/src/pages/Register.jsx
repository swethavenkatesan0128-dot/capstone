import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../api';
export default function Register(){
 const [name,N]=useState(''),[email,E]=useState(''),[password,P]=useState(''),[msg,M]=useState('');
 async function submit(e){e.preventDefault();try{await api('/auth/register','POST',{name,email,password});M('Registered. Please login.');}catch(err){M(err.message);}}
 return <section><h1>Register</h1><form onSubmit={submit}><label>Name<input required value={name} onChange={e=>N(e.target.value)}/></label><label>Email<input type="email" required value={email} onChange={e=>E(e.target.value)}/></label><label>Password<input type="password" required minLength={8} value={password} onChange={e=>P(e.target.value)}/></label><button>Register</button></form><p>{msg}</p><Link to="/login">Go to login</Link></section>;
}
