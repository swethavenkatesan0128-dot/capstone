import React,{useEffect,useState} from 'react';
import {api} from '../api';
import {ReportForm} from './ReportGarbage';
export default function MyReports(){
 const [rows,R]=useState([]),[edit,E]=useState(null),[msg,M]=useState('');
 async function load(){R(await api('/reports/mine'));}
 useEffect(()=>{load().catch(e=>M(e.message));},[]);
 async function del(id){if(!confirm('Delete this report?'))return;try{await api('/reports/'+id,'DELETE');await load();}catch(e){M(e.message);}}
 async function save(data){await api('/reports/'+edit._id,'PATCH',data);E(null);await load();}
 return <><h1>My Reports</h1><p>{msg}</p>{!rows.length&&<p>No reports yet.</p>}{rows.map(r=><section key={r._id}><h2>{r.area}</h2><p>{r.landmark} · {r.wasteType}</p><p>{r.description}</p><p>Status: <b>{r.status}</b></p>{r.status==='Reported'&&<><button onClick={()=>E(r)}>Edit</button> <button onClick={()=>del(r._id)}>Delete</button></>}{edit?._id===r._id&&<><ReportForm key={r._id} initial={r} onSave={save} button="Save changes"/><button onClick={()=>E(null)}>Cancel</button></>}</section>)}</>;
}
