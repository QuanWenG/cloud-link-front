import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css';
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom';
import router from '@/router'

createRoot(document.getElementById('root')).render(

      <RouterProvider router={router}/>


)
