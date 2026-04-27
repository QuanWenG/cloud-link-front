import './index.css'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchContactInfo, resetSubmitState, submitContactMessage } from '@/store/modules/contactSlice'

const ContactUs = () => {
    const dispatch = useDispatch()
    const { info, loading, error, submitting, submitSuccess } = useSelector((state) => state.contact)
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
    })

    useEffect(() => {
        dispatch(fetchContactInfo())
        dispatch(resetSubmitState())
    }, [dispatch])

    const updateForm = (field, value) => {
        setForm((current) => ({ ...current, [field]: value }))
    }

    const handleSubmit = async () => {
        const result = await dispatch(submitContactMessage(form))
        if (submitContactMessage.fulfilled.match(result)) {
            setForm({ name: '', phone: '', email: '', message: '' })
        }
    }

    return (
        <main className="contact-page min-h-[calc(100vh-100px)] px-4 py-8 sm:px-8">
            <section className="contact-hero mx-auto w-full max-w-6xl rounded-3xl p-6 sm:p-10">
                <div className="contact-hero-glow"></div>
                <div className="relative z-10">
                    <p className="contact-kicker">CONTACT US</p>
                    <h1 className="contact-title">联系我们</h1>
                    <p className="contact-subtitle">
                        欢迎咨询产品方案、技术合作与售后支持。我们通常会在 3 个工作日内回复。
                    </p>
                </div>
            </section>

            <section className="mx-auto mt-8 grid w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
                {loading && <div className="lg:col-span-3 text-center text-slate-500">联系方式加载中...</div>}
                {!loading && info.map((item) => (
                    <article className="contact-card p-6" key={item.id}>
                        <h2 className="contact-card-title">{item.title}</h2>
                        {item.email && <p className="contact-card-content">{item.category}邮箱：{item.email}</p>}
                        {item.phone && <p className="contact-card-content">联系电话：{item.phone}</p>}
                        {item.address && item.address.split('\n').map((line) => (
                            <p className="contact-card-content" key={line}>{line}</p>
                        ))}
                        <p className="contact-card-note">{item.note}</p>
                    </article>
                ))}
            </section>

            <section className="mx-auto mt-8 w-full max-w-6xl rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(11,35,64,0.08)] sm:p-8">
                <h2 className="message-title">在线留言</h2>
                <form className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <input className="contact-input" type="text" placeholder="姓名" value={form.name} onChange={(event) => updateForm('name', event.target.value)} />
                    <input className="contact-input" type="text" placeholder="电话" value={form.phone} onChange={(event) => updateForm('phone', event.target.value)} />
                    <input className="contact-input md:col-span-2" type="email" placeholder="邮箱" value={form.email} onChange={(event) => updateForm('email', event.target.value)} />
                    <textarea className="contact-textarea md:col-span-2" placeholder="请输入您的需求，我们会尽快与您联系。" value={form.message} onChange={(event) => updateForm('message', event.target.value)} />
                    {error && <div className="md:col-span-2 text-sm text-red-500">{error}</div>}
                    {submitSuccess && <div className="md:col-span-2 text-sm text-green-600">留言已提交，我们会尽快与您联系。</div>}
                    <div className="md:col-span-2">
                        <button className="contact-submit" type="button" disabled={submitting} onClick={handleSubmit}>
                            {submitting ? '提交中...' : '提交留言'}
                        </button>
                    </div>
                </form>
            </section>
        </main>
    )
}

export default ContactUs
