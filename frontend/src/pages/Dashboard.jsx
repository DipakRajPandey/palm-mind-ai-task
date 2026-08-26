import React, { useEffect, useState } from 'react'
import { totalMessage, totalUser } from '../services/api';
import { toast } from 'react-toastify';

export default function Dashboard() {
const [user,setUser]=useState(0)
const [message,setMessage]=useState(0)
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        
 setLoading(true);
     totalUser()
      .then((response) => {
        setUser(response.data)
        toast.success("Successful!");
      })
      .catch((error) => {
        toast.error(error.response.data);
      })
      .finally(() => setLoading(false));

 totalMessage()
      .then((response) => {
        setMessage(response.data)
        toast.success("Successful!");
      })
      .catch((error) => {
        toast.error(error.response.data);
      })
      .finally(() => setLoading(false));

    },[])
  return (
    <div className="min-h-screen bg-gray-100 p-6 dark:bg-gray-900">
      <h1 className="mb-6 text-2xl font-bold text-gray-800 dark:text-white">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
       
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Total Users
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
     {user}
          </h2>
        </div>

     
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Total Messages
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
           {message}
          </h2>
        </div>
      </div>
    </div>
  );
}
