
// Todas las imágenes de producto se cargan automáticamente desde /assets/products
const images = import.meta.glob('../assets/products/*.webp', { eager: true, import: 'default' })
const img = (key) => images[`../assets/products/${key}.webp`]

export const CATEGORIES = [
  { id: 'proteccion', name: 'Protección y distribución', short: 'Protección', icon: 'shield-alt',
    blurb: 'Interruptores de aire y caja moldeada, centros de carga y fusibles.' },
  { id: 'automatizacion', name: 'Control y automatización', short: 'Automatización', icon: 'microchip',
    blurb: 'PLC, HMI, variadores, contactores y señalización.' },
  { id: 'conductores', name: 'Cables y conductores', short: 'Cables', icon: 'ethernet',
    blurb: 'THHN/THWN-2, XHHW-2, MC y multiconductores de 18 a 4/0 AWG.' },
  { id: 'canalizacion', name: 'Canalización y charolas', short: 'Canalización', icon: 'route',
    blurb: 'Conduit, liquidtight y charola de malla, escalera o fibra de vidrio.' },
  { id: 'gabinetes', name: 'Gabinetes y envolventes', short: 'Gabinetes', icon: 'box',
    blurb: 'Gabinetes murales, armarios de piso y climatización de tableros.' },
  { id: 'transformadores', name: 'Transformadores', short: 'Transformadores', icon: 'bolt',
    blurb: 'Distribución en poste o pedestal y transformadores secos.' },
  { id: 'motores', name: 'Motores y accionamientos', short: 'Motores', icon: 'cog',
    blurb: 'Motores eléctricos, servos y control de velocidad.' },
  { id: 'sensores', name: 'Sensores e instrumentación', short: 'Sensores', icon: 'broadcast-tower',
    blurb: 'Fotoeléctricos, encoders, presión, temperatura y visión.' },
  { id: 'iluminacion', name: 'Iluminación industrial', short: 'Iluminación', icon: 'lightbulb',
    blurb: 'Campanas LED, vapor tight y luminarias para áreas clasificadas.' },
  { id: 'conexion', name: 'Conexión y puesta a tierra', short: 'Conexión', icon: 'plug',
    blurb: 'Tomas industriales, clemas, conectores y sistemas de tierra.' },
  { id: 'neumatica', name: 'Neumática', short: 'Neumática', icon: 'wind',
    blurb: 'Cilindros, válvulas y preparación de aire.' },
]

const p = (id, brand, name, category, desc, extra) => ({ id, brand, name, category, desc, extra, image: img(id) })

