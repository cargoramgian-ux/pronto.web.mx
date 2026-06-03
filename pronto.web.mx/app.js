// ==========================================================================
// PRONTO CENTRO DE MANDO - APPLICATION LOGIC
// ==========================================================================

// --- CASE DATABASE ---
const casesData = {
  'D-0089': {
    id: 'D-0089',
    type: 'Disputa',
    category: 'Eléctrico',
    status: 'En revisión',
    priority: 'Crítica',
    sla: 'Vencido',
    amount: '$3,200',
    held: '$3,200',
    commission: '$480',
    client: { name: 'María García', id: 'user_9823', disputes: '1 total', services: '8 completados' },
    provider: { name: 'EléctricistaRP', score: '2.1 / 5', complaints: '4 en 7 días', status: 'En revisión' },
    checklist: { chat: true, evClient: true, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Resolver hoy: proveedor no entregó evidencia y el SLA ya venció',
      desc: 'Revisa la evidencia del cliente, confirma el dinero retenido y decide un reembolso parcial o total. No liberes el payout sin evidencia de cierre.'
    },
    evidence: [
      { type: 'ok', label: 'Foto 1', desc: 'Antes · cliente', title: 'Foto 1 · Antes del trabajo', meta: 'Subida por cliente · hace 2 días' },
      { type: 'ok', label: 'Foto 2', desc: 'Tablero · cliente', title: 'Foto 2 · Tablero eléctrico', meta: 'Subida por cliente · hace 2 días' },
      { type: 'warn', label: 'Error 503', desc: 'proveedor', title: 'Error 503 · Fallo de carga', meta: 'Firebase Storage falló · hace 20h' },
      { type: 'miss', label: 'Falta foto', desc: 'cierre', title: 'Evidencia faltante', meta: 'Foto de cierre requerida' },
      { type: 'miss', label: 'Falta foto', desc: 'terminado', title: 'Evidencia faltante', meta: 'Foto de terminado requerida' }
    ],
    chat: [
      { sender: 'system', text: 'Disputa creada automáticamente. Solicitud #SRV-4421 marcada como disputed. Pago $3,200 retenido en custodia. SLA: 48h.', meta: 'Sistema · hace 2 días' },
      { sender: 'client', name: 'María García', text: 'Hola, el electricista vino pero dejó el trabajo a medias. Instaló solo 2 de los 4 contactos y se fue sin avisar. No quiero pagar el total.', meta: 'Cliente · hace 2 días' },
      { sender: 'note', text: 'Cliente adjuntó 2 fotos mostrando contactos sin instalar. Proveedor aún no ha respondido ni subido evidencia de cierre.', meta: 'Nota interna · hace 2 días' },
      { sender: 'system', text: 'Se notificó a EléctricistaRP para que suba evidencia del trabajo realizado. Tiempo límite: 24h. Storage falló al procesar fotos (error 503).', meta: 'Sistema · hace 1 día' },
      { sender: 'provider', name: 'EléctricistaRP', text: 'Sí fui, pero el cliente me pidió que me fuera. Intenté subir fotos pero la app no me dejó.', meta: 'Proveedor · hace 20h' },
      { sender: 'client', name: 'María García', text: 'Eso no es cierto. Él se fue solo, yo estaba en casa todo el día. Por favor necesito que alguien me ayude, llevo 2 días esperando.', meta: 'Cliente · hace 6h' }
    ],
    drafts: [
      "Hola María, gracias por tu paciencia. Entendemos tu situación y queremos resolverla lo antes posible.\n\nHemos revisado el caso y notificado al proveedor para que presente evidencia del trabajo realizado en las próximas horas. Mientras tanto, el pago sigue retenido y protegido.\n\nTe mantendremos informada del avance. Nuestro objetivo es cerrar esto hoy.",
      "María, hemos recibido tu reporte y lo tomamos muy en serio. El pago de $3,200 permanece retenido hasta que resolvamos la situación.\n\nSolicitamos al proveedor evidencia fotográfica. Si en las próximas 12 horas no la recibimos, iniciaremos el proceso de reembolso parcial a tu favor.",
      "Hola María, lamentamos los inconvenientes. Hemos escalado tu caso a prioridad crítica.\n\nBasándose en la evidencia que nos enviaste, estamos evaluando un reembolso parcial por el trabajo no completado. Te confirmamos el monto en las próximas 2 horas."
    ],
    historyLog: [
      { time: 'Hace 2 días', desc: 'Servicio #SRV-4421 creado y agendado.', type: 'normal' },
      { time: 'Hace 2 días', desc: 'Proveedor EléctricistaRP inicia el servicio a domicilio.', type: 'normal' },
      { time: 'Hace 2 días', desc: 'Disputa abierta por cliente. Payout de $3,200 retenido en custodia de PRONTO.', type: 'warning' },
      { time: 'Hace 1 día', desc: 'SLA vencido. Proveedor no entregó evidencias dentro de las 24 horas reglamentarias.', type: 'warning' },
      { time: 'Hace 20 horas', desc: 'Proveedor reporta fallo técnico Firebase 503 al subir evidencia.', type: 'warning' },
      { time: 'Hace 6 horas', desc: 'Cliente reitera abandono de obra y solicita resolución urgente.', type: 'active' }
    ]
  },
  'TKT-0312': {
    id: 'TKT-0312',
    type: 'Payout Fallido',
    category: 'Finanzas',
    status: 'Nuevo',
    priority: 'Crítica',
    sla: 'Vencido',
    amount: '$2,850',
    held: '$2,850',
    commission: '—',
    client: { name: 'Sistema Automático', id: 'system_core', disputes: '0 total', services: 'N/A' },
    provider: { name: 'PlomeroEfraín', score: '4.6 / 5', complaints: '0 en 7 días', status: 'Verificado' },
    checklist: { chat: false, evClient: false, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Actualizar cuenta bancaria del proveedor y reintentar SPEI',
      desc: 'El banco BBVA rechazó la transferencia. Contacta al proveedor para solicitar una CLABE válida de 18 dígitos.'
    },
    evidence: [
      { type: 'miss', label: 'Error SPEI', desc: 'código 34', title: 'Error 34 de SPEI · CLABE inválida', meta: 'Banco de México SPEI · hace 3 días' }
    ],
    chat: [
      { sender: 'system', text: 'Error en procesamiento de Payout. Monto: $2,850. Proveedor: PlomeroEfraín (ID #P-1042). Razón: CLABE bancaria inválida o inexistente (código 34).', meta: 'Sistema · hace 3 días' },
      { sender: 'note', text: 'CLABE registrada en onboarding: 012180009823471029. Banco receptor reportado: BBVA Bancomer.', meta: 'Nota interna · hace 3 días' },
      { sender: 'provider', name: 'PlomeroEfraín', text: 'Hola, no me ha llegado mi transferencia del lunes. Me urge para pagar la renta de mi local. Por favor ayúdenme.', meta: 'Proveedor · hace 1 día' }
    ],
    drafts: [
      "Estimado Efraín, lamentamos el inconveniente. Tu pago fue rechazado por el banco debido a un problema con la CLABE interbancaria.\n\n¿Podrías proporcionarnos una cuenta bancaria o CLABE válida para actualizar tu perfil y reemitir la transferencia de inmediato?",
      "Hola Efraín, detectamos que la CLABE registrada (terminada en 1029) presenta un error de formato. Por favor envíanos tu CLABE de 18 dígitos y tu banco correspondiente para poder liberar tus $2,850 MXN."
    ],
    historyLog: [
      { time: 'Hace 3 días', desc: 'Servicio #SRV-3910 completado con éxito.', type: 'normal' },
      { time: 'Hace 3. días', desc: 'PRONTO emite pago de $2,850 vía SPEI (BBVA Bancomer).', type: 'normal' },
      { time: 'Hace 3 días', desc: 'Banco de México SPEI rechaza la transferencia. Código de error 34 (CLABE inválida).', type: 'warning' },
      { time: 'Hace 1 día', desc: 'Proveedor solicita ayuda de soporte debido a falta de payout.', type: 'active' }
    ]
  },
  'D-0091': {
    id: 'D-0091',
    type: 'Disputa',
    category: 'Plomería',
    status: 'Esp. proveedor',
    priority: 'Alta',
    sla: 'En tiempo',
    amount: '$1,500',
    held: '$1,500',
    commission: '$225',
    client: { name: 'Roberto Pérez', id: 'user_7041', disputes: '0 total', services: '12 completados' },
    provider: { name: 'Plomero247', score: '4.8 / 5', complaints: '0 en 7 días', status: 'Activo' },
    checklist: { chat: true, evClient: true, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Iniciar reembolso total: proveedor acepta que no pudo llegar',
      desc: 'El proveedor Plomero247 confirma un contratiempo y aprueba la cancelación del servicio. Procede con el reembolso total de $1,500.'
    },
    evidence: [
      { type: 'ok', label: 'Tubería rota', desc: 'cliente', title: 'Tubería rota en cocina', meta: 'Subida por cliente · hace 18h' }
    ],
    chat: [
      { sender: 'system', text: 'Disputa abierta por cliente. Razón del reporte: Proveedor no asistió al servicio contratado. Monto: $1,500 retenidos.', meta: 'Sistema · hace 18h' },
      { sender: 'client', name: 'Roberto Pérez', text: 'Solicito el reembolso total de mi dinero. El plomero marcó en la aplicación que ya venía en camino, pero pasaron 3 horas y nunca llegó ni contestó mis llamadas.', meta: 'Cliente · hace 18h' },
      { sender: 'provider', name: 'Plomero247', text: 'Mil disculpas al señor Roberto. Tuve un contratiempo familiar muy grave de salud y tuve que ir al hospital, se me apagó el teléfono. Acepto la cancelación completa del servicio y el reembolso.', meta: 'Proveedor · hace 12h' }
    ],
    drafts: [
      "Hola Roberto, gracias por escribirnos. Lamentamos mucho la falta de asistencia. Dado que el proveedor Plomero247 ha aceptado la cancelación, procederemos de inmediato a realizar el reembolso total de tus $1,500 MXN a tu tarjeta.",
      "Estimado Roberto, tu reembolso de $1,500 ha sido autorizad. El monto se reflejará en tu cuenta en un plazo de 1 a 3 días hábiles dependiendo de tu banco."
    ],
    historyLog: [
      { time: 'Hace 18 horas', desc: 'Servicio #SRV-4819 creado con proveedor Plomero247.', type: 'normal' },
      { time: 'Hace 18 horas', desc: 'Cliente Roberto Pérez reporta inasistencia y reclama reembolso de $1,500.', type: 'warning' },
      { time: 'Hace 12 horas', desc: 'Proveedor Plomero247 acepta inasistencia y aprueba reembolso total.', type: 'success' },
      { time: 'Hace 6 horas', desc: 'Asistente IA recomienda reembolso total inmediato.', type: 'active' }
    ]
  },
  'TKT-0309': {
    id: 'TKT-0309',
    type: 'Queja',
    category: 'Eléctrico',
    status: 'Nuevo',
    priority: 'Alta',
    sla: 'En tiempo',
    amount: '$1,400',
    held: '—',
    commission: '—',
    client: { name: 'Lucía Fernández', id: 'user_5512', disputes: '2 total', services: '4 completados' },
    provider: { name: 'EléctricistaRP', score: '2.1 / 5', complaints: '4 en 7 días', status: 'En revisión' },
    checklist: { chat: true, evClient: false, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Comparar cotización original en app vs cobro final',
      desc: 'El cliente reporta que la cotización aceptada era de $800, pero el proveedor exigió $1,400 al terminar bajo amenaza de quitar el cableado.'
    },
    evidence: [
      { type: 'miss', label: 'Falta ticket', desc: 'cobro', title: 'Ticket de cobro final', meta: 'Requerido para comprobar sobrecosto' }
    ],
    chat: [
      { sender: 'system', text: 'Queja por cobro excesivo o indebido. Solicitud #SRV-4389 completada. Monto cobrado en efectivo: $1,400.', meta: 'Sistema · hace 1 día' },
      { sender: 'client', name: 'Lucía Fernández', text: 'El señor me cobró casi el doble de lo que decía la aplicación. Me dijo que si no le pagaba los $1,400 me iba a desinstalar los sockets nuevos que puso. Es un abuso.', meta: 'Cliente · hace 1 día' }
    ],
    drafts: [
      "Hola Lucía, lamentamos profundamente esta desagradable experiencia. En PRONTO prohibimos cobros adicionales sin cotización previa en la app. Estamos analizando tu caso y tomaremos medidas severas con el proveedor.",
      "Estimada Lucía, hemos iniciado una investigación interna sobre el cobro excedente de $600. El proveedor EléctricistaRP ha sido suspendido de la plataforma temporalmente."
    ],
    historyLog: [
      { time: 'Hace 1 día', desc: 'Servicio #SRV-4389 completado.', type: 'normal' },
      { time: 'Hace 1 día', desc: 'Cliente Lucía Fernández reporta sobrecosto y cobro indebido fuera de app.', type: 'warning' },
      { time: 'Hace 20 horas', desc: 'Proveedor EléctricistaRP niega sobrecosto pero se niega a enviar nota de cobro.', type: 'warning' },
      { time: 'Hace 12 horas', desc: 'Asistente IA recomienda auditar cotización de app vs cobro final.', type: 'active' }
    ]
  },
  'TKT-0301': {
    id: 'TKT-0301',
    type: 'Bug App',
    category: 'Plataforma',
    status: 'En revisión',
    priority: 'Media',
    sla: 'En tiempo',
    amount: '—',
    held: '—',
    commission: '—',
    client: { name: 'Pedro Ortiz', id: 'user_3892', disputes: '0 total', services: '2 completados' },
    provider: { name: 'N/A', score: 'N/A', complaints: '0', status: 'N/A' },
    checklist: { chat: true, evClient: false, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Escalar a equipo de ingeniería con logs de Stripe',
      desc: 'El usuario reporta congelamiento en pasarela de pagos con Android 14. Validar si el PaymentIntent fue capturado en Stripe.'
    },
    evidence: [
      { type: 'warn', label: 'Logs', desc: 'Android', title: 'Logs de crash reportados por Firebase', meta: 'Crashlytics · hace 8h' }
    ],
    chat: [
      { sender: 'system', text: 'Bug de Checkout reportado. Versión de App: 2.4.1. SO: Android 14. Modelo: Samsung Galaxy S23.', meta: 'Sistema · hace 8h' },
      { sender: 'client', name: 'Pedro Ortiz', text: 'Hola, estaba intentando pagar el servicio de plomería y al ingresar mi tarjeta y darle pagar la pantalla se quedó en blanco. Cerré la app, pero no sé si se cobró o no.', meta: 'Cliente · hace 8h' },
      { sender: 'note', text: 'Revisando Stripe logs para user_3892. No hay intenciones de pago exitosas ni fallidas en las últimas 12 horas. Parece un fallo de red o renderizado local.', meta: 'Nota interna · hace 5h' }
    ],
    drafts: [
      "Hola Pedro, gracias por reportarlo. Hemos revisado nuestro sistema y te confirmamos que no se realizó ningún cargo a tu tarjeta de crédito/débito.\n\nPuedes volver a intentar el pago de manera segura. Ya escalamos el bug visual a nuestro equipo técnico.",
      "Pedro, confirmamos que el cobro no se procesó. Para tu tranquilidad, la solicitud sigue pendiente de pago sin cargos duplicados."
    ],
    historyLog: [
      { time: 'Hace 8 horas', desc: 'Fallo reportado durante proceso de Checkout en pasarela de Stripe.', type: 'warning' },
      { time: 'Hace 8 horas', desc: 'Ticket técnico creado automáticamente. SLA técnico: 24 horas.', type: 'normal' },
      { time: 'Hace 5 horas', desc: 'Soporte de primer nivel consulta logs Stripe de Pedro Ortiz (no hay transacciones).', type: 'normal' }
    ]
  },
  'TKT-0298': {
    id: 'TKT-0298',
    type: 'Disputa',
    category: 'Plomería',
    status: 'Esp. proveedor',
    priority: 'Media',
    sla: 'Vencido',
    amount: '$890',
    held: '$890',
    commission: '$133',
    client: { name: 'Ana Beltrán', id: 'user_2812', disputes: '0 total', services: '24 completados' },
    provider: { name: 'Plomero247', score: '4.8 / 5', complaints: '0 en 7 días', status: 'Activo' },
    checklist: { chat: true, evClient: true, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Cerrar disputa a favor del cliente por falta de evidencia',
      desc: 'El plazo de 4 días para que el proveedor presente evidencia del trabajo venció. Aplica el reembolso total al cliente.'
    },
    evidence: [
      { type: 'ok', label: 'Fuga lavabo', desc: 'cliente', title: 'Fuga persistente en lavabo', meta: 'Subida por cliente · hace 4 días' },
      { type: 'miss', label: 'Falta foto', desc: 'proveedor', title: 'Sin fotos de cierre del proveedor', meta: 'Plazo expirado' }
    ],
    chat: [
      { sender: 'system', text: 'Disputa creada automáticamente. Solicitud #SRV-4310. Monto retenido: $890. SLA de respuesta del proveedor vencido (96h).', meta: 'Sistema · hace 4 días' },
      { sender: 'client', name: 'Ana Beltrán', text: 'El plomero vino a cambiar la llave del lavabo pero sigue goteando igual. Le mandé mensajes y me dijo que regresaría al día siguiente pero nunca volvió.', meta: 'Cliente · hace 4 días' },
      { sender: 'note', text: 'El proveedor Plomero247 fue notificado en múltiples ocasiones por sistema y correo para subir evidencia de la reparación terminada. No hubo respuesta.', meta: 'Nota interna · hace 1 día' }
    ],
    drafts: [
      "Hola Ana, lamentamos mucho el inconveniente con el servicio. Debido a que el proveedor no presentó evidencia de la reparación ni respondió a los llamados en el tiempo establecido, hemos cerrado la disputa a tu favor.\n\nHemos ordenado el reembolso total de los $890 MXN a tu método de pago original.",
      "Estimada Ana, te confirmamos que se ha procesado el reembolso íntegro de tu servicio por $890 MXN. Recibirás el correo de confirmación de Stripe en unos momentos."
    ],
    historyLog: [
      { time: 'Hace 4 días', desc: 'Servicio #SRV-4310 iniciado y reportado como concluido.', type: 'normal' },
      { time: 'Hace 4 días', desc: 'Cliente Ana Beltrán abre disputa por goteo persistente. Retención de $890.', type: 'warning' },
      { time: 'Hace 1 día', desc: 'Límite de 96 horas expira. Proveedor Plomero247 no entrega evidencia de cierre.', type: 'warning' },
      { time: 'Hace 12 horas', desc: 'Asistente IA aconseja dictaminar reembolso a favor del cliente.', type: 'active' }
    ]
  },
  'D-0084': {
    id: 'D-0084',
    type: 'Disputa',
    category: 'Limpieza',
    status: 'Resuelto',
    priority: 'Media',
    sla: 'Cumplido',
    amount: '$1,200',
    held: '$0',
    commission: '$180',
    client: { name: 'Sandra López', id: 'user_4562', disputes: '2 total', services: '24 completados' },
    provider: { name: 'LimpiezaExpress', score: '4.9 / 5', complaints: '0 en 7 días', status: 'Activo' },
    checklist: { chat: true, evClient: true, evProvider: true, finalMsg: true },
    recommendation: {
      action: 'Caso cerrado: Reembolso parcial del 50% aplicado con éxito',
      desc: 'Disputa concluida por mutuo acuerdo. Se reembolsaron $600 al cliente y se liberaron $600 al proveedor.'
    },
    resolutionLog: {
      decision: 'Reembolso parcial del 50%',
      clientMessage: 'Estimada Sandra, te confirmamos que de mutuo acuerdo con LimpiezaExpress, hemos procedido a aplicar un reembolso parcial del 50% ($600 MXN) a tu favor por los daños en la alfombra. El remanente de $600 MXN ha sido liberado al proveedor. Agradecemos tu paciencia durante el proceso.',
      auditNote: 'Resolución de disputa D-0084 concluida con éxito. Conciliación amigable: se reembolsaron $600 al cliente y se liberaron $600 al proveedor tras consentimiento de ambas partes en chat.',
      resolvedAt: 'Hace 7 días',
      agentId: '#AG-88'
    },
    evidence: [
      { type: 'ok', label: 'Evidencia 1', desc: 'Sandra López', title: 'Mancha en alfombra', meta: 'Subida por cliente · hace 8 días' },
      { type: 'ok', label: 'Evidencia 2', desc: 'LimpiezaExpress', title: 'Alfombra terminada', meta: 'Subida por proveedor · hace 7 días' }
    ],
    chat: [
      { sender: 'system', text: 'Disputa creada automáticamente. Servicio #SRV-3310 reportado por cliente. Payout de $1,200 retenido.', meta: 'Sistema · hace 8 días' },
      { sender: 'client', name: 'Sandra López', text: 'El servicio de limpieza estuvo bien, pero derramaron un producto químico en la alfombra y quedó una mancha. El costo de limpieza de la alfombra es de $600.', meta: 'Cliente · hace 8 días' },
      { sender: 'provider', name: 'LimpiezaExpress', text: 'Hola, lamentamos mucho el accidente. El empleado admite que se le cayó un poco de limpiador. Estamos de acuerdo en pagar los $600 por la alfombra o que se descuente del pago total.', meta: 'Proveedor · hace 7 días' },
      { sender: 'note', text: 'Ambas partes concuerdan en un descuento del 50% ($600). Resolución rápida recomendada.', meta: 'Nota interna · hace 7 días' },
      { sender: 'system', text: 'Resolución aplicada por soporte: Reembolso parcial del 50%. $600 devueltos a la tarjeta del cliente, $600 liberados a LimpiezaExpress. Caso marcado como Resuelto.', meta: 'Sistema · hace 7 días' }
    ],
    drafts: [],
    historyLog: [
      { time: 'Hace 8 días', desc: 'Servicio #SRV-3310 de limpieza programado y completado.', type: 'normal' },
      { time: 'Hace 8. días', desc: 'Cliente Sandra López inicia disputa por mancha ácida en alfombra. Custodia de $1,200.', type: 'warning' },
      { time: 'Hace 7 días', desc: 'Proveedor LimpiezaExpress admite el percance y ofrece disculpa con compensación.', type: 'normal' },
      { time: 'Hace 7 días', desc: 'Soporte dictamina acuerdo del 50%. $600 devueltos a cliente, $600 liquidados a proveedor.', type: 'success' },
      { time: 'Hace 7 días', desc: 'Disputa concluida e inhabilitada con estatus Resuelto.', type: 'success' }
    ]
  },
  'CHAT-4821': {
    id: 'CHAT-4821',
    type: 'Soporte',
    category: 'General',
    status: 'Pendiente',
    priority: 'Baja',
    sla: 'En tiempo',
    amount: '—',
    held: '—',
    commission: '—',
    client: { name: 'Juan Carlos', id: 'user_1192', disputes: '0 total', services: '2 completados' },
    provider: { name: 'PlomeroEfraín', score: '4.6 / 5', complaints: '0', status: 'Verificado' },
    checklist: { chat: true, evClient: false, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Resolver duda sobre recargos dominicales extraordinarios',
      desc: 'El cliente pregunta si la tarifa del servicio contratado el domingo incluye el recargo extraordinario nocturno que cobró el plomero.'
    },
    evidence: [],
    chat: [
      { sender: 'client', name: 'Juan Carlos', text: 'Hola, tengo una pregunta. El plomero vino el domingo y me cobró un recargo de $300 por fin de semana. ¿Eso es correcto según las tarifas de PRONTO?', meta: 'Cliente · hace 4h' },
      { sender: 'note', text: 'Revisando términos de servicio. Los servicios de emergencia en fin de semana tienen recargo autorizado de hasta $400 si se notifican antes del inicio.', meta: 'Nota interna · hace 3h' },
      { sender: 'provider', name: 'PlomeroEfraín', text: 'Sí, yo le avisé antes de ir que los domingos cobramos el recargo por el traslado extra.', meta: 'Proveedor · hace 2h' }
    ],
    drafts: [
      "Hola Juan, un gusto saludarte. Sí, de acuerdo con los términos y condiciones de PRONTO, los servicios realizados en domingo o días festivos pueden aplicar un recargo por concepto de día extraordinario de hasta $400 MXN, siempre que el proveedor te lo notifique antes de iniciar.\n\nEn tu caso, el recargo de $300 se encuentra dentro del rango autorizado.",
      "Hola Juan, confirmamos que el recargo cobrado por Efraín el domingo está autorizado y regulado por la plataforma para compensar el traslado en días no laborables."
    ],
    historyLog: [
      { time: 'Hace 5 horas', desc: 'Servicio de plomería urgente programado para el domingo.', type: 'normal' },
      { time: 'Hace 4 horas', desc: 'Cliente inicia chat de soporte general para consultar tarifa dominical.', type: 'normal' },
      { time: 'Hace 2 horas', desc: 'Proveedor Efraín confirma haber avisado del recargo dominical previamente.', type: 'normal' }
    ]
  },
  'D-0085': {
    id: 'D-0085',
    type: 'Disputa',
    category: 'Construcción',
    status: 'En revisión L2',
    priority: 'Alta',
    sla: 'Vencido',
    amount: '$7,650',
    held: '$7,650',
    commission: '$1,147',
    client: { name: 'Alberto Ruiz', id: 'user_4829', disputes: '0 total', services: '4 completados' },
    provider: { name: 'Constructores del Valle', score: '4.2 / 5', complaints: '1 en 30 días', status: 'Activo' },
    checklist: { chat: true, evClient: true, evProvider: true, finalMsg: false },
    recommendation: {
      action: 'Mediación requerida: cliente reclama retraso severo y materiales de menor calidad',
      desc: 'El cliente reporta que el cemento y las varillas utilizadas no son de la especificación técnica acordada. El proveedor afirma que el cliente autorizó el cambio verbalmente.'
    },
    evidence: [
      { type: 'ok', label: 'Varilla 3/8', desc: 'cliente', title: 'Foto varilla delgada recibida', meta: 'Subida por cliente · hace 5 días' },
      { type: 'ok', label: 'Nota compra', desc: 'proveedor', title: 'Factura de materiales provistos', meta: 'Subido por proveedor · hace 4 días' }
    ],
    chat: [
      { sender: 'system', text: 'Disputa creada automáticamente. Solicitud #SRV-9012 en mediación de nivel L2. Retención de $7,650. SLA de respuesta vencido.', meta: 'Sistema · hace 5 días' },
      { sender: 'client', name: 'Alberto Ruiz', text: 'Acordamos varilla de alta resistencia de 1/2 pulgada, pero trajeron de 3/8 y el cemento es de una marca muy económica. Quiero que me descuenten el costo de la diferencia.', meta: 'Cliente · hace 5 días' },
      { sender: 'provider', name: 'Constructores del Valle', text: 'El señor Alberto nos dijo que le urgía terminar y que si no había de 1/2 le pusiéramos de 3/8 para avanzar. Nosotros compramos lo que estaba disponible en la bodega.', meta: 'Proveedor · hace 4 días' },
      { sender: 'note', text: 'No existe registro por chat o mensajería de PRONTO de la supuesta autorización de cambio de materiales. Todo cambio de especificación debe hacerse por escrito.', meta: 'Nota interna · hace 3 días' }
    ],
    drafts: [
      "Hola Alberto, entendemos tu inconformidad. Hemos verificado el expediente y no encontramos ninguna autorización por escrito para modificar el grosor de las varillas ni la marca del cemento.\n\nProcederemos a calcular la diferencia de costos comerciales para ofrecerte una propuesta de reembolso parcial de $2,200 MXN a tu favor.",
      "Estimado Alberto, estamos mediando con el proveedor. Al no existir evidencia por escrito del acuerdo, propondremos un ajuste de saldo de $2,500 MXN a favor de tu cuenta para compensar el uso de materiales de menor especificación."
    ],
    historyLog: [
      { time: 'Hace 5 días', desc: 'Cliente Alberto Ruiz abre disputa en nivel L2. Custodia de $7,650 activa.', type: 'warning' },
      { time: 'Hace 4 días', desc: 'Proveedor Constructores del Valle adjunta nota de remisión.', type: 'normal' },
      { time: 'Hace 3 días', desc: 'Mediador L2 dictamina falta de evidencia escrita de consentimiento.', type: 'warning' }
    ]
  },
  'D-0086': {
    id: 'D-0086',
    type: 'Disputa',
    category: 'Pintura',
    status: 'Pre-arbitraje',
    priority: 'Crítica',
    sla: 'Vencido',
    amount: '$5,240',
    held: '$5,240',
    commission: '$786',
    client: { name: 'Carmen Ortiz', id: 'user_1982', disputes: '1 total', services: '15 completados' },
    provider: { name: 'Pintores Pro CDMX', score: '3.9 / 5', complaints: '2 en 7 días', status: 'En revisión' },
    checklist: { chat: true, evClient: true, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Decidir reembolso por abandono de servicio e imperfecciones severas',
      desc: 'La cliente reporta que pintaron solo la mitad del departamento y dejaron manchas de pintura acrílica sobre el piso de madera de ingeniería.'
    },
    evidence: [
      { type: 'ok', label: 'Mancha piso', desc: 'cliente', title: 'Mancha de pintura en madera', meta: 'Subida por cliente · hace 4 días' },
      { type: 'miss', label: 'Sin evidencia', desc: 'proveedor', title: 'Sin pruebas del proveedor', meta: 'Plazo expirado' }
    ],
    chat: [
      { sender: 'system', text: 'Disputa en pre-arbitraje. Solicitud #SRV-3392. Custodia de $5,240 retenidos. SLA vencido.', meta: 'Sistema · hace 4 días' },
      { sender: 'client', name: 'Carmen Ortiz', text: 'Dejaron el trabajo sin terminar, solo pintaron dos recámaras y además salpicaron el piso de madera fina y ahora no se quita. Cobraron pintura premium y trajeron de baja calidad.', meta: 'Cliente · hace 4 días' },
      { sender: 'note', text: 'El proveedor no contestó a los requerimientos de evidencia técnica en las últimas 72 horas. La cliente adjuntó cotización de limpieza fina de pisos por $1,800 MXN.', meta: 'Nota interna · hace 2 días' }
    ],
    drafts: [
      "Hola Carmen, lamentamos mucho tu experiencia. Hemos revisado el reporte y el proveedor no entregó evidencias de descargo.\n\nDictaminamos un reembolso parcial de $3,500 MXN ($1,800 para cubrir el daño del piso y $1,700 por la porción no pintada) a favor de tu tarjeta original.",
      "Estimada Carmen, debido al abandono de obra y los daños colaterales en el piso de madera, aplicaremos un reembolso total de $5,240 MXN a tu favor y sancionaremos al proveedor de acuerdo con nuestras políticas."
    ],
    historyLog: [
      { time: 'Hace 4 días', desc: 'Disputa abierta por cliente Carmen Ortiz. Monto de $5,240 retenido.', type: 'warning' },
      { time: 'Hace 3 días', desc: 'Proveedor Pintores Pro CDMX notificado formalmente por soporte técnico.', type: 'normal' },
      { time: 'Hace 2 días', desc: 'Cliente envía presupuesto de reparación de piso de madera de ingeniería.', type: 'warning' }
    ]
  },
  'TKT-0313': {
    id: 'TKT-0313',
    type: 'Payout Fallido',
    category: 'Finanzas',
    status: 'Nuevo',
    priority: 'Alta',
    sla: 'En tiempo',
    amount: '$3,100',
    held: '$3,100',
    commission: '—',
    client: { name: 'Sistema Automático', id: 'system_core', disputes: '0 total', services: 'N/A' },
    provider: { name: 'Electricista Express', score: '4.5 / 5', complaints: '0', status: 'Activo' },
    checklist: { chat: false, evClient: false, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Verificar cuenta y desbloquear payout del electricista',
      desc: 'El banco emisor rechazó la transferencia. La cuenta destino de Electricista Express se reporta bloqueada o inactiva por su institución financiera.'
    },
    evidence: [
      { type: 'miss', label: 'Error 42', desc: 'banco', title: 'Código 42 SPEI · Cuenta bloqueada', meta: 'Banco de México · hace 2 días' }
    ],
    chat: [
      { sender: 'system', text: 'Error SPEI de Payout. Monto: $3,100. Proveedor: Electricista Express. Razón: Cuenta inactiva o bloqueada temporalmente (código 42).', meta: 'Sistema · hace 2 días' },
      { sender: 'note', text: 'El proveedor tiene saldo acumulado en Wallet por $3,100. El banco BBVA rebotó la transferencia.', meta: 'Nota interna · hace 2 días' },
      { sender: 'provider', name: 'Electricista Express', text: 'Buenas tardes, tuve un problema con mi cuenta de débito anterior y me la congelaron. Ya tengo una nueva cuenta en Banamex. ¿Me pueden depositar ahí?', meta: 'Proveedor · hace 1 día' }
    ],
    drafts: [
      "Estimado colega, lamentamos la situación con tu cuenta. Para realizar el cambio de cuenta destino a Banamex, por favor ingresa a tu perfil de la App de Proveedores y adjunta tu carátula de estado de cuenta reciente con la CLABE de 18 dígitos visible.\n\nUna vez validada, reemitiremos tu pago de $3,100 de inmediato.",
      "Hola, necesitamos que actualices tus datos bancarios oficiales en tu panel de PRONTO para que el sistema libere automáticamente tus $3,100 MXN retenidos por cuenta bloqueada."
    ],
    historyLog: [
      { time: 'Hace 2 días', desc: 'Rechazo de transferencia de $3,100 por cuenta bloqueada en destino.', type: 'warning' },
      { time: 'Hace 1 día', desc: 'Proveedor reporta nueva cuenta Banamex y solicita cambio de CLABE.', type: 'active' }
    ]
  },
  'TKT-0314': {
    id: 'TKT-0314',
    type: 'Payout Fallido',
    category: 'Finanzas',
    status: 'Nuevo',
    priority: 'Media',
    sla: 'En tiempo',
    amount: '$1,660',
    held: '$1,660',
    commission: '—',
    client: { name: 'Sistema Automático', id: 'system_core', disputes: '0 total', services: 'N/A' },
    provider: { name: 'Pinturas CDMX', score: '4.7 / 5', complaints: '0', status: 'Activo' },
    checklist: { chat: false, evClient: false, evProvider: false, finalMsg: false },
    recommendation: {
      action: 'Reintentar Payout vía pasarela Stripe Connect alternativo',
      desc: 'El pago de $1,660 rebotó por timeout SPEI debido a intermitencia técnica en los servidores del banco receptor.'
    },
    evidence: [
      { type: 'warn', label: 'Timeout', desc: 'banco', title: 'Timeout de respuesta en SPEI', meta: 'Banco Receptor · hace 1 día' }
    ],
    chat: [
      { sender: 'system', text: 'Error SPEI de Payout. Monto: $1,660. Razón: Tiempo límite de respuesta excedido (Timeout SPEI) en banco de destino.', meta: 'Sistema · hace 1 día' },
      { sender: 'note', text: 'La pasarela reporta intermitencias en la red SPEI para bancos secundarios. Se aconseja reintentar la operación en horario hábil.', meta: 'Nota interna · hace 1 día' }
    ],
    drafts: [
      "Estimado proveedor, detectamos que tu transferencia de $1,660 no pudo ser procesada debido a un timeout temporal en la red SPEI de tu banco.\n\nHemos reemitido la orden de pago y el saldo debería verse reflejado en tu cuenta en las próximas 2 horas. Agradecemos tu paciencia.",
      "Hola Pinturas CDMX, tu payout de $1,660 rebotó temporalmente por intermitencia bancaria SPEI. Ya hemos programado el reintento automático."
    ],
    historyLog: [
      { time: 'Hace 1 día', desc: 'Payout de $1,660 rebotado por Timeout del sistema SPEI del banco receptor.', type: 'warning' },
      { time: 'Hace 12 horas', desc: 'Cola de reintentos técnicos programa reintento manual.', type: 'active' }
    ]
  }
};

