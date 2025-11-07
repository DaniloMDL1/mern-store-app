import type { OrderType } from "@/types/order"
import { Badge } from "./ui/badge"
import { format } from "date-fns"

type Props = {
    order: OrderType
}

const OrderItem = ({ order }: Props) => {

    return (
        <div className="flex justify-between max-md:flex-col gap-4 border p-4 rounded-lg shadow-sm">

            <div className="">
                <div className="flex flex-wrap gap-2">
                    {order.cartItems.map((cartItem) => (
                        <div key={cartItem.productId} className="flex items-center gap-4">
                            <div>
                                <h1 className="font-medium mb-2">{cartItem.title}</h1>
                                <div className="w-[130px] h-[170px] aspect-square rounded-lg overflow-hidden">
                                    <img 
                                        src={cartItem.image || "https://placehold.co/600x400"}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                            <span className="">X {cartItem.quantity}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col justify-between max-md:flex-row max-md:items-center">
                <Badge className="bg-green-700">{order.status.charAt(0).toUpperCase()}{order.status.slice(1)}</Badge>

                <div className="flex flex-col">
                    <span className="font-medium text-lg">Total:</span>
                    <span className="font-medium text-muted-foreground">
                        ${(order.totalAmount / 100).toFixed(2)}
                    </span>
                </div>

                <span>{format(new Date(order.createdAt), "MMM dd")}</span>
            </div>

        </div>
    )
}
export default OrderItem