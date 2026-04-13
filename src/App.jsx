import '@/styles/globals.css';
import { useState } from 'react'
import { Button } from '@heroui/react'
import Navbar from '@/page/Navbar';
import { Outlet } from 'react-router-dom';
import classNames from 'classnames';

function App() {

  return (
    <div className={classNames('App','flex','flex-col','h-screen')} >
      <Navbar />
      <Outlet />
    </div>
  )
}

export default App