// --- STATE MANAGEMENT ---
let activePage = 'home';
let activeInnerTab = 'kpis';
let activeCaseId = 'D-0089';
let currentTarget = 'Cliente';
let activeQueueFilter = 'Urgentes';
let activePeriodFilter = 'Hoy';

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  // Initialize dynamic case list UI
  renderCaseQueue();
  
  // Initialize map clustering by default
  initMapClustering();
  
  // Load active case details
  loadCaseDetails(activeCaseId);

  // Bind Enter key to compose message and parse Slash Commands
  const composeText = document.getElementById('compose-text');
  if (composeText) {
    composeText.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        
        // Intercept and parse Slash Commands
        const val = composeText.value.trim();
        if (val.startsWith('/')) {
          const command = val.toLowerCase().split(' ')[0];
          if (command === '/reembolso50') {
            composeText.value = '';
            applyQuickMacro('reembolso50');
            return;
          } else if (command === '/reembolso100') {
            composeText.value = '';
            applyQuickMacro('reembolso100');
            return;
          } else if (command === '/liberar') {
            composeText.value = '';
            applyQuickMacro('liberar');
            return;
          } else if (command === '/ayuda') {
            composeText.value = '';
            alert("Macros rápidos de mediación:\n\n/reembolso50 - Reembolso parcial 50%\n/reembolso100 - Reembolso total 100%\n/liberar - Liberar fondos al proveedor\n/ayuda - Mostrar esta ayuda");
            return;
          }
        }
        
        sendMessage();
      }
    });
  }

  // Bind AI input Enter key
  const aiInput = document.querySelector('.ai-input');
  if (aiInput) {
    aiInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        askAiCopilot();
      }
    });
  }

  // Bind global keyboard shortcuts (Escape only to close modals)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResolution();
      closeAiDrawer();
      closeLightbox();
    }
  });
});

