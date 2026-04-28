import classNames from "classnames"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { fetchProducts } from "@/store/modules/productsSlice"
import './index.css'

const CompanyInfo = () => {
    const dispatch = useDispatch()
    const { list, loading, error } = useSelector((state) => state.products)

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    return(
        <main className="company-info-page flex flex-col items-center min-h-[calc(100vh-100px)] pt-4 sm:pt-3">
            <div className="company-info-container mx-auto p-4 w-full"> 
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {loading && <div className="col-span-full text-center text-gray-600">产品加载中...</div>}
                {error && <div className="col-span-full text-center text-red-500">{error}</div>}
                {!loading && !error && list.map((product) => (
                    <div className="bg-white rounded-xl shadow-lg p-6 card" key={product.id}>
                        <h3 className="text-xl font-bold mb-3">{product.name}</h3>
                        <p className="text-gray-600 text-center">CPU {product.cpu}</p>
                        {product.gpu && <p className="text-gray-600 text-center">GPU {product.gpu}</p>}
                        <p className="text-gray-600 text-center">内存 {product.ram}</p>
                        <p className="text-gray-600 text-center">存储 {product.ssd}</p>
                        <p className="text-gray-600 text-center">网络 {product.bandWidth}</p>
                        <p className="text-gray-600 text-center">流量费用 {product.dataCharges}</p>
                        <p className="text-gray-600 text-center">地区 {product.address}</p>
                        <p className="text-gray-600 text-center">{product.feature}</p>
                        <p className="text-gray-600 text-center">价格 {product.price}元/月起</p>
                        <Link to={`/product-detail/${product.id}`} className={classNames('know-button')}>
                            了解更多
                        </Link>
                    </div>
                ))}
            </div>
            </div>
        </main>
    )
}

export default CompanyInfo
