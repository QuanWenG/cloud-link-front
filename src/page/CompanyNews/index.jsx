import { PaginationWithEllipsis } from '@/page/Pagination'
import './index.css'
import New from '@/page/New'

const CompanyNews = () => {
    return (
        <main className="company-news-page flex flex-col items-center min-h-[calc(100vh-100px)] pt-4 sm:pt-3">
            <div className="company-news-container mx-auto p-4 w-full"> 
                <div className="grid grid-cols-1">
                    <div className="text-center company-news-header">公司动态</div>
                    <New></New>
                    <New></New>
                    <New></New>
                    <New></New>
                    <New></New>
                    <div className="mt-6">
                        <PaginationWithEllipsis></PaginationWithEllipsis>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default CompanyNews
