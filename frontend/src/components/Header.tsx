import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/clerk-react"
import { LayoutDashboard, ListOrdered, ShoppingCart } from "lucide-react"
import { Button } from "./ui/button"
import { Link } from "react-router"
import { useCartContext } from "@/context/CartContext"

const Header = () => {
    const { user } = useUser()
    const { cartItems } = useCartContext()

    const totalQuantity = cartItems.reduce((acc, cartItem) => acc + cartItem.quantity, 0)

    return (
        <div className="sticky top-0 bg-white z-50 border-b-2">
            <div className="h-18 flex justify-between items-center px-4 max-w-6xl mx-auto">
                <Link to={"/"} className="text-2xl max-md:text-xl font-semibold">StoreApp</Link>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Link to={"/cart"}>
                            <ShoppingCart className="cursor-pointer"/>
                        </Link>

                        <div className="absolute -top-3 -right-2 bg-primary w-4.5 h-4.5 text-sm rounded-full flex justify-center items-center text-white">
                            <span>{totalQuantity}</span>
                        </div>
                    </div>

                    <SignedIn>
                        {user?.publicMetadata?.isAdmin ? (
                            <UserButton>
                                <UserButton.MenuItems>
                                    <UserButton.Link 
                                        label="Dashboard"
                                        labelIcon={<LayoutDashboard className="size-4"/>}
                                        href="/dashboard?tab=product-list"
                                    />
                                    <UserButton.Link 
                                        label="My Orders"
                                        labelIcon={<ListOrdered className="size-4"/>}
                                        href="/my-orders"
                                    />
                                </UserButton.MenuItems>
                            </UserButton>
                        ) : (
                            <UserButton>
                                <UserButton.MenuItems>
                                    <UserButton.Link 
                                        label="My Orders"
                                        labelIcon={<ListOrdered className="size-4"/>}
                                        href="/my-orders"
                                    />
                                </UserButton.MenuItems>
                            </UserButton>
                        )}
                    </SignedIn>

                    <SignedOut>
                        <Button asChild>
                            <SignInButton>Sign In</SignInButton>
                        </Button>
                    </SignedOut>
                </div>
            </div>

        </div>
    )
}
export default Header