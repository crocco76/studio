import { User, Client, Product, Budget, Repair, Arrangement, PaymentMethod } from "./types";

export const users: User[] = [
  { id: 'USR001', nombre: 'Admin User', correo: 'admin@gestionpro.com', rol: 'Admin' },
  { id: 'USR002', nombre: 'Juan Pérez', correo: 'juan.perez@example.com', rol: 'Técnico' },
  { id: 'USR003', nombre: 'Ana Gómez', correo: 'ana.gomez@example.com', rol: 'Ventas' },
];

export const clients: Client[] = [
  { id: 'CLI001', cuit: '30-12345678-9', razonSocial: 'Tech Solutions SRL', telefono: '11-5555-1234', nombre: 'Carlos', apellido: 'Santana', adeudado: 15000, },
  { id: 'CLI002', cuit: '27-87654321-5', razonSocial: 'PC Fix Inc.', telefono: '11-5555-5678', nombre: 'Lucía', apellido: 'Méndez', adeudado: 0, },
  { id: 'CLI003', cuit: '20-11223344-7', razonSocial: 'Global Hardware', telefono: '11-5555-8765', nombre: 'Pedro', apellido: 'Pascal', adeudado: 5500, },
];

export const products: Product[] = [
  { id: 'PROD001', tipoProducto: 'Notebook', modelo: 'Dell XPS 15', precio: 250000, fechaIngreso: '2023-10-01', estado: 'En Stock' },
  { id: 'PROD002', tipoProducto: 'Motherboard', modelo: 'ASUS ROG Strix Z790-E', precio: 85000, fechaIngreso: '2023-10-05', estado: 'En Stock' },
  { id: 'PROD003', tipoProducto: 'GPU', modelo: 'NVIDIA RTX 4080', precio: 450000, fechaIngreso: '2023-09-20', estado: 'Agotado' },
];

export const budgets: Budget[] = [
    { id: 'PRE001', cliente: 'Tech Solutions SRL', costo: 12000, metodoPago: 'Transferencia', descuento: 10, precioInicial: 13200, precioFinal: 12000, estado: 'Aprobado' },
    { id: 'PRE002', cliente: 'PC Fix Inc.', costo: 8000, metodoPago: 'Efectivo', descuento: 0, precioInicial: 8000, precioFinal: 8000, estado: 'Pendiente' },
    { id: 'PRE003', cliente: 'Global Hardware', costo: 25000, metodoPago: 'Tarjeta de Crédito', descuento: 5, precioInicial: 26250, precioFinal: 25000, estado: 'Rechazado' },
];

export const repairs: Repair[] = [
    { id: 'REP001', presupuesto: 'PRE001', cliente: 'Tech Solutions SRL', estadoReparacion: 'En Progreso' },
    { id: 'REP002', presupuesto: 'PRE002', cliente: 'PC Fix Inc.', estadoReparacion: 'Finalizado' },
    { id: 'REP003', presupuesto: 'PRE003', cliente: 'Global Hardware', estadoReparacion: 'Esperando Repuestos' },
];

export const arrangements: Arrangement[] = [
    { id: 'ARR001', arreglo: 'Reinstalación de Sistema Operativo' },
    { id: 'ARR002', arreglo: 'Cambio de pasta térmica' },
    { id: 'ARR003', arreglo: 'Limpieza de componentes internos' },
    { id: 'ARR004', arreglo: 'Reemplazo de pantalla de notebook' },
];

export const paymentMethods: PaymentMethod[] = [
    { id: 'PAY001', metodo: 'Efectivo' },
    { id: 'PAY002', metodo: 'Tarjeta de Débito' },
    { id: 'PAY003', metodo: 'Tarjeta de Crédito' },
    { id: 'PAY004', metodo: 'Transferencia Bancaria' },
    { id: 'PAY005', metodo: 'Mercado Pago' },
];