export const PRODUCTS = [
  // Protección y distribución
  p('siemens-3wa', 'Siemens', 'SENTRON 3WA', 'proteccion', 'Interruptores de aire de 630 a 6300 A, según configuración.', 'Montaje fijo o extraíble.'),
  p('siemens-3va', 'Siemens', 'SENTRON 3VA', 'proteccion', 'Interruptores en caja moldeada para circuitos de potencia.'),
  p('squared-powerpact', 'Square D', 'PowerPacT P', 'proteccion', 'Interruptores principales de alta corriente.', 'Ejemplo: 1200 A, 3 polos — PJA36120U44A.'),
  p('squared-qo', 'Square D', 'Centros de carga QO', 'proteccion', 'Gabinetes y circuitos derivados según capacidad y espacios.'),
  p('schneider-mtz', 'Schneider Electric', 'MasterPacT MTZ', 'proteccion', 'Interruptores de aire para grandes corrientes, versión IEC hasta 6300 A.'),
  p('schneider-nsx', 'Schneider Electric', 'ComPacT NSX', 'proteccion', 'Caja moldeada para alimentadores con unidad de disparo según aplicación.'),
  p('abb-emax2', 'ABB', 'SACE Emax 2', 'proteccion', 'Interruptores de aire de 400 a 6300 A, según versión.'),
  p('eaton-powerdefense', 'Eaton', 'Power Defense', 'proteccion', 'Interruptores en caja moldeada para distribución de potencia.'),
  p('eaton-magnum', 'Eaton', 'Magnum', 'proteccion', 'Interruptores de potencia de baja tensión, fijos o extraíbles.'),
  p('bussmann-clase-j', 'Eaton / Bussmann', 'Fusibles clase J', 'proteccion', 'Familias Low-Peak LPJ y Limitron JKS, con portafusibles compatibles.'),

  // Control y automatización
  p('delta-plc', 'Delta', 'PLC DVP-SS2 / SA2', 'automatizacion', 'Controladores compactos con módulos de expansión de E/S.'),
  p('delta-hmi', 'Delta', 'HMI DOP-100', 'automatizacion', 'Pantallas de operación y monitoreo para máquinas.'),
  p('siemens-s7', 'Siemens', 'PLC SIMATIC S7', 'automatizacion', 'Controladores industriales para máquinas y procesos.'),
  p('siemens-hmi', 'Siemens', 'SIMATIC HMI', 'automatizacion', 'Paneles de operación táctiles.'),
  p('siemens-sirius', 'Siemens', 'Contactores SIRIUS', 'automatizacion', 'Maniobra, guardamotores y relés para control de motores.'),
  p('ab-panelview', 'Allen-Bradley', 'HMI PanelView', 'automatizacion', 'Visualización industrial Rockwell Automation.'),
  p('mitsubishi-melsec', 'Mitsubishi Electric', 'PLC MELSEC', 'automatizacion', 'Controladores, módulos y redes industriales.'),
  p('mitsubishi-got', 'Mitsubishi Electric', 'HMI GOT', 'automatizacion', 'Paneles de operación para automatización.'),
  p('schneider-harmony', 'Schneider Electric', 'Harmony', 'automatizacion', 'Pulsadores y señalización para tableros.'),
  p('abb-pulsadores', 'ABB', 'Pulsadores y pilotos', 'automatizacion', 'Control y señalización para tableros.'),
  p('weg-cwb', 'WEG', 'Contactores CWB', 'automatizacion', 'Maniobra de motores con relés de sobrecarga.'),
  p('phoenix-fuentes', 'Phoenix Contact', 'Fuentes de alimentación', 'automatizacion', 'Energía confiable para circuitos de control.'),

  // Motores y accionamientos
  p('weg-motor', 'WEG', 'Motores eléctricos', 'motores', 'Motores para aplicaciones industriales.'),
  p('abb-acs580', 'ABB', 'Variadores ACS580', 'motores', 'Control de velocidad para motores de uso general.'),
  p('delta-ms300', 'Delta', 'Variadores MS300', 'motores', 'Accionamiento compacto de motores.'),
  p('schneider-altivar', 'Schneider Electric', 'Altivar', 'motores', 'Variadores de velocidad para máquinas y procesos.'),
  p('ab-kinetix', 'Allen-Bradley', 'Servomotores Kinetix', 'motores', 'Control de movimiento de alta precisión.'),

  // Cables
  p('viakon-thhn', 'Viakon', 'THHN / THWN-2', 'conductores', 'Conductores aislados de 18 a 4/0 AWG para instalaciones eléctricas.'),
  p('viakon-mc', 'Viakon', 'Cable armado MC', 'conductores', 'Protección mecánica para aplicaciones permitidas por su ficha.'),
  p('viakon-multi', 'Viakon', 'Multiconductor', 'conductores', 'Número de conductores y calibre según requerimiento.'),

  // Canalización
  p('conduit-delgada', 'Conduit', 'Pared delgada', 'canalizacion', 'Tubería metálica de ½″ a 4″ con conexiones de la familia.'),
  p('conduit-gruesa', 'Conduit', 'Pared gruesa / rígida', 'canalizacion', 'Opciones roscables e intermedias según especificación.'),
  p('sealtite', 'Anaconda Sealtite', 'Liquidtight metálico', 'canalizacion', 'Núcleo metálico con cubierta; tipo y sello según aplicación.'),
  p('flex-galv', 'Conduit flexible', 'Flexible galvanizado', 'canalizacion', 'Conduit metálico flexible sin cubierta exterior.'),
  p('cablofil', 'Legrand / Cablofil', 'Charola tipo malla', 'canalizacion', 'Anchos, peraltes y acabados de acuerdo con el proyecto.'),
  p('bline-escalera', 'Eaton / B-Line', 'Charola tipo escalera', 'canalizacion', 'Opciones metálicas o de fibra de vidrio para ambientes corrosivos.'),

  // Gabinetes
  p('rittal-compacto', 'Rittal', 'Gabinetes compactos', 'gabinetes', 'Montaje mural con placa interior; también armarios VX25.'),
  p('rittal-ventilacion', 'Rittal', 'Ventilación con filtro', 'gabinetes', 'Climatización para proteger equipos dentro del tablero.'),

  // Transformadores
  p('prolec-poste', 'Prolec', 'Transformador tipo poste', 'transformadores', 'Monofásico, con capacidad y tensiones conforme a proyecto.'),
  p('prolec-pedestal', 'Prolec', 'Transformador pedestal', 'transformadores', 'Mono o trifásico para distribución subterránea.'),
  p('hammond-sentinel', 'Hammond Power Solutions', 'Transformador seco Sentinel', 'transformadores', 'Distribución en baja tensión, sin aceite aislante.'),

  // Sensores
  p('sick-w4', 'SICK', 'Fotocélulas W4', 'sensores', 'Detección de objetos en espacios reducidos.'),
  p('sick-dfs60', 'SICK', 'Encoders DFS60', 'sensores', 'Retroalimentación de posición y velocidad.'),
  p('ifm-o5d', 'ifm', 'Sensor de distancia O5D', 'sensores', 'Medición óptica para automatización.'),
  p('danfoss-mbs', 'Danfoss', 'Transmisores MBS', 'sensores', 'Medición de presión para equipos y procesos.'),
  p('danfoss-kp', 'Danfoss', 'Presostatos KP', 'sensores', 'Control electromecánico de presión.'),
  p('autonics-temp', 'Autonics', 'Controladores de temperatura', 'sensores', 'Control de proceso con indicación digital.'),
  p('autonics-vision', 'Autonics', 'Visión industrial', 'sensores', 'Cámaras para inspección de producto.'),

  // Iluminación
  p('philips-highbay', 'Philips / Signify', 'CoreLine Highbay Gen5', 'iluminacion', 'Campana LED para naves y espacios de gran altura.'),
  p('philips-pacific', 'Philips / Signify', 'Pacific LED Gen5', 'iluminacion', 'Luminaria lineal sellada con protección IP66.'),
  p('lithonia-csvt', 'Lithonia Lighting', 'CSVT LED Vapor Tight', 'iluminacion', 'Carcasa y difusor sellados para polvo y humedad.'),
  p('crouse-champ', 'Eaton / Crouse-Hinds', 'Champ VMVL LED', 'iluminacion', 'Para ambientes severos y áreas clasificadas.'),

  // Conexión y tierra
  p('legrand-hypra', 'Legrand', 'Clavijas Hypra', 'conexion', 'Conexión de maquinaria con protección según ambiente.'),
  p('legrand-tempra', 'Legrand', 'Tomas Tempra Pro', 'conexion', 'Tomas industriales de empotrar o sobreponer.'),
  p('phoenix-clemas', 'Phoenix Contact', 'Clemas para riel DIN', 'conexion', 'Conexión ordenada y segura dentro del tablero.'),
  p('erico-electrodos', 'nVent ERICO', 'Electrodos de tierra', 'conexion', 'Varillas y accesorios compatibles de conexión.'),
  p('erico-cadweld', 'nVent ERICO', 'Cadweld', 'conexion', 'Consumibles para conexiones exotérmicas.'),
  p('ilsco-nimbus', 'nVent ILSCO', 'NIMBUS y ClearTap', 'conexion', 'Conectores multipuerto para empalmes y derivaciones.'),

  // Neumática
  p('festo-aire', 'Festo', 'Preparación de aire', 'neumatica', 'Filtrado y regulación de aire comprimido.'),
  p('smc-actuadores', 'SMC', 'Actuadores neumáticos', 'neumatica', 'Cilindros para movimiento lineal en máquinas.'),
]

