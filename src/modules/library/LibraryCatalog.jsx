import React, { useEffect, useState } from 'react';
import api from '../../api/axiosInstance';
export default function LibraryCatalog(){ const [books,setBooks]=useState([]); useEffect(()=>{ api.get('/library/books').then(r=>setBooks(r.data.data||r.data)).catch(()=>{}); },[]); return (<div><h2 className="text-2xl mb-4">Library</h2><div className="bg-white p-4 rounded shadow"><pre>{JSON.stringify(books,null,2)}</pre></div></div>); }
