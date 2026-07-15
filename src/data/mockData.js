// =============================================
// DATOS SIMULADOS - CRM Marketing
// =============================================

export const usuariosActuales = [
  {
    id: 1,
    nombre: 'Ana García',
    correo: 'ana.garcia@empresa.com',
    contrasena: 'Admin@2026',
    rol: 'Administrador',
    estado: 'Activo',
    ultimoAcceso: '2026-06-16',
    avatar: 'AG',
  },
  {
    id: 2,
    nombre: 'Carlos Mendoza',
    correo: 'carlos.mendoza@empresa.com',
    contrasena: 'Venta$123',
    rol: 'Vendedor',
    estado: 'Activo',
    ultimoAcceso: '2026-06-15',
    avatar: 'CM',
  },
  {
    id: 3,
    nombre: 'Laura Ríos',
    correo: 'laura.rios@empresa.com',
    contrasena: 'Mkt#2026!',
    rol: 'Marketing',
    estado: 'Inactivo',
    ultimoAcceso: '2026-06-10',
    avatar: 'LR',
  },
  {
    id: 4,
    nombre: 'Pedro Salas',
    correo: 'pedro.salas@empresa.com',
    contrasena: 'Sup0rte$',
    rol: 'Soporte',
    estado: 'Activo',
    ultimoAcceso: '2026-06-16',
    avatar: 'PS',
  },
  {
    id: 5,
    nombre: 'María Torres',
    correo: 'maria.torres@empresa.com',
    contrasena: 'Tor@res26',
    rol: 'Vendedor',
    estado: 'Activo',
    ultimoAcceso: '2026-06-14',
    avatar: 'MT',
  },
];

export const estadisticasDashboard = {
  totalClientes: 1248,
  campanasActivas: 14,
  casosAbiertos: 37,
  ventasMes: 284500,
  crecimientoClientes: 8.2,
  crecimientoCampanas: -2.1,
  crecimientoCasos: 12.5,
  crecimientoVentas: 15.3,
};

export const actividadReciente = [
  {
    id: 1,
    tipo: 'cliente',
    descripcion: 'Nuevo cliente registrado: Empresa ABC S.A.',
    hora: 'Hace 10 min',
    icono: '👤',
  },
  {
    id: 2,
    tipo: 'campana',
    descripcion: 'Campaña "Verano 2026" lanzada exitosamente',
    hora: 'Hace 45 min',
    icono: '📣',
  },
  {
    id: 3,
    tipo: 'caso',
    descripcion: 'Caso #1042 resuelto por Carlos Mendoza',
    hora: 'Hace 1 hora',
    icono: '✅',
  },
  {
    id: 4,
    tipo: 'venta',
    descripcion: 'Promoción aplicada a cliente ID #328',
    hora: 'Hace 2 horas',
    icono: '🎯',
  },
  {
    id: 5,
    tipo: 'usuario',
    descripcion: 'Usuario Laura Ríos desactivado por administrador',
    hora: 'Hace 3 horas',
    icono: '🔒',
  },
];

export const rolesDisponibles = [
  { valor: 'administrador', etiqueta: 'Administrador' },
  { valor: 'vendedor', etiqueta: 'Vendedor' },
  { valor: 'marketing', etiqueta: 'Marketing' },
  { valor: 'soporte', etiqueta: 'Soporte' },
];

export const productosActuales = [
  {
    id: 1,
    nombre: 'Plan Básico CRM',
    codigo: 'PRD-001',
    categoria: 'Software',
    precio: 29.99,
    stock: 999,
    estado: 'Activo',
  },
  {
    id: 2,
    nombre: 'Plan Profesional CRM',
    codigo: 'PRD-002',
    categoria: 'Software',
    precio: 79.99,
    stock: 999,
    estado: 'Activo',
  },
  {
    id: 3,
    nombre: 'Plan Empresarial CRM',
    codigo: 'PRD-003',
    categoria: 'Software',
    precio: 199.99,
    stock: 999,
    estado: 'Activo',
  },
  {
    id: 4,
    nombre: 'Consultoría Premium',
    codigo: 'SRV-001',
    categoria: 'Servicio',
    precio: 350.0,
    stock: 10,
    estado: 'Activo',
  },
  {
    id: 5,
    nombre: 'Capacitación Online',
    codigo: 'SRV-002',
    categoria: 'Servicio',
    precio: 120.0,
    stock: 50,
    estado: 'Inactivo',
  },
  {
    id: 6,
    nombre: 'Soporte Técnico 24/7',
    codigo: 'SRV-003',
    categoria: 'Soporte',
    precio: 45.0,
    stock: 999,
    estado: 'Activo',
  },
];

export const categoriasDisponibles = [
  { valor: 'software', etiqueta: 'Software' },
  { valor: 'servicio', etiqueta: 'Servicio' },
  { valor: 'soporte', etiqueta: 'Soporte' },
  { valor: 'hardware', etiqueta: 'Hardware' },
];

export const usuarioSesion = {
  nombre: 'Ana García',
  correo: 'ana.garcia@empresa.com',
  rol: 'Administrador',
  avatar: 'AG',
};
