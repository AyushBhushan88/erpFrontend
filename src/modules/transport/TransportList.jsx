import React, { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
export default function TransportList(){ const [routes,setRoutes]=useState([]); useEffect(()=>{ api.get('/transport/routes').then(r=>setRoutes(r.data.data||r.data)).catch(()=>{}); },[]); return (<div><h2 className="text-2xl mb-4">Transport</h2><div className="bg-white p-4 rounded shadow"><pre>{JSON.stringify(routes,null,2)}</pre></div></div>); }
