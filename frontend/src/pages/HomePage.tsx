import FilterLeftBar from "@/components/FilterLeftBar"
import ProductsContainer from "@/components/ProductsContainer"

const HomePage = () => {
    return (
        <div className="flex max-md:flex-col gap-4">

            <div className="md:w-82 md:shrink-0">
                <FilterLeftBar />
            </div>

            <div className="flex-1">
                <ProductsContainer />
            </div>

        </div>
    )
}
export default HomePage