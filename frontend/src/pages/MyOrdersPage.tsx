import OrderItem from "@/components/OrderItem"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { useCartContext } from "@/context/CartContext"
import type { OrderType } from "@/types/order"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { AlertCircleIcon } from "lucide-react"
import { useEffect } from "react"

const fetchUserOrders = async (): Promise<OrderType[]> => {
    const response = await axios.get("/api/orders/user")
    return response.data
}

const MyOrdersPage = () => {
    const { setCartItems } = useCartContext()

    useEffect(() => {
        setCartItems([])
    }, [])

    const { data: orders, isPending, isError } = useQuery({
        queryKey: ["userOrders"],
        queryFn: fetchUserOrders
    })

    return (
        <div>
             {isPending && (
                <div className="flex justify-center mt-4">
                    <Spinner className="text-primary size-8"/>
                </div>
            )}

            {isError && (
                <div className="flex justify-center mt-4">
                    <div>
                        <Alert variant={"destructive"}>
                            <AlertCircleIcon />
                            <AlertTitle>Error fetching user orders data</AlertTitle>
                        </Alert>
                    </div>
                </div>
            )}

            {!isPending && !isError && orders.length === 0 && (
                <div className="flex justify-center">
                    <p className="text-lg font-medium">No orders yet</p>
                </div>
            )}

            {!isPending && !isError && orders.length > 0 && (
                <div>
                    <h2 className="font-semibold text-xl">My Orders</h2>

                    <div className="flex flex-col gap-4 mt-4">
                        {orders.map((order) => (
                            <OrderItem key={order._id} order={order}/>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
export default MyOrdersPage