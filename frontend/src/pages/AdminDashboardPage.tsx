import AdminProductsList from "@/components/AdminProductsList"
import CreateProduct from "@/components/CreateProduct"
import DashboardSidebar from "@/components/DashboardSidebar"
import { useSearchParams } from "react-router"

const AdminDashboardPage = () => {
    const [searchParams] = useSearchParams()

    const tab = searchParams.get("tab") || ""

    return (
        <div className="flex h-[calc(100vh-74px)]">

            <div className="flex-[0.2]">
                <DashboardSidebar />
            </div>

            <div className="flex-1 border-l overflow-y-auto">
                {tab === "product-list" && <AdminProductsList />}
                {tab === "product-create" && <CreateProduct />}
            </div>

        </div>
    )
}
export default AdminDashboardPage