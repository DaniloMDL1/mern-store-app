import type { ProductType } from "@/types/product"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"
import { Spinner } from "./ui/spinner"
import { AlertCircleIcon } from "lucide-react"
import { Alert, AlertTitle } from "./ui/alert"
import { ScrollArea, ScrollBar } from "./ui/scroll-area"
import { CATEGORIES } from "@/utils/categories"
import { format } from "date-fns"

const fetchAdminProducts = async (): Promise<ProductType[]> => {
    const response = await axios.get("/api/admin/products")
    return response.data
}

const AdminProductsList = () => {

    const { data: products, isPending, isError } = useQuery({
        queryKey: ["adminProducts"],
        queryFn: fetchAdminProducts
    })

    return (
        <div className="p-4">
            <h1 className="text-xl font-semibold">All Products</h1>

            <div className="mt-4">
                {isPending && (
                    <div className="flex justify-center">
                        <Spinner className="size-8 text-primary"/>
                    </div>
                )}

                {isError && (
                    <div className="flex justify-center">
                        <div>
                            <Alert variant={"destructive"}>
                                <AlertCircleIcon />
                                <AlertTitle>Error fetching products data</AlertTitle>
                            </Alert>
                        </div>
                    </div>
                )}

                {!isPending && !isError && products && (
                    <div>
                        <ScrollArea className="pb-3">
                            <Table>
                                <TableCaption>A list of all products {products.length}</TableCaption>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Image</TableHead>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Price</TableHead>
                                        <TableHead>Stock</TableHead>
                                        <TableHead>Created At</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {products.map((product) => (
                                        <TableRow key={product._id}>
                                            <TableCell>
                                                <div className="size-20 overflow-hidden rounded-md">
                                                    <img 
                                                        src={product.image || "https://placehold.co/600x400"}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            </TableCell>
                                            <TableCell>{product.title}</TableCell>
                                            <TableCell>
                                                {CATEGORIES.find((c) => c.value === product.category)?.label}
                                            </TableCell>
                                            <TableCell>
                                                ${(product.price / 100).toFixed(2)}
                                            </TableCell>
                                            <TableCell>{product.stock}</TableCell>
                                            <TableCell>{format(new Date(product.createdAt), "P")}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>

                            <ScrollBar orientation="horizontal"/>
                        </ScrollArea>

                    </div>
                )}

            </div>
        </div>
    )
}
export default AdminProductsList