export const BRANDS = [
  { name: 'Siemens', logo: '/brands/siemens.png' },
  { name: 'Delta Electronics', logo: '/brands/delta-electronics.png' },
  { name: 'WEG', logo: '/brands/weg.png' },
  { name: 'ABB', logo: '/brands/abb.png' },
  { name: 'Danfoss', logo: '/brands/danfoss.png' },
  { name: 'Schneider Electric', logo: '/brands/schneider-electric.png' },
  { name: 'Omron', logo: '/brands/omron.png' },
  { name: 'Eaton', logo: '/brands/eaton.png' },
  { name: 'Pepperl+Fuchs', logo: '/brands/pepperl-fuchs.png' },
  { name: 'Balluff', logo: '/brands/balluff.png' },
  { name: 'SMC', logo: '/brands/smc.png' },
  { name: 'Leuze', logo: '/brands/leuze.png' },
  { name: 'Lenze', logo: '/brands/lenze.png' },
  { name: 'Honeywell', logo: '/brands/honeywell.png' },
  { name: 'SICK', logo: '/brands/sick.png' },
  { name: 'ifm', logo: '/brands/ifm.png' },
  { name: 'Parker', logo: '/brands/parker.png' },
  { name: 'Norgren', logo: '/brands/norgren.png' },
  { name: 'Emerson', logo: '/brands/emerson.png' },
  { name: 'WIKA', logo: '/brands/wika.png' },
  { name: 'Carlo Gavazzi', logo: '/brands/carlo-gavazzi.png' },
  { name: 'ASCO Numatics', logo: '/brands/asco-numatics.png' },
  { name: 'Weidmüller', logo: '/brands/weidmueller.png' },
  { name: 'Turck', logo: '/brands/turck.png' },
  { name: 'Festo', logo: '/brands/festo.png' },
  { name: 'Keyence', logo: '/brands/keyence.png' },
  { name: 'Finder', logo: '/brands/finder.png' },
  { name: 'Yaskawa', logo: '/brands/yaskawa.png' },
  { name: 'Contrinex', logo: '/brands/contrinex.png' },
  { name: 'Autonics', logo: '/brands/autonics.png' },
  { name: 'Argos', logo: '/brands/argos.png' },
  { name: 'Rittal', logo: '/brands/rittal.png' },
  { name: 'Phoenix Contact', logo: '/brands/phoenix-contact.png' },
  { name: 'Banner', logo: '/brands/banner.png' },
  { name: 'Mitsubishi Electric', logo: '/brands/mitsubishi-electric.png' },
  { name: 'Square D', logo: '/brands/square-d.png' },
  { name: 'Altech', logo: '/brands/altech.png' },
  { name: 'IDEC', logo: '/brands/idec.png' },
  { name: 'Legrand', logo: '/brands/legrand.png' },
  { name: 'Condumex', logo: '/brands/condumex.png' },
  { name: 'Charofil', logo: '/brands/charofil.png' },
  { name: 'Prolec', logo: '/brands/prolec.png' },
  { name: 'Tecnolite', logo: '/brands/tecnolite.png' },
  { name: 'nVent', logo: '/brands/nvent.png' },
  { name: 'Viakon', logo: '/brands/viakon.png' },
]
