import { arrangements } from "@/lib/data";
import { DataTable } from "@/components/data-table";
import { columns } from "./components/columns";
import { ArrangementForm } from "./components/arrangement-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ArrangementsPage() {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">Arreglos</CardTitle>
                    <ArrangementForm />
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={arrangements} searchKey="arreglo" searchPlaceholder="Buscar por descripción..."/>
            </CardContent>
        </Card>
    );
}
