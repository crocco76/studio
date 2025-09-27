import { products } from "@/lib/data";
import { DataTable } from "@/components/data-table";
import { columns } from "./components/columns";
import { ProductForm } from "./components/product-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProductsPage() {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">Productos</CardTitle>
                    <ProductForm />
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={products} searchKey="modelo" searchPlaceholder="Buscar por modelo..."/>
            </CardContent>
        </Card>
    );
}
