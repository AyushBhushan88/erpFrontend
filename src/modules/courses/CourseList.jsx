import React, { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';

export default function CourseList(){ const [items,setItems]=useState([]); useEffect(()=>{ api.get('/courses').then(r=>setItems(r.data.data||r.data)).catch(()=>{}); },[]); return (<div><h2 className="text-2xl mb-4">Courses</h2><div className="bg-white p-4 rounded shadow"><table className="w-full"><thead><tr><th>Code</th><th>Title</th></tr></thead><tbody>{items.map(c=>(<tr key={c._id}><td>{c.code}</td><td>{c.title}</td></tr>))}</tbody></table></div></div>); }
