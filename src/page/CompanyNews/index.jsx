import { PaginationWithEllipsis } from '@/page/Pagination'
import './index.css'
import New from '@/page/New'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchNews } from '@/store/modules/newsSlice'

const CompanyNews = () => {
    const dispatch = useDispatch()
    const { list, page, size, totalPages, loading, error } = useSelector((state) => state.news)

    useEffect(() => {
        dispatch(fetchNews({ page, size }))
    }, [dispatch, page, size])

    return (
        <main className="company-news-page flex flex-col items-center min-h-[calc(100vh-100px)] pt-4 sm:pt-3">
            <div className="company-news-container mx-auto p-4 w-full"> 
                <div className="grid grid-cols-1">
                    <div className="text-center company-news-header">公司动态</div>
                    {loading && <div className="py-8 text-center text-slate-500">新闻加载中...</div>}
                    {error && <div className="py-8 text-center text-red-500">{error}</div>}
                    {!loading && !error && list.map((item) => <New key={item.id} item={item}></New>)}
                    <div className="mt-6">
                        <PaginationWithEllipsis page={page} totalPages={totalPages}></PaginationWithEllipsis>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default CompanyNews
