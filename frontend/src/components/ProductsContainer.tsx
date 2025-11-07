import type { FetchProductsRequestType } from "@/types/product"
import ProductCard from "./ProductCard"
import axios from "axios"
import { useQuery } from "@tanstack/react-query"
import { Spinner } from "./ui/spinner"
import { Alert, AlertTitle } from "./ui/alert"
import { AlertCircleIcon } from "lucide-react"
import { useSearchParams } from "react-router"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "./ui/pagination"

const fetchProducts = async (params: Record<string, string>): Promise<FetchProductsRequestType> => {
    const queryString = new URLSearchParams(params).toString()
    const response = await axios.get(`/api/products?${queryString}`)
    return response.data
}

const ProductsContainer = () => {
    const [searchParams, setSearchParams] = useSearchParams()

    const search = searchParams.get("search") || ""
    const selectedCategories = searchParams.get("selectedCategories") || ""
    const sortBy = searchParams.get("sortBy") || "newest"
    const page = Number(searchParams.get("page")) || 1

    const { data, isPending, isError } = useQuery({
        queryKey: ["products", search, selectedCategories, sortBy, page],
        queryFn: () => fetchProducts({ search, selectedCategories, sortBy, page: page.toString() })
    })

    const handlePageChange = (page: number) => {
        const newParams = { ...Object.fromEntries(searchParams.entries()), page: page.toString() }

        setSearchParams(newParams)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return (
        <div>
            <h2 className="text-xl font-medium">All Products:</h2>

            {isPending && (
                <div className="flex justify-center mt-4">
                    <Spinner className="text-primary size-10"/>
                </div>
            )}

            {isError && (
                <div className="flex justify-center mt-4">
                    <div>
                        <Alert variant={"destructive"}>
                            <AlertCircleIcon />
                            <AlertTitle>Error fetching products data</AlertTitle>
                        </Alert>
                    </div>
                </div>
            )}

            {!isPending && !isError && data.products.length === 0 && (
                <div className="flex justify-center mt-4">
                    <p className="text-lg font-medium">No products yet</p>
                </div>
            )}

            {!isPending && !isError && data.products.length > 0 && (
                <div>
                    <div className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
                        {data.products.map((product) => (
                            <ProductCard key={product._id} product={product}/>
                        ))}
                    </div>

                    {data.pagination.totalPages > 1 && (
                        <div className="flex justify-center pt-4">
                            <Pagination>
                                <PaginationContent>
                                    <PaginationItem className="cursor-pointer">
                                        <PaginationPrevious 
                                            onClick={() => page > 1 && handlePageChange(page - 1)}
                                            isActive={page > 1}
                                        />
                                    </PaginationItem>

                                    {Array.from({ length: data.pagination.totalPages }).map((_, index) => (
                                        <PaginationItem key={index} className="cursor-pointer">
                                            <PaginationLink
                                                onClick={() => handlePageChange(index + 1)}
                                                isActive={page === index + 1}
                                            >
                                                {index + 1}
                                            </PaginationLink>
                                        </PaginationItem>
                                    ))}

                                    <PaginationItem className="cursor-pointer">
                                        <PaginationNext 
                                            onClick={() => page < data.pagination.totalPages && handlePageChange(page + 1)}
                                            isActive={page < data.pagination.totalPages}
                                        />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
export default ProductsContainer