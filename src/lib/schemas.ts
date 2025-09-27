import { z } from "zod";

export const userSchema = z.object({
  nombre: z.string().min(3, { message: "El nombre debe tener al menos 3 caracteres." }),
  correo: z.string().email({ message: "Por favor, introduce un correo electrónico válido." }),
  rol: z.enum(["Admin", "Técnico", "Ventas"]),
});

export const clientSchema = z.object({
  nombre: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  apellido: z.string().min(2, { message: "El apellido debe tener al menos 2 caracteres." }),
  cuit: z.string().regex(/^\d{2}-\d{8}-\d{1}$/, { message: "CUIT inválido. Formato esperado: XX-XXXXXXXX-X" }),
  razonSocial: z.string().min(3, { message: "La razón social debe tener al menos 3 caracteres." }),
  telefono: z.string().min(8, { message: "El teléfono debe tener al menos 8 dígitos." }),
  adeudado: z.coerce.number().min(0, { message: "El monto adeudado no puede ser negativo." }),
});

export const productSchema = z.object({
    tipoProducto: z.string().min(3, { message: "El tipo de producto debe tener al menos 3 caracteres." }),
    modelo: z.string().min(2, { message: "El modelo debe tener al menos 2 caracteres." }),
    precio: z.coerce.number().positive({ message: "El precio debe ser un número positivo." }),
    fechaIngreso: z.date({ required_error: "La fecha de ingreso es requerida."}),
    estado: z.enum(["En Stock", "Agotado", "Por Pedido"]),
});

export const budgetSchema = z.object({
  cliente: z.string().min(1, { message: "Debe seleccionar un cliente." }),
  costo: z.coerce.number().positive({ message: "El costo debe ser un número positivo." }),
  metodoPago: z.string().min(1, { message: "Debe seleccionar un método de pago." }),
  descuento: z.coerce.number().min(0).max(100, { message: "El descuento debe estar entre 0 y 100." }),
  estado: z.enum(["Aprobado", "Pendiente", "Rechazado"]),
});

export const repairSchema = z.object({
    presupuesto: z.string().min(1, { message: "Debe seleccionar un presupuesto." }),
    cliente: z.string().min(1, { message: "Debe seleccionar un cliente." }),
    estadoReparacion: z.enum(["En Progreso", "Finalizado", "Esperando Repuestos", "Cancelado"]),
});

export const arrangementSchema = z.object({
    arreglo: z.string().min(5, { message: "La descripción del arreglo debe tener al menos 5 caracteres." }),
});

export const paymentMethodSchema = z.object({
    metodo: z.string().min(3, { message: "El método de pago debe tener al menos 3 caracteres." }),
});
