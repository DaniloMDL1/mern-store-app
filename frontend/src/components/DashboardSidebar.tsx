import { useUser } from "@clerk/clerk-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { List, Plus } from "lucide-react"
import { useNavigate, useSearchParams } from "react-router"

const DashboardSidebar = () => {
    const { user } = useUser()

    const [searchParams] = useSearchParams()
    const navigate = useNavigate()

    const tab = searchParams.get("tab") || ""

    const handleTabChange = (tab: string) => {
        navigate(`/dashboard?tab=${tab}`)
    }

    return (
        <div className="sticky top-18">

            <div className="p-2 flex flex-col max-md:items-center gap-4">
                <div className="flex flex-col items-center">
                    <Avatar className="size-13 max-md:size-10">
                        <AvatarImage src={user?.imageUrl} />
                        <AvatarFallback>
                            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                        </AvatarFallback>
                    </Avatar>

                    <span className="max-md:hidden">{user?.username}</span>
                </div>

                <div>
                    <button onClick={() => handleTabChange("product-list")} className={`flex items-center gap-2 p-3 w-full hover:bg-neutral-200/50 cursor-pointer rounded-full ${tab === "product-list" ? "bg-neutral-200/50" : ""}`}>
                        <List className="size-5 text-primary"/>
                        <span className="max-md:hidden">All Products</span>
                    </button>
                    <button onClick={() => handleTabChange("product-create")} className={`flex items-center gap-2 p-3 w-full hover:bg-neutral-200/50 cursor-pointer rounded-full ${tab === "product-create" ? "bg-neutral-200/50" : ""}`}>
                        <Plus className="size-5 text-primary"/>
                        <span className="max-md:hidden">Add Product</span>
                    </button>
                </div>

            </div>

        </div>
    )
}
export default DashboardSidebar