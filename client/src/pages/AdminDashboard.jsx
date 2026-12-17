import React,{useEffect,useState} from 'react';
import {api} from '../api';
const statuses=['Reported','In Progress','Collected'];
export default function AdminDashboard(){
 const [rows,R]=useState([]),[filter,F]=useState('All'),[msg,M]=useState('');
 async function load(){R(await api('/reports'));}
 useEffect(()=>{load().catch(e=>M(e.message));},[]);
 async function update(id,status){try{await api('/reports/'+id,'PATCH',{status});await load();}catch(e){M(e.message);}}
 async function del(id){if(!confirm('Delete this report?'))return;try{await api('/reports/'+id,'DELETE');await load();}catch(e){M(e.message);}}
 return <><h1>Admin Dashboard</h1><div className="counts">{statuses.map(s=><section key={s}><b>{s}</b><h2>{rows.filter(r=>r.status===s).length}</h2></section>)}</div><label>Filter status<select value={filter} onChange={e=>F(e.target.value)}>{['All',...statuses].map(s=><option key={s}>{s}</option>)}</select></label><p>{msg}</p>{rows.filter(r=>filter==='All'||r.status===filter).map(r=><section key={r._id}><h2>{r.area}</h2><p>{r.landmark} · {r.wasteType}</p><p>{r.description}</p><p>By: {r.reportedBy?.name} · {new Date(r.date).toLocaleDateString()}</p><p>Status: {r.status}</p>{r.status!=='Collected'&&<button onClick={()=>update(r._id,statuses[statuses.indexOf(r.status)+1])}>Mark {statuses[statuses.indexOf(r.status)+1]}</button>} <button onClick={()=>del(r._id)}>Delete</button></section>)}</>;
}
