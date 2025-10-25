import React, { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
export default function HostelList(){ const [rooms,setRooms]=useState([]); useEffect(()=>{ api.get('/hostel/rooms').then(r=>setRooms(r.data.data||r.data)).catch(()=>{}); },[]); return (<div><h2 className="text-2xl mb-4">Hostel</h2><div className="bg-white p-4 rounded shadow"><pre>{JSON.stringify(rooms,null,2)}</pre></div></div>); }
