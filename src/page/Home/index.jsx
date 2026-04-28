import {Button} from '@heroui/react'
import classNames from 'classnames'
import './index.css'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className={classNames('home-page','flex','flex-col','w-full','min-h-[calc(100vh-100px)]','justify-center','items-center')}>
            <div className={classNames('title')}>
                <span>云智链</span>
            </div>
            <div className={classNames('text')}>云AI,成本低,性价比高,搭建OpenClaw的不二之选</div>
            <Button className={classNames('button')}>
                <Link to="/company-info">
                  关于产品
                </Link>
            </Button>
        </div>
    )
}

export default Home
