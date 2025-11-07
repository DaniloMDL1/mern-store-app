import { useUser } from "@clerk/clerk-react"
import { Navigate, Outlet } from "react-router"

const ProtectedAdminRoute = () => {
    const { user, isLoaded } = useUser()

    if(!isLoaded) return null

    return user?.publicMetadata?.isAdmin ? <Outlet /> : <Navigate to={"/"} replace/>
}
export default ProtectedAdminRoute