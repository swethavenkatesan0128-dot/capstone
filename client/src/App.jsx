import React,{useState} from 'react';
import {Routes,Route,Link,Navigate,useNavigate} from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ReportGarbage from './pages/ReportGarbage';
import MyReports from './pages/MyReports';
import AdminDashboard from './pages/AdminDashboard';
export default function App(){
 const [user,setUser]=useState(()=>{try{return localStorage.getItem('token')?JSON.parse(localStorage.getItem('user')):null;}catch{return null;}});
 const navigate=useNavigate();
 function login(data){localStorage.setItem('token',data.token);localStorage.setItem('user',JSON.stringify(data.user));setUser(data.user);navigate(data.user.role==='admin'?'/admin':'/report');}
 function logout(){localStorage.removeItem('token');localStorage.removeItem('user');setUser(null);navigate('/login');}
 const protect=(page,role)=>!user?<Navigate to="/login" replace/>:user.role!==role?<Navigate to={user.role==='admin'?'/admin':'/report'} replace/>:page;
 return <><header><strong>Smart Waste</strong><nav>{user?<>{user.role==='admin'?<Link to="/admin">Dashboard</Link>:<><Link to="/report">Report Garbage</Link><Link to="/mine">My Reports</Link></>}<button onClick={logout}>Logout</button></>:<><Link to="/login">Login</Link><Link to="/register">Register</Link></>}</nav></header>
 <main><Routes><Route path="/" element={<Navigate to={user?(user.role==='admin'?'/admin':'/report'):'/login'} replace/>}/>
 <Route path="/login" element={<Login onLogin={login}/>}/><Route path="/register" element={<Register/>}/>
 <Route path="/report" element={protect(<ReportGarbage/>,'user')}/><Route path="/mine" element={protect(<MyReports/>,'user')}/><Route path="/admin" element={protect(<AdminDashboard/>,'admin')}/><Route path="*" element={<Navigate to="/"/>}/></Routes></main></>;
}
