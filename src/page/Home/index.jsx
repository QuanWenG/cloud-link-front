import {Button} from '@heroui/react'
import classNames from 'classnames'
import './index.css'

const Home = () => {
    return (
        <div className={classNames('home-page','flex','flex-col','w-full','min-h-[calc(100vh-100px)]','justify-center','items-center')}>
            <div className={classNames('title')}>
                <span>云智链</span>
            </div>
            <div className={classNames('text')}>云AI,成本低,性价比高,搭建OpenClaw的不二之选</div>
            <Button className={classNames('button')}>了解产品</Button>
        </div>
    )
}

export default Home
