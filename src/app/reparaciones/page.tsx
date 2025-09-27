import { repairs } from "@/lib/data";
import { DataTable } from "@/components/data-table";
import { columns } from "./components/columns";
import { RepairForm } from "./components/repair-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RepairsPage() {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">Reparaciones</CardTitle>
                    <RepairForm />
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={repairs} searchKey="cliente" searchPlaceholder="Buscar por cliente..."/>
            </CardContent>
        </Card>
    );
}
