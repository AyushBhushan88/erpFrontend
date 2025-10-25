import React, { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
export default function TimetableView(){ const [slots,setSlots]=useState([]); useEffect(()=>{ api.get('/timetable/slots').then(r=>setSlots(r.data.data||r.data)).catch(()=>{}); },[]); return (<div><h2 className="text-2xl mb-4">Timetable</h2><div className="bg-white p-4 rounded shadow"><pre>{JSON.stringify(slots,null,2)}</pre></div></div>); }
