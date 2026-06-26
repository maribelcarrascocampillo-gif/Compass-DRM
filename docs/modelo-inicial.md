# Modelo inicial propuesto

Partimos del modelo actual de FileMaker, pero simplificado para que sea más mantenible.

## Dos grandes bloques de la aplicación

La aplicación queda dividida en dos áreas principales:

### 1. Administración

Incluye todo lo relacionado con la gestión no clínica:

- clientes;
- facturas;
- líneas de factura;
- servicios y tarifas;
- pagos;
- contabilidad;
- comunicaciones administrativas;
- documentación legal como LOPD.

### 2. Clínica

Incluye todo lo relacionado con la atención terapéutica:

- pacientes;
- especialidades;
- sesiones;
- objetivos generales y específicos;
- actividades;
- informes;
- documentos clínicos;
- seguimiento.

Esta división es importante porque en el futuro permitirá crear permisos distintos. Por ejemplo: una persona puede tener acceso administrativo sin poder ver información clínica sensible.

## Entidades principales

### Cliente

Equivale a `Lista Clientes`.

Campos iniciales:

- id
- clinica_id
- nombre
- apellidos
- empresa
- cif
- email
- telefono
- direccion
- ciudad
- provincia
- codigo_postal
- pais
- notas
- procedencia
- lopd_enviada

### Clínica

Representa una sede o centro.

Campos iniciales:

- id
- nombre
- dirección
- ciudad
- teléfono

Regla:

- Un cliente debe poder estar asociado a una clínica/sede.
- Más adelante esto permitirá filtrar clientes, pacientes, agenda y facturación por clínica.

### Paciente

Unifica las tablas actuales:

- `Paciente Logopedia`
- `Paciente Psicología`
- `Paciente Fisioterapia`
- `Paciente Nutrición`

Campos iniciales:

- id
- cliente_id
- especialidad
- nombre
- apellidos
- fecha_nacimiento
- telefono
- tutor_nombre
- tutor_telefono
- relacion_tutor
- motivo_consulta
- diagnostico
- datos_interes
- fecha_alta
- estado

### Sesión

Unifica:

- `Sesiones Logopedia`
- `Sesiones Psicologia`
- `Sesiones Fisio`
- `Sesiones Nutricion`

Campos iniciales:

- id
- paciente_id
- fecha
- especialidad
- motivo
- diagnostico
- tratamiento_realizado
- observaciones

### Factura

Equivale a `Facturas`.

Campos iniciales:

- id
- cliente_id
- paciente_id
- fecha
- estado_pago
- metodo_pago
- subtotal
- impuestos
- descuento
- total
- fecha_pago
- comentarios_pago

Regla:

- Toda factura pertenece a un cliente.
- Una factura puede estar asociada a un paciente concreto.
- Esto permite filtrar, por ejemplo, las facturas anuales de una hija sin incluir las facturas de otro hijo del mismo cliente.

### Línea de factura

Equivale a `Datos de la factura`.

Campos iniciales:

- id
- factura_id
- servicio_id
- concepto
- cantidad
- precio
- descuento
- importe

### Servicio

Equivale a `Servicios y tarifas`.

Campos iniciales:

- id
- categoria
- servicio
- descripcion
- precio
- imponible
- notas

### Documento

Sustituye los campos actuales tipo `Archivo 1`, `Archivo 2`, etc.

Campos iniciales:

- id
- paciente_id
- cliente_id
- nombre
- tipo
- fecha
- archivo_url
- notas

Tipos iniciales de documento:

- Información sobre el tratamiento de los datos (LOPD)
- Informe del centro
- Informe externo
- Otro documento

Regla de visualización:

- En la ficha de cliente se muestran los documentos LOPD de todos sus pacientes asociados y otros documentos administrativos propios del cliente.
- En la ficha de paciente se muestra solo la LOPD de ese paciente concreto, junto con sus informes del centro, informes externos y otros documentos clínicos.
- Los informes del centro y los informes externos pertenecen exclusivamente al paciente, no a la ficha general del cliente.

## Ventaja del nuevo modelo

En FileMaker tienes varias tablas repetidas por especialidad. En la nueva app proponemos una sola tabla de pacientes y una sola tabla de sesiones, usando el campo `especialidad`.

Esto hace más fácil:

- buscar pacientes;
- generar informes;
- añadir nuevas especialidades;
- crear IA que resuma historiales;
- mantener la aplicación.
