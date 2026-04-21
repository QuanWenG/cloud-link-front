import './index.css'

const ContactUs = () => {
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
                <article className="contact-card p-6">
                    <h2 className="contact-card-title">商务合作</h2>
                    <p className="contact-card-content">合作咨询：link@cloud-link.ai</p>
                    <p className="contact-card-content">联系电话：+86 130xxxxxxx</p>
                    <p className="contact-card-note">适用于渠道合作、品牌联合与方案定制。</p>
                </article>

                <article className="contact-card p-6">
                    <h2 className="contact-card-title">技术支持</h2>
                    <p className="contact-card-content">技术邮箱：support@cloud-link.ai</p>
                    <p className="contact-card-content">服务热线：400-800-xxxx</p>
                    <p className="contact-card-note">适用于部署、接口接入与故障排查。</p>
                </article>

                <article className="contact-card p-6">
                    <h2 className="contact-card-title">公司地址</h2>
                    <p className="contact-card-content">珠海市金湾区科技园 xx 号</p>
                    <p className="contact-card-content">云智链创新中心 A 座 101 号</p>
                    <p className="contact-card-note">工作时间：周一至周五 09:30 - 18:30</p>
                </article>
            </section>

            <section className="mx-auto mt-8 w-full max-w-6xl rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(11,35,64,0.08)] sm:p-8">
                <h2 className="message-title">在线留言</h2>
                <form className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <input className="contact-input" type="text" placeholder="姓名" />
                    <input className="contact-input" type="text" placeholder="电话" />
                    <input className="contact-input md:col-span-2" type="email" placeholder="邮箱" />
                    <textarea className="contact-textarea md:col-span-2" placeholder="请输入您的需求，我们会尽快与您联系。" />
                    <div className="md:col-span-2">
                        <button className="contact-submit" type="button">
                            提交留言
                        </button>
                    </div>
                </form>
            </section>
        </main>
    )
}

export default ContactUs
