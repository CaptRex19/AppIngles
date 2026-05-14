// Listening - 12 audios-guion B1-B2 extraidos de los documentos de ENG.
// Cada audio: { id, title, titleEs, level, en (texto completo EN), es (traduccion ES), vocab[], questions[] }
//
// Fuente:
//  - 6 audios literales del workbook (Documento 1 Unit 5 + Documento 2 Part 2)
//  - 6 audios construidos a partir de las frases del Documento 3 (Daily & Business English)

window.LISTENING = {
  vocab: [
    {
      id: 'voc-1', title: 'A phone call with a new client', titleEs: 'Llamada con un cliente nuevo',
      level: 'B1',
      en: "AGENT: Good morning, City Homes, Anna speaking. How can I help you?\nCLIENT: Hi Anna, my name is David Miller. I saw an apartment on your website — reference number CH-2045. Is it still available?\nAGENT: Let me check… yes, CH-2045 is still available. It's a two-bedroom flat in the Eixample district, asking price €395,000. Would you like more information?\nCLIENT: Yes, please. Could you tell me the size and the orientation?\nAGENT: Of course. It's 92 square meters, south-east facing, with a large balcony and an elevator in the building. It was refurbished two years ago.\nCLIENT: That sounds great. What about the community fees and the property tax?\nAGENT: Community fees are €110 a month, and the annual property tax is approximately €520.\nCLIENT: And would it be possible to arrange a viewing this Saturday?\nAGENT: Absolutely. I have two slots open: 10 a.m. or 12 p.m. Which works best for you?\nCLIENT: Let's go with 12 p.m. Could you send me the address by email?\nAGENT: I'll send you a confirmation right after our call. Could I have your full name and email address, please?\nCLIENT: Sure — David Miller, david.miller@gmail.com.\nAGENT: Perfect, David. You'll receive the confirmation in the next 10 minutes. See you Saturday at 12.\nCLIENT: Thank you, Anna. Have a good day.",
      es: "AGENTE: Buenos días, City Homes, le habla Anna. ¿En qué puedo ayudarle?\nCLIENTE: Hola Anna, me llamo David Miller. Vi un piso en su web — referencia CH-2045. ¿Sigue disponible?\nAGENTE: Déjeme mirar… sí, el CH-2045 sigue disponible. Es un piso de dos dormitorios en el Eixample, precio de salida 395.000 €. ¿Quiere más información?\nCLIENTE: Sí, por favor. ¿Me podría decir el tamaño y la orientación?\nAGENTE: Claro. Son 92 metros cuadrados, orientación sureste, con un balcón grande y ascensor en el edificio. Fue reformado hace dos años.\nCLIENTE: Suena estupendo. ¿Y los gastos de comunidad y el IBI?\nAGENTE: La comunidad son 110 € al mes y el IBI anual aproximadamente 520 €.\nCLIENTE: ¿Y sería posible concertar una visita este sábado?\nAGENTE: Por supuesto. Tengo dos huecos: a las 10 o a las 12. ¿Cuál le viene mejor?\nCLIENTE: Las 12. ¿Me puede mandar la dirección por email?\nAGENTE: Le envío la confirmación justo después de la llamada. ¿Me da su nombre completo y email, por favor?\nCLIENTE: Claro — David Miller, david.miller@gmail.com.\nAGENTE: Perfecto, David. Recibirá la confirmación en los próximos 10 minutos. Nos vemos el sábado a las 12.\nCLIENTE: Gracias, Anna. Que tenga un buen día.",
      vocab: [
        { en: "Is it still available?", es: "¿Sigue disponible?" },
        { en: "asking price", es: "precio de salida" },
        { en: "south-east facing", es: "orientación sureste" },
        { en: "to arrange a viewing", es: "concertar una visita" },
        { en: "community fees", es: "gastos de comunidad" }
      ],
      questions: [
        "What is the reference number of the property?",
        "How big is the apartment?",
        "What direction does it face?",
        "How much are the monthly community fees?",
        "At what time will David visit the apartment?"
      ]
    },
    {
      id: 'voc-2', title: 'First contact at the office', titleEs: 'Primer contacto en la oficina',
      level: 'B1',
      en: "AGENT: Good morning, welcome to City Homes. My name is Carlos. How can I help you?\nCLIENT: Hi Carlos, we're looking for a two-bedroom apartment to buy.\nAGENT: Great. May I ask what your budget is?\nCLIENT: Around €280,000, but we have some flexibility.\nAGENT: Perfect. And do you have any preferred areas?\nCLIENT: Yes — close to the city center, ideally near a metro station.\nAGENT: I have three properties that match. Would you like to schedule viewings this week?\nCLIENT: Yes, please. Wednesday afternoon works for us.",
      es: "AGENTE: Buenos días, bienvenidos a City Homes. Me llamo Carlos. ¿En qué puedo ayudarles?\nCLIENTE: Hola Carlos, buscamos un piso de dos dormitorios para comprar.\nAGENTE: Estupendo. ¿Puedo preguntarles cuál es su presupuesto?\nCLIENTE: En torno a 280.000 €, pero tenemos algo de flexibilidad.\nAGENTE: Perfecto. ¿Y tienen alguna zona preferida?\nCLIENTE: Sí — cerca del centro, idealmente al lado de una estación de metro.\nAGENTE: Tengo tres propiedades que encajan. ¿Quieren programar visitas esta semana?\nCLIENTE: Sí, por favor. El miércoles por la tarde nos viene bien.",
      vocab: [
        { en: "May I ask what your budget is?", es: "¿Puedo preguntar cuál es su presupuesto?" },
        { en: "We have some flexibility.", es: "Tenemos algo de flexibilidad." },
        { en: "preferred areas", es: "zonas preferidas" },
        { en: "to schedule viewings", es: "programar visitas" }
      ],
      questions: [
        "What kind of property are the clients looking for?",
        "What is their approximate budget?",
        "What area do they prefer?",
        "When will they do the viewings?"
      ]
    },
    {
      id: 'voc-3', title: 'Property viewing — apartment tour', titleEs: 'Visita: recorrido por el piso',
      level: 'B1',
      en: "AGENT: Welcome to the apartment. Let me show you around. This is the living room.\nCLIENT: It's very bright. What direction is it facing?\nAGENT: It's south-facing, so it gets sun all day.\nCLIENT: And the kitchen?\nAGENT: This way. It was fully refurbished last year and includes all appliances.\nCLIENT: How old is the building?\nAGENT: It was built in 1995 and renovated in 2020.\nCLIENT: What about community fees?\nAGENT: They are €85 per month, which includes the elevator and the swimming pool.",
      es: "AGENTE: Bienvenidos al piso. Permítanme enseñárselo. Este es el salón.\nCLIENTE: Es muy luminoso. ¿Qué orientación tiene?\nAGENTE: Orientación sur, así que recibe sol todo el día.\nCLIENTE: ¿Y la cocina?\nAGENTE: Por aquí. Fue completamente reformada el año pasado e incluye todos los electrodomésticos.\nCLIENTE: ¿Qué antigüedad tiene el edificio?\nAGENTE: Se construyó en 1995 y se renovó en 2020.\nCLIENTE: ¿Y los gastos de comunidad?\nAGENTE: Son 85 € al mes, que incluyen el ascensor y la piscina.",
      vocab: [
        { en: "Let me show you around.", es: "Permítame enseñársela." },
        { en: "south-facing", es: "orientación sur" },
        { en: "fully refurbished", es: "totalmente reformado" },
        { en: "to be built in / renovated in", es: "construido en / renovado en" }
      ],
      questions: [
        "What direction does the apartment face?",
        "When was the kitchen refurbished?",
        "How old is the building?",
        "What do the community fees include?"
      ]
    }
  ],

  client: [
    {
      id: 'cli-1', title: 'Property viewing with a couple', titleEs: 'Visita con una pareja',
      level: 'B1-B2',
      en: "AGENT: Welcome! Please come in. Let me take your coats. So, this is the entrance hall, and to your right you have the living room.\nBUYER 1: Wow, it's really bright.\nAGENT: Yes, the apartment is south-facing, so you get sunlight from morning until late afternoon.\nBUYER 2: How big is the living room?\nAGENT: Around 25 square meters. It's connected to the kitchen — as you can see, open-plan. The kitchen comes fully equipped: oven, dishwasher, induction hob, and a large fridge.\nBUYER 1: And the bedrooms?\nAGENT: Follow me. This is the master bedroom — 16 square meters with built-in wardrobes and a private bathroom. The second bedroom is slightly smaller, ideal for a child or a home office.\nBUYER 2: Is there any storage?\nAGENT: Yes, there's a storage room in the basement included in the price, and a parking space for an extra €25,000 if you're interested.\nBUYER 1: What about the neighborhood? Is it safe? Are there schools nearby?\nAGENT: Very safe — a quiet residential area. There are two primary schools within a five-minute walk, a supermarket on the corner, and the metro station is just three blocks away.\nBUYER 2: We love it. What's the asking price again?\nAGENT: €340,000. The seller is motivated, so there may be some room for negotiation. Would you like to think about it and let me know by tomorrow?\nBUYER 1: Yes, we'll talk tonight and call you in the morning.\nAGENT: Perfect. Thank you for coming today.",
      es: "AGENTE: ¡Bienvenidos! Pasen, por favor. Permítanme sus abrigos. Este es el recibidor, y a la derecha tienen el salón.\nCOMPRADOR 1: Vaya, es muy luminoso.\nAGENTE: Sí, el piso tiene orientación sur, así que reciben luz desde la mañana hasta media tarde.\nCOMPRADOR 2: ¿Cuánto mide el salón?\nAGENTE: Unos 25 metros cuadrados. Está conectado con la cocina — como ven, planta abierta. La cocina viene totalmente equipada: horno, lavavajillas, vitrocerámica de inducción y una nevera grande.\nCOMPRADOR 1: ¿Y los dormitorios?\nAGENTE: Síganme. Este es el dormitorio principal — 16 metros con armarios empotrados y baño en suite. El segundo dormitorio es algo más pequeño, ideal para un niño o un despacho.\nCOMPRADOR 2: ¿Hay trastero?\nAGENTE: Sí, hay un trastero en el sótano incluido en el precio, y una plaza de garaje por 25.000 € extra si les interesa.\nCOMPRADOR 1: ¿Y el barrio? ¿Es seguro? ¿Hay colegios cerca?\nAGENTE: Muy seguro — una zona residencial tranquila. Hay dos colegios de primaria a cinco minutos a pie, un supermercado en la esquina y la estación de metro está a tres manzanas.\nCOMPRADOR 2: Nos encanta. ¿Cuál era el precio?\nAGENTE: 340.000 €. El vendedor está motivado, así que puede haber algo de margen de negociación. ¿Quieren pensarlo y llamarme mañana?\nCOMPRADOR 1: Sí, lo hablamos esta noche y le llamamos por la mañana.\nAGENTE: Perfecto. Gracias por venir hoy.",
      vocab: [
        { en: "south-facing", es: "orientación sur" },
        { en: "open-plan", es: "planta abierta / diáfano" },
        { en: "built-in wardrobes", es: "armarios empotrados" },
        { en: "storage room", es: "trastero" },
        { en: "room for negotiation", es: "margen de negociación" }
      ],
      questions: [
        "How big is the master bedroom?",
        "Name three appliances included in the kitchen.",
        "Is the parking space included in the asking price?",
        "How far is the metro from the apartment?",
        "What did the agent say about the price?"
      ]
    },
    {
      id: 'cli-2', title: 'Negotiating an offer (face to face)', titleEs: 'Negociar una oferta (cara a cara)',
      level: 'B2',
      en: "CLIENT: We're very interested, but €310,000 feels a bit high.\nAGENT: I understand. What did you have in mind?\nCLIENT: We were thinking €285,000.\nAGENT: That's quite a bit below the asking price. Let me speak with the seller.\nCLIENT: Could you also ask if the furniture is included?\nAGENT: Of course. I'll send you a written reply by tomorrow morning.\nCLIENT: Thank you, Carlos. We appreciate your help.",
      es: "CLIENTE: Estamos muy interesados, pero 310.000 € nos parece un poco alto.\nAGENTE: Lo entiendo. ¿Qué tenían en mente?\nCLIENTE: Estábamos pensando en 285.000 €.\nAGENTE: Eso está bastante por debajo del precio de salida. Déjenme hablar con el vendedor.\nCLIENTE: ¿Podrían preguntar también si los muebles están incluidos?\nAGENTE: Por supuesto. Les envío una respuesta por escrito mañana por la mañana.\nCLIENTE: Gracias, Carlos. Apreciamos su ayuda.",
      vocab: [
        { en: "It feels a bit high.", es: "Nos parece un poco alto." },
        { en: "What did you have in mind?", es: "¿Qué tenían en mente?" },
        { en: "below the asking price", es: "por debajo del precio de salida" },
        { en: "a written reply", es: "una respuesta por escrito" }
      ],
      questions: [
        "What is the asking price?",
        "How much are the buyers offering?",
        "What extra did they ask about?",
        "When will the agent reply?"
      ]
    },
    {
      id: 'cli-3', title: 'Phone negotiation between agents', titleEs: 'Negociación telefónica entre agentes',
      level: 'B2',
      en: "AGENT A (Buyer's): Hi Mark, it's Laura from City Homes. Do you have a moment?\nAGENT B (Seller's): Hi Laura, sure. Are you calling about the Sunset Avenue property?\nAGENT A: Yes. My clients viewed it on Saturday and they're very interested. They'd like to make a formal offer.\nAGENT B: Great. What did they have in mind?\nAGENT A: They are offering €315,000, subject to mortgage approval and a satisfactory inspection.\nAGENT B: Hmm, that's €25,000 below asking. I'm not sure my client will accept that. He has already turned down a similar offer last week.\nAGENT A: I understand. My clients are pre-approved and they could close within 45 days. They're also flexible on the move-in date, so the seller could stay an extra month if needed.\nAGENT B: That's actually interesting — flexibility on the move-in date is a plus. Let me call my client right now and I'll get back to you within the hour.\nAGENT A: Perfect. Just so you know, my clients are also looking at another property in the same area, so we'd appreciate a quick reply.\nAGENT B: Understood. I'll do my best. Speak to you soon.\nAGENT A: Thanks, Mark. Talk later.",
      es: "AGENTE A (comprador): Hola Mark, soy Laura de City Homes. ¿Tienes un momento?\nAGENTE B (vendedor): Hola Laura, claro. ¿Llamas por la propiedad de Sunset Avenue?\nAGENTE A: Sí. Mis clientes la vieron el sábado y están muy interesados. Quieren hacer una oferta formal.\nAGENTE B: Genial. ¿Qué tenían en mente?\nAGENTE A: Ofrecen 315.000 €, sujeto a aprobación de hipoteca y una inspección satisfactoria.\nAGENTE B: Mmm, eso es 25.000 € por debajo del precio. No sé si mi cliente lo aceptará. Ya rechazó una oferta similar la semana pasada.\nAGENTE A: Lo entiendo. Mis clientes tienen aprobación previa y podrían cerrar en 45 días. También son flexibles con la fecha de entrada, así que el vendedor podría quedarse un mes extra si lo necesita.\nAGENTE B: Eso sí que es interesante — la flexibilidad en la fecha de entrada es un plus. Déjame llamar a mi cliente ahora y te respondo en una hora.\nAGENTE A: Perfecto. Solo para que lo sepas, mis clientes también están mirando otra propiedad en la misma zona, así que agradeceríamos una respuesta rápida.\nAGENTE B: Entendido. Haré lo posible. Hablamos pronto.\nAGENTE A: Gracias, Mark. Hablamos.",
      vocab: [
        { en: "to make a formal offer", es: "hacer una oferta formal" },
        { en: "subject to mortgage approval", es: "sujeto a aprobación de hipoteca" },
        { en: "to turn down an offer", es: "rechazar una oferta" },
        { en: "to be pre-approved", es: "tener aprobación previa" },
        { en: "to close within X days", es: "cerrar en X días" }
      ],
      questions: [
        "What is the asking price of the property approximately?",
        "How much are the buyers offering?",
        "Name two conditions of the offer.",
        "Why might the seller find the offer attractive (beyond the money)?",
        "Why does the buyer's agent emphasize 'a quick reply'?"
      ]
    }
  ],

  daily: [
    {
      id: 'day-1', title: 'Catching up with a colleague', titleEs: 'Reencuentro con un compañero',
      level: 'B1',
      en: "ANA: Hi Tom! Long time no see! How are you?\nTOM: Ana! I'm great, thanks. And you? What have you been up to?\nANA: Honestly, busy as always. We just closed two big deals this month.\nTOM: That's amazing — congrats!\nANA: Thanks. How was your weekend?\nTOM: Quiet. I went to my parents' house in the countryside. Crazy weather, isn't it?\nANA: Really crazy. Any plans for next weekend?\nTOM: Maybe a short trip to Valencia with my partner. Have you ever been?\nANA: Yes, twice. You'll love it. Listen, I have to run to a viewing — let's grab a coffee soon.\nTOM: Sounds great. Take care!\nANA: You too. Catch you later.",
      es: "ANA: ¡Hola Tom! ¡Cuánto tiempo sin verte! ¿Qué tal estás?\nTOM: ¡Ana! Estoy genial, gracias. ¿Y tú? ¿Qué has estado haciendo?\nANA: Sinceramente, liada como siempre. Acabamos de cerrar dos grandes operaciones este mes.\nTOM: ¡Eso es increíble — felicidades!\nANA: Gracias. ¿Qué tal el finde?\nTOM: Tranquilo. Fui a casa de mis padres en el campo. Vaya tiempo loco, ¿eh?\nANA: De locos. ¿Algún plan para el próximo finde?\nTOM: Quizá una escapada corta a Valencia con mi pareja. ¿Has estado alguna vez?\nANA: Sí, dos veces. Te encantará. Oye, tengo que salir corriendo a una visita — tomemos un café pronto.\nTOM: Suena genial. ¡Cuídate!\nANA: Tú también. Nos vemos.",
      vocab: [
        { en: "Long time no see!", es: "¡Cuánto tiempo sin verte!" },
        { en: "What have you been up to?", es: "¿Qué has estado haciendo?" },
        { en: "busy as always", es: "liada como siempre" },
        { en: "Any plans for the weekend?", es: "¿Algún plan para el finde?" },
        { en: "Catch you later.", es: "Nos vemos luego." }
      ],
      questions: [
        "How does Ana greet Tom?",
        "Where did Tom go at the weekend?",
        "What are Tom's plans for next weekend?",
        "Why does Ana have to leave?"
      ]
    },
    {
      id: 'day-2', title: 'Ordering at a café', titleEs: 'Pedir en una cafetería',
      level: 'B1',
      en: "WAITER: Good morning. Could we have your order?\nCUSTOMER: Hi, could we have a table for two, please?\nWAITER: Of course, this way. Could I see anything else for you?\nCUSTOMER: Could I see the menu, please?\nWAITER: Sure. Take your time.\nCUSTOMER: I'll have the avocado toast and a flat white, please.\nFRIEND: And I'll have the granola bowl and an orange juice.\nWAITER: Anything else?\nCUSTOMER: Could you tell me — is service included?\nWAITER: Yes, service is included, but tips are welcome.\nCUSTOMER: Perfect. Could I have the bill at the end, please?\nWAITER: Of course. I'll bring your order in a few minutes.",
      es: "CAMARERO: Buenos días. ¿Puedo tomarles nota?\nCLIENTE: Hola, ¿podríamos tener una mesa para dos, por favor?\nCAMARERO: Por supuesto, por aquí. ¿Algo más?\nCLIENTE: ¿Podría ver la carta, por favor?\nCAMARERO: Claro. Tómense su tiempo.\nCLIENTE: Tomaré la tostada de aguacate y un flat white, por favor.\nAMIGO: Y yo el bol de granola y un zumo de naranja.\nCAMARERO: ¿Algo más?\nCLIENTE: ¿Me podría decir — la propina está incluida?\nCAMARERO: Sí, el servicio está incluido, pero se aceptan propinas.\nCLIENTE: Perfecto. ¿Me trae la cuenta al final, por favor?\nCAMARERO: Por supuesto. Les traigo el pedido en unos minutos.",
      vocab: [
        { en: "Could we have a table for two?", es: "¿Una mesa para dos?" },
        { en: "Could I see the menu?", es: "¿Podría ver la carta?" },
        { en: "I'll have the…", es: "Tomaré el…" },
        { en: "Is service included?", es: "¿La propina está incluida?" },
        { en: "Could I have the bill?", es: "¿Me trae la cuenta?" }
      ],
      questions: [
        "How many people is the table for?",
        "What does the customer order?",
        "Is the service included?",
        "When does the customer want the bill?"
      ]
    },
    {
      id: 'day-3', title: 'Asking for directions in the city', titleEs: 'Pedir direcciones en la ciudad',
      level: 'B1',
      en: "TOURIST: Excuse me, could you tell me how to get to the National Museum?\nLOCAL: Sure. Are you walking?\nTOURIST: Yes, walking.\nLOCAL: OK. Go straight on for about three minutes. Then take the second street on the right. The museum is at the end of that street, on the left.\nTOURIST: Is it far from here?\nLOCAL: Not at all — five minutes' walk, maybe less.\nTOURIST: Should I turn left or right at the traffic lights?\nLOCAL: Right. There's a big bakery on the corner, you can't miss it.\nTOURIST: Is there a metro station nearby in case I get tired later?\nLOCAL: Yes, the closest one is Central Station, just two blocks south of the museum.\nTOURIST: Thank you so much. You've been very kind.\nLOCAL: You're welcome. Enjoy your visit!",
      es: "TURISTA: Disculpe, ¿me podría decir cómo llegar al Museo Nacional?\nLOCAL: Claro. ¿Va andando?\nTURISTA: Sí, andando.\nLOCAL: Vale. Siga recto unos tres minutos. Luego tome la segunda calle a la derecha. El museo está al final de esa calle, a la izquierda.\nTURISTA: ¿Está lejos de aquí?\nLOCAL: Para nada — cinco minutos andando, quizá menos.\nTURISTA: ¿Giro a la izquierda o a la derecha en el semáforo?\nLOCAL: A la derecha. Hay una panadería grande en la esquina, no se puede perder.\nTURISTA: ¿Hay una estación de metro cerca por si me canso más tarde?\nLOCAL: Sí, la más cercana es Estación Central, a dos manzanas al sur del museo.\nTURISTA: Muchas gracias. Ha sido muy amable.\nLOCAL: De nada. ¡Disfrute la visita!",
      vocab: [
        { en: "Could you tell me how to get to…?", es: "¿Me dice cómo llegar a…?" },
        { en: "Is it far from here?", es: "¿Está lejos de aquí?" },
        { en: "Should I turn left or right?", es: "¿Giro a la izquierda o a la derecha?" },
        { en: "Is there a metro station nearby?", es: "¿Hay una estación de metro cerca?" },
        { en: "You can't miss it.", es: "No se puede perder." }
      ],
      questions: [
        "Where does the tourist want to go?",
        "How far is the museum?",
        "What's on the corner near the traffic lights?",
        "Which metro station is closest?"
      ]
    }
  ],

  business: [
    {
      id: 'biz-1', title: 'Starting a video meeting', titleEs: 'Inicio de videollamada',
      level: 'B1-B2',
      en: "LEAD: Good morning everyone, thanks for joining today. Can you hear me okay?\nMARK: Loud and clear.\nLEAD: Great. Let's get started. The main goal of today's meeting is to align on the Q4 plan. Sara, you're on mute.\nSARA: Sorry — can you hear me now?\nLEAD: Yes, perfect. Let's quickly go around the table and do a round of introductions for our new colleague, Luis.\nLUIS: Hi everyone, nice to meet you. I joined the agency last Monday.\nLEAD: Welcome Luis. Let's dive in. From my point of view, our priority should be the new luxury listings.\nMARK: That's a fair point, but I'd consider the rental segment too — demand has gone up 20% this quarter.\nSARA: Could you elaborate on that, Mark?\nMARK: Sure. Most of our new leads are looking for rentals between €1,200 and €1,800 a month.\nLEAD: Just to make sure we're on the same page — we'll cover both, but luxury sales remain priority number one. Let's recap the action items at the end. I'll send the minutes by end of day.",
      es: "JEFE: Buenos días a todos, gracias por uniros hoy. ¿Me oís bien?\nMARK: Alto y claro.\nJEFE: Genial. Empecemos. El objetivo principal de la reunión de hoy es alinear el plan del Q4. Sara, tienes el micro silenciado.\nSARA: Perdón — ¿me oís ahora?\nJEFE: Sí, perfecto. Hagamos una ronda rápida de presentaciones para nuestro nuevo compañero, Luis.\nLUIS: Hola a todos, encantado. Me incorporé a la agencia el lunes pasado.\nJEFE: Bienvenido Luis. Vamos al lío. Desde mi punto de vista, nuestra prioridad debería ser las nuevas viviendas de lujo.\nMARK: Es un buen punto, pero consideraría también el segmento de alquiler — la demanda ha subido un 20% este trimestre.\nSARA: ¿Podrías desarrollar eso, Mark?\nMARK: Claro. La mayoría de nuestros nuevos leads buscan alquileres entre 1.200 y 1.800 € al mes.\nJEFE: Solo para asegurarnos de que estamos alineados — cubriremos ambos, pero las ventas de lujo siguen siendo prioridad número uno. Repasaremos las tareas a hacer al final. Os enviaré el acta antes del fin del día.",
      vocab: [
        { en: "Can you hear me okay?", es: "¿Me oyes bien?" },
        { en: "You're on mute.", es: "Tienes el micro silenciado." },
        { en: "Let's get started.", es: "Empecemos." },
        { en: "From my point of view…", es: "Desde mi punto de vista…" },
        { en: "Could you elaborate on that?", es: "¿Podrías desarrollar eso?" },
        { en: "We're on the same page.", es: "Estamos alineados." }
      ],
      questions: [
        "Why did Sara apologize at first?",
        "Who joined the team last Monday?",
        "What does Mark think the team should also consider?",
        "What will the lead send by end of day?"
      ]
    },
    {
      id: 'biz-2', title: 'A phone call with technical issues', titleEs: 'Llamada con problemas técnicos',
      level: 'B1-B2',
      en: "CLIENT: Hi, this is David. Am I speaking with Carlos?\nCARLOS: Yes, this is Carlos. Thanks for taking my call. Is this a good time to talk?\nCLIENT: Yes, but the line is really bad. Sorry, you're cutting out. Could you repeat that?\nCARLOS: Of course. I said I'd like to confirm Saturday's viewing at 12 p.m.\nCLIENT: I think we have a bad connection. Let me call you back from a different phone.\n(call back)\nCARLOS: Hi David, can you hear me okay now?\nCLIENT: Much better, thanks. So, yes, 12 p.m. on Saturday works. Could you also send me the address and the floor plan by email?\nCARLOS: Absolutely. I'll send you a follow-up email this afternoon. Anything else?\nCLIENT: No, that's all. Thanks for your time today.\nCARLOS: My pleasure. Let's keep in touch. Have a great rest of your day.",
      es: "CLIENTE: Hola, soy David. ¿Hablo con Carlos?\nCARLOS: Sí, soy Carlos. Gracias por atender mi llamada. ¿Es un buen momento para hablar?\nCLIENTE: Sí, pero la línea está fatal. Perdona, te estás cortando. ¿Puedes repetirlo?\nCARLOS: Por supuesto. Decía que me gustaría confirmar la visita del sábado a las 12.\nCLIENTE: Creo que tenemos mala conexión. Te llamo desde otro teléfono.\n(devuelve la llamada)\nCARLOS: Hola David, ¿me oyes bien ahora?\nCLIENTE: Mucho mejor, gracias. Entonces sí, las 12 del sábado me viene bien. ¿Me puedes mandar también la dirección y el plano por email?\nCARLOS: Por supuesto. Te envío un email de seguimiento esta tarde. ¿Algo más?\nCLIENTE: No, eso es todo. Gracias por tu tiempo hoy.\nCARLOS: Es un placer. Mantengámonos en contacto. Que tengas un buen resto del día.",
      vocab: [
        { en: "Am I speaking with…?", es: "¿Hablo con…?" },
        { en: "You're cutting out.", es: "Te estás cortando." },
        { en: "We have a bad connection.", es: "Tenemos mala conexión." },
        { en: "Let me call you back.", es: "Te llamo de vuelta." },
        { en: "I'll send you a follow-up email.", es: "Te envío un email de seguimiento." }
      ],
      questions: [
        "What problem did David have on the first call?",
        "What does Carlos want to confirm?",
        "What will Carlos send by email?",
        "How does Carlos end the call?"
      ]
    },
    {
      id: 'biz-3', title: 'Business idioms in conversation', titleEs: 'Idioms de negocios en conversación',
      level: 'B2',
      en: "ANA: Hi Luis, can we touch base for five minutes? I need your input on the new client.\nLUIS: Sure, what's up?\nANA: We've been talking to a French investor for three weeks. I'd love to get the ball rolling on the contract before next Monday.\nLUIS: That works. To cut to the chase, what's the bottom line on his budget?\nANA: A ballpark figure of €750,000, but he's flexible.\nLUIS: Nice. And what's the timing?\nANA: He wants to close the deal as soon as possible. Long story short, he's serious — already pre-approved by his bank.\nLUIS: Great, sounds like a win-win. Are we on the same page about the commission split?\nANA: I think so, but let's confirm. I'll need to bite the bullet and call the seller today to push for the final price.\nLUIS: Perfect. Keep me posted.",
      es: "ANA: Hola Luis, ¿podemos hablar cinco minutos? Necesito tu opinión sobre el nuevo cliente.\nLUIS: Claro, ¿qué pasa?\nANA: Llevamos tres semanas hablando con un inversor francés. Me encantaría poner las cosas en marcha con el contrato antes del lunes que viene.\nLUIS: De acuerdo. Yendo al grano, ¿cuál es lo esencial sobre su presupuesto?\nANA: Una cifra aproximada de 750.000 €, pero es flexible.\nLUIS: Bien. ¿Y los plazos?\nANA: Quiere cerrar el trato lo antes posible. En resumen, va en serio — ya tiene aprobación previa de su banco.\nLUIS: Genial, suena a una situación en la que todos ganamos. ¿Estamos alineados sobre el reparto de comisión?\nANA: Creo que sí, pero confirmémoslo. Tendré que hacer de tripas corazón y llamar al vendedor hoy para empujar el precio final.\nLUIS: Perfecto. Mantenme al tanto.",
      vocab: [
        { en: "to touch base", es: "ponerse en contacto brevemente" },
        { en: "to get the ball rolling", es: "poner las cosas en marcha" },
        { en: "to cut to the chase", es: "ir al grano" },
        { en: "the bottom line", es: "lo esencial / la conclusión" },
        { en: "a ballpark figure", es: "una cifra aproximada" },
        { en: "a win-win", es: "donde todos ganan" },
        { en: "to bite the bullet", es: "hacer de tripas corazón" },
        { en: "to close the deal", es: "cerrar el trato" }
      ],
      questions: [
        "How many idioms can you identify in this dialogue?",
        "What is the investor's approximate budget?",
        "Is the investor already pre-approved by his bank?",
        "What does Ana need to 'bite the bullet' and do today?"
      ]
    }
  ]
};

window.LISTENING_TOTAL = Object.values(window.LISTENING).reduce((a, arr) => a + arr.length, 0);
