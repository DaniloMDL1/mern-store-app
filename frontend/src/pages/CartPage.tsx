import { Button } from "@/components/ui/button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Spinner } from "@/components/ui/spinner"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useCartContext } from "@/context/CartContext"
import { CATEGORIES } from "@/utils/categories"
import { SignInButton, useAuth, useUser } from "@clerk/clerk-react"
import { useMutation } from "@tanstack/react-query"
import type { AxiosError } from "axios"
import axios from "axios"
import { X } from "lucide-react"
import { toast } from "react-toastify"

const CartPage = () => {
    const { user } = useUser()
    const { getToken } = useAuth()

    const { cartItems, setCartItems } = useCartContext()

    const handleDeleteCartItem = (cartItemId: string) => {
        setCartItems((prevCartItems) => {
            const updatedCartItems = prevCartItems.filter((c) => c.productId !== cartItemId)

            return updatedCartItems
        })

        toast.success("Item has been removed")
    }   

    const { mutate: createCheckoutSession, isPending } = useMutation<{ url: string }, AxiosError<{ message: string }>>({
        mutationFn: async () => {
            const token = await getToken()

            const formattedCartItems = cartItems.map((cartItem) => ({
                productId: cartItem.productId,
                title: cartItem.title,
                category: cartItem.category,
                image: cartItem.image || "",
                quantity: cartItem.quantity
            }))

            const response = await axios.post(`/api/orders/create-checkout-session`, { cartItems: formattedCartItems, userInformation: { email: user?.emailAddresses[0].emailAddress || "", username: user?.username || "" }}, { headers: { Authorization: `Bearer ${token}`}})

            return response.data

        },
        onSuccess: (data) => {
            window.location.href = data.url
        },
        onError: (error) => {
            toast.error(error.response?.data?.message)
        }
    })

    const getTotal = (): string => {
        const totalInCents = cartItems.reduce((acc, cartItem) => acc + cartItem.price * cartItem.quantity, 0)

        return (totalInCents / 100).toFixed(2)
    }

    return (
        <div>
            <h2 className="text-2xl max-md:text-xl font-medium:">Shopping Cart:</h2>

            <div className="mt-4">
                <ScrollArea>
                    <Table>
                        <TableCaption>A list of your cart items</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Image</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Quantity</TableHead>
                                <TableHead>Subtotal</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {cartItems.map((cartItem) => (
                                <TableRow key={cartItem.productId}>
                                    <TableCell>
                                        <div className="size-20 overflow-hidden rounded-md">
                                            <img 
                                                src={cartItem.image || "https://placehold.co/600x400"}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </TableCell>
                                    <TableCell>{cartItem.title}</TableCell>
                                    <TableCell>${(cartItem.price / 100).toFixed(2)}</TableCell>
                                    <TableCell>{cartItem.quantity}</TableCell>
                                    <TableCell>${((cartItem.price * cartItem.quantity) / 100).toFixed(2)}</TableCell>
                                    <TableCell>{CATEGORIES.find((c) => c.value === cartItem.category)?.label}</TableCell>
                                    <TableCell>
                                        <X onClick={() => handleDeleteCartItem(cartItem.productId)} className="text-red-700 cursor-pointer"/>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <ScrollBar orientation="horizontal"/>
                </ScrollArea>

                <div className="mt-2 flex justify-end">
                    <p>Total: ${getTotal()}</p>
                </div>

                <div className="flex justify-end mt-2">
                    {user ? (
                        <Button className="w-20" disabled={isPending || cartItems.length === 0} onClick={() => createCheckoutSession()}>
                            {isPending ? <Spinner className="text-white size-6"/> : "Checkout"}
                        </Button>
                    ) : (
                        <Button asChild>
                            <SignInButton>Log In to Checkout</SignInButton>
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
}
export default CartPage