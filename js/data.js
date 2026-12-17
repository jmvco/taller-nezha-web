/* Datos del taller. Un único array para que añadir un caso sea una línea. */

const CATS = [
  { id: 'todos', label: 'Todos', icon: '' },
  { id: 'animales', label: 'Animales', icon: '🐾' },
  { id: 'vehiculos', label: 'Vehículos', icon: '🚗' },
  { id: 'maquinas', label: 'Máquinas', icon: '⚙️' },
  { id: 'juegos', label: 'Juegos', icon: '🎮' }
];

const BASE_MATERIALS = ['Placa Nezha', 'micro:bit', 'Bloques de construcción', 'Cables RJ11'];

/* Texto de apoyo cuando el caso no trae pista propia para ese paso. */
const DEFAULT_HINT = 'Mira la foto y coloca las piezas en el mismo orden.';

const P = (id, name, en, cat, emoji, level, time, steps, desc, hints, code, challenge, extra) =>
  ({ id, name, en, cat, emoji, level, time, steps, desc, hints, code, challenge, extra: extra || [] });

const PROJECTS = [
  P(1, 'El robot dominadas', 'The Pull Ups Robot', 'animales', '💪', 1, 20, 29,
    'Dos brazos que suben y bajan como si hicieran dominadas.',
    ['Separa las piezas y coloca la placa Nezha sobre la mesa.',
     'Monta la torre vertical con las vigas largas.',
     'Fija el brazo al motor para que suba y baje.'],
    'Al pulsar A, el motor M1 gira al 100 %. Al pulsar B, se detiene.',
    'Añade un contador de repeticiones en la pantalla LED.',
    ['1 motor en M1']),

  P(2, 'El robot nadador', 'The Swimming Robot', 'animales', '🏊', 2, 25, 14,
    'Braza mecánica: los brazos giran y empujan el agua.',
    ['Prepara el cuerpo alargado con el motor en el centro.',
     'Añade dos paletas enfrentadas para girar en círculo.'],
    'Motor M1 girando sin parar mientras suena el altavoz.',
    'Cambia la velocidad para simular distintos estilos de natación.',
    ['1 motor']),

  P(3, 'El robot halterófilo', 'The Weight Lifting Robot', 'maquinas', '🏋️', 2, 25, 17,
    'Levanta una barra con pesas usando dos servos.',
    ['Monta una plataforma estable con cuatro patas.',
     'Sujeta la barra a dos servos que giran juntos.'],
    'Al pulsar B, los servos suben la barra y la mantienen 2 segundos.',
    'Añade un sonido de esfuerzo cada vez que sube la barra.',
    ['2 servos']),

  P(4, 'El robot monociclo', 'The Unicycle Robot', 'vehiculos', '🎪', 2, 25, 45,
    'Se mantiene sobre una sola rueda con un piloto encima.',
    ['Monta la rueda central con dos motores a los lados.',
     'Añade una torre corta sobre el eje para el piloto.'],
    'Los dos motores giran a la misma velocidad para avanzar recto.',
    'Haz que gire sobre sí mismo pulsando los botones A y B.',
    ['2 motores']),

  P(5, 'El robot caleidoscopio', 'The Kaleidoscope Robot', 'juegos', '🔮', 1, 15, 18,
    'Un tambor giratorio lleno de piezas de color.',
    ['Cierra el cilindro con piezas de colores dentro.',
     'Acopla el motor para girar el tambor lentamente.'],
    'Motor M1 a poca potencia para que el giro sea suave.',
    'Cambia los colores del interior y compara los dibujos.',
    ['1 motor']),

  P(6, 'El robot bailarín', 'The Dance Robot', 'juegos', '💃', 1, 15, 19,
    'Baila moviendo los brazos al ritmo de la música.',
    ['Monta la base con dos brazos articulados.',
     'Conecta un servo por brazo para moverlos alternos.'],
    'Los servos se mueven en bucle al detectar un sonido fuerte.',
    'Inventa una coreografía de cuatro movimientos.',
    ['2 servos']),

  P(7, 'El robot reptante', 'The Crawling Robot', 'animales', '🦎', 2, 25, 31,
    'Avanza arrastrándose con dos ruedas y patas.',
    ['Monta el cuerpo alargado con dos ruedas delanteras.',
     'Añade palancas que empujen el suelo al girar.'],
    'Los motores giran despacio para que las patas agarren.',
    'Prueba a reptar sobre moqueta y sobre mesa lisa.',
    ['2 motores']),

  P(8, 'El robot caminante', 'The Walking Robot', 'animales', '🚶', 3, 35, 36,
    'Cuatro patas que se alternan para caminar.',
    ['Monta cuatro patas con articulaciones cruzadas.',
     'Acopla un motor por lado para alternar los pasos.'],
    'Un motor gira en un sentido y el otro en el opuesto.',
    'Ajusta la velocidad hasta que camine sin tambalearse.',
    ['2 motores']),

  P(9, 'El robot escorpión', 'The Scorpion Robot', 'animales', '🦂', 3, 35, 53,
    'Se desplaza y levanta la cola al detectar un obstáculo.',
    ['Monta una base baja con seis patas rígidas.',
     'Añade un brazo articulado con servo en la punta.'],
    'Si el ultrasónico detecta algo cerca, el servo sube la cola.',
    'Añade un sonido de aviso cuando la cola esté arriba.',
    ['2 motores', '1 servo', 'sensor ultrasónico']),

  P(10, 'La oruga mecánica', 'The Mechanical Crawler', 'animales', '🐛', 2, 25, 22,
    'Cadena de eslabones que avanza como una oruga.',
    ['Une los eslabones formando una cadena.',
     'Acopla dos ruedas dentadas que arrastren la cadena.'],
    'Los motores giran a la misma velocidad para tensar la cadena.',
    'Comprueba qué pasa si un motor va más rápido que el otro.',
    ['2 motores']),

  P(11, 'El robot cangrejo', 'The Crab Robot', 'animales', '🦀', 2, 25, 25,
    'Camina de lado y abre y cierra las pinzas.',
    ['Monta un cuerpo ancho con cuatro patas laterales.',
     'Añade dos brazos con servo para abrir y cerrar.'],
    'Los motores avanzan de lado y los servos mueven las pinzas.',
    'Haz que atrape un objeto y lo suelte al pulsar B.',
    ['2 motores', '2 servos']),

  P(12, 'El robot gambas', 'The Prawns Robot', 'animales', '🦐', 2, 25, 30,
    'Se impulsa hacia atrás curvando la cola.',
    ['Monta el cuerpo curvado con patas cortas.',
     'Añade un servo que mueva la cola hacia atrás.'],
    'El servo da un golpe rápido y vuelve despacio a su sitio.',
    'Cronometra cuánto avanza con cada impulso.',
    ['1 servo']),

  P(13, 'El robot perro', 'The Dog Robot', 'animales', '🐕', 3, 35, 27,
    'Camina a cuatro patas y mueve la cabeza.',
    ['Monta el cuerpo con cuatro patas y cabeza.',
     'Conecta dos servos para caminar y uno para la cabeza.'],
    'Los servos de las patas se alternan; el de la cabeza gira al oír palmas.',
    'Enseña al perro a "sentarse" al pulsar A.',
    ['3 servos']),

  P(14, 'El lanzador de peonzas', 'The Gyro Launcher', 'maquinas', '🌀', 2, 20, 33,
    'Lanza peonzas que giran a toda velocidad.',
    ['Monta una guía con dos ruedas de goma.',
     'Acopla el motor que empuja la peonza al salir.'],
    'Al pulsar A, el motor acelera durante un segundo y suelta.',
    'Mide qué peonza gira más tiempo.',
    ['1 motor']),

  P(15, 'El brazo robótico', 'The Robotic Arm', 'maquinas', '🦾', 3, 35, 44,
    'Brazo con hombro, codo y pinza para coger objetos.',
    ['Monta una base giratoria con un servo.',
     'Añade dos servos más para hombro y pinza.'],
    'Cada botón mueve una articulación distinta.',
    'Intenta mover un vaso de un sitio a otro sin tocarlo.',
    ['3 servos']),

  P(16, 'El balancín', 'The Seesaw', 'maquinas', '⚖️', 1, 15, 31,
    'Barra que se inclina a un lado y a otro.',
    ['Monta la barra sobre un pivote central.',
     'Acopla el servo que inclina la barra.'],
    'El servo va de 0 a 90 grados y vuelve.',
    'Coloca pesos distintos y observa cómo se inclina.',
    ['1 servo']),

  P(17, 'El batidor', 'The Egg Beater', 'maquinas', '🥣', 2, 20, 24,
    'Varillas que giran dentro de un bol.',
    ['Monta una columna con el bol centrado debajo.',
     'Acopla las varillas al motor dentro del bol.'],
    'Motor M1 a velocidad media mientras se pulsa A.',
    'Prueba con agua y jabón para hacer espuma.',
    ['1 motor']),

  P(18, 'El ventilador oscilante', 'The Oscillating Fan', 'maquinas', '🌬️', 2, 20, 28,
    'Ventilador que gira la cabeza de lado a lado.',
    ['Monta la base con el motor mirando hacia arriba.',
     'Añade aspas y un servo que gire la cabeza.'],
    'El motor sopla y el servo oscila entre dos ángulos.',
    'Mide a qué distancia se nota el aire.',
    ['1 motor', '1 servo']),

  P(19, 'La canasta contadora', 'Counting Basketball Frame', 'juegos', '🏀', 2, 25, 25,
    'Aro que cuenta las canastas que entran.',
    ['Monta el aro y el tablero sobre dos torres.',
     'Coloca el sensor que detecta cada canasta.'],
    'Cada vez que el sensor detecta la pelota, suma uno en pantalla.',
    'Juega un partido y compara los puntos de cada equipo.',
    ['1 sensor']),

  P(20, 'El lanzador de balones', 'The Shooting Device', 'maquinas', '🎯', 3, 30, 25,
    'Brazo que golpea y lanza una pelota.',
    ['Monta una rampa inclinada con tope.',
     'Acopla el servo que golpea la pelota.'],
    'Al pulsar A, el servo golpea y vuelve a su posición.',
    'Ajusta el ángulo para encestar desde más lejos.',
    ['1 servo']),

  P(21, 'La carretilla elevadora 1', 'The Forklift 1', 'vehiculos', '🚜', 2, 25, 30,
    'Carretilla que sube y baja la horquilla.',
    ['Monta la base con dos ruedas motrices.',
     'Añade la horquilla que sube con un servo.'],
    'Los motores avanzan y el servo sube la carga.',
    'Transporta un objeto sin que se caiga.',
    ['2 motores', '1 servo']),

  P(22, 'La carretilla elevadora 2', 'The Forklift 2', 'vehiculos', '🏗️', 3, 30, 33,
    'Versión alta: sube la carga por un mástil.',
    ['Monta una torre vertical con guías.',
     'Acopla el servo que sube la carga por el mástil.'],
    'El servo sube despacio y se detiene arriba.',
    'Compara cuánto peso aguanta antes de inclinarse.',
    ['2 motores', '1 servo']),

  P(23, 'La moto', 'The Motorcycle', 'vehiculos', '🏍️', 2, 20, 28,
    'Moto de dos ruedas que avanza y gira.',
    ['Monta una base estrecha con rueda trasera motriz.',
     'Añade el manillar con sensor de choque.'],
    'Los motores avanzan y giran según el botón pulsado.',
    'Añade un piloto y comprueba que no se caiga.',
    ['2 motores']),

  P(24, 'La excavadora', 'The Excavator', 'vehiculos', '⛏️', 3, 30, 29,
    'Brazo con cuchara para cavar y cargar.',
    ['Monta el chasis con orugas laterales.',
     'Añade el brazo con cuchara y dos servos.'],
    'Un servo mueve el brazo y otro abre la cuchara.',
    'Cava un agujero y rellénalo con la cuchara.',
    ['2 motores', '2 servos']),

  P(25, 'El coche evitaobstáculos 1', 'The Obstacle Avoidance Car 1', 'vehiculos', '🚙', 2, 25, 18,
    'Coche que frena y gira al detectar un obstáculo.',
    ['Monta el chasis con dos ruedas y apoyo trasero.',
     'Coloca el ultrasónico al frente, mirando adelante.'],
    'Si la distancia es menor de 15 cm, gira a un lado.',
    'Añade una marcha atrás antes de girar.',
    ['2 motores', 'sensor ultrasónico']),

  P(26, 'El coche evitaobstáculos 2', 'The Obstacle Avoidance Car 2', 'vehiculos', '🚘', 3, 30, 39,
    'Versión con dos sensores y parachoques.',
    ['Monta el chasis con ruedas y parachoques.',
     'Añade ultrasónico delante y sensor de choque.'],
    'Combina la distancia del ultrasónico con el golpe del parachoques.',
    'Haz que elija el lado con más espacio libre.',
    ['2 motores', 'sensor ultrasónico', 'sensor de choque']),

  P(27, 'El coche sigue-líneas', 'The Smart Line Following Car', 'vehiculos', '🛣️', 2, 25, 20,
    'Sigue una línea negra sin salirse del circuito.',
    ['Monta la base con dos ruedas y el sensor abajo.',
     'Calibra el sensor sobre cinta negra y fondo blanco.'],
    'Si el sensor ve negro, gira hacia ese lado.',
    'Añade una parada de 2 segundos al detectar una línea transversal.',
    ['2 motores', 'sensor de línea']),

  P(28, 'El coche sigue-líneas con obstáculos', 'The Obstacle Avoidance Line Following Car', 'vehiculos', '🚦', 3, 35, 24,
    'Sigue la línea y esquiva lo que se cruza.',
    ['Monta la base con sensor de línea y ultrasónico.',
     'Coloca la línea abajo y el ultrasónico al frente.'],
    'Prioriza esquivar: si hay obstáculo, se aparta y vuelve a la línea.',
    'Cronometra el circuito con y sin obstáculos.',
    ['2 motores', 'sensor de línea', 'sensor ultrasónico']),

  P(29, 'El coche volador', 'The Flying Car', 'vehiculos', '🛸', 3, 30, 23,
    'Dos hélices que empujan el coche hacia delante.',
    ['Monta una base ligera con dos hélices.',
     'Acopla un motor por hélice, en sentidos opuestos.'],
    'Los motores giran a tope y el coche avanza por el aire.',
    'Prueba a cambiar el tamaño de las hélices.',
    ['2 motores']),

  P(30, 'El semáforo', 'The Traffic Light', 'juegos', '🚥', 1, 15, 12,
    'Tres luces que cambian como en la calle.',
    ['Monta una torre con tres luces LED.',
     'Conecta cada LED a un puerto distinto.'],
    'Rojo 3 segundos, ámbar 1 segundo, verde 3 segundos.',
    'Añade un botón para que los peatones crucen.',
    ['3 LEDs']),

  P(31, 'La puerta ultrasónica', 'The Ultrasonic Sound Gate', 'maquinas', '🚪', 2, 20, 16,
    'La puerta se abre sola cuando alguien se acerca.',
    ['Monta dos torres con el sensor arriba.',
     'Añade el servo que abre la barrera al pasar.'],
    'Si detecta a menos de 10 cm, el servo abre 90 grados.',
    'Añade un contador de personas que pasan.',
    ['1 servo', 'sensor ultrasónico']),

  P(32, 'El tendedero inteligente', 'The Smart Clothes Rack', 'maquinas', '👕', 2, 25, 28,
    'Recoge la ropa cuando empieza a llover.',
    ['Monta dos postes con una cuerda tensa.',
     'Coloca el sensor de humedad junto a la ropa.'],
    'Si el sensor detecta agua, el motor recoge la cuerda.',
    'Añade un aviso en la pantalla LED cuando llueva.',
    ['1 motor', 'sensor de humedad'])
];

