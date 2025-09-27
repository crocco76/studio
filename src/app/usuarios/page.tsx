import { users } from "@/lib/data";
import { DataTable } from "@/components/data-table";
import { columns } from "./components/columns";
import { UserForm } from "./components/user-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UsersPage() {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">Usuarios</CardTitle>
                    <UserForm />
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={users} searchKey="nombre" searchPlaceholder="Buscar por nombre..."/>
            </CardContent>
        </Card>
    );
}
