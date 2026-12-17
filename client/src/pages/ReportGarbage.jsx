import React,{useState} from 'react';
import {api} from '../api';
export const types=['Household','Plastic','Construction','Other'];
export const empty={area:'',landmark:'',description:'',wasteType:'Household'};
export function ReportForm({initial=empty,onSave,button='Submit report'}){
 const [form,F]=useState(initial),[msg,M]=useState('');
 function change(e){F({...form,[e.target.name]:e.target.value});}
 async function submit(e){e.preventDefault();try{await onSave(form);M('Saved successfully');if(button==='Submit report') F(empty);}catch(err){M(err.message);}}
 return <form onSubmit={submit}><label>Area<input name="area" required value={form.area} onChange={change}/></label><label>Landmark<input name="landmark" required value={form.landmark} onChange={change}/></label><label>Description<textarea name="description" required minLength={10} value={form.description} onChange={change}/></label><label>Waste type<select name="wasteType" value={form.wasteType} onChange={change}>{types.map(t=><option key={t}>{t}</option>)}</select></label><button>{button}</button><p>{msg}</p></form>;
}
export default function ReportGarbage(){return <section><h1>Report Garbage</h1><ReportForm onSave={data=>api('/reports','POST',data)}/></section>;}