// --- NAVIGATION FUNCTIONS ---

// Switch general page (sidebar links)
function switchPage(id) {
  activePage = id;
  
  // Update Sidebar Active state
  document.querySelectorAll('.nav-item').forEach(item => {
    const clickAttr = item.getAttribute('onclick');
    if (clickAttr && clickAttr.includes(`'${id}'`)) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Update Page containers
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  const targetPage = document.getElementById('page-' + id);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Map other page IDs for headers
  const pageTitles = {
    home: 'Founder home',
    soporte: 'Soporte vivo',
    mapa: 'Mapa de incidentes CDMX',
    dinero: 'Dinero',
    marketplace: 'Marketplace',
    salud: 'Salud app'
  };
  
  const pageBreadcrumbs = {
    home: 'Operación',
    soporte: 'Operación',
    mapa: 'Operación',
    dinero: 'Finanzas',
    marketplace: 'Plataforma',
    salud: 'Plataforma'
  };

  // Update Titles in Topbars
  const titleEl = document.getElementById('page-title');
  if (titleEl) {
    titleEl.textContent = pageTitles[id] || id;
  }
  
  const breadcrumbEl = document.querySelector('.topbar-breadcrumbs');
  if (breadcrumbEl) {
    breadcrumbEl.textContent = pageBreadcrumbs[id] || 'Centro de Mando';
  }

  // Auto-collapse main navigation sidebar when entering Soporte Vivo for full-focus view
  const shell = document.querySelector('.shell');
  if (shell) {
    if (id === 'soporte') {
      shell.classList.add('sidebar-collapsed');
    } else {
      shell.classList.remove('sidebar-collapsed');
    }
  }
}

// Toggle main sidebar collapse manually
function toggleMainSidebar(event) {
  if (event) event.stopPropagation();
  const shell = document.querySelector('.shell');
  if (shell) {
    shell.classList.toggle('sidebar-collapsed');
  }
}

// Switch inner tabs in Founder Home page
function switchInner(id) {
  activeInnerTab = id;
  
  // Update inner tab buttons
  document.querySelectorAll('.inner-tab').forEach(tab => {
    const clickAttr = tab.getAttribute('onclick');
    if (clickAttr && clickAttr.includes(`'${id}'`)) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  // Update inner views
  document.querySelectorAll('.inner-view').forEach(view => {
    view.classList.remove('active');
  });

  const targetView = document.getElementById('inner-' + id);
  if (targetView) {
    targetView.classList.add('active');
  }
}

// Bridge function for topbar / tabs switching
function switchView(view) {
  // Translate view names if coming from pronto_soporte_caso_vivo.html
  const map = {
    home: 'home',
    support: 'soporte',
    money: 'dinero',
    market: 'marketplace',
    health: 'salud'
  };
  switchPage(map[view] || view);
}

function switchTab(tab) {
  const tabToInner = {
    kpis: 'kpis',
    alerts: 'alertas',
    tasks: 'tareas',
    tickets: 'tickets'
  };
  
  if (tab === 'kpis' || tab === 'alerts' || tab === 'tasks' || tab === 'tickets') {
    switchPage('home');
    switchInner(tabToInner[tab]);
  } else {
    switchPage('soporte');
  }
}

// --- DYNAMIC LIVE SUPPORT QUEUE ---

// Render Case Queue List based on filters and search query
function renderCaseQueue() {
  const caseListEl = document.querySelector('.case-list');
  if (!caseListEl) return;
  
  caseListEl.innerHTML = '';
  
  // Extract administrative search query
  const searchInput = document.getElementById('queue-search-input');
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  
  Object.keys(casesData).forEach(id => {
    const data = casesData[id];
    
    // Apply ID / Keyword / Meta Search Filter
    if (query) {
      const matchId = data.id.toLowerCase().includes(query);
      const matchType = data.type.toLowerCase().includes(query);
      const matchCategory = data.category.toLowerCase().includes(query);
      const matchClient = data.client.name.toLowerCase().includes(query);
      const matchProvider = data.provider.name ? data.provider.name.toLowerCase().includes(query) : false;
      
      if (!matchId && !matchType && !matchCategory && !matchClient && !matchProvider) {
        return; // Skip case if it doesn't match search query
      }
    }
    
    // Apply Queue Filter
    let passFilter = false;
    if (activeQueueFilter === 'Urgentes') {
      passFilter = (data.priority === 'Crítica' || data.priority === 'Alta');
    } else if (activeQueueFilter === 'Pendientes') {
      passFilter = (data.status === 'Nuevo' || data.status === 'En revisión');
    } else if (activeQueueFilter === 'Esperando cliente') {
      passFilter = (data.status === 'Esp. cliente');
    } else if (activeQueueFilter === 'Pagos') {
      passFilter = (data.category === 'Finanzas' || data.type.toLowerCase().includes('payout') || data.held !== '—');
    } else {
      passFilter = true;
    }
    
    if (!passFilter) return;

    // Determine Badge colors
    let badgeClass = '';
    if (data.priority === 'Crítica') badgeClass = 'red';
    else if (data.priority === 'Alta') badgeClass = 'ora';
    
    const isSlaVencido = data.sla === 'Vencido';
    const activeClass = data.id === activeCaseId ? 'active' : '';

    const itemHtml = `
      <div class="case ${activeClass}" onclick="selectCase('${data.id}')">
        <div class="case-top">
          <span class="case-id">${data.id}</span>
          ${badgeClass ? `<span class="pill ${badgeClass}">${data.priority}</span>` : `<span class="pill">${data.priority}</span>`}
        </div>
        <h4>${data.type} · ${data.category.toLowerCase()} · ${data.amount}</h4>
        <p>${isSlaVencido ? 'SLA vencido' : 'SLA en tiempo'} · ${data.chat[data.chat.length - 1].meta.split(' · ')[1] || 'Hace poco'}</p>
        <small>${data.status} · ${data.recommendation.action.substring(0, 32)}...</small>
      </div>
    `;
    
    caseListEl.insertAdjacentHTML('beforeend', itemHtml);
  });
}

// Select case from list
function selectCase(id) {
  activeCaseId = id;
  
  // Re-render queue to update active highlighting
  document.querySelectorAll('.case').forEach(item => {
    item.classList.remove('active');
  });
  
  renderCaseQueue();
  loadCaseDetails(id);
}

// Triggered on search input keystrokes
function handleQueueSearch() {
  renderCaseQueue();
}

// Load case details into central chat, recommend banner, evidence grid, side panel
function loadCaseDetails(id) {
  const data = casesData[id];
  if (!data) return;

  // 1. Update Case Title Bar
  const caseBarEl = document.querySelector('.case-bar');
  if (caseBarEl) {
    let slaBadge = data.sla === 'Vencido' ? `<span class="pill red">SLA vencido</span>` : `<span class="pill ok">SLA en tiempo</span>`;
    let statusBadge = '';
    if (data.status === 'Nuevo') statusBadge = `<span class="pill red">Nuevo</span>`;
    else if (data.status === 'En revisión') statusBadge = `<span class="pill ora">En revisión</span>`;
    else if (data.status === 'Resuelto') statusBadge = `<span class="pill green">Resuelto</span>`;
    else statusBadge = `<span class="pill warn">${data.status}</span>`;

    // Calculate active cases count dynamically
    const activeCasesCount = Object.keys(casesData).filter(k => casesData[k].status !== 'Resuelto').length;
    
    // Check if the layout is collapsed
    const layout = document.querySelector('.support-layout');
    const isCollapsed = layout ? layout.classList.contains('queue-collapsed') : false;
    const toggleIcon = isCollapsed ? 'ti-layout-sidebar-left-expand' : 'ti-layout-sidebar-left-collapse';
    const toggleText = isCollapsed ? `Ver casos (${activeCasesCount})` : 'Ocultar casos';

    caseBarEl.innerHTML = `
      <button class="btn-sm btn-sidebar-toggle" onclick="toggleQueueSidebar(event)" aria-label="Alternar barra lateral de casos" style="margin-right: 8px;">
        <i class="ti ${toggleIcon}"></i>
        <span>${toggleText}</span>
      </button>
      <span class="case-id">${data.id}</span>
      <h3>${data.type} · ${data.category.toLowerCase()} · ${data.amount}</h3>
      ${statusBadge}
      ${slaBadge}
    `;
  }

  // 2. Update Money Strip Ribbon
  const moneyStripEl = document.querySelector('.money-strip');
  if (moneyStripEl) {
    if (data.held !== '—') {
      moneyStripEl.classList.remove('hidden');
      moneyStripEl.innerHTML = `
        <span>Monto: ${data.amount}</span>
        <span>Retenido: ${data.held}</span>
        <span>Custodia activa</span>
        <span>SLA: ${data.sla === 'Vencido' ? 'Expitado' : 'Vigente'}</span>
      `;
    } else {
      moneyStripEl.classList.add('hidden');
    }
  }

  // 3. AI Recommendation Banner (Now integrated into the unified AI Assistant panel in step 6)

  // 4. Update Evidence Grid
  const evidenceRowEl = document.querySelector('.ev-row');
  if (evidenceRowEl) {
    evidenceRowEl.innerHTML = '';
    data.evidence.forEach(ev => {
      let evClass = '';
      if (ev.type === 'warn') evClass = 'warn';
      else if (ev.type === 'miss') evClass = 'miss';
      
      let clickAttr = ev.type === 'ok' ? `onclick="openLightbox('${ev.title}', '${ev.meta}')"` : '';
      
      const evHtml = `
        <div class="ev ${evClass}" ${clickAttr}>
          ${ev.label}
          <span>${ev.desc}</span>
        </div>
      `;
      evidenceRowEl.insertAdjacentHTML('beforeend', evHtml);
    });
  }

  // 5. Update Chat Conversation Area
  const chatAreaEl = document.getElementById('chat-area');
  if (chatAreaEl) {
    chatAreaEl.innerHTML = '';
    data.chat.forEach(msg => {
      let msgHtml = '';
      if (msg.sender === 'system') {
        msgHtml = `<div class="msg system">${msg.text}<span class="meta">${msg.meta}</span></div>`;
      } else if (msg.sender === 'note') {
        msgHtml = `<div class="note"><strong>Nota interna:</strong> ${msg.text}<span class="meta" style="float:right;font-size:10px">${msg.meta}</span><div style="clear:both"></div></div>`;
      } else {
        let role = '';
        if (msg.sender === 'client') role = 'Cliente';
        else if (msg.sender === 'provider') role = 'Proveedor';
        else role = 'Agente';
        
        msgHtml = `
          <div class="msg ${msg.sender}">
            <strong>${msg.name || role}:</strong> ${msg.text}
            <span class="meta">${msg.meta}</span>
          </div>
        `;
      }
      chatAreaEl.insertAdjacentHTML('beforeend', msgHtml);
    });

    // Append resolution summary box if case is resolved for feedback
    if (data.status === 'Resuelto') {
      const decisionText = data.resolutionLog ? data.resolutionLog.decision : (data.recommendation ? data.recommendation.action : 'Caso Cerrado');
      const auditNoteText = data.resolutionLog ? data.resolutionLog.auditNote : (data.recommendation ? data.recommendation.desc : 'Se aplicó la resolución correspondiente.');
      const clientMessageText = data.resolutionLog ? data.resolutionLog.clientMessage : 'El caso ha sido cerrado y notificado.';
      const agentIdText = data.resolutionLog ? data.resolutionLog.agentId : '#AG-88';
      const resolvedAtText = data.resolutionLog ? data.resolutionLog.resolvedAt : 'Hace unas horas';
      
      const resolutionHtml = `
        <div class="resolution-summary-box">
          <div class="res-summary-title">
            <i class="ti ti-circle-check" aria-hidden="true"></i>
            <span>RESOLUCIÓN APLICADA Y CASO CERRADO</span>
          </div>
          <div class="res-summary-body">
            <div class="res-row">
              <strong>Dictamen de Cierre:</strong>
              <span>${decisionText}</span>
            </div>
            <div class="res-row">
              <strong>Detalle de Mediación:</strong>
              <span>${auditNoteText}</span>
            </div>
            <div class="res-row">
              <strong>Mensaje Oficial Enviado:</strong>
              <span class="official-msg">${clientMessageText}</span>
            </div>
            <div class="res-row-meta">
              <span><i class="ti ti-user" aria-hidden="true"></i> Mediador: ${agentIdText}</span>
              <span><i class="ti ti-calendar-time" aria-hidden="true"></i> Fecha: ${resolvedAtText}</span>
              <span><i class="ti ti-discount-check" aria-hidden="true"></i> SLA: Cumplido</span>
            </div>
          </div>
        </div>
      `;
      chatAreaEl.insertAdjacentHTML('beforeend', resolutionHtml);
    }

    chatAreaEl.scrollTop = chatAreaEl.scrollHeight;
  }

  // 6. Update Unified AI Assistant Panel
  const aiAssistantContainer = document.getElementById('ai-assistant-container');
  const aiRecAction = document.getElementById('ai-rec-action');
  const aiRecDesc = document.getElementById('ai-rec-desc');
  const aiDraftText = document.getElementById('ai-draft-text');
  const aiPill = document.getElementById('ai-assistant-pill');

  if (aiAssistantContainer && aiRecAction && aiRecDesc && aiDraftText) {
    if (data.status !== 'Resuelto' && data.recommendation) {
      aiAssistantContainer.classList.remove('hidden');
      aiRecAction.textContent = data.recommendation.action;
      aiRecDesc.textContent = data.recommendation.desc;
      
      if (data.drafts && data.drafts.length > 0) {
        aiDraftText.textContent = data.drafts[0];
        currentDraftIndex = 0; // Reset index when loading a new case
        if (aiPill) {
          aiPill.textContent = 'Recomendación y Borrador Listos';
        }
      } else {
        aiDraftText.textContent = 'No hay borrador sugerido de respuesta disponible.';
        if (aiPill) {
          aiPill.textContent = 'Recomendación Lista';
        }
      }
      
      // Keep collapsed by default to allow the agent to explicitly toggle the assistant when needed
      toggleAiAssistant(false);
    } else {
      aiAssistantContainer.classList.add('hidden');
    }
  }

  // 7. Update Right Metadata Sidebar
  const infoEl = document.querySelector('.info');
  if (infoEl) {
    let clientRow = '';
    if (data.client.id !== 'system_core') {
      clientRow = `
        <div class="info-sec">
          <h3>Cliente</h3>
          <div class="row"><span>Nombre</span><span>${data.client.name}</span></div>
          <div class="row"><span>ID</span><span>${data.client.id}</span></div>
          <div class="row"><span>Disputas</span><span>${data.client.disputes}</span></div>
          <div class="row"><span>Servicios</span><span>${data.client.services}</span></div>
        </div>
      `;
    } else {
      clientRow = `
        <div class="info-sec">
          <h3>Cliente</h3>
          <div class="row"><span>Origen</span><span>Evento de Plataforma</span></div>
        </div>
      `;
    }

    let providerRow = '';
    if (data.provider.name !== 'N/A') {
      let disputeRate = 5;
      let riskColor = 'green';
      let riskBg = 'var(--c-green)';
      if (data.provider.complaints && data.provider.complaints.includes('4')) {
        disputeRate = 40;
        riskColor = 'red';
        riskBg = 'var(--c-red)';
      } else if (data.provider.score && parseFloat(data.provider.score) < 3) {
        disputeRate = 35;
        riskColor = 'orange';
        riskBg = 'var(--c-orange)';
      }
      
      providerRow = `
        <div class="info-sec">
          <h3>Proveedor</h3>
          <div class="row"><span>Nombre</span><span>${data.provider.name}</span></div>
          <div class="row"><span>Calificación</span><span>${data.provider.score}</span></div>
          <div class="row"><span>Quejas</span><span>${data.provider.complaints}</span></div>
          <div class="row"><span>Tasa de Riesgo</span><span class="${riskColor}" style="font-weight:800;">${disputeRate}% (${riskColor === 'red' ? 'Alto' : riskColor === 'orange' ? 'Medio' : 'Bajo'})</span></div>
          <div class="progress-bar" style="margin-top:6px; height:5px;"><div style="width:${disputeRate}%; background:${riskBg}; height:100%; border-radius:4px;"></div></div>
          <div class="row" style="margin-top:4px;"><span>Estado</span><span>${data.provider.status}</span></div>
        </div>
      `;
    }

    let checklistRow = '';
    if (data.status !== 'Resuelto') {
      checklistRow = `
        <div class="info-sec">
          <h3>Checklist de Cierre</h3>
          <div class="row"><span>Validar Chat</span><span>${data.checklist.chat ? '✓ Ok' : '✗ Pendiente'}</span></div>
          <div class="row"><span>Evidencia Cliente</span><span>${data.checklist.evClient ? '✓ Ok' : '✗ Pendiente'}</span></div>
          <div class="row"><span>Evidencia Proveedor</span><span>${data.checklist.evProvider ? '✓ Ok' : '✗ Pendiente'}</span></div>
          <div class="row"><span>Mensaje Final</span><span>${data.checklist.finalMsg ? '✓ Ok' : '✗ Pendiente'}</span></div>
        </div>
      `;
    }

    let actionsRow = '';
    if (data.status !== 'Resuelto') {
      actionsRow = `
        <div class="info-sec">
          <h3>Acciones Operativas</h3>
          <button class="action" onclick="requestEvidence()"><i class="ti ti-camera" aria-hidden="true"></i> Solicitar evidencia</button>
          <button class="action" onclick="openResolution()"><i class="ti ti-gavel" aria-hidden="true"></i> Resolver caso</button>
          <button class="action" onclick="prepareRefund()"><i class="ti ti-arrow-back-up" aria-hidden="true"></i> Reembolsar cliente</button>
          <button class="action" onclick="prepareRelease()"><i class="ti ti-check" aria-hidden="true"></i> Liberar pago</button>
          ${data.provider.name !== 'N/A' ? `<button class="action" onclick="suspendProvider()"><i class="ti ti-user-x" aria-hidden="true"></i> Suspender proveedor</button>` : ''}
          <button class="action" onclick="escalateCase()"><i class="ti ti-arrow-bar-to-up" aria-hidden="true"></i> Escalar a Founder</button>
        </div>
      `;
    } else {
      actionsRow = `
        <div class="info-sec">
          <h3>Caso Finalizado</h3>
          <div class="row"><span>Cierre</span><span>Resuelto con éxito</span></div>
          <button class="action" onclick="addInternalNote('Agente reabrió consulta de logs post-cierre.')"><i class="ti ti-search" aria-hidden="true"></i> Consultar auditoría</button>
        </div>
      `;
    }

    // Generate History event timeline (Línea de Tiempo)
    let timelineHtml = '';
    if (data.historyLog && data.historyLog.length > 0) {
      let timelineItems = '';
      data.historyLog.forEach(item => {
        let itemClass = 'normal';
        if (item.type === 'warning') itemClass = 'warning';
        else if (item.type === 'success') itemClass = 'success';
        else if (item.type === 'active') itemClass = 'active';
        
        timelineItems += `
          <div class="timeline-item ${itemClass}">
            <div class="timeline-time">${item.time}</div>
            <div class="timeline-desc">${item.desc}</div>
          </div>
        `;
      });
      
      timelineHtml = `
        <div class="info-sec">
          <h3>Historial de Eventos</h3>
          <div class="timeline">
            ${timelineItems}
          </div>
        </div>
      `;
    }

    infoEl.innerHTML = `
      <div class="info-sec">
        <h3>Detalles del Caso</h3>
        <div class="row"><span>ID</span><span>${data.id}</span></div>
        <div class="row"><span>Tipo</span><span>${data.type}</span></div>
        <div class="row"><span>Estado</span><span>${data.status}</span></div>
        <div class="row"><span>Prioridad</span><span>${data.priority}</span></div>
        <div class="row"><span>Categoría</span><span>${data.category}</span></div>
        <div class="row"><span>SLA</span><span>${data.sla}</span></div>
      </div>
      <div class="info-sec">
        <h3>Datos Financieros</h3>
        <div class="row"><span>Monto</span><span>${data.amount}</span></div>
        <div class="row"><span>Comisión (15%)</span><span>${data.commission}</span></div>
        <div class="row"><span>Retención Custodia</span><span>${data.held}</span></div>
      </div>
      ${clientRow}
      ${providerRow}
      ${checklistRow}
      ${timelineHtml}
      ${actionsRow}
    `;
  }

  // 8. Update Contextual Evidence Actions
  const evActionsEl = document.querySelector('.ev-actions');
  if (evActionsEl) {
    let evActionsHtml = '';
    if (data.status !== 'Resuelto') {
      if (data.type === 'Disputa') {
        evActionsHtml = `
          <button class="small-btn blue" onclick="requestEvidence()"><i class="ti ti-camera" aria-hidden="true"></i> Pedir evidencia</button>
          <button class="small-btn" onclick="addInternalNote('Agente abrió formulario para carga manual de evidencias.')"><i class="ti ti-upload" aria-hidden="true"></i> Subir pruebas</button>
          <button class="small-btn" onclick="addInternalNote('Reintentando sincronización de Firebase Storage...')"><i class="ti ti-refresh" aria-hidden="true"></i> Reintentar Storage</button>
        `;
      } else if (data.type === 'Payout Fallido') {
        evActionsHtml = `
          <button class="small-btn blue" onclick="addInternalNote('Solicitud de CLABE bancaria enviada por SMS de forma automática.');"><i class="ti ti-device-mobile" aria-hidden="true"></i> Solicitar CLABE por SMS</button>
          <button class="small-btn" onclick="addInternalNote('Validando CLABE interbancaria con Banxico API...');"><i class="ti ti-check" aria-hidden="true"></i> Validar CLABE</button>
          <button class="small-btn" onclick="addInternalNote('Reintentando payout de $2,850 mediante SPEI...');"><i class="ti ti-refresh" aria-hidden="true"></i> Reintentar SPEI</button>
        `;
      } else if (data.type === 'Queja') {
        evActionsHtml = `
          <button class="small-btn blue" onclick="addInternalNote('Llamando al cliente para corroborar cobro excesivo...');"><i class="ti ti-phone" aria-hidden="true"></i> Llamar cliente</button>
          <button class="small-btn" onclick="addInternalNote('Enviando requerimiento de aclaración a proveedor por cobro excesivo...');"><i class="ti ti-mail" aria-hidden="true"></i> Pedir justificación</button>
        `;
      } else if (data.type === 'Bug App') {
        evActionsHtml = `
          <button class="small-btn blue" onclick="addInternalNote('Consultando logs de Stripe para confirmar transacción...');"><i class="ti ti-brand-stripe" aria-hidden="true"></i> Ver logs Stripe</button>
          <button class="small-btn" onclick="addInternalNote('Escalando ticket de error a Ingeniería en Jira...');"><i class="ti ti-bug" aria-hidden="true"></i> Escalar a Tech</button>
        `;
      } else {
        evActionsHtml = `
          <button class="small-btn blue" onclick="requestEvidence()"><i class="ti ti-camera" aria-hidden="true"></i> Solicitar evidencia</button>
          <button class="small-btn" onclick="addInternalNote('Agente abrió panel de control general.');"><i class="ti ti-settings" aria-hidden="true"></i> Panel control</button>
        `;
      }
    } else {
      evActionsHtml = `<div style="font-size:11px; color:var(--c-green); font-weight:700; display:flex; align-items:center; gap:4px;"><i class="ti ti-circle-check" aria-hidden="true"></i> Acciones concluidas (Caso Cerrado)</div>`;
    }
    evActionsEl.innerHTML = evActionsHtml;
  }

  // 9. Update Contextual Compose Tools
  const composeToolsEl = document.querySelector('.compose-tools');
  if (composeToolsEl) {
    let composeToolsHtml = '';
    if (data.status !== 'Resuelto') {
      if (data.type === 'Disputa') {
        composeToolsHtml = `
          <button class="small-btn" onclick="regenerateDraft()"><i class="ti ti-wand" aria-hidden="true"></i> Redactar con IA</button>
          <button class="small-btn green" onclick="openResolution()"><i class="ti ti-gavel" aria-hidden="true"></i> Resolver disputa</button>
          <button class="small-btn red" onclick="prepareRefund()"><i class="ti ti-arrow-back-up" aria-hidden="true"></i> Preparar reembolso</button>
          <button class="small-btn" onclick="prepareRelease()"><i class="ti ti-check" aria-hidden="true"></i> Preparar liberación</button>
        `;
      } else if (data.type === 'Payout Fallido') {
        composeToolsHtml = `
          <button class="small-btn" onclick="regenerateDraft()"><i class="ti ti-wand" aria-hidden="true"></i> Redactar con IA</button>
          <button class="small-btn green" onclick="addInternalNote('Reintento de payout autorizado por agente.'); alert('SPEI autorizado exitosamente.');"><i class="ti ti-check" aria-hidden="true"></i> Autorizar Payout</button>
          <button class="small-btn" onclick="addInternalNote('Proveedor contactado telefónicamente.');"><i class="ti ti-phone" aria-hidden="true"></i> Contactar Proveedor</button>
          <button class="small-btn red" onclick="escalateCase()"><i class="ti ti-arrow-bar-to-up" aria-hidden="true"></i> Escalar a Founder</button>
        `;
      } else if (data.type === 'Queja') {
        composeToolsHtml = `
          <button class="small-btn" onclick="regenerateDraft()"><i class="ti ti-wand" aria-hidden="true"></i> Redactar con IA</button>
          <button class="small-btn green" onclick="suspendProvider()"><i class="ti ti-user-x" aria-hidden="true"></i> Suspender Proveedor</button>
          <button class="small-btn red" onclick="prepareRefund()"><i class="ti ti-arrow-back-up" aria-hidden="true"></i> Reembolsar Cliente</button>
          <button class="small-btn" onclick="escalateCase()"><i class="ti ti-arrow-bar-to-up" aria-hidden="true"></i> Escalar caso</button>
        `;
      } else if (data.type === 'Bug App') {
        composeToolsHtml = `
          <button class="small-btn" onclick="regenerateDraft()"><i class="ti ti-wand" aria-hidden="true"></i> Redactar con IA</button>
          <button class="small-btn green" onclick="addInternalNote('Ticket de error de checkout escalado a Ingeniería.'); alert('Escalado a Jira exitosamente.');"><i class="ti ti-bug" aria-hidden="true"></i> Escalar a Jira</button>
          <button class="small-btn" onclick="addInternalNote('Caso marcado como cerrado: Sin impacto en Stripe.'); applyResolution();"><i class="ti ti-check" aria-hidden="true"></i> Cerrar sin cargo</button>
        `;
      } else {
        composeToolsHtml = `
          <button class="small-btn" onclick="regenerateDraft()"><i class="ti ti-wand" aria-hidden="true"></i> Redactar con IA</button>
          <button class="small-btn green" onclick="openResolution()"><i class="ti ti-gavel" aria-hidden="true"></i> Resolver caso</button>
          <button class="small-btn red" onclick="escalateCase()"><i class="ti ti-arrow-bar-to-up" aria-hidden="true"></i> Escalar</button>
        `;
      }
    } else {
      composeToolsHtml = `<div style="font-size:11px; color:var(--c-green); font-weight:700; display:flex; align-items:center; gap:4px;"><i class="ti ti-circle-check" aria-hidden="true"></i> Herramientas de resolución desactivadas (Caso Cerrado)</div>`;
    }
    composeToolsEl.innerHTML = composeToolsHtml;
  }
}

// --- FILTER ACTION QUEUE ---

function filterQueue(btn, filterName) {
  // Update active state in queue buttons
  document.querySelectorAll('.queues button').forEach(b => {
    b.classList.remove('active');
  });
  btn.classList.add('active');

  activeQueueFilter = filterName;
  renderCaseQueue();
}

function filterPeriod(btn, periodName) {
  document.querySelectorAll('.periods button').forEach(b => {
    b.classList.remove('active');
  });
  btn.classList.add('active');

  activePeriodFilter = periodName;
  
  // Simulate reloading
  const caseListEl = document.querySelector('.case-list');
  if (caseListEl) {
    caseListEl.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--c-faint); font-weight: 600;"><i class="ti ti-loader rotate" style="display:inline-block; font-size: 16px; margin-right: 6px"></i> Cargando periodo ' + periodName + '...</div>';
    setTimeout(() => {
      renderCaseQueue();
    }, 400);
  }
}

// --- CHAT INTERACTION & COMPOSE ---

function setTarget(btn, target) {
  document.querySelectorAll('.targets button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentTarget = target;
  
  const textarea = document.getElementById('compose-text');
  if (textarea) {
    textarea.placeholder = target === 'Nota interna' 
      ? 'Escribe una nota interna para los agentes de PRONTO...' 
      : `Escribe tu mensaje oficial para el ${target.toLowerCase()}...`;
  }
}

function setInternalTarget() {
  const internalBtn = [...document.querySelectorAll('.targets button')].find(b => b.textContent === 'Nota interna');
  if (internalBtn) {
    setTarget(internalBtn, 'Nota interna');
  }
}

function sendMessage() {
  const textarea = document.getElementById('compose-text');
  if (!textarea) return;

  const text = textarea.value.trim();
  if (!text) return;

  const data = casesData[activeCaseId];
  if (!data) return;

  // Determine sender type
  let sender = 'agent';
  if (currentTarget === 'Nota interna') sender = 'note';
  else if (currentTarget === 'Proveedor') sender = 'provider-agent'; // Agent messaging provider
  else if (currentTarget === 'Ambos') sender = 'system';

  // Add message to local database
  const timeNow = 'Hace un momento';
  const newMsg = {
    sender: sender === 'note' ? 'note' : 'agent',
    name: sender === 'note' ? null : `PRONTO Soporte a ${currentTarget}`,
    text: text,
    meta: `${currentTarget === 'Nota interna' ? 'Nota interna' : 'Agente'} · ${timeNow}`
  };

  data.chat.push(newMsg);
  
  // If we sent a message, update checklist
  if (currentTarget !== 'Nota interna') {
    data.checklist.finalMsg = true;
  }

  // Clear composer
  textarea.value = '';
  
  // Reload details to display new message
  loadCaseDetails(activeCaseId);
}

// --- AI ASSISTANT & DRAFT FUNCTIONS ---

function toggleAiAssistant(forceState) {
  const panel = document.getElementById('ai-assistant-container');
  const body = document.getElementById('ai-assistant-body');
  if (!panel || !body) return;

  const isCurrentlyOpen = panel.classList.contains('open');
  const nextOpenState = forceState !== undefined ? forceState : !isCurrentlyOpen;

  if (nextOpenState) {
    panel.classList.add('open');
    body.classList.remove('hidden');
  } else {
    panel.classList.remove('open');
    body.classList.add('hidden');
  }

  // Sync composer toggle button active state
  const toggleBtn = document.getElementById('composer-ai-toggle');
  if (toggleBtn) {
    if (nextOpenState) {
      toggleBtn.classList.add('active');
    } else {
      toggleBtn.classList.remove('active');
    }
  }
}

// Retractable Ticket Queue sidebar toggle function
function toggleQueueSidebar(event) {
  if (event) event.stopPropagation();
  const layout = document.querySelector('.support-layout');
  if (!layout) return;

  layout.classList.toggle('queue-collapsed');

  // Reload case details so the header toggle button updates text and icon instantly
  if (activeCaseId) {
    loadCaseDetails(activeCaseId);
  }
}

function useDraft() {
  const textarea = document.getElementById('compose-text');
  const draftTextEl = document.getElementById('ai-draft-text');
  if (textarea && draftTextEl) {
    textarea.value = draftTextEl.textContent;
    textarea.focus();
  }
}

function editDraft() {
  useDraft();
}

let currentDraftIndex = 0;
function regenerateDraft() {
  const data = casesData[activeCaseId];
  if (!data || !data.drafts || data.drafts.length === 0) return;

  currentDraftIndex = (currentDraftIndex + 1) % data.drafts.length;
  const draftTextEl = document.getElementById('ai-draft-text');
  if (draftTextEl) {
    draftTextEl.textContent = data.drafts[currentDraftIndex];
  }
}

// --- QUICK ACTIONS FROM SIDE PANEL & CHAT ---

function addInternalNote(text) {
  const data = casesData[activeCaseId];
  if (!data) return;

  data.chat.push({
    sender: 'note',
    text: text,
    meta: 'Nota de Agente · Ahora'
  });

  loadCaseDetails(activeCaseId);
}

function requestEvidence() {
  const data = casesData[activeCaseId];
  if (!data) return;

  // Add system request to chat log
  data.chat.push({
    sender: 'agent',
    name: 'PRONTO Soporte a Proveedor',
    text: 'Estimado proveedor, requerimos que suba evidencia fotográfica que valide el término de su servicio en las próximas 12 horas. De no contar con ella, procederemos a resolver el caso basándonos en la evidencia del cliente.',
    meta: 'Agente · Ahora'
  });

  addInternalNote('Solicitud de evidencia enviada al proveedor de forma automática.');
  
  data.checklist.chat = true;
  loadCaseDetails(activeCaseId);
}

function prepareRefund() {
  openResolution();
  addInternalNote('Formulario de resolución guiada abierto en la sección de Reembolso.');
}

function prepareRelease() {
  openResolution();
  addInternalNote('Formulario de resolución guiada abierto en la sección de Liberación de fondos.');
}

function suspendProvider() {
  const data = casesData[activeCaseId];
  if (!data || data.provider.name === 'N/A') return;

  data.provider.status = 'SUSPENDIDO';
  addInternalNote(`Alerta técnica: Proveedor ${data.provider.name} suspendido de solicitudes entrantes por alta tasa de disputa y quejas repetidas.`);
  loadCaseDetails(activeCaseId);
}

function escalateCase() {
  addInternalNote('Caso escalado formalmente a Nivel 2 (Founder Dashboard) debido a SLA de disputa vencido.');
  alert('El caso ha sido escalado exitosamente.');
}

// --- MODAL RESOLUTION ENGINE ---

function openResolution() {
  const modal = document.getElementById('resolution-modal');
  if (!modal) return;
  
  const data = casesData[activeCaseId];
  if (!data) return;

  // Fill in active modal details dynamically
  const titleEl = modal.querySelector('.modal-head h3');
  if (titleEl) titleEl.textContent = `Resolver caso ${data.id}`;
  
  const slaBadge = modal.querySelector('.modal-head .pill');
  if (slaBadge) {
    slaBadge.textContent = data.sla === 'Vencido' ? 'SLA Vencido' : 'SLA en tiempo';
    slaBadge.className = data.sla === 'Vencido' ? 'pill red' : 'pill ok';
  }

  // Pre-fill resolution texts based on recommendation
  const textareas = modal.querySelectorAll('.step textarea');
  if (textareas.length >= 2) {
    textareas[0].value = `Estimado cliente, de acuerdo a nuestra revisión, procederemos a realizar una resolución a su favor por las inconsistencias reportadas. El monto estará disponible en breve.`;
    textareas[1].value = `Resolución de caso ${data.id}: Aplicando decisión recomendada debido a: ${data.recommendation.action}.`;
  }

  // Reset and initialize Dynamic Slider
  const slider = document.getElementById('mediation-slider');
  if (slider) {
    slider.value = 50; // Default to 50% mediation
  }
  updateMediationCalculations();

  modal.classList.add('open');
}

function updateMediationCalculations() {
  const slider = document.getElementById('mediation-slider');
  if (!slider) return;

  const pct = parseInt(slider.value);
  
  // Update Percentage Badge text and color class
  const badge = document.getElementById('slider-percentage-badge');
  if (badge) {
    if (pct === 0) {
      badge.className = 'status-pill ok';
      badge.textContent = '0% (Liberar Proveedor)';
    } else if (pct === 100) {
      badge.className = 'status-pill err';
      badge.textContent = '100% (Reembolso Total)';
    } else {
      badge.className = 'status-pill hold';
      badge.textContent = `${pct}% Mediación Parcial`;
    }
  }

  // Get active case data
  const data = casesData[activeCaseId];
  if (!data) return;

  // Parse base amount (extract number from amount e.g. "$3,200")
  const baseAmount = parseInt(data.amount.replace('$', '').replace(',', '')) || 1000;

  // Calculate values
  const clientRefund = Math.round(baseAmount * (pct / 100));
  const providerPortion = baseAmount - clientRefund;
  const commission = data.commission === '—' ? 0 : Math.round(providerPortion * 0.15);
  const providerPayout = providerPortion - commission;

  // Format currency helper
  const fmt = (val) => `$${val.toLocaleString()}`;

  // Update DOM values in mediation grid
  const clientEl = document.getElementById('calc-client');
  const commissionEl = document.getElementById('calc-commission');
  const providerEl = document.getElementById('calc-provider');

  if (clientEl) clientEl.textContent = fmt(clientRefund);
  if (commissionEl) commissionEl.textContent = data.commission === '—' ? '—' : fmt(commission);
  if (providerEl) providerEl.textContent = data.commission === '—' ? fmt(providerPortion) : fmt(providerPayout);

  // Auto-update decision button active state
  const decisionButtons = document.querySelectorAll('.decision button');
  if (decisionButtons.length >= 3) {
    decisionButtons.forEach(btn => btn.classList.remove('active'));
    if (pct === 0) {
      // Liberar proveedor
      const releaseBtn = [...decisionButtons].find(b => b.textContent.toLowerCase().includes('liberar'));
      if (releaseBtn) releaseBtn.classList.add('active');
    } else if (pct === 100) {
      // Reembolso total
      const refundBtn = [...decisionButtons].find(b => b.textContent.toLowerCase().includes('total'));
      if (refundBtn) refundBtn.classList.add('active');
    } else {
      // Reembolso parcial
      const partialBtn = [...decisionButtons].find(b => b.textContent.toLowerCase().includes('parcial'));
      if (partialBtn) partialBtn.classList.add('active');
    }
  }

  // Auto-fill textarea messages based on dynamic mediation percentage
  const modal = document.getElementById('resolution-modal');
  if (modal) {
    const textareas = modal.querySelectorAll('.step textarea');
    if (textareas.length >= 2) {
      if (pct === 0) {
        textareas[0].value = `Estimado cliente, tras la revisión minuciosa del caso por nuestro departamento de calidad, hemos resuelto liberar la totalidad de los fondos al proveedor ya que el servicio se considera completado bajo las normativas vigentes.`;
        textareas[1].value = `Resolución de caso ${data.id}: Payout total de ${fmt(baseAmount)} liberado al proveedor. Justificación: Fugas resueltas en plazo o servicio validado.`;
      } else if (pct === 100) {
        textareas[0].value = `Estimado cliente, de acuerdo con la revisión de tu caso de soporte, hemos aprobado un reembolso total de ${fmt(baseAmount)} a tu favor. El dinero se reflejará en tu método de pago original en breve.`;
        textareas[1].value = `Resolución de caso ${data.id}: Reembolso total del 100% aprobado a favor del cliente. Motivo: Incumplimiento total del proveedor o falta de asistencia.`;
      } else {
        textareas[0].value = `Estimado cliente, de acuerdo con la revisión de nuestro departamento de calidad, hemos aprobado una mediación y reembolso parcial del ${pct}% a tu favor por los conceptos no terminados del servicio. Recibirás ${fmt(clientRefund)} en tu cuenta.`;
        textareas[1].value = `Resolución de caso ${data.id}: Mediación del ${pct}% aplicada. Distribución: Cliente recibe ${fmt(clientRefund)}, Proveedor recibe ${fmt(providerPayout)} (Comisión PRONTO: ${fmt(commission)}).`;
      }
    }
  }
}

function closeResolution() {
  const modal = document.getElementById('resolution-modal');
  if (modal) modal.classList.remove('open');
}

function selectDecision(btn) {
  document.querySelectorAll('.decision button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// Attach click event for decision buttons inside resolution modal
document.querySelectorAll('.decision button').forEach(btn => {
  btn.addEventListener('click', function() {
    selectDecision(this);
  });
});

function applyResolution() {
  const data = casesData[activeCaseId];
  if (!data) return;

  const modal = document.getElementById('resolution-modal');
  let clientMsg = '';
  let noteMsg = '';
  let selectedDecisionType = 'Resolución';

  if (modal) {
    const textareas = modal.querySelectorAll('.step textarea');
    if (textareas.length >= 2) {
      clientMsg = textareas[0].value;
      noteMsg = textareas[1].value;
    }

    const activeDecisionBtn = modal.querySelector('.decision button.active');
    if (activeDecisionBtn) {
      selectedDecisionType = activeDecisionBtn.textContent;
    }
  }

  // Mark Case as Resolved in Database
  data.status = 'Resuelto';
  data.checklist.finalMsg = true;
  data.checklist.evProvider = true;

  // Store dynamic resolution details for historical feed and feedback
  data.resolutionLog = {
    decision: selectedDecisionType,
    clientMessage: clientMsg,
    auditNote: noteMsg || 'Resolución aplicada por el agente de soporte.',
    resolvedAt: 'Hoy ' + new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
    agentId: '#AG-88'
  };

  // Add final system status log
  data.chat.push({
    sender: 'system',
    text: `Caso resuelto y cerrado por el centro de mando. Decisión: ${selectedDecisionType}.`,
    meta: 'Sistema · Ahora'
  });

  // Add internal audit note
  data.chat.push({
    sender: 'note',
    text: noteMsg || 'Resolución aplicada por el agente de soporte.',
    meta: 'Nota de Auditoría · Ahora'
  });

  // Send message to client
  if (clientMsg) {
    data.chat.push({
      sender: 'agent',
      name: 'PRONTO Soporte a Cliente',
      text: clientMsg,
      meta: 'Agente · Ahora'
    });
  }

  // Push newly resolved case to recent reconciliations table in Dinero page
  const reconciliationsTbody = document.getElementById('dinero-recent-reconciliations-tbody');
  if (reconciliationsTbody) {
    const newRowHtml = `
      <tr>
        <td style="font-family: var(--font-mono)">${data.id}</td>
        <td>${data.client.name}</td>
        <td>${data.provider.name}</td>
        <td>${data.amount}</td>
        <td>${selectedDecisionType}</td>
        <td>${noteMsg || 'Resolución aplicada por el agente de soporte.'}</td>
        <td>Hoy</td>
        <td><span class="status-pill ok">Cerrado</span></td>
      </tr>
    `;
    reconciliationsTbody.insertAdjacentHTML('afterbegin', newRowHtml);
  }

  closeResolution();
  
  // Re-render UI
  renderCaseQueue();
  loadCaseDetails(activeCaseId);

  // Success alert
  alert(`Caso ${data.id} cerrado con éxito como: ${selectedDecisionType}`);
}

// --- LIGHTBOX ENGINE ---

function openLightbox(title, meta) {
  const lightbox = document.getElementById('lightbox-modal');
  if (!lightbox) return;

  const titleEl = lightbox.querySelector('.lightbox-meta h4');
  const metaEl = lightbox.querySelector('.lightbox-meta p');
  
  if (titleEl) titleEl.textContent = title;
  if (metaEl) metaEl.textContent = meta;

  lightbox.classList.add('open');
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  if (lightbox) lightbox.classList.remove('open');
}

// --- AI ANALYTICS DRAWER & CHAT ENGINE ---

function openAiDrawer() {
  document.getElementById('ai-overlay').classList.add('open');
  document.getElementById('ai-panel').classList.add('open');
  
  // Set starting message if empty
  const aiChatHistory = document.querySelector('.ai-chat-history');
  if (aiChatHistory && aiChatHistory.children.length === 0) {
    aiChatHistory.innerHTML = `
      <div class="ai-chat-msg assistant">
        Hola Gian Carlo, soy el Copiloto de Inteligencia Artificial de PRONTO. He analizado el dashboard y puedo ayudarte a tomar decisiones sobre los tickets de soporte activos, finanzas o rendimiento técnico de la plataforma. ¿En qué deseas que me enfoque?
      </div>
    `;
  }
}

function closeAiDrawer() {
  document.getElementById('ai-overlay').classList.remove('open');
  document.getElementById('ai-panel').classList.remove('open');
}

// Send preloaded analytical prompt from dashboard AI buttons
function sendPrompt(promptText) {
  openAiDrawer();
  
  const aiChatHistory = document.querySelector('.ai-chat-history');
  if (!aiChatHistory) return;

  // Add user prompt message
  aiChatHistory.insertAdjacentHTML('beforeend', `
    <div class="ai-chat-msg user">${promptText}</div>
  `);
  
  aiChatHistory.scrollTop = aiChatHistory.scrollHeight;

  // Simulate typing & response
  aiChatHistory.insertAdjacentHTML('beforeend', `
    <div class="ai-chat-msg assistant typing"><i class="ti ti-loader rotate"></i> Analizando el estado operacional de PRONTO...</div>
  `);
  
  aiChatHistory.scrollTop = aiChatHistory.scrollHeight;

  setTimeout(() => {
    const typing = aiChatHistory.querySelector('.typing');
    if (typing) typing.remove();

    let response = '';
    
    if (promptText.includes('dashboard')) {
      response = `
        <h3>Análisis del Estado del Dashboard (PRONTO - Staging)</h3><br>
        He identificado 3 puntos críticos que requieren atención inmediata en el Founder Home:
        <ol style="margin-left:16px; margin-top:6px">
          <li><strong>Disputa D-0089 ($3,200 retenidos):</strong> El SLA expiró hace 48 horas. María García (cliente) presentó fotos válidas. El proveedor no tiene evidencia debido al error 503 de Firebase Storage. <em>Recomendación: Aplicar reembolso parcial del 50% al cliente para desbloquear el caso.</em></li>
          <li><strong>Payout Fallido TKT-0312 ($2,850):</strong> El banco rechazó la SPEI por CLABE errónea de PlomeroEfraín. <em>Recomendación: Enviar mensaje inmediato solicitando CLABE.</em></li>
          <li><strong>Proveedor "EléctricistaRP" bajo riesgo:</strong> Acumula 4 quejas graves en 7 días y un score de 2.1/5. <em>Recomendación: Activar suspensión preventiva en el panel de Marketplace.</em></li>
        </ol>
      `;
    } else if (promptText.includes('soporte')) {
      response = `
        <h3>Estrategia de Resolución de Soporte Vivo</h3><br>
        Actualmente hay 34 tickets de soporte en cola. El 70% de ellos se debe a disputas por trabajos incompletos en la categoría <strong>Plomería</strong> y fallos técnicos de subida de archivos (Storage error 503).
        <br><br>
        <strong>Acciones sugeridas:</strong>
        <ul style="margin-left:16px; margin-top:6px">
          <li>Priorizar los 4 casos vencidos por SLA en la pestaña de soporte vivo.</li>
          <li>Enviar un webhook de reintento técnico para el módulo de Firebase Storage para recuperar evidencias fotográficas corruptas.</li>
          <li>Ejecutar la resolución del caso D-0089 utilizando el borrador de IA sugerido para mantener la confianza del cliente María García.</li>
        </ul>
      `;
    } else {
      response = `He evaluado los KPIs operacionales de hoy: contamos con 203 proveedores activos y 127 solicitudes creadas. La conversión es sólida (70%) pero el cuello de botella está en la resolución ágil de reclamos de pago. ¿Deseas que prepare una plantilla de mensaje para el proveedor en disputa?`;
    }

    aiChatHistory.insertAdjacentHTML('beforeend', `
      <div class="ai-chat-msg assistant">${response}</div>
    `);
    aiChatHistory.scrollTop = aiChatHistory.scrollHeight;
  }, 1200);
}

// Ask custom question to AI copilot in the drawer
function askAiCopilot() {
  const input = document.querySelector('.ai-input');
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  const aiChatHistory = document.querySelector('.ai-chat-history');
  if (!aiChatHistory) return;

  // Add User message
  aiChatHistory.insertAdjacentHTML('beforeend', `
    <div class="ai-chat-msg user">${text}</div>
  `);
  
  input.value = '';
  aiChatHistory.scrollTop = aiChatHistory.scrollHeight;

  // Typing simulator
  aiChatHistory.insertAdjacentHTML('beforeend', `
    <div class="ai-chat-msg assistant typing"><i class="ti ti-loader rotate"></i> Procesando tu consulta...</div>
  `);
  aiChatHistory.scrollTop = aiChatHistory.scrollHeight;

  setTimeout(() => {
    const typing = aiChatHistory.querySelector('.typing');
    if (typing) typing.remove();

    let reply = `He procesado tu pregunta: "${text}". Analizando la base de datos de PRONTO, te confirmo que la tasa de cancelaciones de esta semana en Plomería es del 31% debido a la escasez de oferta en las zonas norte de la Ciudad de México. Te sugiero lanzar un incentivo de bonificación del 10% para proveedores que tomen servicios en Ecatepec e Iztapalapa hoy.`;
    
    // Exact answers
    if (text.toLowerCase().includes('d-0089') || text.toLowerCase().includes('maria')) {
      reply = `Sobre el caso <strong>D-0089</strong>: Es una disputa crítica de $3,200. María García reporta que el electricista (EléctricistaRP) instaló solo 2 de 4 contactos. Te aconsejo abrir la <strong>Resolución Guiada</strong> y seleccionar "Reembolso parcial", ya que las fotos de María avalan el trabajo incompleto y el electricista no presentó pruebas en el periodo reglamentario.`;
    } else if (text.toLowerCase().includes('salud') || text.toLowerCase().includes('error')) {
      reply = `Alerta Técnica: Hay 3 errores críticos de red en el módulo Stripe Checkout que afectaron a 7 usuarios hoy. El equipo de TI ya está monitoreando el webhook. Además, el Firebase Storage tiene 5 fallos (error 503) bloqueando la subida de pruebas de disputas.`;
    }

    aiChatHistory.insertAdjacentHTML('beforeend', `
      <div class="ai-chat-msg assistant">${reply}</div>
    `);
    aiChatHistory.scrollTop = aiChatHistory.scrollHeight;
  }, 1000);
}

// Navigates from geographical CDMX map case click to open a premium MapPopup card above the pin
let currentMapPopup = null;

function openCaseFromMap(id, event) {
  if (event) event.stopPropagation();
  
  // Close any existing popup first
  closeMapPopup();

  const mapCanvas = document.getElementById('cdmx-map-canvas');
  if (!mapCanvas) return;

  const data = casesData[id];
  let title = id;
  let categoryText = 'Disputa de Operación';
  let statusText = 'En revisión';
  let detailsText = 'Revisando evidencias de servicio.';

  if (data) {
    title = `${data.type} · ${data.id}`;
    categoryText = `${data.category} · ${data.amount}`;
    statusText = data.status;
    detailsText = data.recommendation ? data.recommendation.action : 'Caso en mediación activa.';
  } else {
    // Standard mock data for successful pins or general chats
    if (id === 'CHAT-4821') {
      title = 'Soporte · CHAT-4821';
      categoryText = 'Consulta de Tarifa';
      statusText = 'Activo';
      detailsText = 'Cliente pregunta si el recargo dominical es válido.';
    } else if (id === 'santa-fe') {
      title = 'Servicio Completado';
      categoryText = 'Cerrajería · $850';
      statusText = 'Exitoso';
      detailsText = 'Satisfacción: 5.0 ★. Match en 2 min.';
    } else if (id === 'narvarte') {
      title = 'Servicio Completado';
      categoryText = 'Plomería · $650';
      statusText = 'Exitoso';
      detailsText = 'Satisfacción: 4.8 ★. Proveedor verificado.';
    } else if (id === 'polanco') {
      title = 'Servicio Completado';
      categoryText = 'Jardinería · $1,200';
      statusText = 'Exitoso';
      detailsText = 'Satisfacción: 4.9 ★. Trabajo completado.';
    }
  }

  // Get pin coordinates dynamically to position popup right above it
  let topPos = '45%';
  let leftPos = '50%';
  const pinEl = document.querySelector(`.map-pin[onclick*="'${id}'"]`);
  if (pinEl) {
    topPos = pinEl.style.top;
    leftPos = pinEl.style.left;
  }

  const popupHtml = `
    <div class="map-popup-card" id="active-map-popup" style="top: calc(${topPos} - 150px); left: ${leftPos};">
      <button class="map-popup-close" onclick="closeMapPopup(event)" aria-label="Cerrar ventana emergente">
        <i class="ti ti-x"></i>
      </button>
      <div class="map-popup-content">
        <h4>${title}</h4>
        <p><strong>Categoría:</strong> ${categoryText}</p>
        <p><strong>Estado:</strong> ${statusText}</p>
        <p><strong>Detalle:</strong> ${detailsText}</p>
        ${data || id.startsWith('TKT') || id.startsWith('D-') ? `
          <button class="map-popup-btn" onclick="navigateToSoporte('${id}')">
            <i class="ti ti-external-link"></i> Ver en Soporte Vivo
          </button>
        ` : ''}
      </div>
    </div>
  `;

  const mapZoomContent = document.getElementById('cdmx-map-zoom-content');
  if (mapZoomContent) {
    mapZoomContent.insertAdjacentHTML('beforeend', popupHtml);
  } else {
    mapCanvas.insertAdjacentHTML('beforeend', popupHtml);
  }
  currentMapPopup = document.getElementById('active-map-popup');
}

function closeMapPopup(event) {
  if (event) event.stopPropagation();
  const popup = document.getElementById('active-map-popup');
  if (popup) {
    popup.remove();
  }
  currentMapPopup = null;
}

function navigateToSoporte(id) {
  closeMapPopup();
  
  // 1. Switch to 'soporte' workspace page
  switchPage('soporte');
  
  // 2. Clear sidebar search input so targeted ticket is 100% visible
  const searchInput = document.getElementById('queue-search-input');
  if (searchInput) searchInput.value = '';
  
  // 3. Highlight case and load chats/details
  selectCase(id);
}

// Handle global calendar period change
function handlePeriodChange(period) {
  const dayPicker = document.getElementById('custom-date-picker');
  const monthPicker = document.getElementById('custom-month-picker');
  const yearPicker = document.getElementById('custom-year-picker');
  
  // Hide all custom picker inputs
  if (dayPicker) dayPicker.style.display = 'none';
  if (monthPicker) monthPicker.style.display = 'none';
  if (yearPicker) yearPicker.style.display = 'none';
  
  if (period === 'custom-day') {
    if (dayPicker) {
      dayPicker.style.display = 'inline-block';
      dayPicker.focus();
    }
  } else if (period === 'custom-month') {
    if (monthPicker) {
      monthPicker.style.display = 'inline-block';
      monthPicker.focus();
    }
  } else if (period === 'custom-year') {
    if (yearPicker) {
      yearPicker.style.display = 'inline-block';
      yearPicker.focus();
    }
  } else {
    // Standard periods
    updateStandardPeriodMetrics(period);
  }
}

// Handler for custom pickers change
function handleCustomDateSelect(value, type) {
  if (!value) return;
  const metrics = getDeterministicMetrics(value);
  renderPeriodMetrics(metrics, metrics.labelText);
}

// Dynamic seed-based deterministic metrics generator
function getDeterministicMetrics(seedString) {
  // Simple hash function
  let hash = 0;
  for (let i = 0; i < seedString.length; i++) {
    hash = seedString.charCodeAt(i) + ((hash << 5) - hash);
  }
  const absHash = Math.abs(hash);

  const isYear = seedString.length === 4;
  const isMonth = seedString.includes('-') && seedString.length === 7;
  const isDay = seedString.includes('-') && seedString.length === 10;

  let scale = 1;
  let labelText = seedString;

  if (isDay) {
    scale = 1;
    const parts = seedString.split('-');
    labelText = `${parts[2]}/${parts[1]}/${parts[0]}`;
  } else if (isMonth) {
    scale = 18.5;
    const parts = seedString.split('-');
    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const idx = parseInt(parts[1], 10) - 1;
    labelText = `${monthNames[idx] || parts[1]} ${parts[0]}`;
  } else if (isYear) {
    scale = 145;
    labelText = `Año ${seedString}`;
  }

  // Calculate values deterministically
  const gmvRaw = (absHash % 45000) + 18000;
  const gmv = Math.round(gmvRaw * scale);
  const revenue = Math.round(gmv * 0.15);
  const held = Math.round(revenue * 0.35);
  const payouts = Math.round(gmv * 0.83);
  const refunds = Math.round(gmv * 0.012);
  const failedPayouts = (absHash % 5) + 1;
  const failedAmt = failedPayouts * 1850;

  const requests = Math.round(((absHash % 120) + 90) * scale);
  const completed = Math.round(requests * 0.73);
  const cancelations = Math.round(requests * 0.16);
  const disputes = Math.round(requests * 0.045);
  const tickets = Math.round(requests * 0.22);
  const activeProviders = Math.round(((absHash % 80) + 140) * Math.min(scale, 2.5));

  // Marketplace metrics
  const mCustomers = Math.round(((absHash % 1500) + 1200) * Math.min(scale, 3.8));
  const mNewToday = Math.round(((absHash % 35) + 15) * scale);
  const mProviders = activeProviders;
  const mAvailable = Math.round(activeProviders * 0.45);
  const mPending = Math.round(activeProviders * 0.14);
  const mSuspended = Math.round(activeProviders * 0.02) + 1;

  // AI predictions recommendations
  const mRecompra = ((absHash % 80) / 10 + 30).toFixed(1);
  const mVipCount = Math.round(((absHash % 60) + 100) * Math.min(scale, 3.2));
  const mSlaVip = ((absHash % 50) / 10 + 92).toFixed(1);
  const mUtilizacion = ((absHash % 150) / 10 + 55).toFixed(1);
  const mChurn = ((absHash % 30) / 10 + 1.5).toFixed(1);
  
  const zones = ['Cuauhtémoc', 'Benito Juárez', 'Miguel Hidalgo', 'Coyoacán', 'Roma Norte', 'Polanco'];
  const mDeficitZone = `${zones[absHash % zones.length]} (Pico ${17 + (absHash % 5)}:00h)`;

  // Advanced KPIs
  const mMatchingVal = ((absHash % 40) / 10 + 6).toFixed(1) + 'm';
  const mRecurrentVal = ((absHash % 150) / 10 + 25).toFixed(1) + '%';
  const mLeakageVal = ((absHash % 40) / 10 + 1.2).toFixed(1) + '%';
  const mDamageVal = ((absHash % 25) / 100 + 0.05).toFixed(2) + '%';
  const mDelayVal = '+' + ((absHash % 50) / 10 + 2.5).toFixed(1) + ' min';
  const mRadiusVal = ((absHash % 30) / 10 + 1.8).toFixed(1) + ' km';
  const mLtvcacVal = ((absHash % 30) / 10 + 3.2).toFixed(1) + 'x';
  const mDeflectionVal = ((absHash % 180) / 10 + 55).toFixed(1) + '%';
  const mAdoptionVal = ((absHash % 150) / 10 + 75).toFixed(1) + '%';
  const mSharingVal = ((absHash % 8) / 100).toFixed(2) + '%';

  return {
    labelText: labelText,
    gmvVal: '$' + gmv.toLocaleString(),
    gmvNote: `<i class="ti ti-calendar-event"></i> Filtro: ${labelText}`,
    gmvNoteClass: 'purple',
    revenueVal: '$' + revenue.toLocaleString(),
    heldVal: '$' + held.toLocaleString(),
    payoutsVal: '$' + payouts.toLocaleString(),
    payoutsNote: `Liquidado en ${labelText}`,
    refundsVal: '$' + refunds.toLocaleString(),
    refundsNote: `<i class="ti ti-discount-check"></i> Reembolsado`,
    refundsNoteClass: 'green',
    failedPayoutsVal: failedPayouts.toString(),
    failedNote: `${failedPayouts} rebotados (${labelText})`,
    failedNoteClass: 'red',
    failedPayoutsFull: `${failedPayouts} · $${failedAmt.toLocaleString()}`,
    requests: requests.toLocaleString(),
    reqNote: `Demandas de servicio`,
    completed: completed.toLocaleString(),
    compNote: `${Math.round((completed / requests) * 100)}% conversión`,
    compNoteClass: 'green',
    cancelations: cancelations.toLocaleString(),
    cancNote: `${Math.round((cancelations / requests) * 100)}% tasa`,
    cancNoteClass: 'orange',
    disputes: disputes.toLocaleString(),
    dispNote: `${Math.round((disputes / requests) * 100)}% tasa ⚠`,
    dispNoteClass: 'red',
    tickets: tickets.toLocaleString(),
    tickNote: 'Soporte activo',
    tickNoteClass: 'orange',
    activeProviders: activeProviders.toLocaleString(),
    provNote: 'En ruta',
    
    // Marketplace KPIs
    mCustomers: mCustomers.toLocaleString(),
    mCustNote: `Clientes en ${labelText}`,
    mCustNoteClass: 'purple',
    mNewToday: mNewToday.toLocaleString(),
    mNewNote: `Altas en ${labelText}`,
    mProviders: mProviders.toLocaleString(),
    mProvNote: 'Conectados',
    mAvailable: mAvailable.toLocaleString(),
    mAvailNote: 'Listos para servicio',
    mAvailNoteClass: 'green',
    mPending: mPending.toLocaleString(),
    mPendNote: 'Verificación pendiente',
    mPendNoteClass: 'orange',
    mSuspended: mSuspended.toLocaleString(),
    mSuspNote: 'Suspendidos temporalmente',
    mSuspNoteClass: 'red',

    // Recommendations metrics
    mRecompra: mRecompra,
    mVipCount: mVipCount,
    mSlaVip: mSlaVip,
    mUtilizacion: mUtilizacion,
    mChurn: mChurn,
    mDeficitZone: mDeficitZone,

    // Advanced KPIs
    mMatchingVal: mMatchingVal,
    mRecurrentVal: mRecurrentVal,
    mLeakageVal: mLeakageVal,
    mDamageVal: mDamageVal,
    mDelayVal: mDelayVal,
    mRadiusVal: mRadiusVal,
    mLtvcacVal: mLtvcacVal,
    mDeflectionVal: mDeflectionVal,
    mAdoptionVal: mAdoptionVal,
    mSharingVal: mSharingVal
  };
}

function updateStandardPeriodMetrics(period) {
  const dataset = {
    'Hoy': {
      labelText: 'Hoy',
      gmvVal: '$48,320', gmvNote: '<i class="ti ti-trending-up" aria-hidden="true"></i> +12% vs ayer', gmvNoteClass: 'green',
      revenueVal: '$7,248', heldVal: '$21,400', payoutsVal: '$198,320', payoutsNote: 'Este mes',
      refundsVal: '$4,180', refundsNote: '<i class="ti ti-trending-up" aria-hidden="true"></i> +2 esta semana', refundsNoteClass: 'red',
      failedPayoutsVal: '3', failedNote: 'Requieren acción', failedNoteClass: 'red', failedPayoutsFull: '3 · $7,610',
      requests: '127', reqNote: 'Flujo normal', completed: '89', compNote: '70% conversión', compNoteClass: 'green',
      cancelations: '21', cancNote: '16.5% tasa', cancNoteClass: 'orange', disputes: '11', dispNote: '8.7% tasa ⚠', dispNoteClass: 'red',
      tickets: '34', tickNote: 'Carga alta', tickNoteClass: 'red', activeProviders: '203', provNote: 'En ruta',
      mCustomers: '1,840', mCustNote: '+5% esta semana', mCustNoteClass: 'green', mNewToday: '23', mNewNote: 'Onboarding exitoso',
      mProviders: '203', mProvNote: 'Conectados', mAvailable: '87', mAvailNote: 'Listos para servicio', mAvailNoteClass: 'green',
      mPending: '14', mPendNote: 'En onboarding', mPendNoteClass: 'orange', mSuspended: '3', mSuspNote: 'Por bajas calificaciones', mSuspNoteClass: 'red',
      mRecompra: '34.0', mVipCount: '142', mSlaVip: '94.8', mUtilizacion: '64.5', mChurn: '3.1', mDeficitZone: 'Cuauhtémoc (Pico 19:00h)',
      mMatchingVal: '8.2m', mRecurrentVal: '34%', mLeakageVal: '2.4%', mDamageVal: '0.12%', mDelayVal: '+4.2 min', mRadiusVal: '2.8 km', mLtvcacVal: '4.8x', mDeflectionVal: '68.2%', mAdoptionVal: '84.5%', mSharingVal: '0.0%'
    },
    'Esta semana': {
      labelText: 'Esta semana',
      gmvVal: '$218,450', gmvNote: '<i class="ti ti-trending-up" aria-hidden="true"></i> +15% vs sem. ant.', gmvNoteClass: 'green',
      revenueVal: '$32,767', heldVal: '$34,500', payoutsVal: '$182,320', payoutsNote: 'Esta semana',
      refundsVal: '$12,450', refundsNote: '<i class="ti ti-trending-up" aria-hidden="true"></i> +8 vs sem. ant.', refundsNoteClass: 'red',
      failedPayoutsVal: '5', failedNote: '2 resueltos hoy', failedNoteClass: 'green', failedPayoutsFull: '5 · $11,400',
      requests: '854', reqNote: 'Alta demanda', completed: '612', compNote: '71.6% conversión', compNoteClass: 'green',
      cancelations: '142', cancNote: '16.6% tasa', cancNoteClass: 'orange', disputes: '38', dispNote: '4.4% tasa', dispNoteClass: 'green',
      tickets: '112', tickNote: 'Carga moderada', tickNoteClass: 'orange', activeProviders: '245', provNote: 'Promedio activo',
      mCustomers: '2,150', mCustNote: '+12% este mes', mCustNoteClass: 'green', mNewToday: '142', mNewNote: 'Esta semana',
      mProviders: '245', mProvNote: 'Conectados', mAvailable: '112', mAvailNote: 'Fin de semana pico', mAvailNoteClass: 'green',
      mPending: '28', mPendNote: 'Por verificar', mPendNoteClass: 'orange', mSuspended: '4', mSuspNote: 'Por SLA vencido', mSuspNoteClass: 'red',
      mRecompra: '35.8', mVipCount: '215', mSlaVip: '93.5', mUtilizacion: '68.2', mChurn: '2.8', mDeficitZone: 'Roma Norte (Pico 18:00h)',
      mMatchingVal: '9.5m', mRecurrentVal: '32.4%', mLeakageVal: '2.1%', mDamageVal: '0.08%', mDelayVal: '+5.1 min', mRadiusVal: '3.1 km', mLtvcacVal: '4.5x', mDeflectionVal: '65.8%', mAdoptionVal: '81.2%', mSharingVal: '0.05%'
    },
    'Este mes': {
      labelText: 'Este mes',
      gmvVal: '$312,850', gmvNote: '<i class="ti ti-trending-down" aria-hidden="true"></i> -3% vs mes ant.', gmvNoteClass: 'red',
      revenueVal: '$46,928', heldVal: '$21,400', payoutsVal: '$198,320', payoutsNote: 'Este mes',
      refundsVal: '$4,180', refundsNote: '<i class="ti ti-trending-up" aria-hidden="true"></i> +2 esta semana', refundsNoteClass: 'red',
      failedPayoutsVal: '3', failedNote: 'Requieren acción', failedNoteClass: 'red', failedPayoutsFull: '3 · $7,610',
      requests: '3,450', reqNote: 'Carga normal', completed: '2,890', compNote: '83.7% conversión', compNoteClass: 'green',
      cancelations: '410', cancNote: '11.8% tasa', cancNoteClass: 'green', disputes: '112', dispNote: '3.2% tasa', dispNoteClass: 'green',
      tickets: '340', tickNote: 'Carga stable', tickNoteClass: 'green', activeProviders: '280', provNote: 'Onboarding récord',
      mCustomers: '3,450', mCustNote: '+18% vs trimestre ant.', mCustNoteClass: 'green', mNewToday: '540', mNewNote: 'Este mes',
      mProviders: '280', mProvNote: 'Registrados', mAvailable: '142', mAvailNote: 'Promedio mensual', mAvailNoteClass: 'green',
      mPending: '45', mPendNote: 'En revisión de antecedentes', mPendNoteClass: 'orange', mSuspended: '12', mSuspNote: 'Por fraude / baja nota', mSuspNoteClass: 'red',
      mRecompra: '34.2', mVipCount: '340', mSlaVip: '95.0', mUtilizacion: '64.5', mChurn: '3.1', mDeficitZone: 'Benito Juárez (Pico 19:00h)',
      mMatchingVal: '8.2m', mRecurrentVal: '34.2%', mLeakageVal: '2.4%', mDamageVal: '0.12%', mDelayVal: '+4.2 min', mRadiusVal: '2.8 km', mLtvcacVal: '4.8x', mDeflectionVal: '68.2%', mAdoptionVal: '84.5%', mSharingVal: '0.02%'
    },
    'Este año': {
      labelText: 'Este año',
      gmvVal: '$3,745,200', gmvNote: '<i class="ti ti-trending-up" aria-hidden="true"></i> +24% vs año ant.', gmvNoteClass: 'green',
      revenueVal: '$561,780', heldVal: '$18,700', payoutsVal: '$3,180,450', payoutsNote: 'Acumulado anual',
      refundsVal: '$48,320', refundsNote: '1.2% del GMV anual', refundsNoteClass: 'green',
      failedPayoutsVal: '24', failedNote: 'Todos solucionados', failedNoteClass: 'green', failedPayoutsFull: '24 · $45,800',
      requests: '42,100', reqNote: 'Crecimiento exponencial', completed: '36,450', compNote: '86.5% conversión', compNoteClass: 'green',
      cancelations: '3,890', cancNote: '9.2% tasa', cancNoteClass: 'green', disputes: '980', dispNote: '2.3% tasa de disputa', dispNoteClass: 'green',
      tickets: '4,100', tickNote: 'Resueltos por soporte', tickNoteClass: 'green', activeProviders: '480', provNote: 'Socio conductor verificado',
      mCustomers: '12,450', mCustNote: 'Tasa de retención 68%', mCustNoteClass: 'green', mNewToday: '4,850', mNewNote: 'Onboardings 2026',
      mProviders: '480', mProvNote: 'Afiliados activos', mAvailable: '380', mAvailNote: 'Reducción de tiempos', mAvailNoteClass: 'green',
      mPending: '110', mPendNote: 'Onboarding trimestral', mPendNoteClass: 'orange', mSuspended: '34', mSuspNote: 'Baneo definitivo por fraudes', mSuspNoteClass: 'red',
      mRecompra: '38.5', mVipCount: '1240', mSlaVip: '96.2', mUtilizacion: '71.5', mChurn: '2.1', mDeficitZone: 'Coyoacán (Pico 20:00h)',
      mMatchingVal: '7.8m', mRecurrentVal: '38.5%', mLeakageVal: '1.8%', mDamageVal: '0.05%', mDelayVal: '+3.8 min', mRadiusVal: '2.4 km', mLtvcacVal: '5.2x', mDeflectionVal: '72.1%', mAdoptionVal: '88.3%', mSharingVal: '0.01%'
    }
  };

  const d = dataset[period];
  if (d) {
    renderPeriodMetrics(d, period);
  }
}

function renderPeriodMetrics(d, labelValue) {
  // Update UI Section Titles to match selected timeframe
  const finLabel = document.getElementById('kpi-financial-title');
  const opeLabel = document.getElementById('kpi-operational-title');
  if (finLabel) finLabel.textContent = `KPIs financieros · ${labelValue}`;
  if (opeLabel) opeLabel.textContent = `KPIs operativos · ${labelValue}`;

  // Update Dinero section title
  const dineroTitle = document.getElementById('dinero-title');
  if (dineroTitle) dineroTitle.textContent = `KPIs financieros · ${labelValue}`;

  // Render Founder Home Financial updates
  const gmvValEl = document.getElementById('kpi-gmv-val');
  const gmvNoteEl = document.getElementById('kpi-gmv-note');
  if (gmvValEl) gmvValEl.textContent = d.gmvVal;
  if (gmvNoteEl) {
    gmvNoteEl.innerHTML = d.gmvNote;
    gmvNoteEl.className = 'card-note ' + (d.gmvNoteClass || '');
  }

  const revValEl = document.getElementById('kpi-revenue-val');
  if (revValEl) revValEl.textContent = d.revenueVal;

  const revMonthEl = document.getElementById('kpi-revenue-month-val');
  if (revMonthEl) {
    revMonthEl.textContent = (labelValue === 'Hoy' || labelValue === 'Este mes') ? '$46,928' : d.revenueVal;
  }

  const heldEl = document.getElementById('kpi-held-val');
  if (heldEl) heldEl.textContent = d.heldVal;

  const payoutsEl = document.getElementById('kpi-payouts-val');
  const payoutsNoteEl = document.getElementById('kpi-payouts-note');
  if (payoutsEl) payoutsEl.textContent = d.payoutsVal;
  if (payoutsNoteEl) payoutsNoteEl.textContent = d.payoutsNote;

  const refundsEl = document.getElementById('kpi-refunds-val');
  const refundsNoteEl = document.getElementById('kpi-refunds-note');
  if (refundsEl) refundsEl.textContent = d.refundsVal;
  if (refundsNoteEl) {
    refundsNoteEl.innerHTML = d.refundsNote;
    refundsNoteEl.className = 'card-note ' + (d.refundsNoteClass || '');
  }

  const failedEl = document.getElementById('kpi-failed-val');
  const failedNoteEl = document.getElementById('kpi-failed-note');
  if (failedEl) failedEl.textContent = d.failedPayoutsVal;
  if (failedNoteEl) {
    failedNoteEl.innerHTML = d.failedNote;
    failedNoteEl.className = 'card-note ' + (d.failedNoteClass || '');
  }

  // Render Founder Home Operational updates
  const reqEl = document.getElementById('kpi-requests-val');
  const reqNoteEl = document.getElementById('kpi-requests-note');
  if (reqEl) reqEl.textContent = d.requests;
  if (reqNoteEl) reqNoteEl.textContent = d.reqNote;

  const compEl = document.getElementById('kpi-completed-val');
  const compNoteEl = document.getElementById('kpi-completed-note');
  if (compEl) compEl.textContent = d.completed;
  if (compNoteEl) {
    compNoteEl.innerHTML = d.compNote;
    compNoteEl.className = 'card-note ' + (d.compNoteClass || '');
  }

  const cancEl = document.getElementById('kpi-cancelations-val');
  const cancNoteEl = document.getElementById('kpi-cancelations-note');
  if (cancEl) cancEl.textContent = d.cancelations;
  if (cancNoteEl) {
    cancNoteEl.innerHTML = d.cancNote;
    cancNoteEl.className = 'card-note ' + (d.cancNoteClass || '');
  }

  const dispEl = document.getElementById('kpi-disputes-val');
  const dispNoteEl = document.getElementById('kpi-disputes-note');
  if (dispEl) dispEl.textContent = d.disputes;
  if (dispNoteEl) {
    dispNoteEl.innerHTML = d.dispNote;
    dispNoteEl.className = 'card-note ' + (d.dispNoteClass || '');
  }

  const tickEl = document.getElementById('kpi-tickets-val');
  const tickNoteEl = document.getElementById('kpi-tickets-note');
  if (tickEl) tickEl.textContent = d.tickets;
  if (tickNoteEl) {
    tickNoteEl.innerHTML = d.tickNote;
    tickNoteEl.className = 'card-note ' + (d.tickNoteClass || '');
  }

  const provEl = document.getElementById('kpi-providers-val');
  const provNoteEl = document.getElementById('kpi-providers-note');
  if (provEl) provEl.textContent = d.activeProviders;
  if (provNoteEl) provNoteEl.textContent = d.provNote;

  // Render Dinero Section updates
  const dGmvTotal = document.getElementById('dinero-gmv-total');
  const dGmvHoy = document.getElementById('dinero-gmv-hoy');
  const dRevenue = document.getElementById('dinero-revenue');
  const dComision = document.getElementById('dinero-comision');
  const dTicket = document.getElementById('dinero-ticket-promedio');
  const dRetenido = document.getElementById('dinero-retenido');
  const dRetenido48h = document.getElementById('dinero-retenido-48h');
  const dPayouts = document.getElementById('dinero-payouts-liberados');
  const dFailed = document.getElementById('dinero-payouts-fallidos');
  const dReembolsos = document.getElementById('dinero-reembolsos');
  const dPagosFallidos = document.getElementById('dinero-pagos-fallidos');
  const dEnDisputa = document.getElementById('dinero-en-disputa');
  
  // New Advanced Metrics
  const dNetTake = document.getElementById('dinero-net-take-rate');
  const dAvgResolution = document.getElementById('dinero-avg-resolution-time');
  const dSpeiBounce = document.getElementById('dinero-spei-bounce-rate');
  const dStripeBalance = document.getElementById('dinero-stripe-balance');

  if (dGmvTotal) dGmvTotal.textContent = d.gmvVal;
  if (dGmvHoy) dGmvHoy.textContent = d.failedPayoutsVal === '3' ? '$48,320' : '$' + Math.round(parseFloat(d.gmvVal.replace(/[^0-9]/g, '')) * 0.15).toLocaleString();
  if (dRevenue) dRevenue.textContent = d.revenueVal;
  if (dComision) dComision.textContent = '15%';
  if (dTicket) dTicket.textContent = '$543';
  if (dRetenido) dRetenido.textContent = d.heldVal;
  if (dRetenido48h) dRetenido48h.textContent = '$' + Math.round(parseFloat(d.heldVal.replace(/[^0-9]/g, '')) * 0.57).toLocaleString();
  if (dPayouts) dPayouts.textContent = d.payoutsVal;
  if (dFailed) dFailed.textContent = d.failedPayoutsFull || d.failedPayoutsVal;
  if (dReembolsos) dReembolsos.textContent = d.refundsVal;
  if (dPagosFallidos) dPagosFallidos.textContent = (parseInt(d.failedPayoutsVal, 10) * 2 + 1).toString();
  if (dEnDisputa) dEnDisputa.textContent = '$' + Math.round(parseFloat(d.heldVal.replace(/[^0-9]/g, '')) * 0.38).toLocaleString();

  // Dynamic calculations for advanced metrics based on selected period's GMV
  const baseGmvNum = parseFloat(d.gmvVal.replace(/[^0-9]/g, '')) || 100000;
  if (dNetTake) dNetTake.textContent = '$' + Math.round(baseGmvNum * 0.022).toLocaleString();
  if (dAvgResolution) dAvgResolution.textContent = (baseGmvNum % 2 === 0 ? '1.8' : '2.3') + ' días';
  if (dSpeiBounce) dSpeiBounce.textContent = (baseGmvNum % 3 === 0 ? '3.1' : '3.6') + '%';
  if (dStripeBalance) dStripeBalance.textContent = '$' + Math.round(baseGmvNum * 0.15).toLocaleString();

  // Render Marketplace Card updates
  const mCustEl = document.getElementById('m-cust-val');
  const mCustNoteEl = document.getElementById('m-cust-note');
  if (mCustEl) mCustEl.textContent = d.mCustomers;
  if (mCustNoteEl) {
    mCustNoteEl.textContent = d.mCustNote;
    mCustNoteEl.className = 'card-note ' + (d.mCustNoteClass || '');
  }

  const mNewEl = document.getElementById('m-new-val');
  const mNewNoteEl = document.getElementById('m-new-note');
  if (mNewEl) mNewEl.textContent = d.mNewToday;
  if (mNewNoteEl) mNewNoteEl.textContent = d.mNewNote;

  const mProvEl = document.getElementById('m-prov-val');
  const mProvNoteEl = document.getElementById('m-prov-note');
  if (mProvEl) mProvEl.textContent = d.mProviders;
  if (mProvNoteEl) mProvNoteEl.textContent = d.mProvNote;

  const mAvailEl = document.getElementById('m-avail-val');
  const mAvailNoteEl = document.getElementById('m-avail-note');
  if (mAvailEl) mAvailEl.textContent = d.mAvailable;
  if (mAvailNoteEl) {
    mAvailNoteEl.textContent = d.mAvailNote;
    mAvailNoteEl.className = 'card-note ' + (d.mAvailNoteClass || '');
  }

  const mPendEl = document.getElementById('m-pend-val');
  const mPendNoteEl = document.getElementById('m-pend-note');
  if (mPendEl) mPendEl.textContent = d.mPending;
  if (mPendNoteEl) {
    mPendNoteEl.textContent = d.mPendNote;
    mPendNoteEl.className = 'card-note ' + (d.mPendNoteClass || '');
  }

  const mSuspEl = document.getElementById('m-susp-val');
  const mSuspNoteEl = document.getElementById('m-susp-note');
  if (mSuspEl) mSuspEl.textContent = d.mSuspended;
  if (mSuspNoteEl) {
    mSuspNoteEl.textContent = d.mSuspNote;
    mSuspNoteEl.className = 'card-note ' + (d.mSuspNoteClass || '');
  }

  // Render Marketplace Advanced AI predictions
  const recompraEl = document.getElementById('m-rec-recompra');
  const vipEl = document.getElementById('m-rec-vip');
  const slaVipEl = document.getElementById('m-rec-sla-vip');
  const utilEl = document.getElementById('m-rec-utilizacion');
  const churnEl = document.getElementById('m-rec-churn');
  const deficitEl = document.getElementById('m-rec-deficit');

  if (recompraEl) recompraEl.textContent = d.mRecompra + '% (Óptimo)';
  if (vipEl) vipEl.textContent = d.mVipCount + ' clientes';
  if (slaVipEl) slaVipEl.textContent = d.mSlaVip + '%';
  if (utilEl) utilEl.textContent = d.mUtilizacion + '% de horas activas';
  if (churnEl) churnEl.textContent = d.mChurn + '% (Nivel bajo)';
  if (deficitEl) deficitEl.textContent = d.mDeficitZone;

  // Render 8 Advanced KPIs
  const mMatchEl = document.getElementById('m-matching-val');
  const mRecurEl = document.getElementById('m-recurrent-val');
  const mLeakEl = document.getElementById('m-leakage-val');
  const mDamEl = document.getElementById('m-damage-val');
  const mDelEl = document.getElementById('m-delay-val');
  const mRadEl = document.getElementById('m-radius-val');
  const mLtcEl = document.getElementById('m-ltvcac-val');
  const mDefEl = document.getElementById('m-deflection-val');
  const mAdoEl = document.getElementById('m-adoption-val');
  const mSharEl = document.getElementById('m-sharing-val');

  if (mMatchEl) mMatchEl.textContent = d.mMatchingVal;
  if (mRecurEl) mRecurEl.textContent = d.mRecurrentVal;
  if (mLeakEl) mLeakEl.textContent = d.mLeakageVal;
  if (mDamEl) mDamEl.textContent = d.mDamageVal;
  if (mDelEl) mDelEl.textContent = d.mDelayVal;
  if (mRadEl) mRadEl.textContent = d.mRadiusVal;
  if (mLtcEl) mLtcEl.textContent = d.mLtvcacVal;
  if (mDefEl) mDefEl.textContent = d.mDeflectionVal;
  if (mAdoEl) mAdoEl.textContent = d.mAdoptionVal;
  if (mSharEl) mSharEl.textContent = d.mSharingVal;

  // Render 4 new advanced infrastructure KPIs on page-salud
  const hLatency = document.getElementById('salud-api-latency');
  const hUptime = document.getElementById('salud-uptime');
  const hCpu = document.getElementById('salud-cpu-load');
  const hBandwidth = document.getElementById('salud-bandwidth');

  const baseGmv = parseFloat(d.gmvVal.replace(/[^0-9]/g, '')) || 100000;
  if (hLatency) hLatency.textContent = (baseGmv % 2 === 0 ? '240' : '285') + 'ms';
  if (hUptime) hUptime.textContent = (baseGmv % 3 === 0 ? '99.96%' : '99.98%');
  if (hCpu) hCpu.textContent = (baseGmv % 2 === 0 ? '42%' : '48%');
  if (hBandwidth) hBandwidth.textContent = (baseGmv % 4 === 0 ? '4.8' : '4.2') + ' TB';
}

// Interactive Diagnostics Terminal Engine for Infrastructure monitoring
function runDiagCommand(cmd) {
  const terminal = document.getElementById('diag-terminal-screen');
  if (!terminal) return;

  const timestamp = new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  let output = '';

  if (cmd === 'databases') {
    output = `
      <div style="color: #888;">[${timestamp}] Initiating PostgreSQL cluster ping...</div>
      <div style="color: #39ff14;">➜ PostgreSQL Master: Connected (latency 12ms, connections: 148/200)</div>
      <div style="color: #39ff14;">➜ Redis Cache Cluster: Operational (hit-rate 94.2%, memory 240MB)</div>
      <div style="color: #39ff14;">[SUCCESS] Database connection pool verified successfully.</div>
    `;
  } else if (cmd === 'spei') {
    output = `
      <div style="color: #888;">[${timestamp}] Checking Banco de México SPEI endpoint...</div>
      <div style="color: #ff9f43;">➜ Host: spei.banxico.org.mx (latency 850ms - HIGH)</div>
      <div style="color: #ff3838;">➜ SpeiPayout Service response: HTTP 504 Gateway Timeout (BBVA receptor)</div>
      <div style="color: #ff9f43;">[ALERT] SPEI API is degraded. Some payouts may experience delays.</div>
    `;
  } else if (cmd === 'storage') {
    output = `
      <div style="color: #888;">[${timestamp}] Initiating Firebase Storage connectivity check...</div>
      <div style="color: #ff3838;">➜ HTTP GET /pronto-evidence/check.jpg failed (HTTP 503 Service Unavailable)</div>
      <div style="color: #ff3838;">[ERROR] Firebase Storage upload service is experiencing global outage (region us-central1).</div>
      <div style="color: #888;">[INFO] Automated backup route enabled to AWS S3 bucket pronto-evidence-backup.</div>
    `;
  } else if (cmd === 'redis') {
    output = `
      <div style="color: #888;">[${timestamp}] Dispatching Redis memory flush command...</div>
      <div style="color: #39ff14;">➜ FLUSHALL cache clear dispatched successfully.</div>
      <div style="color: #39ff14;">➜ Released 2,410 expired tokens and system cached layouts.</div>
      <div style="color: #39ff14;">[SUCCESS] Redis cache purged. 2.41MB freed.</div>
    `;
  }

  terminal.innerHTML += output;
  terminal.scrollTop = terminal.scrollHeight;
}

// Filter CDMX operation map pins interactively
function filterMapPins(category) {
  // Update active pill button state
  document.querySelectorAll('.map-filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  const activeBtnId = category === 'all' ? 'map-filter-all' : 
                      category === 'red' ? 'map-filter-red' : 
                      category === 'green' ? 'map-filter-green' : 'map-filter-others';
  const activeBtn = document.getElementById(activeBtnId);
  if (activeBtn) activeBtn.classList.add('active');

  // Filter map pins
  const pins = document.querySelectorAll('.cdmx-map .map-pin');
  pins.forEach(pin => {
    if (category === 'all') {
      pin.classList.remove('hidden-pin');
    } else if (category === 'red') {
      if (pin.classList.contains('red')) {
        pin.classList.remove('hidden-pin');
      } else {
        pin.classList.add('hidden-pin');
      }
    } else if (category === 'green') {
      if (pin.classList.contains('green')) {
        pin.classList.remove('hidden-pin');
      } else {
        pin.classList.add('hidden-pin');
      }
    } else if (category === 'others') {
      // Show orange and blue pins
      if (pin.classList.contains('orange') || pin.classList.contains('blue')) {
        pin.classList.remove('hidden-pin');
      } else {
        pin.classList.add('hidden-pin');
      }
    }
  });
}

// ==========================================================================
// CDMX MAP OPERATIONAL CLUSTERING & CONTROLS SYSTEM
// ==========================================================================

// --- CDMX MAP CLUSTERING & CONTROLS STATE ---
let isClusteringActive = true;
let mapZoom = 1.0;
let mapTranslateX = 0; // percentage
let mapTranslateY = 0; // percentage
let expandedClusters = {
  cuauhtemoc: false,
  sur: false,
  poniente: false
};

// Setup default cluster view on load
function initMapClustering() {
  isClusteringActive = true;
  mapZoom = 1.0;
  mapTranslateX = 0;
  mapTranslateY = 0;
  expandedClusters = {
    cuauhtemoc: false,
    sur: false,
    poniente: false
  };
  
  // Ensure the toggle button has the active class
  const toggleBtn = document.getElementById('map-cluster-toggle-btn');
  if (toggleBtn) {
    toggleBtn.classList.add('active');
  }
  
  // Close any open popups
  closeMapPopup();
  
  applyMapTransform();
  updateMapClusteringUI();
}

// Toggle clustering state and button active classes
function toggleClustering(event) {
  if (event) event.stopPropagation();
  isClusteringActive = !isClusteringActive;
  
  const toggleBtn = document.getElementById('map-cluster-toggle-btn');
  if (toggleBtn) {
    if (isClusteringActive) {
      toggleBtn.classList.add('active');
    } else {
      toggleBtn.classList.remove('active');
    }
  }
  
  updateMapClusteringUI();
}

// Show/hide clusters nodes vs individual grouped pins
function updateMapClusteringUI() {
  const clusters = {
    cuauhtemoc: document.getElementById('cluster-cuauhtemoc'),
    sur: document.getElementById('cluster-sur'),
    poniente: document.getElementById('cluster-poniente')
  };
  
  const cuauhtemocPins = document.querySelectorAll('.cluster-grp-cuauhtemoc');
  const surPins = document.querySelectorAll('.cluster-grp-sur');
  const ponientePins = document.querySelectorAll('.cluster-grp-poniente');
  
  if (isClusteringActive) {
    // Cuauhtemoc Cluster
    if (expandedClusters.cuauhtemoc) {
      if (clusters.cuauhtemoc) clusters.cuauhtemoc.classList.add('cluster-hidden');
      cuauhtemocPins.forEach(pin => pin.classList.remove('cluster-hidden'));
    } else {
      if (clusters.cuauhtemoc) clusters.cuauhtemoc.classList.remove('cluster-hidden');
      cuauhtemocPins.forEach(pin => pin.classList.add('cluster-hidden'));
    }
    
    // Sur Cluster
    if (expandedClusters.sur) {
      if (clusters.sur) clusters.sur.classList.add('cluster-hidden');
      surPins.forEach(pin => pin.classList.remove('cluster-hidden'));
    } else {
      if (clusters.sur) clusters.sur.classList.remove('cluster-hidden');
      surPins.forEach(pin => pin.classList.add('cluster-hidden'));
    }
    
    // Poniente Cluster
    if (expandedClusters.poniente) {
      if (clusters.poniente) clusters.poniente.classList.add('cluster-hidden');
      ponientePins.forEach(pin => pin.classList.remove('cluster-hidden'));
    } else {
      if (clusters.poniente) clusters.poniente.classList.remove('cluster-hidden');
      ponientePins.forEach(pin => pin.classList.add('cluster-hidden'));
    }
  } else {
    // Clustering disabled: hide all cluster nodes and show all individual pins
    for (const key in clusters) {
      if (clusters[key]) clusters[key].classList.add('cluster-hidden');
    }
    cuauhtemocPins.forEach(pin => pin.classList.remove('cluster-hidden'));
    surPins.forEach(pin => pin.classList.remove('cluster-hidden'));
    ponientePins.forEach(pin => pin.classList.remove('cluster-hidden'));
  }
}

// Zoom/center map on cluster coordinates and animate pin dispersal
function expandClusterNode(clusterName, event) {
  if (event) event.stopPropagation();
  
  // Set expanded state
  expandedClusters[clusterName] = true;
  
  // Coordinates-based zooming and centering
  // Cuauhtemoc is at top: 40%, left: 38%
  // Sur is at top: 61%, left: 45%
  // Poniente is at top: 42%, left: 20%
  mapZoom = 1.8;
  if (clusterName === 'cuauhtemoc') {
    mapTranslateX = 50 - 38; // 12%
    mapTranslateY = 50 - 40; // 10%
  } else if (clusterName === 'sur') {
    mapTranslateX = 50 - 45; // 5%
    mapTranslateY = 50 - 61; // -11%
  } else if (clusterName === 'poniente') {
    mapTranslateX = 50 - 20; // 30%
    mapTranslateY = 50 - 42; // 8%
  }
  
  applyMapTransform();
  updateMapClusteringUI();
}

// Increment/decrement zoom scale on the cdmx-map-zoom-content container
function zoomMap(factor, event) {
  if (event) event.stopPropagation();
  
  // Adjust zoom
  mapZoom += factor * 0.2;
  mapZoom = Math.max(0.6, Math.min(2.5, mapZoom)); // clamp zoom between 0.6 and 2.5
  
  // If zoomed in significantly, auto-dissolve clusters. Otherwise, restore.
  if (mapZoom >= 1.5) {
    expandedClusters.cuauhtemoc = true;
    expandedClusters.sur = true;
    expandedClusters.poniente = true;
  } else {
    expandedClusters.cuauhtemoc = false;
    expandedClusters.sur = false;
    expandedClusters.poniente = false;
  }
  
  // If zooming out, reset translate slightly towards center to avoid off-screen drifting
  if (mapZoom < 1.1) {
    mapTranslateX = 0;
    mapTranslateY = 0;
  }
  
  applyMapTransform();
  updateMapClusteringUI();
}

// Reset map zoom scale, center position, close popups, and restore cluster state
function resetMap(event) {
  if (event) event.stopPropagation();
  
  mapZoom = 1.0;
  mapTranslateX = 0;
  mapTranslateY = 0;
  expandedClusters = {
    cuauhtemoc: false,
    sur: false,
    poniente: false
  };
  
  closeMapPopup();
  applyMapTransform();
  updateMapClusteringUI();
}

// Helper function to apply transform smoothly to map zoom content
function applyMapTransform() {
  const mapZoomContent = document.getElementById('cdmx-map-zoom-content');
  if (mapZoomContent) {
    mapZoomContent.style.transform = `scale(${mapZoom}) translate(${mapTranslateX}%, ${mapTranslateY}%)`;
  }
}

// ==========================================================================
// AGILE DISPUTE RESOLUTION MACROS SYSTEM (1-CLIC & SLASH COMMANDS)
// ==========================================================================

function applyQuickMacro(type) {
  const data = casesData[activeCaseId];
  if (!data) {
    alert("Por favor selecciona un caso activo de soporte primero.");
    return;
  }
  
  if (data.status === 'Resuelto') {
    alert(`El caso ${data.id} ya se encuentra resuelto y cerrado.`);
    return;
  }
  
  let decision = '';
  let clientMsg = '';
  let noteMsg = '';
  let refundSliderVal = 50;
  
  const amountStr = data.held !== '—' ? data.held : (data.amount !== '—' ? data.amount : '$0');
  
  if (type === 'reembolso50') {
    decision = 'Reembolso Parcial (50%)';
    refundSliderVal = 50;
    const cleanAmount = parseFloat(amountStr.replace(/[^0-9.]/g, '')) || 0;
    const refundHalf = cleanAmount * 0.5;
    clientMsg = `Estimado(a) ${data.client.name}, tras evaluar exhaustivamente los chats y evidencias adjuntas en custodia por ${amountStr}, hemos dictaminado un reembolso parcial del 50% de los fondos a tu favor ($${refundHalf.toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} MXN). El remanente será liquidado al proveedor. Esta resolución es final y el caso queda cerrado.`;
    noteMsg = `Resolución ágil aplicada mediante Macro: Reembolso parcial del 50%. Materiales incompletos o retrasos técnicos debidamente acreditados en expediente de soporte.`;
  } else if (type === 'reembolso100') {
    decision = 'Reembolso Total (100%)';
    refundSliderVal = 100;
    clientMsg = `Estimado(a) ${data.client.name}, tras auditar el caso de servicio por ${amountStr}, hemos constatado el abandono o incumplimiento total del trabajo acordado y la falta de evidencias de descargo por el proveedor. Por lo tanto, hemos dictaminado un reembolso completo del 100% de los fondos a tu favor. Esta resolución es final y el caso queda cerrado.`;
    noteMsg = `Resolución ágil aplicada mediante Macro: Reembolso completo del 100% al cliente. Abandono de obra o falta total de evidencias regulatorias por parte del proveedor.`;
  } else if (type === 'liberar') {
    decision = 'Liberar Fondos (Rechazar Queja)';
    refundSliderVal = 0;
    clientMsg = `Estimado(a) ${data.client.name}, tras examinar en detalle los chats y las evidencias de descargo oficiales aportadas, confirmamos que el proveedor completó satisfactoriamente las tareas reguladas por la tarifa de ${amountStr}. Procedemos a rechazar la disputa y liberar los fondos a favor del proveedor. Esta resolución es final y el caso queda cerrado.`;
    noteMsg = `Resolución ágil aplicada mediante Macro: Liberación del 100% al proveedor. Servicio completado exitosamente y evidencias de conformidad confirmadas.`;
  }
  
  // Set slider values on resolution modal if it exists so UI elements match under the hood
  const slider = document.getElementById('mediation-slider');
  if (slider) {
    slider.value = refundSliderVal;
  }
  
  // Directly apply the resolution logic
  data.status = 'Resuelto';
  data.checklist.finalMsg = true;
  data.checklist.evProvider = true;
  
  data.resolutionLog = {
    decision: decision,
    clientMessage: clientMsg,
    auditNote: noteMsg,
    resolvedAt: 'Hoy ' + new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
    agentId: '#AG-88'
  };
  
  // Push chat logs
  data.chat.push({
    sender: 'system',
    text: `Caso resuelto y cerrado por el centro de mando en 1-Clic. Macro: ${decision}.`,
    meta: 'Sistema · Ahora'
  });
  
  data.chat.push({
    sender: 'note',
    text: noteMsg,
    meta: 'Nota de Auditoría · Ahora'
  });
  
  if (clientMsg) {
    data.chat.push({
      sender: 'agent',
      name: 'PRONTO Soporte a Cliente',
      text: clientMsg,
      meta: 'Agente · Ahora'
    });
  }
  
  // Push newly resolved case to recent reconciliations table in Dinero page
  const reconciliationsTbody = document.getElementById('dinero-recent-reconciliations-tbody');
  if (reconciliationsTbody) {
    const newRowHtml = `
      <tr>
        <td style="font-family: var(--font-mono)">${data.id}</td>
        <td>${data.client.name}</td>
        <td>${data.provider.name}</td>
        <td>${data.amount}</td>
        <td>${decision}</td>
        <td>${noteMsg}</td>
        <td>Hoy</td>
        <td><span class="status-pill ok">Cerrado</span></td>
      </tr>
    `;
    reconciliationsTbody.insertAdjacentHTML('afterbegin', newRowHtml);
  }
  
  // Close modal if open
  closeResolution();
  
  // Re-render UI
  renderCaseQueue();
  loadCaseDetails(activeCaseId);
  
  // Success floating notification/alert
  alert(`Macro aplicado con éxito: Caso ${data.id} cerrado como: ${decision}`);
}


