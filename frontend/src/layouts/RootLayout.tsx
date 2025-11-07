import Footer from "@/components/Footer"
import Header from "@/components/Header"
import { Outlet, useLocation } from "react-router"

const RootLayout = () => {
    const { pathname } = useLocation()

    const isDashboardPathname = pathname === "/dashboard"

    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <div className={`flex-1 ${isDashboardPathname ? "" : "p-4"}`}>
                <Outlet />
            </div>
            {!isDashboardPathname && (
                <Footer />
            )}
        </div>
    )
}
export default RootLayout