import './index.css'

const New = () => {
    return (
        <article className="mx-auto w-[92%] rounded-lg border border-slate-200 bg-white p-3 shadow-sm sm:w-[90%]">
            <div className="flex flex-col gap-3 md:flex-row md:items-start">
                <div className="h-32 w-full rounded-md bg-slate-100 md:h-24 md:w-36 md:flex-shrink-0">
                    <div className="flex h-full items-center justify-center text-slate-500">
                        新闻图片
                    </div>
                </div>
                <div className="flex min-h-24 flex-1 flex-col">
                    <h3 className="news-title text-[15px] font-semibold leading-6 text-slate-900 sm:text-base">
                        标题
                    </h3>
                    <p className="news-body mt-1 flex-1 text-sm leading-6 text-slate-600">
                        正文
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                        <span className="truncate text-slate-500">2026-01-01</span>
                        <a
                            href="#"
                            className="shrink-0 whitespace-nowrap font-medium text-sky-600 transition-colors hover:text-sky-700"
                        >
                            了解更多
                        </a>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default New
