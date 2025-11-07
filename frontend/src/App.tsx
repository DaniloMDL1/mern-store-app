import { createBrowserRouter, createRoutesFromElements, Navigate, Route } from "react-router"
import HomePage from "./pages/HomePage"
import { RouterProvider } from "react-router/dom"
import RootLayout from "./layouts/RootLayout"
import CartPage from "./pages/CartPage"
import AdminDashboardPage from "./pages/AdminDashboardPage"
import { ToastContainer } from "react-toastify"
import MyOrdersPage from "./pages/MyOrdersPage"
import ProtectedUserRoute from "./components/ProtectedUserRoute"
import ProtectedAdminRoute from "./components/ProtectedAdminRoute"

const App = () => {

    const router = createBrowserRouter(
        createRoutesFromElements(
            <>
                <Route element={<RootLayout />}>
                    <Route path="/" element={<HomePage />}/>
                    <Route path="/cart" element={<CartPage />}/>
                    <Route element={<ProtectedUserRoute />}>
                        <Route path="/my-orders" element={<MyOrdersPage />}/>
                    </Route>
                    <Route element={<ProtectedAdminRoute />}>
                        <Route path="/dashboard" element={<AdminDashboardPage />}/>
                    </Route>
                    <Route path="*" element={<Navigate to={"/"}/>}/>
                </Route>
            </>
        )
    )

    return (
        <>
            <RouterProvider router={router}/>
            <ToastContainer autoClose={2000} position="top-center"/>
        </>
    )
}
export default App