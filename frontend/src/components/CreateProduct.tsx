import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form"
import { Input } from "./ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { CATEGORIES } from "@/utils/categories"
import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { useMutation } from "@tanstack/react-query"
import { useAuth } from "@clerk/clerk-react"
import type { ProductType } from "@/types/product"
import type { AxiosError } from "axios"
import axios from "axios"
import { toast } from "react-toastify"
import { Button } from "./ui/button"
import { Spinner } from "./ui/spinner"
import { useNavigate } from "react-router"

const formSchema = z.object({
    title: z.string().min(1, "Title is required"),
    price: z.coerce.number<number>({ error: "Price must be a number"}).gte(0, { error: "Price must be a positive number"}),
    stock: z.coerce.number<number>({ error: "Stock must be a number"}).gte(0, { error: "Stock must be a positive number"}),
    category: z.enum(["electronics", "fashion", "home-kitchen", "beauty-health", "sports-outdoors", "books"], { error: "At least one category must be selected"}),
    imageFile: z.instanceof(File, { error: "File must be an image"}).optional()
})

type FormDataType = z.infer<typeof formSchema>

const CreateProduct = () => {
    const { getToken } = useAuth()

    const form = useForm<FormDataType>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            price: 10,
            stock: 10,
        }
    })

    const navigate = useNavigate()

    const [previewImage, setPreviewImage] = useState<string | null>(null)

    const imageFile = form.watch("imageFile")

    useEffect(() => {
        if(imageFile) {
            const newUrl = URL.createObjectURL(imageFile)

            setPreviewImage(newUrl)
        }

    }, [imageFile])

    const { mutate: createProduct, isPending } = useMutation<ProductType, AxiosError<string>, FormData>({
        mutationFn: async (formData) => {
            const token = await getToken()

            const response = await axios.post("/api/admin/products", formData, { headers: { Authorization: `Bearer ${token}`}})

            return response.data
        },
        onSuccess: () => {
            form.reset()
            setPreviewImage(null)

            navigate("/")
        },
        onError: (error) => {
            toast.error(error.response?.data)
        }
    })

    const onCreateProduct = (createProductFormData: FormDataType) => {
        const formData = new FormData()

        formData.append("title", createProductFormData.title)
        formData.append("price", (createProductFormData.price * 100).toString())
        formData.append("stock", createProductFormData.stock.toString())
        formData.append("category", createProductFormData.category)

        if(createProductFormData.imageFile) {
            formData.append("imageFile", createProductFormData.imageFile)
        }

        createProduct(formData)
    }

    return (
        <div className="p-4">
            <h1 className="text-xl font-semibold">Create Product</h1>

            <div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onCreateProduct)} autoComplete="off" className="space-y-4 mt-4">
                        <FormField 
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Title" {...field}/>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex gap-4">
                            <FormField 
                                control={form.control}
                                name="stock"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Stock</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Stock" {...field}/>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField 
                                control={form.control}
                                name="price"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Price</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Price" {...field}/>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                        </div>
                        <FormField 
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger>
                                            <FormControl>
                                                <SelectValue placeholder="Select a category"/>
                                            </FormControl>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {CATEGORIES.map((c) => (
                                                <SelectItem key={c.value} value={c.value}>
                                                    {c.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField 
                            control={form.control}
                            name="imageFile"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Product Image</FormLabel>
                                    <FormControl>
                                        <Input 
                                            type="file"
                                            accept=".jpg, .jpeg, .png"
                                            onChange={(e) => field.onChange(e.target.files ? e.target.files[0] : null)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {previewImage && (
                            <div className="md:w-1/3 max-md:w-1/2 relative">
                                <div className="rounded-lg overflow-hidden">
                                    <img 
                                        src={previewImage}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute -top-1 -right-5">
                                    <X onClick={() => setPreviewImage(null)} className="cursor-pointer"/>
                                </div>
                            </div>
                        )}

                        <Button disabled={isPending} className="w-20">
                            {isPending ? <Spinner className="text-white size-6"/> : "Create"}
                        </Button>
                    </form>
                </Form>

            </div>
        </div>
    )
}
export default CreateProduct