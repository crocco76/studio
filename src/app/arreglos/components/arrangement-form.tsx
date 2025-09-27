"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { arrangementSchema } from "@/lib/schemas";

export function ArrangementForm() {
  const form = useForm<z.infer<typeof arrangementSchema>>({
    resolver: zodResolver(arrangementSchema),
    defaultValues: {
      arreglo: "",
    },
  });

  function onSubmit(values: z.infer<typeof arrangementSchema>) {
    console.log(values);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Nuevo Arreglo
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Crear Nuevo Arreglo</DialogTitle>
          <DialogDescription>
            Añada un nuevo tipo de arreglo a la base de conocimiento.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="arreglo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción del Arreglo</FormLabel>
                  <FormControl>
                    <Input placeholder="Reinstalación de Sistema Operativo" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <Button type="submit">Guardar Arreglo</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
