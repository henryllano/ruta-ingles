/* Contenido de la sección «Práctica»: pares mínimos de pronunciación y módulos de situaciones reales.
   Los dictados y el shadowing toman sus frases de las lecturas y conversaciones del curso. */

/* ---------- pares mínimos: sonidos que confunden a los hispanohablantes ---------- */
window.MINPAIRS = [
  { id: "ii", t: "sheep o ship", s: "/iː/ y /ɪ/", tip: "En español solo hay una «i». En inglés hay dos: la larga /iː/ (sheep) se dice con la boca estirada, como sonriendo, y se alarga un poco: «shiiip». La corta /ɪ/ (ship) es relajada, cortica, casi entre «i» y «e».",
    p: [["sheep", "oveja", "ship", "barco"], ["leave", "irse", "live", "vivir"], ["eat", "comer", "it", "eso"], ["seat", "asiento", "sit", "sentarse"], ["feet", "pies", "fit", "quedar bien"], ["heat", "calor", "hit", "golpear"], ["sleep", "dormir", "slip", "resbalar"], ["cheap", "barato", "chip", "chip"], ["peel", "pelar", "pill", "pastilla"], ["green", "verde", "grin", "sonrisa"]] },
  { id: "ae", t: "cat o cut", s: "/æ/ y /ʌ/", tip: "La /æ/ de cat es una «a» muy abierta, con la boca casi como para decir «e»: abre bien la mandíbula. La /ʌ/ de cut es una «a» corta y relajada que sale del centro de la boca, como un «ah» cansado.",
    p: [["cat", "gato", "cut", "cortar"], ["hat", "sombrero", "hut", "choza"], ["bag", "bolsa", "bug", "bicho"], ["cap", "gorra", "cup", "taza"], ["ran", "corrió", "run", "correr"], ["match", "partido", "much", "mucho"], ["fan", "ventilador", "fun", "diversión"], ["mad", "bravo", "mud", "barro"]] },
  { id: "e", t: "bad o bed", s: "/æ/ y /e/", tip: "La /e/ de bed es como nuestra «e». La /æ/ de bad está entre «a» y «e»: pon la boca para decir «a» y trata de decir «e». Si dices «bed» cuando quieres decir «bad», cambias «malo» por «cama».",
    p: [["bad", "malo", "bed", "cama"], ["man", "hombre", "men", "hombres"], ["sad", "triste", "said", "dijo"], ["pan", "sartén", "pen", "esfero"], ["bat", "murciélago", "bet", "apuesta"], ["had", "tuvo", "head", "cabeza"], ["sat", "se sentó", "set", "poner"]] },
  { id: "er", t: "work o walk", s: "/ɜː/ y /ɔː/", tip: "La /ɜː/ de work, bird, shirt no existe en español: es un sonido neutro, con los labios relajados y la lengua en el centro; en inglés americano se oye como una «r» larga: «wrrk». La /ɔː/ de walk es una «o» abierta y larga, y la l no suena: «wook». Por eso «I work» y «I walk» suenan distinto.",
    p: [["work", "trabajar", "walk", "caminar"], ["word", "palabra", "ward", "pabellón"], ["bird", "pájaro", "bored", "aburrido"], ["shirt", "camisa", "short", "corto"], ["firm", "empresa", "form", "formulario"], ["burn", "quemar", "born", "nacido"], ["turn", "girar", "torn", "roto"]] },
  { id: "bv", t: "berry o very", s: "/b/ y /v/", tip: "En español la b y la v suenan igual, pero en inglés no. La /b/ se hace juntando los dos labios. La /v/ se hace apoyando los dientes de arriba en el labio de abajo y dejando salir el aire con vibración, como un zumbido.",
    p: [["berry", "baya", "very", "muy"], ["ban", "prohibir", "van", "camioneta"], ["best", "mejor", "vest", "chaleco"], ["boat", "bote", "vote", "votar"], ["bet", "apostar", "vet", "veterinario"], ["base", "base", "vase", "florero"], ["curb", "andén", "curve", "curva"]] },
  { id: "sh", t: "ship o chip", s: "/ʃ/ y /tʃ/", tip: "La /tʃ/ de chip es nuestra «ch». La /ʃ/ de ship es el sonido que hacemos para pedir silencio: «shhh», sin golpe al principio. Muchos hispanohablantes dicen «chip» cuando quieren decir «ship».",
    p: [["ship", "barco", "chip", "chip"], ["share", "compartir", "chair", "silla"], ["wash", "lavar", "watch", "mirar"], ["shoes", "zapatos", "choose", "escoger"], ["sheet", "hoja", "cheat", "hacer trampa"], ["cash", "efectivo", "catch", "atrapar"], ["shop", "tienda", "chop", "picar"]] },
  { id: "th", t: "three o tree", s: "/θ/ y /t/", tip: "La /θ/ de three se hace con la punta de la lengua entre los dientes, soplando suave (como la «z» o la «c» de España en «cerveza»). La /t/ se hace con la lengua detrás de los dientes. Si no sacas la lengua, «three» (tres) se convierte en «tree» (árbol).",
    p: [["three", "tres", "tree", "árbol"], ["thin", "delgado", "tin", "lata"], ["thank", "agradecer", "tank", "tanque"], ["both", "ambos", "boat", "bote"], ["thought", "pensé", "taught", "enseñé"], ["path", "camino", "pat", "palmadita"], ["faith", "fe", "fate", "destino"]] },
  { id: "dh", t: "they o day", s: "/ð/ y /d/", tip: "La /ð/ de they, the, this es como la /θ/ (lengua entre los dientes) pero con vibración en la garganta, parecida a la «d» suave de «nada». La /d/ inglesa es más fuerte, con la lengua detrás de los dientes.",
    p: [["they", "ellos", "day", "día"], ["then", "entonces", "den", "guarida"], ["those", "esos", "doze", "dormitar"], ["though", "aunque", "dough", "masa"], ["breathe", "respirar", "breed", "criar"], ["there", "allá", "dare", "atreverse"]] },
  { id: "j", t: "jet o yet", s: "/dʒ/ y /j/", tip: "La /dʒ/ de jet, job, John es como nuestra «ch» pero con vibración en la garganta, parecida a la «y» fuerte de «¡yo!» cuando se dice con énfasis. La /j/ de yet, yes, you es suave, como la «i» de «hielo». Ojo: la j inglesa nunca suena como nuestra «j».",
    p: [["jet", "avión", "yet", "todavía"], ["jam", "mermelada", "yam", "ñame"], ["joke", "chiste", "yolk", "yema"], ["jot", "anotar rápido", "yacht", "yate"], ["jeer", "abuchear", "year", "año"]] },
  { id: "h", t: "hat o at", s: "/h/ y sin sonido", tip: "La h inglesa sí suena: es un soplido suave, como cuando empañas un vidrio, más suave que nuestra «j». Si no la dices, «heat» (calor) se convierte en «eat» (comer) y «hold» (sostener) en «old» (viejo). Y al revés: no la pongas donde no va, como en «hour» y «honest», que se escriben con h pero no la pronuncian.",
    p: [["hat", "sombrero", "at", "en"], ["hear", "oír", "ear", "oreja"], ["heat", "calor", "eat", "comer"], ["hold", "sostener", "old", "viejo"], ["hand", "mano", "and", "y"], ["hate", "odiar", "eight", "ocho"]] },
  { id: "z", t: "zoo o sue", s: "/z/ y /s/", tip: "La /z/ inglesa vibra, como el zumbido de una abeja: «zzz». En español casi siempre decimos /s/. Cuidado al final de palabra: «prize» (premio) vibra, «price» (precio) no. Pon la mano en la garganta y sentirás la diferencia.",
    p: [["zoo", "zoológico", "sue", "demandar"], ["prize", "premio", "price", "precio"], ["eyes", "ojos", "ice", "hielo"], ["rise", "subir", "rice", "arroz"], ["lose", "perder", "loose", "suelto"], ["peas", "arvejas", "peace", "paz"], ["his", "de él", "hiss", "silbido"]] },
  { id: "u", t: "full o fool", s: "/ʊ/ y /uː/", tip: "La /uː/ de fool, food, pool es una «u» larga con los labios bien redondos. La /ʊ/ de full, good, book es corta y relajada, con los labios casi sueltos. «Look» no se dice «luuk».",
    p: [["full", "lleno", "fool", "tonto"], ["pull", "halar", "pool", "piscina"], ["look", "mirar", "Luke", "Lucas"], ["soot", "hollín", "suit", "traje"], ["stood", "se paró", "stewed", "guisado"], ["could", "podría", "cooed", "arrulló"]] }
];

