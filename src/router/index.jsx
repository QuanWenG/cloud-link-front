import {createBrowserRouter} from 'react-router-dom'
import App from '@/App'
import Home from '@/page/Home'
import CompanyInfo from '@/page/CompanyInfo'
import ContactUs from '@/page/ContactUs'
import CompanyNews from '@/page/CompanyNews'
import ProductDetail from '@/page/ProductDetail'
import AdminPage from '@/page/Admin'

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children:[
            {
                index: true,
                element: <Home />
            },
            {
                path: "company-info",
                element: <CompanyInfo />
            },
            {
                path: "product-detail/:id",
                element: <ProductDetail />
            },
            {
                path: "contact-us",
                element: <ContactUs />
            },
            {
                path: "company-news",
                element: <CompanyNews />
            }
        ]
    },
    {
        path: "/admin",
        element: <AdminPage />
    }
])


export default router
