import React, { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';

export default function FacultyList(){ const [items,setItems]=useState([]); useEffect(()=>{ api.get('/faculty').then(r=>setItems(r.data.data||r.data)).catch(()=>{}); },[]); return (<div><h2 className="text-2xl mb-4">Faculty</h2><div className="bg-white p-4 rounded shadow"><table className="w-full"><thead><tr><th>Name</th><th>Dept</th></tr></thead><tbody>{items.map(f=>(<tr key={f._id}><td>{f.name}</td><td>{f.department}</td></tr>))}</tbody></table></div></div>); }
