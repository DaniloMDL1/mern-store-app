import { SearchIcon } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "./ui/input-group"
import { CATEGORIES } from "@/utils/categories"
import { Checkbox } from "./ui/checkbox"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { useSearchParams } from "react-router"
import type { KeyboardEvent } from "react"

const FilterLeftBar = () => {
    const [searchParams, setSearchParams] = useSearchParams()

    const handleSearch = (e: KeyboardEvent<HTMLInputElement>) => {
        if(e.key === "Enter") {
            const searchTerm = e.currentTarget.value

            const newParams = { ...Object.fromEntries(searchParams.entries()), search: searchTerm }
            setSearchParams(newParams)
        }
    }

    const selectedCategories = searchParams.get("selectedCategories")?.split(",").filter(Boolean) || []

    const handleCategoryChange = (categoryValue: string) => {
        let updatedSelectedCategories

        if(selectedCategories.includes(categoryValue)) {
            updatedSelectedCategories = selectedCategories.filter((c) => c !== categoryValue)
        } else {
            updatedSelectedCategories = [...selectedCategories, categoryValue]
        }

        const newParams = {
            ...Object.fromEntries(searchParams.entries()),
            selectedCategories: updatedSelectedCategories.join(","),
            page: "1"
        }

        setSearchParams(newParams)
    }

    const handleSortByChange = (value: string) => {
        const newParams = { ...Object.fromEntries(searchParams.entries()), sortBy: value }

        setSearchParams(newParams)
    }

    return (
        <div className="border p-2 rounded-lg md:sticky md:top-22">
            <h3 className="text-lg font-medium">All Filters</h3>

            <div className="space-y-4 mt-2">
                <InputGroup>
                    <InputGroupInput onKeyDown={handleSearch} placeholder="Search by name..." />
                    <InputGroupAddon>
                        <SearchIcon className="text-primary"/>
                    </InputGroupAddon>
                </InputGroup>

                <div className="">
                    <h4 className="font-medium">Categories:</h4>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {CATEGORIES.map((category) => (
                           <div key={category.value} className="flex items-center gap-1">
                                <Checkbox 
                                    checked={selectedCategories.includes(category.value)}
                                    onCheckedChange={() => handleCategoryChange(category.value)}
                                    id={category.value}
                                />
                                <Label className="font-normal" htmlFor={category.value}>{category.label}</Label>
                           </div> 
                        ))}
                    </div>
                </div>

                <div className="">
                    <h4 className="font-medium">Sort By:</h4>
                    <div className="mt-2">
                        <Select value={searchParams.get("sortBy") || "newest"} onValueChange={(value) => handleSortByChange(value)}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort By" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="price_asc">Price: Low → High</SelectItem>
                                <SelectItem value="price_desc">Price: High → Low</SelectItem>
                                <SelectItem value="newest">Newest</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default FilterLeftBar