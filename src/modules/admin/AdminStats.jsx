import React, { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
export default function AdminStats(){ const [s,setS]=useState(null); useEffect(()=>{ api.get('/admin/stats').then(r=>setS(r.data.data||r.data)).catch(()=>{}); },[]); return (<div><h2 className="text-2xl mb-4">Admin Dashboard</h2><div className="bg-white p-4 rounded shadow"><pre>{JSON.stringify(s,null,2)}</pre></div></div>); }
