import React, { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
export default function FeesList(){ const [items,setItems]=useState([]); useEffect(()=>{ api.get('/fees').then(r=>setItems(r.data.data||r.data)).catch(()=>{}); },[]); return (<div><h2 className="text-2xl mb-4">Fees</h2><div className="bg-white p-4 rounded shadow"><pre>{JSON.stringify(items,null,2)}</pre></div></div>); }