/* ---------- situaciones reales ---------- */
window.SITUATIONS = [
  {
    id: "viaje", ic: "✈️", t: "Viajes y aeropuerto", lv: "A2", d: "Hacer el check-in, pasar migración, encontrar tu puerta y resolver problemas con la maleta.",
    phrases: [
      ["I'd like to check in, please.", "Quisiera hacer el check-in, por favor.", "Así empiezas en el mostrador de la aerolínea."],
      ["Here's my passport and my booking reference.", "Aquí está mi pasaporte y mi código de reserva.", "Booking reference = código de reserva."],
      ["Can I have a window seat, please?", "¿Me puede dar una silla de ventana?", "Aisle seat = silla de pasillo."],
      ["How many bags can I check?", "¿Cuántas maletas puedo documentar?", "Carry-on = equipaje de mano."],
      ["Is this flight on time?", "¿Este vuelo está a tiempo?", "Delayed = retrasado; canceled (EE. UU.) o cancelled (Reino Unido) = cancelado."],
      ["Which gate does the flight leave from?", "¿De qué puerta sale el vuelo?", "Gate = puerta de embarque."],
      ["What time does boarding start?", "¿A qué hora empieza el abordaje?", "Boarding pass = pase de abordar."],
      ["I'm here on vacation for two weeks.", "Estoy aquí de vacaciones por dos semanas.", "Respuesta típica en migración."],
      ["I'm staying at a hotel downtown.", "Me voy a quedar en un hotel en el centro.", "Usa presente continuo para planes ya hechos."],
      ["I have nothing to declare.", "No tengo nada que declarar.", "En la aduana."],
      ["My suitcase didn't arrive.", "Mi maleta no llegó.", "Lost luggage = equipaje perdido."],
      ["Could you help me fill out this form?", "¿Me podría ayudar a llenar este formulario?", "Fill out = llenar (un formulario)."],
      ["Where can I get a taxi?", "¿Dónde puedo tomar un taxi?", "Get a taxi / take a taxi."],
      ["I missed my connection.", "Perdí mi conexión.", "Connecting flight = vuelo de conexión."]
    ],
    dialogues: [
      { title: "En el mostrador de la aerolínea", scene: "Laura llega al aeropuerto de Bogotá para volar a Miami y habla con el agente.", a: "Agent", b: "Laura", lines: [
        ["A", "Good morning. Where are you flying today?", "Buenos días. ¿Hacia dónde vuela hoy?"],
        ["B", "Good morning. I'm flying to Miami. Here's my passport.", "Buenos días. Vuelo a Miami. Aquí está mi pasaporte."],
        ["A", "Thank you. Are you checking any bags?", "Gracias. ¿Va a documentar maletas?"],
        ["B", "Yes, just one suitcase. And I have a small carry-on.", "Sí, solo una maleta. Y tengo un equipaje de mano pequeño."],
        ["A", "Please put your suitcase on the scale. Would you like a window or an aisle seat?", "Por favor ponga la maleta en la báscula. ¿Quiere silla de ventana o de pasillo?"],
        ["B", "A window seat, please. Is the flight on time?", "De ventana, por favor. ¿El vuelo está a tiempo?"],
        ["A", "Yes, it is. Boarding starts at ten fifteen at gate twelve.", "Sí. El abordaje empieza a las diez y quince en la puerta doce."],
        ["B", "Great. Thank you very much.", "Perfecto. Muchas gracias."],
        ["A", "You're welcome. Have a nice flight!", "Con gusto. ¡Buen vuelo!"]] },
      { title: "En migración", scene: "Laura llega a Miami y pasa por el control de migración.", a: "Officer", b: "Laura", lines: [
        ["A", "Hello. What's the purpose of your visit?", "Hola. ¿Cuál es el propósito de su visita?"],
        ["B", "I'm here on vacation.", "Estoy aquí de vacaciones."],
        ["A", "How long are you staying?", "¿Cuánto tiempo se va a quedar?"],
        ["B", "Two weeks. My return flight is on the twentieth.", "Dos semanas. Mi vuelo de regreso es el veinte."],
        ["A", "Where are you staying?", "¿Dónde se va a quedar?"],
        ["B", "At a hotel near the beach. Here's the reservation.", "En un hotel cerca de la playa. Aquí está la reserva."],
        ["A", "Are you traveling alone?", "¿Viaja sola?"],
        ["B", "No, I'm traveling with my sister. She's in the next line.", "No, viajo con mi hermana. Está en la otra fila."],
        ["A", "Okay. Enjoy your stay.", "Bien. Disfrute su estadía."]] }
    ],
    practice: [
      { t: "mc", q: "En el aeropuerto: «¿Me puede dar una silla de pasillo?»", o: ["Can I have an aisle seat?", "Can I have a hall seat?", "Can I have a corridor chair?"], a: 0, x: "Aisle seat es silla de pasillo; window seat, de ventana." },
      { t: "fill", q: "I'd like to check ___, please.", ans: ["in"], x: "Check in = registrarse (en el aeropuerto o en el hotel)." },
      { t: "mc", q: "The officer asks: «What's the purpose of your visit?» You answer:", o: ["I'm here on vacation.", "I'm here in vacation.", "I am of vacations."], a: 0, x: "On vacation (de vacaciones), sin «in» y sin plural. En Reino Unido se dice «on holiday»." },
      { t: "order", words: ["My", "suitcase", "didn't", "arrive."], es: "Mi maleta no llegó.", x: "Pasado negativo: didn't + verbo base." },
      { t: "mc", q: "«Delayed» significa:", o: ["retrasado", "cancelado", "a tiempo"], a: 0, x: "Delayed = retrasado. Cancelled = cancelado. On time = a tiempo." },
      { t: "fill", q: "I have nothing to ___.", ans: ["declare"], x: "En la aduana: nothing to declare (nada que declarar)." },
      { t: "listen", say: "Boarding starts at ten fifteen at gate twelve.", q: "¿A qué hora empieza el abordaje?", o: ["10:15", "10:50", "12:15"], a: 0, x: "Ten fifteen = 10:15. Fifty sería 50." },
      { t: "mc", q: "«Perdí mi conexión» se dice:", o: ["I missed my connection.", "I lost my connection.", "I forgot my connection."], a: 0, x: "Miss = perder (un vuelo, un bus, una oportunidad). Lose = perder (un objeto)." }
    ]
  },
  {
    id: "entrevista", ic: "💼", t: "Entrevista de trabajo", lv: "B1", d: "Presentarte, hablar de tu experiencia, tus fortalezas y hacer preguntas al final.",
    phrases: [
      ["Thank you for having me.", "Gracias por recibirme.", "Para empezar con buena impresión."],
      ["I have five years of experience in customer service.", "Tengo cinco años de experiencia en servicio al cliente.", "Experience in + área."],
      ["I've been working at my current company since 2021.", "Trabajo en mi empresa actual desde 2021.", "Presente perfecto continuo con since."],
      ["In my current role, I'm responsible for a team of ten people.", "En mi cargo actual, estoy a cargo de un equipo de diez personas.", "Be responsible for + sustantivo o -ing."],
      ["One of my strengths is that I'm very organized.", "Una de mis fortalezas es que soy muy organizado.", "Strengths = fortalezas; weaknesses = debilidades."],
      ["I'm a fast learner and I work well under pressure.", "Aprendo rápido y trabajo bien bajo presión.", "Dos frases clásicas de entrevista."],
      ["I managed to reduce response times by twenty percent.", "Logré reducir los tiempos de respuesta en un veinte por ciento.", "Manage to + verbo = lograr. Da cifras concretas."],
      ["I'm looking for a new challenge.", "Busco un nuevo reto.", "Respuesta a «¿por qué quieres cambiar de trabajo?»."],
      ["I'd like to grow professionally in a company like this.", "Me gustaría crecer profesionalmente en una empresa como esta.", "Grow = crecer."],
      ["Sometimes I'm too much of a perfectionist, but I'm working on it.", "A veces soy demasiado perfeccionista, pero estoy trabajando en eso.", "Una debilidad dicha con honestidad y mejora."],
      ["Could you tell me more about the team?", "¿Me podría contar más sobre el equipo?", "Hacer preguntas muestra interés."],
      ["What would a typical day look like?", "¿Cómo sería un día típico?", "Pregunta muy natural al final."],
      ["What are the next steps in the process?", "¿Cuáles son los siguientes pasos del proceso?", "Para cerrar la entrevista."],
      ["I look forward to hearing from you.", "Quedo atento a su respuesta.", "Look forward to + -ing."]
    ],
    dialogues: [
      { title: "La entrevista", scene: "Andrés tiene una entrevista virtual para un cargo de supervisor en una empresa internacional.", a: "Ms. Carter", b: "Andrés", lines: [
        ["A", "Good afternoon, Andrés. Thanks for joining us. Can you tell me a little about yourself?", "Buenas tardes, Andrés. Gracias por acompañarnos. ¿Me puede contar un poco sobre usted?"],
        ["B", "Of course. Thank you for having me. I'm a team leader with six years of experience in customer service.", "Claro. Gracias por recibirme. Soy líder de equipo con seis años de experiencia en servicio al cliente."],
        ["A", "What are your main responsibilities in your current job?", "¿Cuáles son sus principales responsabilidades en su trabajo actual?"],
        ["B", "I'm responsible for a team of twelve agents. I train new hires, monitor call quality and help with difficult calls.", "Estoy a cargo de un equipo de doce agentes. Capacito al personal nuevo, monitoreo la calidad de las llamadas y ayudo con las llamadas difíciles."],
        ["A", "Can you give me an example of an achievement?", "¿Me puede dar un ejemplo de un logro?"],
        ["B", "Last year my team managed to raise customer satisfaction from seventy-eight to ninety percent.", "El año pasado mi equipo logró subir la satisfacción del cliente del setenta y ocho al noventa por ciento."],
        ["A", "Impressive. Why do you want to leave your current company?", "Impresionante. ¿Por qué quiere dejar su empresa actual?"],
        ["B", "I've learned a lot there, but I'm looking for a new challenge and the chance to work with international clients.", "He aprendido mucho allá, pero busco un nuevo reto y la oportunidad de trabajar con clientes internacionales."],
        ["A", "Do you have any questions for us?", "¿Tiene alguna pregunta para nosotros?"],
        ["B", "Yes. What would a typical day look like in this position?", "Sí. ¿Cómo sería un día típico en este cargo?"],
        ["A", "You'd meet your team in the morning and spend most of the day coaching agents and handling escalations.", "Se reuniría con su equipo en la mañana y pasaría la mayor parte del día acompañando a los agentes y atendiendo escalamientos."],
        ["B", "That sounds great. What are the next steps?", "Suena muy bien. ¿Cuáles son los siguientes pasos?"],
        ["A", "We'll contact you by Friday.", "Lo contactaremos a más tardar el viernes."],
        ["B", "Perfect. I look forward to hearing from you.", "Perfecto. Quedo atento a su respuesta."]] }
    ],
    practice: [
      { t: "fill", q: "I have five years of experience ___ customer service.", ans: ["in"], x: "Experience in + área (in sales, in teaching)." },
      { t: "mc", q: "«Estoy a cargo de un equipo» se dice:", o: ["I'm responsible for a team.", "I'm responsible of a team.", "I'm in charge a team."], a: 0, x: "Responsible for (no «of»). También: I'm in charge of a team." },
      { t: "mc", q: "Choose the best answer to «What's your greatest strength?»", o: ["I'm very organized and I work well under pressure.", "I am a person very organized.", "My strong is the organization."], a: 0, x: "El adjetivo va antes: an organized person; y «work well under pressure» es una expresión fija." },
      { t: "order", words: ["I", "look", "forward", "to", "hearing", "from", "you."], es: "Quedo atento a su respuesta.", x: "Look forward to + -ing: aquí to es preposición." },
      { t: "fill", q: "I've been working here ___ 2021.", ans: ["since"], x: "Since + momento de inicio; for + duración (for three years)." },
      { t: "mc", q: "«Logré reducir los costos» se dice:", o: ["I managed to reduce costs.", "I managed reducing costs.", "I achieved to reduce costs."], a: 0, x: "Manage to + verbo = lograr. Achieve va con sustantivo: achieve a goal." },
      { t: "listen", say: "Last year my team managed to raise customer satisfaction to ninety percent.", q: "¿A qué porcentaje subió la satisfacción?", o: ["90 %", "19 %", "70 %"], a: 0, x: "Ninety = 90. Nineteen = 19: fíjate en el acento al final (nine-TEEN)." },
      { t: "mc", q: "Una buena pregunta al final de la entrevista:", o: ["What are the next steps in the process?", "How much vacation do I have?", "Did I get the job?"], a: 0, x: "Preguntar por los siguientes pasos muestra interés sin presionar." }
    ]
  },
  {
    id: "callcenter", ic: "🎧", t: "Call center y atención al cliente", lv: "B1", d: "Saludar, verificar datos, resolver problemas, ofrecer productos y cerrar la llamada con cortesía.",
    phrases: [
      ["Thank you for calling. My name is Sara. How can I help you today?", "Gracias por llamar. Mi nombre es Sara. ¿En qué le puedo ayudar hoy?", "Saludo estándar de una llamada de entrada."],
      ["May I have your full name, please?", "¿Me regala su nombre completo, por favor?", "May I have…? es muy cortés."],
      ["For security purposes, could you confirm your date of birth?", "Por seguridad, ¿me podría confirmar su fecha de nacimiento?", "Verificación de identidad."],
      ["Could you spell that for me, please?", "¿Me lo podría deletrear, por favor?", "Para nombres y correos."],
      ["I'm sorry to hear that. Let me check that for you.", "Lamento escuchar eso. Permítame revisarlo.", "Empatía + acción."],
      ["I completely understand your frustration.", "Entiendo completamente su molestia.", "Frase de empatía."],
      ["Could you hold for a moment, please?", "¿Me permite un momento en línea, por favor?", "Put on hold = poner en espera."],
      ["Thank you for holding.", "Gracias por esperar.", "Al volver a la llamada."],
      ["I've just reset your connection. Could you check if it's working now?", "Acabo de restablecer su conexión. ¿Podría verificar si ya funciona?", "Just + presente perfecto: algo que acabas de hacer."],
      ["I'm going to transfer you to the right department.", "Lo voy a transferir al área correspondiente.", "Transfer = transferir."],
      ["Since you're a loyal customer, I can offer you a special discount.", "Como usted es un cliente fiel, le puedo ofrecer un descuento especial.", "Since = como, ya que."],
      ["Would you be interested in upgrading your plan?", "¿Le interesaría mejorar su plan?", "Be interested in + -ing."],
      ["Is there anything else I can help you with?", "¿Hay algo más en lo que le pueda ayudar?", "Antes de cerrar."],
      ["Thank you for your patience. Have a great day!", "Gracias por su paciencia. ¡Que tenga un excelente día!", "Cierre de la llamada."]
    ],
    dialogues: [
      { title: "Soporte técnico: no funciona el internet", scene: "Un cliente llama porque su internet no funciona. Sara, la agente, lo ayuda.", a: "Sara", b: "Customer", lines: [
        ["A", "Thank you for calling Connect Telecom. My name is Sara. How can I help you today?", "Gracias por llamar a Connect Telecom. Mi nombre es Sara. ¿En qué le puedo ayudar hoy?"],
        ["B", "Hi. My internet hasn't been working since this morning, and I work from home.", "Hola. Mi internet no funciona desde esta mañana y yo trabajo desde la casa."],
        ["A", "I'm sorry to hear that. May I have your full name and account number, please?", "Lamento escuchar eso. ¿Me regala su nombre completo y su número de cuenta, por favor?"],
        ["B", "It's Michael Brown, and the account number is four five seven two nine one.", "Es Michael Brown, y el número de cuenta es 4-5-7-2-9-1."],
        ["A", "Thank you, Mr. Brown. For security purposes, could you confirm your date of birth?", "Gracias, señor Brown. Por seguridad, ¿podría confirmarme su fecha de nacimiento?"],
        ["B", "Sure. March twelfth, 1985.", "Claro. Doce de marzo de 1985."],
        ["A", "Perfect. Could you hold for a moment while I check your connection?", "Perfecto. ¿Me permite un momento en línea mientras reviso su conexión?"],
        ["B", "Okay.", "Bueno."],
        ["A", "Thank you for holding. I've just reset your modem from our system. Could you check if it's working now?", "Gracias por esperar. Acabo de reiniciar su módem desde nuestro sistema. ¿Podría verificar si ya funciona?"],
        ["B", "Let me see… Yes! It's working again. Thank you so much.", "Déjeme ver… ¡Sí! Ya funciona. Muchas gracias."],
        ["A", "You're welcome. Is there anything else I can help you with?", "Con mucho gusto. ¿Hay algo más en lo que le pueda ayudar?"],
        ["B", "No, that's all.", "No, eso es todo."],
        ["A", "Thank you for your patience, Mr. Brown. Have a great day!", "Gracias por su paciencia, señor Brown. ¡Que tenga un excelente día!"]] },
      { title: "Retención: un cliente quiere cancelar", scene: "Una clienta quiere cancelar su plan porque le parece caro. El agente le ofrece una alternativa.", a: "Kevin", b: "Customer", lines: [
        ["A", "Thank you for calling. This is Kevin. How may I help you?", "Gracias por llamar. Habla Kevin. ¿En qué le puedo ayudar?"],
        ["B", "Hi, I'd like to cancel my phone plan. It's too expensive.", "Hola, quisiera cancelar mi plan de celular. Es muy caro."],
        ["A", "I completely understand. Before we do that, may I ask how long you've been with us?", "Lo entiendo completamente. Antes de hacerlo, ¿le puedo preguntar hace cuánto está con nosotros?"],
        ["B", "About four years.", "Unos cuatro años."],
        ["A", "Thank you for being a loyal customer. Since you've been with us so long, I can offer you a thirty percent discount for the next twelve months.", "Gracias por ser una clienta fiel. Como lleva tanto tiempo con nosotros, le puedo ofrecer un treinta por ciento de descuento durante los próximos doce meses."],
        ["B", "Really? How much would I pay?", "¿En serio? ¿Cuánto pagaría?"],
        ["A", "Instead of fifty dollars, you'd pay thirty-five a month, with the same data and minutes.", "En lugar de cincuenta dólares, pagaría treinta y cinco al mes, con los mismos datos y minutos."],
        ["B", "That sounds much better. Okay, I'll keep the plan.", "Eso suena mucho mejor. Bueno, me quedo con el plan."],
        ["A", "Excellent. I've applied the discount and you'll receive a confirmation email in a few minutes.", "Excelente. Ya apliqué el descuento y recibirá un correo de confirmación en unos minutos."],
        ["B", "Great, thanks.", "Perfecto, gracias."],
        ["A", "Is there anything else I can help you with today?", "¿Hay algo más en lo que le pueda ayudar hoy?"],
        ["B", "No, thank you. Bye.", "No, gracias. Chao."]] }
    ],
    practice: [
      { t: "mc", q: "La forma más cortés de pedir el nombre:", o: ["May I have your full name, please?", "Give me your name.", "What is your name, you?"], a: 0, x: "May I have…? es muy amable y profesional." },
      { t: "fill", q: "Could you hold ___ a moment, please?", ans: ["for", "on"], x: "Hold for a moment o hold on a moment = esperar un momento en línea." },
      { t: "mc", q: "Al volver de la espera dices:", o: ["Thank you for holding.", "Thank you for hold.", "Thanks to wait."], a: 0, x: "Después de una preposición (for) el verbo va con -ing." },
      { t: "order", words: ["Is", "there", "anything", "else", "I", "can", "help", "you", "with?"], es: "¿Hay algo más en lo que le pueda ayudar?", x: "En inglés la preposición (with) puede ir al final de la pregunta." },
      { t: "mc", q: "«Lamento escuchar eso» se dice:", o: ["I'm sorry to hear that.", "I regret to listen that.", "Sorry for hear it."], a: 0, x: "Sorry to + verbo. Hear = oír/enterarse; listen = prestar atención." },
      { t: "fill", q: "I've ___ reset your modem. Could you check if it's working?", ans: ["just"], x: "Just + presente perfecto = acabar de hacer algo." },
      { t: "listen", say: "Instead of fifty dollars, you'd pay thirty-five a month.", q: "¿Cuánto pagaría al mes?", o: ["35 dólares", "50 dólares", "15 dólares"], a: 0, x: "Instead of fifty = en lugar de cincuenta; you'd pay thirty-five = pagaría treinta y cinco." },
      { t: "mc", q: "Para ofrecer un producto:", o: ["Would you be interested in upgrading your plan?", "Do you want to upgrade or not?", "You are interested to upgrade?"], a: 0, x: "Be interested in + -ing. Would suena más amable." },
      { t: "talk", q: "Role-play: un cliente llama porque su factura llegó más alta. Salúdalo, pide su nombre, muestra empatía y dile que vas a revisar.", say: "Hi. My bill is much higher this month and I don't understand why.", min: 25, keys: [["thank you for calling", "how can i help", "how may i help"], ["may i have", "could you", "your name"], ["sorry", "understand"], ["check", "review", "let me"]], model: "Thank you for calling. My name is Ana. I'm sorry to hear that. May I have your full name, please? Let me check your bill for you." }
    ]
  },
  {
    id: "medico", ic: "🩺", t: "En el médico", lv: "A2", d: "Pedir una cita, explicar tus síntomas, entender las instrucciones y comprar el medicamento.",
    phrases: [
      ["I'd like to make an appointment to see a doctor.", "Quisiera pedir una cita con un médico.", "Make an appointment = pedir una cita. See a doctor = ir al médico."],
      ["I don't feel well.", "No me siento bien.", "Feel well / feel sick."],
      ["I have a headache and a sore throat.", "Tengo dolor de cabeza y dolor de garganta.", "Have a headache / a stomachache / a toothache."],
      ["I've had a fever since yesterday.", "Tengo fiebre desde ayer.", "Presente perfecto con since: empezó y sigue."],
      ["My back hurts.", "Me duele la espalda.", "Hurt: lo que duele es el sujeto (my back)."],
      ["I feel dizzy.", "Me siento mareado.", "Dizzy = mareado."],
      ["I'm allergic to penicillin.", "Soy alérgico a la penicilina.", "Allergic to + algo."],
      ["I'm taking medication for my blood pressure.", "Estoy tomando medicamento para la presión.", "Take medication = tomar medicamento."],
      ["How often should I take it?", "¿Cada cuánto me lo tomo?", "How often = con qué frecuencia."],
      ["Take one tablet every eight hours after meals.", "Tome una pastilla cada ocho horas después de las comidas.", "Instrucción típica."],
      ["Do I need a prescription?", "¿Necesito fórmula médica?", "Prescription = fórmula, receta."],
      ["Are there any side effects?", "¿Tiene efectos secundarios?", "Side effects = efectos secundarios."],
      ["It hurts when I breathe deeply.", "Me duele cuando respiro profundo.", "Breathe (verbo) / breath (sustantivo)."],
      ["I need a doctor's note for work.", "Necesito una incapacidad para el trabajo.", "Doctor's note (EE. UU.) o sick note (Reino Unido)."]
    ],
    dialogues: [
      { title: "En el consultorio", scene: "Camila está de viaje, se enferma y va al médico.", a: "Doctor", b: "Camila", lines: [
        ["A", "Hello, please sit down. What seems to be the problem?", "Hola, siéntese por favor. ¿Cuál parece ser el problema?"],
        ["B", "I don't feel well. I have a sore throat and a headache.", "No me siento bien. Tengo dolor de garganta y de cabeza."],
        ["A", "How long have you had these symptoms?", "¿Hace cuánto tiene estos síntomas?"],
        ["B", "Since Monday. And last night I had a fever.", "Desde el lunes. Y anoche tuve fiebre."],
        ["A", "Let me take a look. Open your mouth and say «ah».", "Déjeme revisar. Abra la boca y diga «ah»."],
        ["B", "Ah…", "Ah…"],
        ["A", "Your throat is quite red. Are you allergic to any medication?", "Tiene la garganta bastante roja. ¿Es alérgica a algún medicamento?"],
        ["B", "Yes, I'm allergic to penicillin.", "Sí, soy alérgica a la penicilina."],
        ["A", "Okay, then I'll prescribe something different. Take one tablet every eight hours for five days.", "Bueno, entonces le voy a formular algo diferente. Tome una pastilla cada ocho horas durante cinco días."],
        ["B", "Should I take it with food?", "¿Me la tomo con comida?"],
        ["A", "Yes, after meals. And drink plenty of water and get some rest.", "Sí, después de las comidas. Y tome mucha agua y descanse."],
        ["B", "Thank you, doctor. Do I need to come back?", "Gracias, doctor. ¿Tengo que volver?"],
        ["A", "Only if you don't feel better in three days.", "Solo si no se siente mejor en tres días."]] }
    ],
    practice: [
      { t: "mc", q: "«Me duele la cabeza» se dice:", o: ["I have a headache.", "I have pain of head.", "My head is pain."], a: 0, x: "Have a headache. También: My head hurts." },
      { t: "fill", q: "I've had a fever ___ yesterday.", ans: ["since"], x: "Since + punto de inicio: desde ayer." },
      { t: "mc", q: "«Soy alérgica a la penicilina»:", o: ["I'm allergic to penicillin.", "I have allergic of penicillin.", "I'm allergic of penicillin."], a: 0, x: "Allergic to + algo." },
      { t: "order", words: ["How", "often", "should", "I", "take", "it?"], es: "¿Cada cuánto me lo tomo?", x: "How often = con qué frecuencia." },
      { t: "mc", q: "«Pedir una cita» se dice:", o: ["make an appointment", "ask a date", "do an appointment"], a: 0, x: "Make an appointment. Ojo: date es una cita romántica." },
      { t: "listen", say: "Take one tablet every eight hours for five days.", q: "¿Cada cuánto debe tomar la pastilla?", o: ["Cada 8 horas", "Cada 5 horas", "8 veces al día"], a: 0, x: "Every eight hours = cada ocho horas; for five days = durante cinco días." },
      { t: "fill", q: "My back ___. (me duele la espalda)", ans: ["hurts", "aches"], x: "Hurts (o aches) con -s porque el sujeto es my back (tercera persona). En inglés lo que duele es el sujeto: no se dice «me hurts»." },
      { t: "mc", q: "«Prescription» significa:", o: ["fórmula médica", "prescripción de un delito", "suscripción"], a: 0, x: "Prescription = la fórmula o receta del médico." }
    ]
  }
];
