import { budgets } from "@/lib/data";
import { DataTable } from "@/components/data-table";
import { columns } from "./components/columns";
import { BudgetForm } from "./components/budget-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BudgetsPage() {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">Presupuestos</CardTitle>
                    <BudgetForm />
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={budgets} searchKey="cliente" searchPlaceholder="Buscar por cliente..."/>
            </CardContent>
        </Card>
    );
}
