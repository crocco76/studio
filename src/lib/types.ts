export type User = {
  id: string;
  nombre: string;
  correo: string;
  rol: 'Admin' | 'Técnico' | 'Ventas';
};

export type Client = {
  id: string;
  cuit: string;
  razonSocial: string;
  telefono: string;
  nombre: string;
  apellido: string;
  adeudado: number;
};

export type Product = {
  id: string;
  tipoProducto: string;
  modelo: string;
  precio: number;
  fechaIngreso: string;
  estado: 'En Stock' | 'Agotado' | 'Por Pedido';
};

export type Budget = {
    id: string;
    cliente: string;
    costo: number;
    metodoPago: string;
    descuento: number;
    precioInicial: number;
    precioFinal: number;
    estado: 'Aprobado' | 'Pendiente' | 'Rechazado';
};

export type Repair = {
    id: string;
    presupuesto: string;
    cliente: string;
    estadoReparacion: 'En Progreso' | 'Finalizado' | 'Esperando Repuestos' | 'Cancelado';
};

export type Arrangement = {
    id: string;
    arreglo: string;
};

export type PaymentMethod = {
    id: string;
    metodo: string;
};
