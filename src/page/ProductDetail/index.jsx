import { Button } from "@heroui/react"
import { useEffect, useMemo, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useParams } from "react-router-dom"
import { clearProductDetail, fetchProductDetail } from "@/store/modules/productsSlice"
import { createOrder, resetOrderState } from "@/store/modules/orderSlice"
import './index.css'

const initialForm = {
    billingCycle: 1,
    quantity: 1,
    customerName: '',
    phone: '',
    email: '',
    remark: '',
}

const ProductDetail = () => {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { detail, detailLoading, detailError } = useSelector((state) => state.products)
    const { submitting, success, error, current } = useSelector((state) => state.order)
    const [form, setForm] = useState(initialForm)

    useEffect(() => {
        dispatch(fetchProductDetail(id))
        dispatch(resetOrderState())

        return () => {
            dispatch(clearProductDetail())
            dispatch(resetOrderState())
        }
    }, [dispatch, id])

    const totalAmount = useMemo(() => {
        if (!detail) return 0
        return Number(detail.price || 0) * Number(form.billingCycle || 1) * Number(form.quantity || 1)
    }, [detail, form.billingCycle, form.quantity])

    const specs = detail ? [
        ['CPU', detail.cpu],
        ['GPU', detail.gpu || '无'],
        ['内存', detail.ram],
        ['存储', detail.ssd],
        ['网络', detail.bandWidth],
        ['流量费用', detail.dataCharges],
        ['部署地区', detail.address],
        ['适用场景', detail.feature],
    ] : []

    const handleChange = (event) => {
        const { name, value } = event.target
        setForm((prev) => ({
            ...prev,
            [name]: name === 'billingCycle' || name === 'quantity' ? Math.max(Number(value), 1) : value,
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if (!detail) return

        dispatch(createOrder({
            productId: detail.id,
            ...form,
            billingCycle: Number(form.billingCycle),
            quantity: Number(form.quantity),
        }))
    }

    if (detailLoading) {
        return <main className="product-detail-page"><div className="product-detail-state">产品配置加载中...</div></main>
    }

    if (detailError) {
        return <main className="product-detail-page"><div className="product-detail-state text-red-500">{detailError}</div></main>
    }

    if (!detail) {
        return <main className="product-detail-page"><div className="product-detail-state">暂无产品配置</div></main>
    }

    return (
        <main className="product-detail-page">
            <div className="product-detail-container">
                <div className="product-detail-head">
                    <div>
                        <Link to="/company-info" className="back-link">返回产品列表</Link>
                        <h1>{detail.name}</h1>
                        <p>{detail.feature}</p>
                    </div>
                    <div className="price-panel">
                        <span>月付起价</span>
                        <strong>{detail.price}元</strong>
                    </div>
                </div>

                <div className="product-detail-grid">
                    <section className="config-panel">
                        <h2>配置信息</h2>
                        <div className="spec-grid">
                            {specs.map(([label, value]) => (
                                <div className="spec-item" key={label}>
                                    <span>{label}</span>
                                    <strong>{value}</strong>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="order-panel">
                        <h2>确认订单</h2>
                        <form onSubmit={handleSubmit} className="order-form">
                            <div className="form-row two-cols">
                                <label>
                                    购买周期（月）
                                    <input type="number" name="billingCycle" min="1" value={form.billingCycle} onChange={handleChange} />
                                </label>
                                <label>
                                    实例数量
                                    <input type="number" name="quantity" min="1" value={form.quantity} onChange={handleChange} />
                                </label>
                            </div>
                            <label>
                                联系人
                                <input name="customerName" value={form.customerName} onChange={handleChange} required placeholder="请输入联系人姓名" />
                            </label>
                            <label>
                                联系电话
                                <input name="phone" value={form.phone} onChange={handleChange} required placeholder="请输入联系电话" />
                            </label>
                            <label>
                                邮箱
                                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="请输入邮箱" />
                            </label>
                            <label>
                                备注
                                <textarea name="remark" value={form.remark} onChange={handleChange} rows="3" placeholder="可填写部署时间、业务场景等补充信息" />
                            </label>

                            <div className="order-summary">
                                <span>订单金额</span>
                                <strong>{totalAmount.toFixed(2)}元</strong>
                            </div>
                            {error && <p className="order-error">{error}</p>}
                            {success && <p className="order-success">订单已提交，订单编号：{current?.id}</p>}
                            <Button type="submit" className="submit-order" isDisabled={submitting}>
                                {submitting ? '提交中...' : '确认订单'}
                            </Button>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    )
}

export default ProductDetail
