# Estebanquito - Plataforma de Banca en Línea

Una aplicación web de banca desarrollada con React y conceptos básicos de JavaScript, HTML y CSS.

## Descripción del Proyecto

Estebanquito es una plataforma bancaria que permite a los usuarios gestionar sus cuentas, realizar transacciones, solicitar préstamos y ver reportes financieros de manera intuitiva y accesible.

## Funcionalidades Implementadas

### 1. Registro y Autenticación
- Registro de nuevos usuarios con email y contraseña
- Inicio de sesión con validación de credenciales
- Cierre de sesión seguro
- Almacenamiento local de datos (localStorage)

### 2. Gestión de Cuentas
- Visualización del saldo actual
- Información detallada del perfil de usuario
- Número de cuenta (basado en número de teléfono)
- Tipos de cuenta: Ahorros o Corriente

### 3. Sistema de Transacciones
- **Depósitos**: Agregar dinero a la cuenta
- **Retiros**: Retirar dinero (con validación de saldo)
- **Transferencias**: Enviar dinero a otras cuentas
- Historial completo de transacciones
- Registro automático de todas las operaciones

### 4. Solicitud de Préstamos
- Solicitar préstamos con monto y plazo personalizado
- Aprobación automática e inmediata
- Depósito directo del préstamo en la cuenta
- Vista de deudas pendientes
- Cálculo de cuotas mensuales

### 5. Reportes Financieros (Punto Extra)
- **Ingresos Totales**: Histórico de depósitos
- **Egresos Totales**: Histórico de retiros y transferencias
- **Deudas Pendientes**: Saldo de préstamos activos
- **Balance Neto**: Diferencia entre ingresos y egresos
- Tablas detalladas de cada categoría

## Tecnologías Utilizadas

- **React 19**: Framework principal
- **Vite**: Herramienta de desarrollo
- **CSS3**: Estilos modernos y responsivos
- **localStorage**: Persistencia de datos en el navegador

## Instalación y Uso

### Prerrequisitos
- Node.js instalado (versión 20.19+ o 22.12+ recomendada)
- npm o yarn

### Pasos para ejecutar

1. **Instalar dependencias**
```bash
npm install
```

2. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

3. **Abrir en el navegador**
- La aplicación estará disponible en `http://localhost:5173`

## Estructura del Proyecto

```
src/
├── components/
│   ├── Login.jsx          # Componente de inicio de sesión
│   ├── Register.jsx       # Componente de registro
│   ├── Dashboard.jsx      # Panel principal
│   ├── CuentaInfo.jsx     # Información de cuenta
│   ├── Transacciones.jsx  # Sistema de transacciones
│   ├── Prestamos.jsx      # Gestión de préstamos
│   └── Reportes.jsx       # Reportes financieros
├── App.jsx                # Componente principal
├── App.css                # Estilos principales
└── main.jsx               # Punto de entrada
```

## Características de la UI

- **Diseño Moderno**: Gradientes y tarjetas con sombras
- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Intuitivo**: Navegación clara con iconos
- **Feedback Visual**: Mensajes de éxito y error
- **Colores**: Paleta profesional (púrpura, azul)

## Modelos de Datos

### Usuario
```javascript
{
  id: number,
  nombre: string,
  email: string,
  contraseña: string,
  numeroCuenta: string,
  tipo: 'ahorros' | 'corriente',
  saldo: number
}
```

### Transacción
```javascript
{
  id: number,
  cuenta_id: number,
  tipo: 'deposito' | 'retiro' | 'transferencia',
  monto: number,
  fecha: string,
  cuentaDestino: string (opcional)
}
```

### Préstamo
```javascript
{
  id: number,
  usuario_id: number,
  monto: number,
  plazo: number,
  estado: 'aprobado',
  fecha_solicitud: string,
  saldoPendiente: number
}
```

## Conceptos de React Utilizados

- **useState**: Manejo de estado local
- **Props**: Paso de datos entre componentes
- **Componentes Funcionales**: Estructura modular
- **Eventos**: onClick, onChange, onSubmit
- **Renderizado Condicional**: Mostrar/ocultar elementos
- **Listas y Keys**: Renderizado de arrays
- **localStorage**: Persistencia de datos

## Autor

Proyecto desarrollado como parte del curso de desarrollo web - React básico

## Notas

- No requiere backend (usa localStorage)
- No implementa JWT (autenticación básica)
- Los datos se guardan solo en el navegador
- Para reiniciar la app, limpiar localStorage del navegador
