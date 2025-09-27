import { clients } from "@/lib/data";
import { DataTable } from "@/components/data-table";
import { columns } from "./components/columns";
import { ClientForm } from "./components/client-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClientsPage() {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">Clientes</CardTitle>
                    <ClientForm />
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={clients} searchKey="razonSocial" searchPlaceholder="Buscar por razón social..."/>
            </CardContent>
        </Card>
    );
}
