import '@/styles/globals.css';
import Navbar from '@/page/Navbar';
import { Outlet } from 'react-router-dom';
import classNames from 'classnames';

function App() {

  return (
    <div className={classNames('App','flex','flex-col','h-screen','overflow-hidden')} >
      <div className={classNames('shrink-0')}>
        <Navbar />
      </div>
      <div className={classNames('flex-1','overflow-y-auto')}>
        <Outlet />
      </div>
    </div>
  )
}

export default App
