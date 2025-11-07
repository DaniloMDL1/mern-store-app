import { ShoppingCart } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardContent, CardFooter } from "./ui/card"
import type { ProductType } from "@/types/product"
import { useCartContext } from "@/context/CartContext"
import { toast } from "react-toastify"

type Props = {
    product: ProductType
}

const ProductCard = ({ product }: Props) => {
    const { setCartItems } = useCartContext()

    const handleAddToCart = (product: ProductType) => {
        let toastInfoMessage: string = ""
        let toastSuccessMessage: string = ""

        setCartItems((prevCartItems) => {
            const existingCartItem = prevCartItems.find((cartItem) => cartItem.productId === product._id)
            
            let updatedCartItems

            if(existingCartItem) {
                if(existingCartItem.quantity >= product.stock) {
                    toastInfoMessage = "Stock is not available"
                    return prevCartItems
                }

                updatedCartItems = prevCartItems.map((cartItem) => cartItem.productId === product._id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)

                toastSuccessMessage = "Item has been added"
            } else {
                if(product.stock < 1) {
                    toastInfoMessage = "Out of stock"
                    return prevCartItems
                }
                updatedCartItems = [...prevCartItems, { productId: product._id, title: product.title, price: product.price, image: product.image, category: product.category, quantity: 1 }]

                toastSuccessMessage = "Item has been added"
            }

            return updatedCartItems
        })

        if(toastInfoMessage) toast.info(toastInfoMessage)
        if(toastSuccessMessage) toast.success(toastSuccessMessage)
    }

    return (
        <Card className="flex flex-col">
            <CardContent>
                <div>
                    <div className="w-full h-[260px] rounded-lg overflow-hidden">
                        <img 
                            src={product.image || "https://placehold.co/600x400"}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="p-2">
                        <h3 className="font-semibold">{product.title}</h3>
                        <span className="text-muted-foreground">${(product.price / 100).toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="mt-auto">
                <Button disabled={product.stock === 0} onClick={() => handleAddToCart(product)} className="w-full">
                    {product.stock === 0 ? (
                        <span>Sold Out</span>
                    ) : (
                        <>
                            <span>Add to Cart</span>
                            <ShoppingCart />
                        </>
                    )}
                </Button>
            </CardFooter>
        </Card>
    )
}
export default ProductCard