const PROJECT_BY_ID = PROJECTS.reduce((map, p) => (map[p.id] = p, map), {});

const pad2 = n => String(n).padStart(2, '0');

const stepsOf = p => Array.from({ length: p.steps }, (_, i) => i);

const hintOf = (p, i) => p.hints[i] || DEFAULT_HINT;

const materialsOf = p => BASE_MATERIALS.concat(p.extra);

/* Imágenes locales. Si falta el archivo, la vista muestra el emoji del caso. */
const heroImage = p => `assets/img/case-${pad2(p.id)}/portada.jpg`;

const stepImage = (p, i) => `assets/img/case-${pad2(p.id)}/paso-${pad2(i + 1)}.jpg`;

/* Proyecto de MakeCode por caso.
   URL canónica (abre el proyecto directo, sin pasar por el redirect del
   enlace corto del wiki). Sin entrada, la pestaña muestra un marcador. */
const CODE = {
  1:  '23167-91999-26781-68442',
  2:  '97511-77319-47974-10834',
  3:  '50464-62472-93370-44196',
  4:  '02095-54346-63328-77710',
  5:  '17621-36390-50287-62938',
  6:  '62764-97471-99034-36633',
  7:  '60313-21467-56329-23443',
  8:  '97511-77319-47974-10834',
  9:  '17668-46832-17779-68473',
  10: '97511-77319-47974-10834',
  11: '20495-69988-66298-60599',
  12: '48268-30020-92211-27199',
  13: '73985-78942-36845-98341',
  14: '29448-86433-53301-21639',
  15: '84255-81974-77607-06484',
  16: '30129-17750-18258-10359',
  17: '12995-48244-28228-98840',
  18: '36089-97921-40282-68574',
  19: '25289-88660-12793-08005',
  20: '83031-86928-13298-26313',
  21: '95713-48345-81945-93543',
  22: '49478-93533-66472-15692',
  23: '49165-25829-01625-06952',
  24: '46153-99920-51017-90580',
  25: '28551-37776-51279-31661',
  26: '09279-22603-59661-68906',
  27: '08812-03918-99430-23962',
  28: '65143-61259-56000-56054',
  29: '39681-33286-19901-36046',
  30: '70044-92582-76879-73432',
  31: '18999-61871-04331-26144',
  32: '79801-17760-63996-34242'
};

const codeOf = p => CODE[p.id]
  ? {
      img: `assets/img/case-${pad2(p.id)}/codigo.png`,
      // url: `https://makecode.microbit.org/#pub:${CODE[p.id]}`
      url: `https://makecode.microbit.org/`
    }
  : null;
