import classNames from 'classnames'
import './index.css'
import { Link } from 'react-router-dom'

import {Button, Dropdown, Label} from "@heroui/react";

const Navbar = () => {
  return (
    <div className={classNames('flex','flex-row')}>
        <div className={classNames('basis-1/2')}>
            <div className={classNames('icon')}></div>
        </div>
        <div className={classNames('hidden','basis-1/2','sm:flex')}>
            <div className={classNames('flex','items-center','justify-center')}>
              <Button className={classNames('navbarButton')}>
                <Link to="/">
                  首页
                </Link>
              </Button>
            </div>
            <div className={classNames('flex','items-center','justify-center')}>
              <Button className={classNames('navbarButton')}>
                <Link to="/company-info">
                  关于产品
                </Link>
              </Button>
            </div>
            <div className={classNames('flex','items-center','justify-center')}>
              <Button className={classNames('navbarButton')}>
                <Link to="/contact-us">
                  联系我们
                </Link>
              </Button>
            </div>
            <div className={classNames('flex','items-center','justify-center')}>
              <Button className={classNames('navbarButton')}>
                <Link to="/company-news">
                  公司动态
                </Link>
              </Button>
            </div>
        </div>
        <div className={classNames('sm:hidden','basis-1/2','flex','flex-row-reverse')}>
                <Dropdown>
                <Button aria-label="Menu" variant="secondary" className={classNames('dropdown')}>
                  菜单
                </Button>
                <Dropdown.Popover>
                  <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
                    <Dropdown.Item id="home" textValue="首页">
                      <Link to="/">
                        <Label>首页</Label>
                      </Link>
                    </Dropdown.Item>
                    <Dropdown.Item id="company-info" textValue="关于产品">
                      <Link to="/company-info">
                        <Label>关于产品</Label>
                      </Link>
                    </Dropdown.Item>
                    <Dropdown.Item id="contact-us" textValue="联系我们">
                      <Link to="/contact-us">
                        <Label>联系我们</Label>
                      </Link>
                    </Dropdown.Item>
                    <Dropdown.Item id="company-news" textValue="公司动态">
                      <Link to="/company-news">
                        <Label>公司动态</Label>
                      </Link>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
        </div>
    </div>
  )
}

export default Navbar