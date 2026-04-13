import classNames from "classnames"
import { Link } from "react-router-dom"
import { Button } from "@heroui/react"
import './index.css'

const CompanyInfo = () => {
    return(
        <main class="flex flex-col items-center justify-center min-h-screen  container">
            <div class="mx-auto p-4 w-full"> 
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                
                <div class="bg-white rounded-xl shadow-lg p-6 card">
                    <h3 class="text-xl font-bold mb-3">CPU服务器</h3>
                    <p class="text-gray-600 text-center">CPU 2核</p>
                    <p class="text-gray-600 text-center">内存 4GB</p>
                    <p class="text-gray-600 text-center">存储 100GB</p>
                    <p class="text-gray-600 text-center">网络 5Gbps</p>
                    <p class="text-gray-600 text-center">流量费用 ￥0.02/GB</p>
                    <p class="text-gray-600 text-center">地区 大陆</p>
                    <p class="text-gray-600 text-center">Deepseek Token不限量</p>
                    <p class="text-gray-600 text-center">价格 49元/月起</p>
                    <Button className={classNames('know-button')}>
                        了解更多
                    </Button>
                </div>
                
                <div class="bg-white rounded-xl shadow-lg p-6 card">
                <h3 class="text-xl font-bold mb-3">CPU服务器</h3>
                    <p class="text-gray-600 text-center">CPU 2核</p>
                    <p class="text-gray-600 text-center">内存 4GB</p>
                    <p class="text-gray-600 text-center">存储 100GB</p>
                    <p class="text-gray-600 text-center">网络 5Gbps</p>
                    <p class="text-gray-600 text-center">流量费用 ￥0.02/GB</p>
                    <p class="text-gray-600 text-center">地区 大陆</p>
                    <p class="text-gray-600 text-center">Deepseek Token不限量</p>
                    <p class="text-gray-600 text-center">价格 49元/月起</p>
                    <Button className={classNames('know-button')}>
                        了解更多
                    </Button>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6 card">
                <h3 class="text-xl font-bold mb-3">CPU服务器</h3>
                    <p class="text-gray-600 text-center">CPU 2核</p>
                    <p class="text-gray-600 text-center">内存 4GB</p>
                    <p class="text-gray-600 text-center">存储 100GB</p>
                    <p class="text-gray-600 text-center">网络 5Gbps</p>
                    <p class="text-gray-600 text-center">流量费用 ￥0.02/GB</p>
                    <p class="text-gray-600 text-center">地区 大陆</p>
                    <p class="text-gray-600 text-center">Deepseek Token不限量</p>
                    <p class="text-gray-600 text-center">价格 49元/月起</p>
                    <Button className={classNames('know-button')}>
                        了解更多
                    </Button>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6 card">
                <h3 class="text-xl font-bold mb-3">CPU服务器</h3>
                    <p class="text-gray-600 text-center">CPU 2核</p>
                    <p class="text-gray-600 text-center">内存 4GB</p>
                    <p class="text-gray-600 text-center">存储 100GB</p>
                    <p class="text-gray-600 text-center">网络 5Gbps</p>
                    <p class="text-gray-600 text-center">流量费用 ￥0.02/GB</p>
                    <p class="text-gray-600 text-center">地区 大陆</p>
                    <p class="text-gray-600 text-center">Deepseek Token不限量</p>
                    <p class="text-gray-600 text-center">价格 49元/月起</p>
                    <Button className={classNames('know-button')}>
                        了解更多
                    </Button>
                </div>
                
            </div>
            </div>
        </main>
    )
}

export default CompanyInfo