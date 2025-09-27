import { paymentMethods } from "@/lib/data";
import { DataTable } from "@/components/data-table";
import { columns } from "./components/columns";
import { PaymentMethodForm } from "./components/payment-method-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PaymentMethodsPage() {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">Métodos de Pago</CardTitle>
                    <PaymentMethodForm />
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={paymentMethods} searchKey="metodo" searchPlaceholder="Buscar por método..."/>
            </CardContent>
        </Card>
    );
}
