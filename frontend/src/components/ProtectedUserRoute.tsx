import { RedirectToSignIn, useUser } from "@clerk/clerk-react"
import { Outlet } from "react-router"

const ProtectedUserRoute = () => {
    const { user, isLoaded } = useUser()

    if(!isLoaded) return null

    return user ? <Outlet /> : <RedirectToSignIn />
}
export default ProtectedUserRoute