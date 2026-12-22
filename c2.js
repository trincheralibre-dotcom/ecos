// ECOS · Capítulo 2 · «Los veranos que olvidamos»
// Point-and-click sobre escenas pintadas, con efectos vivos encima.
const E = window.ECOS;
const $ = i => document.getElementById(i);
const L = () => E.lang();

const TX = {
es: {
 title: 'Capítulo 2 · Los veranos que olvidamos',
 rooms: { salon: 'Salón', arcade: 'Recreativos Galaxia', video: 'Videoclub Estrella' },
 eras: { 1975: 'La casa de los abuelos', 1985: 'Verano del 85', 1995: 'Antes de internet' },
 items: { cassette: 'Cinta de Clara', vhs: 'Cinta sin título', polaroid: 'Foto de Clara' },
 empty: 'Inventario vacío',
 watchOnly: 'El reloj solo funciona dentro de la casa.',
 intro: 'El reloj te ha traído a otra casa: un piso de ciudad, 1975. Huele a café y a cera. En la mesa, un teléfono rojo empieza a sonar. Arrastra la imagen si no la ves entera y toca lo que te llame la atención.',
 d_salon_1975: '1975. La casa de los abuelos: sol de tarde, encaje en las cortinas y un televisor que nadie enciende.',
 d_salon_1985: 'Verano de 1985. El mismo salón de los abuelos, invadido por pósteres y juguetes. Por la puerta llega el ruido de los recreativos de enfrente.',
 d_salon_1995: '1995. Llueve. Un ordenador zumba en el escritorio de Marta y hay pizza fría en la mesa.',
 d_arcade_1985: 'Recreativos Galaxia. Neones, alfombra de colores y el pitido de las máquinas. No hay nadie… o eso parece.',
 d_video_1995: 'Videoclub Estrella. Fuera diluvia. El mostrador está vacío y la tele solo muestra nieve.',
 phone75: 'Descuelgas. Una mujer, muy bajito: «¿Eres tú? Te reconocería en cualquier época… Si llegas a 1985, ve a los recreativos de enfrente. Ella siempre jugaba en la máquina de la nave». Cuelga. Tu reloj vibra: ahora marca también 1985.',
 phone75b: 'Solo se oye el tono. La mujer ya no está.',
 photo75: 'Una foto de familia en un marco de plata. Falta un trozo, recortado con cuidado: el hueco tiene forma de niña.',
 photo75done: 'La foto está completa. Clara sonríe entre sus padres, como si nunca se hubiera ido.',
 dog: 'Un perro de porcelana. Debajo, grabado en la base: «TOBY · 1962».',
 tv75: 'Un televisor en blanco y negro. Al encenderlo aparece la carta de ajuste… y una melodía que te suena de algo.',
 radio75: 'Una radio de válvulas. Gira el dial para sintonizar.',
 lamp75on: 'Enciendes la lámpara.',
 lamp75off: 'Apagas la lámpara. En la penumbra, algo brilla débilmente en la pared, junto a las cortinas…',
 glow: 'Alguien escribió un nombre con pintura que brilla en la oscuridad: «CLARA». Letra de niña.',
 window75: 'Por la ventana se ve un jardín con una fuente blanca… idéntica a la de la mansión Valcárcel.',
 portrait75: 'Un retrato antiguo: el barón Valcárcel. ¿Qué hace aquí, en un piso de 1975?',
 door75: 'El pasillo. Huele a cocido.',
 tv85: 'La tele está encendida: un videojuego de plataformas con un caballerito que salta entre colinas. Nadie tiene el mando.',
 skate: 'Un monopatín con las ruedas gastadas. En la tabla, con rotulador: «C + M».',
 slinky: 'Un muelle de colores que baja escaleras solo. Y canicas por todas partes.',
 comics: 'Tebeos y revistas de 1985. En uno, alguien ha dibujado un reloj de bolsillo en el margen.',
 window85: 'Anochece. Al otro lado de la calle parpadea el neón de los recreativos.',
 console: 'Una consola de 8 bits con dos mandos de cable. El cartucho dice «AVENTURA EN EL TIEMPO».',
 boombox: 'Un radiocasete plateado. Le falta una cinta.',
 boomPlay: 'Metes la cinta y pulsas PLAY. Entre siseos, una niña: «Si alguien del futuro escucha esto… me llamo Clara. Me están borrando. Mi hermana Marta tendrá un ordenador en 1995: ella guarda la pista. No me olvides». El reloj se calienta: 1995 desbloqueado.',
 boomDone: 'Vuelves a escuchar la voz de Clara. «No me olvides».',
 tape85: 'Una cinta grabada de la radio: «Éxitos del 85». Alguien escribió encima: «para la hermana pequeña».',
 rubik: 'Un cubo de colores, sin resolver. Clásico.',
 lava: 'Una lámpara de lava. La cera sube y baja, hipnótica.',
 poster85: 'Pósteres de películas inventadas: «Marte rojo», «Despegue». Muy ochenta.',
 robot85: 'Un robot de hojalata con antena. Se parece muchísimo a ECO…',
 globe: 'Una bola del mundo. Alguien ha marcado con rotulador una sola ciudad: la tuya.',
 door85: 'La puerta da a la calle. Enfrente, el letrero de neón de unos recreativos.',
 tv95: 'La tele muestra nieve. Debajo hay un vídeo VHS.',
 vcr: 'Un vídeo VHS. Está esperando una cinta.',
 vcrNo: 'Un vídeo VHS vacío. Necesitas una cinta.',
 pc: 'El ordenador de Marta.',
 discman: 'Un reproductor de CD portátil con auriculares. Dentro hay un disco grabado a mano: «Canciones para C.».',
 shirt: 'La camisa de cuadros de Marta. En el bolsillo, un tíquet: «Videoclub Estrella».',
 window95: 'Llueve sobre la ciudad. La misma lluvia que en 2025.',
 door95: 'La puerta del pasillo. Al fondo, la calle… y el videoclub.',
 pizza: 'Pizza fría. Marta lleva días sin salir de su cuarto, investigando.',
 arcadeGame: 'La máquina de la nave: «ASTRO ECO». Tiene una ficha puesta. ¿Juegas?',
 arcade2: 'Esta máquina dice «FUERA DE SERVICIO». En la pantalla, un caballero espera para siempre.',
 racer: 'Una recreativa de carreras con volante. El récord: «CLA · 99 999».',
 counter: 'Detrás del cristal: juguetes y una caja de objetos perdidos con un candado de cuatro números.',
 counterDone: 'La caja de objetos perdidos está abierta y vacía.',
 cassGot: '¡Clic! Dentro de la caja hay una cinta de casete con una etiqueta escrita a mano: «Clara · verano 85».',
 teddy: 'Un osito de peluche olvidado. Lleva un lazo con una «C» bordada.',
 doorArc: 'Volver al salón.',
 winMsg: 'La pantalla parpadea: «PUNTUACIÓN MÁXIMA: CLARA · 19-07-1985 · NO ME OLVIDES».',
 terror: 'Una cinta de terror: «La casa del reloj». En la portada sale… la mansión Valcárcel.',
 ufo: 'Ciencia ficción, policíacos y romance. Todas inventadas, todas en VHS.',
 tvVid: 'Una tele en un carrito. Solo nieve.',
 calendar: 'El calendario sigue en junio de 1990. Alguien ha rodeado un día con rojo… y nadie lo ha cambiado desde entonces.',
 pinned: 'Fotos clavadas en el tablón. Una es una polaroid de una niña con un osito: detrás pone «Clara». La coges con cuidado.',
 pinnedDone: 'Más fotos de clientes del videoclub. Ninguna como la de Clara.',
 bell: '¡Ding! Nadie viene.',
 register: 'Una caja registradora con la pantalla verde. Pide un número de socio.',
 regOk: 'La caja pita: «SOCIO 4471 · RESERVA: 1 CINTA SIN TÍTULO». Un cajón se abre y aparece una cinta VHS negra, sin etiqueta.',
 regDone: 'Ya tienes la cinta reservada.',
 regBad: 'La pantalla verde dice: «SOCIO NO ENCONTRADO».',
 doorVid: 'Volver al salón.',
 vhsWatched: 'Rebobinas y vuelves a ver la grabación imposible.',
 afterVhs: 'La pantalla se apaga. Tu reloj marca 1975 y tiembla. Sabes lo que tienes que hacer.',
 restore: 'Colocas la polaroid en el hueco de la foto. El papel se funde, los colores se mezclan… y Clara aparece entre sus padres, como si siempre hubiera estado ahí.',
 museumNew: n => `Nuevo recuerdo para el museo: ${n}`,
 jTitle: 'Diario temporal · Efecto ECO', jLeft: n => `Acontecimientos por descubrir: ${n}`,
 J: { call: '1975 · Una mujer te reconoció por teléfono y te habló de los recreativos.', photoSeen: '1975 · En la foto familiar falta una niña, recortada con cuidado.', glow: '1975 · A oscuras, un nombre en la pared: CLARA.', win: '1985 · Ganaste en ASTRO ECO. La máquina recordaba a Clara: 19-07-1985.', cass: '1985 · En objetos perdidos estaba la cinta de Clara.', played: '1985 → 1995 · Escuchaste la voz de Clara. Su hermana Marta guarda la pista.', login: '1995 · Entraste en el ordenador de Marta con el nombre de Toby.', notes: '1995 · Marta era socia del videoclub: nº 4471.', trashR: '1995 · Recuperaste una foto borrada de Clara.', vhs: '1995 · El videoclub guardaba una cinta sin título a nombre de Marta.', pol: '1995 · En el tablón del videoclub estaba la polaroid de Clara.', watched: '1995 · La cinta te mostró a ti mismo… en 2025.', restored: '1975 · Devolviste a Clara a la foto. Ha vuelto a la historia.' },
 museum: 'Museo de recuerdos', museumEmpty: 'Toca objetos de época para añadirlos aquí.',
 hint: ['Responde al teléfono rojo del salón de 1975.', 'Mira las fotos de la estantería en 1975.', 'En 1985, sal por la puerta de la izquierda hacia los recreativos y juega en la máquina de la nave.', 'El mostrador de los recreativos tiene una caja de objetos perdidos. El código es la fecha que te dio la máquina: día y mes.', 'Pon la cinta de Clara en el radiocasete del salón de 1985.', 'La contraseña del ordenador de 1995 es el nombre del perro de porcelana de 1975: está grabado en su base.', 'Lee las notas del ordenador de Marta.', 'Ve al videoclub (salón de 1995, puerta del centro) y usa la caja registradora con el número de socio.', 'En el tablón del videoclub, a la derecha, hay fotos clavadas.', 'Mete la cinta en el vídeo del salón de 1995.', 'Vuelve a 1975 y coloca la foto de Clara en el marco de la estantería.', '¡Capítulo completado! Busca objetos para el museo.'],
 needCoin: 'Una pista cuesta 1 moneda. Cada descubrimiento te da una.', useCoin: 'Usar 1 moneda', close: 'Cerrar', ok: 'Aceptar', del: 'Borrar',
 game: { title: 'ASTRO ECO', start: 'Toca para empezar', over: 'FIN DE LA PARTIDA', again: 'Otra vez', easy: 'Modo fácil', skip: 'Ver el mensaje', goal: s => `Llega a ${s} puntos` },
 pcUser: 'Usuario: MARTA', pcPass: 'Contraseña', pcHint: 'Pista: el nombre del perro de porcelana de la abuela.', pcBad: 'Contraseña incorrecta.', pcIcons: ['Correo', 'Notas', 'Papelera', 'Apagar'],
 mails: [['papá', 'Cariño, ¿quién es Clara? No conozco a ninguna Clara. Deja de buscar, por favor.'], ['eco@memoria.2090', 'Marta: no estás loca. Clara existió. La borraron de esta línea temporal. La cinta del videoclub es la clave. Alguien vendrá a buscarla. — E.']],
 notes: 'Socio del Videoclub Estrella nº 4471. Devolver la cinta SIN TÍTULO antes del viernes. NO verla sola.',
 trash: 'clara.bmp', restoreBtn: 'Restaurar', trashTxt: 'Mi hermana Clara. Nadie más la recuerda. ¿Por qué solo yo?',
 radioTxt: f => `${f.toFixed(1)} MHz`, radioHit: 'Entre la estática, una niña canta una nana. Es la misma melodía que suena en el reloj.', radioNo: 'Solo estática.',
 vhs: ['▶ PLAY · 24·12·2025 · 23:54', 'Si estás viendo esto… ya has empezado.', 'Me llamo… no lo recuerdo. Pero esta voz es la tuya.', 'Clara no desapareció. La borraron del tiempo.', 'Devuélvela a la foto. 1975. Antes de que el reloj se pare.'],
 end: ['Clara ha vuelto', 'Has devuelto a Clara a la historia de su familia. En 1985 vuelve a jugar en los recreativos; en 1995, Marta ya no está sola. Pero la grabación tenía tu voz… y estaba fechada en una Nochebuena que todavía no ha llegado.'],
 next: 'Capítulo 3 · «El último latido» — próximamente', menu: 'Volver al menú', museumCount: n => `Recuerdos en el museo: ${n}/${MUS.length}`
},
en: {
 title: 'Chapter 2 · The summers we forgot',
 rooms: { salon: 'Living room', arcade: 'Galaxia Arcade', video: 'Estrella Video Store' },
 eras: { 1975: 'Grandparents’ house', 1985: 'Summer of ’85', 1995: 'Before the internet' },
 items: { cassette: 'Clara’s tape', vhs: 'Untitled tape', polaroid: 'Clara’s photo' },
 empty: 'Inventory empty',
 watchOnly: 'The watch only works inside the house.',
 intro: 'The watch has brought you to another home: a city flat, 1975. It smells of coffee and wax. On the table, a red phone starts ringing. Drag the picture if you can’t see all of it, and tap whatever catches your eye.',
 d_salon_1975: '1975. The grandparents’ house: afternoon sun, lace curtains and a TV nobody switches on.',
 d_salon_1985: 'Summer 1985. The grandparents’ living room, taken over by posters and toys. Through the door comes the noise of the arcade across the street.',
 d_salon_1995: '1995. It’s raining. A computer hums on Marta’s desk and there’s cold pizza on the table.',
 d_arcade_1985: 'Galaxia Arcade. Neon, a colourful carpet and the beeping of machines. Nobody here… or so it seems.',
 d_video_1995: 'Estrella Video Store. It’s pouring outside. The counter is empty and the TV only shows static.',
 phone75: 'You pick up. A woman, very softly: “Is that you? I’d know you in any era… If you reach 1985, go to the arcade across the street. She always played the spaceship machine.” She hangs up. Your watch vibrates: it now shows 1985 too.',
 phone75b: 'Just the dial tone. The woman is gone.',
 photo75: 'A family photo in a silver frame. A piece is missing, carefully cut out: the hole is shaped like a little girl.',
 photo75done: 'The photo is whole. Clara smiles between her parents, as if she had never left.',
 dog: 'A porcelain dog. Engraved on the base: “TOBY · 1962”.',
 tv75: 'A black-and-white TV. When you switch it on, a test card appears… with a tune that sounds familiar.',
 radio75: 'A valve radio. Turn the dial to tune it.',
 lamp75on: 'You switch the lamp on.',
 lamp75off: 'You switch the lamp off. In the dark, something glows faintly on the wall, by the curtains…',
 glow: 'Someone wrote a name in glow-in-the-dark paint: “CLARA”. A child’s handwriting.',
 window75: 'Through the window you see a garden with a white fountain… identical to the one at the Valcárcel mansion.',
 portrait75: 'An old portrait: Baron Valcárcel. What is he doing here, in a 1975 flat?',
 door75: 'The hallway. It smells of stew.',
 tv85: 'The TV is on: a platform game with a little knight jumping over hills. Nobody is holding the controller.',
 skate: 'A skateboard with worn wheels. On the deck, in marker: “C + M”.',
 slinky: 'A colourful spring toy that walks down stairs by itself. And marbles everywhere.',
 comics: 'Comics and magazines from 1985. In one, someone drew a pocket watch in the margin.',
 window85: 'Night is falling. Across the street, the arcade’s neon flickers.',
 console: 'An 8-bit console with two corded pads. The cartridge says “ADVENTURE IN TIME”.',
 boombox: 'A silver boombox. It needs a tape.',
 boomPlay: 'You insert the tape and press PLAY. Through the hiss, a girl: “If anyone from the future hears this… my name is Clara. They are erasing me. My sister Marta will have a computer in 1995: she keeps the clue. Don’t forget me.” The watch grows warm: 1995 unlocked.',
 boomDone: 'You listen to Clara’s voice again. “Don’t forget me.”',
 tape85: 'A tape recorded off the radio: “Hits of ’85”. Someone wrote on it: “for my little sister”.',
 rubik: 'A colourful cube, unsolved. A classic.',
 lava: 'A lava lamp. The wax rises and falls, hypnotic.',
 poster85: 'Posters for made-up films: “Red Mars”, “Lift-off”. Very eighties.',
 robot85: 'A tin robot with an antenna. It looks a lot like ECO…',
 globe: 'A globe. Someone circled a single city with marker: yours.',
 door85: 'The door leads to the street. Across the road, an arcade’s neon sign.',
 tv95: 'The TV shows static. Below it is a VHS player.',
 vcr: 'A VHS player. It’s waiting for a tape.',
 vcrNo: 'An empty VHS player. You need a tape.',
 pc: 'Marta’s computer.',
 discman: 'A portable CD player with headphones. Inside, a hand-labelled disc: “Songs for C.”.',
 shirt: 'Marta’s plaid shirt. In the pocket, a receipt: “Estrella Video Store”.',
 window95: 'Rain over the city. The same rain as in 2025.',
 door95: 'The hallway door. At the end, the street… and the video store.',
 pizza: 'Cold pizza. Marta hasn’t left her room in days, investigating.',
 arcadeGame: 'The spaceship machine: “ASTRO ECO”. There’s a coin in it. Play?',
 arcade2: 'This machine says “OUT OF ORDER”. On the screen, a knight waits forever.',
 racer: 'A racing cabinet with a wheel. High score: “CLA · 99 999”.',
 counter: 'Behind the glass: toys and a lost-and-found box with a four-digit padlock.',
 counterDone: 'The lost-and-found box is open and empty.',
 cassGot: 'Click! Inside the box is a cassette with a handwritten label: “Clara · summer ’85”.',
 teddy: 'A forgotten teddy bear. Its ribbon has an embroidered “C”.',
 doorArc: 'Back to the living room.',
 winMsg: 'The screen flickers: “HIGH SCORE: CLARA · 19-07-1985 · DON’T FORGET ME”.',
 terror: 'A horror tape: “The Clock House”. On the cover… the Valcárcel mansion.',
 ufo: 'Sci-fi, crime and romance. All made up, all on VHS.',
 tvVid: 'A TV on a trolley. Only static.',
 calendar: 'The calendar is still on June 1990. Someone circled a day in red… and nobody has turned the page since.',
 pinned: 'Photos pinned to the board. One is a polaroid of a girl with a teddy bear: on the back it says “Clara”. You take it carefully.',
 pinnedDone: 'More photos of customers. None like Clara’s.',
 bell: 'Ding! Nobody comes.',
 register: 'A cash register with a green display. It asks for a member number.',
 regOk: 'The register beeps: “MEMBER 4471 · RESERVED: 1 UNTITLED TAPE”. A drawer opens: a black VHS tape with no label.',
 regDone: 'You already have the reserved tape.',
 regBad: 'The green display says: “MEMBER NOT FOUND”.',
 doorVid: 'Back to the living room.',
 vhsWatched: 'You rewind and watch the impossible recording again.',
 afterVhs: 'The screen goes dark. Your watch points at 1975 and trembles. You know what you have to do.',
 restore: 'You place the polaroid in the gap in the photo. The paper melts, the colours blend… and Clara appears between her parents, as if she had always been there.',
 museumNew: n => `New memory for the museum: ${n}`,
 jTitle: 'Time journal · ECO Effect', jLeft: n => `Events still to discover: ${n}`,
 J: { call: '1975 · A woman recognised you on the phone and told you about the arcade.', photoSeen: '1975 · A girl is missing from the family photo, carefully cut out.', glow: '1975 · In the dark, a name on the wall: CLARA.', win: '1985 · You won at ASTRO ECO. The machine remembered Clara: 19-07-1985.', cass: '1985 · Clara’s tape was in the lost and found.', played: '1985 → 1995 · You heard Clara’s voice. Her sister Marta keeps the clue.', login: '1995 · You logged into Marta’s computer with Toby’s name.', notes: '1995 · Marta was a video store member: no. 4471.', trashR: '1995 · You recovered a deleted photo of Clara.', vhs: '1995 · The video store kept an untitled tape under Marta’s name.', pol: '1995 · Clara’s polaroid was pinned to the video store board.', watched: '1995 · The tape showed you yourself… in 2025.', restored: '1975 · You put Clara back in the photo. She has returned to history.' },
 museum: 'Museum of memories', museumEmpty: 'Tap period objects to add them here.',
 hint: ['Answer the red phone in the 1975 living room.', 'Look at the photos on the shelf in 1975.', 'In 1985, go out the door on the left to the arcade and play the spaceship machine.', 'The arcade counter has a lost-and-found box. The code is the date the machine gave you: day and month.', 'Put Clara’s tape in the boombox in the 1985 living room.', 'The 1995 computer password is the name of the 1975 porcelain dog: it’s engraved on its base.', 'Read the notes on Marta’s computer.', 'Go to the video store (1995 living room, middle door) and use the cash register with the member number.', 'On the video store board, on the right, there are pinned photos.', 'Put the tape in the VHS player in the 1995 living room.', 'Go back to 1975 and place Clara’s photo in the frame on the shelf.', 'Chapter complete! Find objects for the museum.'],
 needCoin: 'A hint costs 1 coin. Every discovery gives you one.', useCoin: 'Use 1 coin', close: 'Close', ok: 'OK', del: 'Delete',
 game: { title: 'ASTRO ECO', start: 'Tap to start', over: 'GAME OVER', again: 'Again', easy: 'Easy mode', skip: 'Show the message', goal: s => `Reach ${s} points` },
 pcUser: 'User: MARTA', pcPass: 'Password', pcHint: 'Hint: the name of grandma’s porcelain dog.', pcBad: 'Wrong password.', pcIcons: ['Mail', 'Notes', 'Bin', 'Shut down'],
 mails: [['dad', 'Sweetheart, who is Clara? I don’t know any Clara. Please stop looking.'], ['eco@memoria.2090', 'Marta: you are not crazy. Clara existed. She was erased from this timeline. The video store tape is the key. Someone will come for it. — E.']],
 notes: 'Estrella Video Store member no. 4471. Return the UNTITLED tape before Friday. DO NOT watch it alone.',
 trash: 'clara.bmp', restoreBtn: 'Restore', trashTxt: 'My sister Clara. Nobody else remembers her. Why only me?',
 radioTxt: f => `${f.toFixed(1)} MHz`, radioHit: 'Through the static, a girl sings a lullaby. It’s the same tune the watch plays.', radioNo: 'Just static.',
 vhs: ['▶ PLAY · 24·12·2025 · 23:54', 'If you are watching this… you have already begun.', 'My name is… I can’t remember. But this voice is yours.', 'Clara didn’t disappear. She was erased from time.', 'Put her back in the photo. 1975. Before the clock stops.'],
 end: ['Clara is back', 'You have returned Clara to her family’s story. In 1985 she plays at the arcade again; in 1995, Marta is no longer alone. But the recording had your voice… and it was dated on a Christmas Eve that hasn’t come yet.'],
 next: 'Chapter 3 · “The last heartbeat” — coming soon', menu: 'Back to menu', museumCount: n => `Memories in the museum: ${n}/${MUS.length}`
}};
const T = k => TX[L()][k];

// Museo: objetos reales con su historia (datos históricos generales)
const MUS = [
 ['phone', { es: ['Teléfono de disco', 'Se marcaba girando una rueda con agujeros. En España fue el teléfono de casa durante décadas, hasta que llegaron los de teclas en los 80.'], en: ['Rotary phone', 'You dialled by turning a wheel with finger holes. It was the home phone for decades, until push-button phones spread in the 1980s.'] }],
 ['radio', { es: ['Radio de válvulas', 'Antes de los transistores, las radios usaban válvulas de vacío que tardaban unos segundos en calentarse antes de sonar.'], en: ['Valve radio', 'Before transistors, radios used vacuum tubes that took a few seconds to warm up before they played.'] }],
 ['tv', { es: ['Televisor en blanco y negro', 'La carta de ajuste aparecía cuando no había programación. En España la televisión en color se generalizó a finales de los 70.'], en: ['Black-and-white TV', 'The test card appeared when nothing was on air. Colour TV became common in Spain in the late 1970s.'] }],
 ['console', { es: ['Consola de 8 bits', 'Las consolas de cartucho de los 80 conectaban a la tele por la antena. Soplar el cartucho era casi un ritual.'], en: ['8-bit console', '1980s cartridge consoles plugged into the TV aerial socket. Blowing into the cartridge was almost a ritual.'] }],
 ['cassette', { es: ['Cinta de casete', 'Presentada por Philips en 1963. En los 80 se grababan canciones de la radio, pulsando PLAY y REC a la vez.'], en: ['Cassette tape', 'Introduced by Philips in 1963. In the 80s people recorded songs off the radio by pressing PLAY and REC together.'] }],
 ['rubik', { es: ['Cubo de Rubik', 'Lo inventó el húngaro Ernő Rubik en 1974 y fue un fenómeno mundial a principios de los 80.'], en: ['Rubik’s Cube', 'Invented by Hungarian Ernő Rubik in 1974, it became a worldwide craze in the early 1980s.'] }],
 ['lava', { es: ['Lámpara de lava', 'Creada en 1963 por el británico Edward Craven Walker. La cera sube al calentarse con la bombilla.'], en: ['Lava lamp', 'Created in 1963 by Briton Edward Craven Walker. The wax rises as the bulb heats it.'] }],
 ['vhs', { es: ['Cinta VHS', 'El formato VHS lo lanzó JVC en 1976. En los videoclubes había que rebobinar la cinta antes de devolverla.'], en: ['VHS tape', 'JVC launched the VHS format in 1976. Video stores asked you to rewind the tape before returning it.'] }],
 ['discman', { es: ['Reproductor de CD portátil', 'Apareció en 1984. Si caminabas deprisa, la música saltaba.'], en: ['Portable CD player', 'It appeared in 1984. If you walked too fast, the music skipped.'] }],
 ['pc', { es: ['Ordenador de los 90', 'Monitor de tubo, torre beige y disquetes de 3,5 pulgadas. Conectarse a internet ocupaba la línea del teléfono.'], en: ['90s computer', 'CRT monitor, beige tower and 3.5-inch floppies. Going online tied up the phone line.'] }],
 ['arcade', { es: ['Máquina recreativa', 'Las recreativas vivieron su edad de oro a principios de los 80. Una partida costaba una moneda… y mucha práctica.'], en: ['Arcade cabinet', 'Arcade machines had their golden age in the early 80s. A game cost one coin… and a lot of practice.'] }],
 ['boombox', { es: ['Radiocasete', 'El radiocasete portátil llevó la música a la calle en los 80. Funcionaba con muchas pilas grandes.'], en: ['Boombox', 'The portable boombox took music to the streets in the 80s. It ran on lots of big batteries.'] }]];

// Escenas. Rectángulos en % de la imagen (1672×941).
const P = (x, y, w, h) => [x / 16.72, y / 9.41, w / 16.72, h / 9.41];
const SC = {
 salon: {
  1975: { img: 'img/s1975.jpg', exits: [],
   hs: { phone75: P(1055, 545, 170, 130), photo75: P(430, 80, 180, 125), dog: P(320, 390, 90, 115), tv75: P(450, 280, 155, 200), radio75: P(1330, 325, 145, 95), lamp75: P(655, 165, 135, 120), window75: P(1015, 95, 120, 215), portrait75: P(1345, 140, 105, 125), door75: P(0, 40, 235, 860) },
   glows: [[720, 225, 260, '#ffb45a', 'on'], [1080, 230, 420, '#ffd79a'], [1110, 610, 150, '#ff6040']],
   screens: [], dust: '#ffd98a', rain: null },
  1985: { img: 'img/s1985.jpg', exits: [['door85', 'arcade']],
   hs: { tv85: P(425, 285, 185, 185), boombox: P(1330, 305, 145, 105), robot85: P(265, 375, 105, 165), lava: P(370, 330, 70, 175), rubik: P(425, 460, 70, 55), skate: P(655, 330, 90, 300), slinky: P(1080, 575, 130, 70), comics: P(850, 580, 230, 100), globe: P(1435, 280, 100, 135), poster85: P(1335, 75, 135, 205), window85: P(1010, 95, 165, 300), door85: P(0, 40, 235, 860) },
   glows: [[710, 245, 300, '#ffb45a'], [405, 410, 160, '#ff7a2a', 'pulse'], [508, 370, 250, '#7ab8ff', 'flicker'], [1090, 250, 320, '#4a6aff']],
   screens: [['tv85', P(441, 309, 132, 126)]], dust: '#ffd0a0', rain: null },
  1995: { img: 'img/s1995.jpg', exits: [['door95', 'video']],
   hs: { tv95: P(280, 285, 230, 280), vcr: P(260, 580, 165, 60), pc: P(1095, 280, 145, 135), discman: P(805, 680, 155, 80), shirt: P(1010, 400, 170, 220), window95: P(1490, 30, 182, 375), lava: P(80, 190, 90, 235), pizza: P(355, 650, 400, 180), door95: P(560, 70, 240, 540) },
   glows: [[955, 40, 260, '#ffc070'], [125, 300, 160, '#ff4fbf', 'pulse'], [400, 420, 300, '#6aa8ff', 'flicker'], [1165, 345, 180, '#bfe4ff'], [1580, 210, 300, '#3a6aff']],
   screens: [['tv95', P(318, 318, 160, 205)], ['pc', P(1120, 304, 92, 80)]], dust: '#d8e4ff', rain: P(1495, 40, 175, 360) } },
 arcade: { 1985: { img: 'img/arcade.jpg', exits: [['doorArc', 'salon']],
   hs: { arcadeGame: P(0, 250, 470, 640), arcade2: P(1460, 260, 212, 640), racer: P(440, 220, 160, 500), counter: P(685, 400, 330, 175), teddy: P(920, 335, 75, 90), doorArc: P(1060, 240, 145, 300), lava: P(700, 305, 55, 110) },
   glows: [[560, 140, 260, '#ff3da8', 'flicker'], [1015, 215, 220, '#3cf2ff', 'pulse'], [890, 110, 260, '#ffc070'], [180, 410, 360, '#8a6cff', 'flicker'], [1580, 410, 260, '#6a8cff', 'flicker'], [1310, 175, 220, '#ff3da8']],
   screens: [['arcadeGame', P(48, 282, 272, 262)], ['arcade2', P(1508, 302, 152, 225)]], dust: '#ff9ae0', rain: P(1078, 262, 115, 160) } },
 video: { 1995: { img: 'img/video.jpg', exits: [['doorVid', 'salon']],
   hs: { terror: P(25, 275, 150, 200), ufo: P(180, 280, 450, 600), tvVid: P(705, 360, 130, 100), doorVid: P(855, 220, 295, 345), calendar: P(1540, 195, 120, 170), pinned: P(1465, 245, 80, 100), register: P(1340, 420, 332, 190), bell: P(1190, 545, 100, 70) },
   glows: [[460, 120, 300, '#ff3da8', 'flicker'], [1265, 150, 200, '#4a8cff', 'pulse'], [770, 410, 160, '#e8f0ff', 'flicker'], [1340, 370, 220, '#ffc070'], [995, 215, 260, '#ff3da8']],
   screens: [['tvVid', P(722, 375, 100, 70)]], dust: '#ffb0e8', rain: P(865, 230, 280, 330) } } };
const STEPS=['call','photoSeen','win','cass','played','login','notes','vhs','pol','watched','restored'];
const MISSIONS={
 es:['Escucha la llamada','Investiga la fotografía','Sigue el recuerdo de Clara','Recupera la cinta','Reproduce la grabación','Encuentra a Marta','Investiga el ordenador','Visita el videoclub','Recupera lo que se perdió','Mira la grabación','Devuelve el recuerdo','Clara está a salvo'],
 en:['Listen to the call','Investigate the photograph','Follow Clara’s memory','Recover the cassette','Play the recording','Find Marta','Investigate the computer','Visit the video store','Recover what was lost','Watch the recording','Restore the memory','Clara is safe']
};
const MEMORIES=[
 {until:'call',img:'breakfast',speaker:['Una voz','A voice'],es:'¿Oyes el ruido de la cocina? Era domingo. Todo parecía eterno entonces. Descuelga el teléfono. Hay algo que necesito decirte.',en:'Can you hear the kitchen? It was Sunday. Everything seemed to last forever then. Pick up the phone. There is something I need to tell you.'},
 {until:'played',img:'street',speaker:['Clara','Clara'],es:'Mi hermana y yo jugábamos hasta que se encendían las farolas. Decíamos «cinco minutos más» aunque ya era la hora de volver. Si ves una foto en la casa, mira con atención. No quiero desaparecer de ella.',en:'My sister and I played until the street lamps came on. We always said “five more minutes.” If you see a photograph at home, look closely. I do not want to disappear from it.'},
 {until:'notes',img:'tape',speaker:['Clara','Clara'],es:'Marta me grabó una cinta. A veces pienso que aquella música es el último hilo que me mantiene aquí. Si un recuerdo te parece insignificante, cuídalo igualmente.',en:'Marta made me a tape. Sometimes I think that music is the last thread holding me here. Even a small memory is worth protecting.'},
 {until:'watched',img:'computer',speaker:['Clara','Clara'],es:'Marta siempre decía que aquel ordenador cambiaría el mundo. Yo solo quería que escribiera mi nombre y nunca lo borrase. Hay un recuerdo que todavía podemos devolver a su sitio.',en:'Marta always said that computer would change the world. I only wanted her to type my name and never erase it. There is a memory we can still put back.'},
 {until:'restored',img:'return',speaker:['Clara','Clara'],es:'Me acuerdo de la luz que entraba por el salón, de las risas y de una silla que ahora está vacía. No hace falta que sea perfecto. Solo necesito que alguien recuerde que estuve allí.',en:'I remember the light in the living room, the laughter and a chair that is now empty. It does not have to be perfect. I just need someone to remember I was there.'},
 {until:null,img:'return',speaker:['Clara','Clara'],es:'Gracias por volver. No hemos recuperado solo una fotografía. Hemos recuperado una vida. Si alguna vez vuelves a esta casa, sabrás dónde encontrarme.',en:'Thank you for coming back. We did not just recover a photograph. We recovered a life. If you ever return to this house, you will know where to find me.'}
];
function memoryTalk(){
 const m=MEMORIES.find(x=>!x.until||!C.f[x.until]); const isEs=L()==='es';
 const text=m[isEs?'es':'en'];
 box(`<div class="clara-memory"><img src="img/memories/${m.img}.jpg" alt=""></div><div class="clara-dialogue"><b>${m.speaker[isEs?0:1]}</b>${text}</div><div class="row"><button class="btn" data-x>${isEs?'Volver a la historia':'Return to the story'}</button></div>`);
 E.speak(text,'girl'); E.sfx('motif');
}
function chapterUI(){
 const g=$('goal'),bar=$('claraBar'),i=hintIdx(),n=STEPS.filter(k=>C.f[k]).length;
 g.hidden=!!C.done;g.textContent=(L()==='es'?'✦ ':'✦ ')+MISSIONS[L()][i];
 bar.hidden=false;$('claraSpeak').textContent=L()==='es'?'✦ Hablar con '+(C.f.call?'Clara':'la voz'):'✦ Talk to '+(C.f.call?'Clara':'the voice');
 $('claraSpeak').onclick=memoryTalk;
 $('claraLabel').textContent=L()==='es'?'Recuerdos':'Memories';
 bar.querySelector('.clara-progress i').style.width=(n/STEPS.length*100)+'%';
 bar.querySelector('.clara-num').textContent=n+'/'+STEPS.length;
}
const HOT_LABELS={es:{photoM:'Fotografía misteriosa',phone75:'Teléfono rojo',photo75:'Fotografías familiares',dog:'Perro de porcelana',tv75:'Televisor antiguo',radio75:'Radio',lamp75:'Lámpara',window75:'Ventana',portrait75:'Retrato',door75:'Puerta',door85:'Salir a los recreativos',door95:'Salir al videoclub',boombox:'Radiocasete',arcadeGame:'Máquina Astro Eco',counter:'Mostrador',pc:'Ordenador de Marta',register:'Caja registradora',pinned:'Fotografía',vcr:'Reproductor VHS',doorArc:'Regresar al salón',doorVid:'Regresar al salón',watch:'Reloj de bolsillo',gclock:'Reloj de pie',portrait:'Retrato',door:'Puerta',window_h:'Ventana'},en:{photoM:'Mysterious photograph',phone75:'Red telephone',photo75:'Family photographs',dog:'Porcelain dog',tv75:'Old television',radio75:'Radio',lamp75:'Lamp',window75:'Window',portrait75:'Portrait',door75:'Door',door85:'Go to the arcade',door95:'Go to the video store',boombox:'Cassette player',arcadeGame:'Astro Eco machine',counter:'Counter',pc:'Marta’s computer',register:'Cash register',pinned:'Photograph',vcr:'VHS player',doorArc:'Return to living room',doorVid:'Return to living room',watch:'Pocket watch',gclock:'Grandfather clock',portrait:'Portrait',door:'Door',window_h:'Window'}};
const labelFor=id=>HOT_LABELS[L()]?.[id]||id.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/_/g,' ');
const MUSKEY = { phone75: 'phone', radio75: 'radio', tv75: 'tv', tv85: 'console', counter: 'cassette', rubik: 'rubik', lava: 'lava', discman: 'discman', pc: 'pc', arcadeGame: 'arcade', boombox: 'boombox', racer: 'arcade' };

let focusReq = null, lastPR = '', C, panX = 0, timers = [], raf = 0;
const KEY = 'ecos-c2';
const fresh = () => ({ echoes: [], promise: '', era: '1975', room: 'salon', inv: [], f: {}, eras: ['1975'], mus: [], seen: {}, coins: 1, done: 0 });
function save() { try { localStorage.setItem(KEY, JSON.stringify(C)) } catch (e) { } }
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.era) return Object.assign(fresh(), s) } catch (e) { } return fresh() }

const WHO2 = { phone75: 'woman', boomPlay: 'girl', boomDone: 'girl' };
const VO2 = { phone75: 'mujer75', boomPlay: 'clara_cinta', boomDone: 'clara_cinta' };
const say = k => E.say(typeof k === 'string' && T(k) != null ? T(k) : k, WHO2[k] || 'nar', VO2[k]);
const has = i => C.inv.includes(i), add = i => { if (!has(i)) C.inv.push(i) }, del = i => C.inv = C.inv.filter(x => x !== i);
function archiveEcho(k) { C.echoes ||= []; if (!C.echoes.includes(k)) { C.echoes.push(k); save(); E.sfx('get'); toast(L()==='es'?'Eco guardado en el museo':'Echo saved to the museum'); } }
function find(k) { if (!C.f[k]) { C.f[k] = 1; C.coins++; } }
function museum(id) { const m = MUSKEY[id]; if (m && !C.mus.includes(m)) { C.mus.push(m); C.coins++; const n = MUS.find(x => x[0] === m)[1][L()][0]; setTimeout(() => toast(T('museumNew')(n)), 900) } }
function toast(txt) { const d = document.createElement('div'); d.className = 'c2toast'; d.textContent = txt; $('stage').appendChild(d); setTimeout(() => d.remove(), 3200) }

/* ---------- RENDER ---------- */
function scene() { return SC[C.room][C.room === 'salon' ? C.era : Object.keys(SC[C.room])[0]] }
function renderScene(sc, extra, trans) {
 const root = $('c2'), olds = root.querySelectorAll('.v'), old = olds[olds.length - 1]; const v = document.createElement('div'); v.className = 'v';
 v.innerHTML = `<img src="${sc.img}" alt="" draggable="false">` +
  sc.glows.map(([x, y, r, c, a]) => `<i class="gl ${a || ''}" style="left:${x / 16.72}%;top:${y / 9.41}%;width:${r / 8.36}%;--c:${c}"></i>`).join('') +
  (sc.rain ? `<canvas class="rn" style="left:${sc.rain[0]}%;top:${sc.rain[1]}%;width:${sc.rain[2]}%;height:${sc.rain[3]}%"></canvas>` : '') +
  (sc.snow ? `<canvas class="rn snow" style="left:${sc.snow[0]}%;top:${sc.snow[1]}%;width:${sc.snow[2]}%;height:${sc.snow[3]}%"></canvas>` : '') +
  (sc.screens || []).map(([id, r]) => `<canvas class="sc" data-s="${id}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"></canvas>`).join('') +
  (extra || '') +
  Object.entries(sc.hs).map(([id, r]) => `<button class="h" data-h="${id}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%" aria-label="${labelFor(id)}"></button>`).join('') +
  `<div class="dust">${Array.from({ length: 26 }, () => `<s style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${-Math.random() * 14}s;animation-duration:${9 + Math.random() * 9}s;background:${sc.dust}"></s>`).join('')}</div>`;
 v.insertAdjacentHTML("beforeend",'<i class="cine-light"></i>');root.appendChild(v);
 if (old) { old.inert=true; const same = old.querySelector('img')?.getAttribute('src') === sc.img; olds.forEach(o => o !== old && o.remove());
  if (same && !trans) old.remove();
  else if (trans === 'wave' && !E.soft()) { v.classList.add('wave'); const ring = document.createElement('i'); ring.className = 'ring'; root.appendChild(ring); setTimeout(() => { old.remove(); ring.remove(); v.classList.remove('wave') }, 1200) }
  else { v.style.opacity = 0; requestAnimationFrame(() => { v.style.transition = E.soft()?'none':'opacity .25s'; v.style.opacity = 1 }); setTimeout(() => old.remove(), 380) } }
 layout();
}
function render(trans) {
 const sc = scene();
 document.documentElement.dataset.era = C.room === 'salon' ? C.era : C.room === 'arcade' ? '1985' : '1995';
 renderScene(sc, C.room === 'salon' && C.era === '1975' && C.f.lampOff ? `<div class="dark"></div><b class="clara">CLARA</b><button class="h" data-h="glow" style="left:58%;top:30%;width:9%;height:14%" aria-label="glow"></button>` : '', trans);
 if(C.room==='salon'&&C.era==='1975'&&!C.f.call) $('c2').querySelector('.v:last-of-type [data-h=phone75]')?.classList.add('calling');
 ui(); save(); E.setMusic(C.room === 'arcade' ? '1985' : C.room === 'video' ? '1995' : C.era);
}
function layout() {
 const st=$('stage'),W=st.clientWidth,H=st.clientHeight;if(!W||!H)return;
 const natural=H*16/9,iw=natural,centered=iw<=W;
 $('c2').querySelectorAll('.v').forEach(v=>{v.style.width=iw+'px';v.style.height=H+'px';v.style.top='0px'});
 if(centered){panX=(W-iw)/2;focusReq=null}
 else{if(focusReq!=null){panX=(W-iw)*focusReq;focusReq=null}panX=Math.max(W-iw,Math.min(0,panX))}
 $('c2').querySelectorAll('.v').forEach(v=>v.style.transform=`translateX(${panX}px)`);
}

function ui() {
 $('where').textContent = `${T('rooms')[C.room]} · ${C.room === 'salon' ? C.era : C.room === 'arcade' ? '1985' : '1995'} · ${C.room === 'salon' ? T('eras')[C.era] : ''}`;
 $('coins').innerHTML = (L() === 'es' ? 'Monedas: ' : 'Coins: ') + `<b>${C.coins}</b>`; $('bHint').textContent = (L() === 'es' ? 'Pista · ' : 'Hint · ') + C.coins;
 const ICON = { cassette: '<svg viewBox="0 0 40 40"><rect x="4" y="10" width="32" height="20" rx="3" fill="#333"/><rect x="8" y="13" width="24" height="7" fill="#f3e3b0"/><circle cx="14" cy="24" r="3" fill="#ddd"/><circle cx="26" cy="24" r="3" fill="#ddd"/></svg>', vhs: '<svg viewBox="0 0 40 40"><rect x="3" y="11" width="34" height="19" rx="2" fill="#111"/><rect x="9" y="15" width="22" height="8" rx="2" fill="#333"/><circle cx="14" cy="19" r="3" fill="#777"/><circle cx="26" cy="19" r="3" fill="#777"/></svg>', polaroid: '<svg viewBox="0 0 40 40"><rect x="8" y="5" width="24" height="30" fill="#f4f1e6"/><rect x="11" y="8" width="18" height="18" fill="#c98a5a"/><circle cx="20" cy="15" r="4" fill="#5a3a2a"/></svg>' };
 $('inv').innerHTML = C.inv.length ? C.inv.map(i => `<div class="it">${ICON[i]}<span>${T('items')[i]}</span></div>`).join('') : `<span class="em">${T('empty')}</span>`;
 $('watch').innerHTML = ['1975', '1985', '1995'].map(y => `<button data-c2e="${y}" class="${y === C.era && C.room === 'salon' ? 'on' : ''}" ${C.eras.includes(y) ? '' : 'disabled'}>${C.eras.includes(y) ? y : '?'}</button>`).join('') + `<button data-c2m="1" style="flex:1.4;font-size:14px">${T('museum')}</button>`;
 $('navs').innerHTML = '';chapterUI();
}
/* ---------- LIVE SCREENS & RAIN ---------- */
let tvFrame = 0;
function draw() {
 raf = requestAnimationFrame(draw); tvFrame++; if(document.hidden||!$('title').hidden||E.state?.().dlg||tvFrame % 3)return; const t = performance.now() / 1000;
 document.querySelectorAll('#c2 .v:last-of-type canvas.sc').forEach(cv => {
  const w = cv.width = 160, h = cv.height = 120, x = cv.getContext('2d'), id = cv.dataset.s;
  if (id === 'tv85') { const sk = x.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, '#5ab0ff'); sk.addColorStop(1, '#bfe8ff'); x.fillStyle = sk; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const cx = ((i * 70 - t * 12) % 220 + 220) % 220 - 30; x.fillRect(cx, 18 + i * 9, 26, 6) } x.fillStyle = '#3a9a3a'; for (let i = -1; i < 6; i++) { const px = ((i * 40 - t * 30) % 240 + 240) % 240 - 40; x.beginPath(); x.arc(px, 102, 28, PI, 0); x.fill() } x.fillStyle = '#7a4a2a'; x.fillRect(0, 100, w, 20); const jy = 84 - Math.abs(Math.sin(t * 3)) * 22; x.fillStyle = '#e2483d'; x.fillRect(60, jy, 10, 12); x.fillStyle = '#ffd257'; x.fillRect(61, jy - 6, 8, 6); x.fillStyle = '#fff'; x.font = 'bold 9px monospace'; x.fillText('♥♥♥   0' + (Math.floor(t * 10) % 10000), 6, 11) }
  if (id === 'tv95' || id === 'tvVid') { const im = x.createImageData(w, h); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255 } x.putImageData(im, 0, 0); if (id === 'tv95' && C.f.watched) { x.fillStyle = 'rgba(0,0,40,.82)'; x.fillRect(0, 0, w, h); x.fillStyle = '#3cf2ff'; x.font = 'bold 12px monospace'; x.fillText('■ STOP', 8, 18) } }
  if (id === 'pc') { x.fillStyle = C.f.login ? '#0a7a78' : '#003a6a'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = 'bold 13px monospace'; if (C.f.login) { [['✉', 14], ['▤', 52], ['🗑', 90]].forEach(([g, y], i) => { x.fillStyle = '#fff'; x.fillRect(12, y - 12, 18, 16) }); x.fillStyle = '#c0c0c0'; x.fillRect(0, h - 14, w, 14); x.fillStyle = '#000'; x.fillText('Horizonte 95', 6, h - 3) } else { x.fillText('HORIZONTE 95', 26, 46); x.font = '10px monospace'; x.fillText('MARTA  ****', 38, 70); if (Math.sin(t * 6) > 0) x.fillRect(110, 62, 6, 10) } }
  if (id === 'arcadeGame') { x.fillStyle = '#050318'; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.fillStyle = '#fff'; x.fillRect((i * 37) % w, ((i * 53) + t * 40 * (1 + i % 3)) % h, 1.5, 1.5) } x.fillStyle = '#3cf2ff'; x.font = 'bold 16px monospace'; x.fillText('ASTRO ECO', 34, 26); for (let i = 0; i < 4; i++) gear(x, 30 + i * 34, 52 + Math.sin(t * 2 + i) * 6, 8, t * 2 + i, '#ffd257'); x.fillStyle = '#ff3da8'; x.beginPath(); x.moveTo(80, 92); x.lineTo(70, 108); x.lineTo(90, 108); x.fill(); if (Math.sin(t * 4) > 0) { x.fillStyle = '#fff'; x.font = '10px monospace'; x.fillText(L() === 'es' ? 'INSERTA FICHA' : 'INSERT COIN', 46, 118) } }
  if (id === 'arcade2') { x.fillStyle = '#120626'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd257'; x.font = 'bold 13px monospace'; x.fillText('ECO KNIGHT', 40, 30); x.fillStyle = '#8a6cff'; x.fillRect(70, 52, 20, 26); x.fillStyle = '#ddd'; x.fillRect(74, 44, 12, 10); if (Math.sin(t * 2) > 0) { x.fillStyle = '#ff3da8'; x.font = '10px monospace'; x.fillText(L() === 'es' ? 'FUERA DE SERVICIO' : 'OUT OF ORDER', 30, 104) } }
  x.fillStyle = 'rgba(0,0,0,.18)'; for (let yy = 0; yy < h; yy += 3) x.fillRect(0, yy, w, 1);
 });
 document.querySelectorAll('#c2 .v:last-of-type canvas.rn').forEach(cv => { const w = cv.width = 120, h = cv.height = 220, x = cv.getContext('2d'); if (cv.classList.contains('snow')) { x.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 60; i++) { x.beginPath(); x.arc((i * 37 + Math.sin(t + i) * 6) % w, (i * 53 + t * 18 * (1 + i % 3)) % h, 1 + i % 2, 0, 7); x.fill() } return } x.strokeStyle = 'rgba(200,225,255,.45)'; x.lineWidth = 1; for (let i = 0; i < 50; i++) { const px = (i * 29 % w), py = ((i * 47 + t * 260) % (h + 20)) - 20; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 2, py + 10); x.stroke() } for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(220,235,255,.35)'; x.beginPath(); x.arc((i * 41) % w, (i * 67 + t * 8) % h, 1.6, 0, 7); x.fill() } });
}
const PI = Math.PI;
function gear(x, cx, cy, r, a, c) { x.fillStyle = c; x.beginPath(); for (let i = 0; i < 16; i++) { const rr = i % 2 ? r * .7 : r, an = a + i * PI / 8; x.lineTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr) } x.fill(); x.fillStyle = '#000'; x.beginPath(); x.arc(cx, cy, r * .3, 0, 7); x.fill() }

/* ---------- ACTIONS ---------- */
function act(id) {
 const f = C.f; museum(id);
 const exit = scene().exits.find(e => e[0] === id); if (exit) { go(exit[1]); return }
 switch (id) {
  case 'phone75': if (!f.call) { find('call'); if (!C.eras.includes('1985')) C.eras.push('1985'); E.sfx('get'); $('c2').querySelector('[data-h=phone75]')?.classList.remove('calling'); ui(); save(); phoneScene(); } else phoneScene(true); return;
  case 'photo75': if (f.restored) { say('photo75done'); photoView(true,!C.done) } else if (has('polaroid') && f.watched) { del('polaroid'); find('restored'); E.sfx('win'); say('restore'); render(); photoView(true,true); return } else { find('photoSeen'); say('photo75'); photoView(false) } break;
  case 'dog': find('dog'); say('dog'); break;
  case 'tv75': tvMemory(); return;
  case 'radio75': radio(); return;
  case 'lamp75': f.lampOff = !f.lampOff; E.sfx('click'); say(f.lampOff ? 'lamp75off' : 'lamp75on'); render(); return;
  case 'glow': find('glow'); say('glow'); break;
  case 'boombox': if (f.played) { say('boomDone'); E.sfx('motif') } else if (has('cassette')) { del('cassette'); find('played'); if (!C.eras.includes('1995')) C.eras.push('1995'); E.sfx('motif'); say('boomPlay') } else say('boombox'); break;
  case 'arcadeGame': astro(); return;
  case 'counter': if (f.cass) say('counterDone'); else keypad(4, code => { if (code === '1907') { find('cass'); add('cassette'); E.sfx('get'); say('cassGot'); return true } return false }, T('counter')); break;
  case 'pc': computer(); return;
  case 'register': if (f.vhs) say('regDone'); else keypad(4, code => { if (code === '4471') { find('vhs'); add('vhs'); museum('vhsT'); if (!C.mus.includes('vhs')) { C.mus.push('vhs'); C.coins++ } E.sfx('get'); say('regOk'); return true } E.sfx('bad'); return false }, T('register')); break;
  case 'pinned': if (f.pol) say('pinnedDone'); else { find('pol'); add('polaroid'); E.sfx('get'); say('pinned') } break;
  case 'bell': E.sfx('bell'); say('bell'); break;
  case 'vcr': if (has('vhs')) { del('vhs'); find('watched'); vhsPlay(); return } else if (f.watched) { vhsPlay(); return } else say('vcrNo'); break;
  default: say(id)
 }
 ui(); save()
}
function go(r) { C.room = r; C.seen[r] = 1; panX = 0; render(); desc() }
function desc() { say(`d_${C.room}_${C.room === 'salon' ? C.era : C.room === 'arcade' ? '1985' : '1995'}`) }
function jump(y) { if (C.room !== 'salon') { say('watchOnly'); return } if (y === C.era || !C.eras.includes(y)) return; E.sfx('jump'); C.era = y; render('wave'); desc() }

/* ---------- CLOSE-UPS ---------- */
const box = h => E.dlg(h);
// Two playable close-ups: a conversation whose choice is remembered, and an analog TV.
const ECHO_TEXT={
 call:{es:['La llamada imposible','Una voz que te reconoce antes de conocerte.'],en:['The impossible call','A voice that recognises you before meeting you.']},
 broadcast:{es:['La señal de otro tiempo','Una emisión que no debía existir.'],en:['The signal from another time','A broadcast that should not exist.']},
 family:{es:['La fotografía incompleta','Un hueco en la memoria de una familia.'],en:['The incomplete photograph','A gap in a family’s memory.']}
};
function phoneScene(repeat=false) {
 const es=L()==='es'; const first= !C.promise;
 box(`<div class="echo-closeup phone-closeup"><div class="echo-phone-img"></div><div class="echo-veil"></div><div class="echo-top"><span>1975 · ${es?'LLAMADA ENTRANTE':'INCOMING CALL'}</span><span class="echo-live">${es?'EN LÍNEA':'ON THE LINE'}</span></div><div class="echo-bottom"><div class="echo-speaker">${es?'Una mujer · voz desconocida':'A woman · unknown voice'}</div><p id="phoneLine">${repeat?(es?'La línea vuelve a crujir. «¿Sigues ahí?»':'The line crackles again. “Are you still there?”'):T('phone75')}</p></div></div><div class="echo-choices">${first?`<button class="ch" data-promise="remember">${es?'Te prometo que no la olvidaré.':'I promise I won’t forget her.'}</button><button class="ch" data-promise="find">${es?'La encontraré. Dime dónde buscar.':'I’ll find her. Tell me where.'}</button>`:`<p class="small">${es?'La promesa sigue grabada en tu reloj.':'Your watch still holds the promise.'}</p>`}</div><div class="row"><button class="btn" data-x>${es?'Colgar · 1985 desbloqueado':'Hang up · 1985 unlocked'}</button></div>`);
 if(!repeat) E.say(T('phone75'),'woman','mujer75');
 archiveEcho('call');
 $('dlg').querySelectorAll('[data-promise]').forEach(btn=>btn.onclick=()=>{
  C.promise=btn.dataset.promise;save();E.sfx('motif');
  const response=C.promise==='remember'?(es?'«Entonces, cuando todos digan que nunca existió… tú sabrás la verdad.»':'“Then, when everyone says she never existed… you will know the truth.”'):(es?'«Busca la máquina de las estrellas. Ella dejó algo allí para ti. No llegues demasiado tarde.»':'“Find the machine with the stars. She left something for you. Don’t be too late.”');
  $('phoneLine').textContent=response;E.speak(response,'woman');$('dlg').querySelector('.echo-choices').innerHTML=`<p class="small">${es?'Tu promesa ha quedado guardada.':'Your promise has been saved.'}</p>`;
 });
}
function tvMemory(){
 const es=L()==='es';let channel=0;
 const parts=[
 {title:es?'Carta de ajuste':'Test card',image:'',text:es?'La televisión acaba de encenderse. Gira el selector para buscar una señal.':'The television has just switched on. Turn the selector to find a signal.'},
 {title:es?'Una tarde cualquiera':'An ordinary afternoon',image:'street',text:es?'Niños jugando en la calle. Desde un balcón alguien grita: «¡A merendar!». Clara se gira al oír su nombre.':'Children play in the street. Someone shouts from a balcony: “Time for a snack!” Clara turns at her name.'},
 {title:es?'Señal desconocida':'Unknown signal',image:'return',text:es?'«Archivo ECO · 2090. Si la niña desaparece de la fotografía, no destruyas el reloj. Reúne sus recuerdos». La imagen se corta.':'“ECO Archive · 2090. If the girl disappears from the photograph, do not destroy the watch. Gather her memories.” The image cuts out.'}
 ];
 box(`<div class="retro-tv"><div class="retro-screen"><div id="tvPicture" class="retro-picture test-card"></div><div class="retro-scan"></div><span id="tvChannel">I</span></div><div class="retro-controls"><span class="retro-brand">ECO<span>VISION</span></span><button id="tvPrev" aria-label="${es?'Anterior canal':'Previous channel'}">−</button><button id="tvNext" aria-label="${es?'Siguiente canal':'Next channel'}">+</button><i></i></div></div><div class="echo-transcript"><h3 id="tvTitle"></h3><p id="tvText" aria-live="polite"></p></div><div class="row"><button class="btn" data-x>${es?'Apagar televisión':'Switch television off'}</button></div>`);
 function tune(step=0){channel=(channel+step+parts.length)%parts.length;const p=parts[channel],el=$('tvPicture');el.className='retro-picture '+(p.image?'':'test-card');el.style.backgroundImage=p.image?`url(img/memories/${p.image}.jpg)`:'';$('tvChannel').textContent=['I','II','?'][channel];$('tvTitle').textContent=p.title;$('tvText').textContent=p.text;
  if(step){E.sfx('static');el.classList.remove('tune');void el.offsetWidth;el.classList.add('tune');if(channel===2)archiveEcho('broadcast');E.speak(p.text,channel===2?'eco':'nar')}
 }
 $('tvPrev').onclick=()=>tune(-1);$('tvNext').onclick=()=>tune(1);tune();
}
function photoView(full,finish=false) {
 const es=L()==='es';
 archiveEcho('family');
 box(`<div class="family-album ${full?'restored-photo':'missing-photo'}"><div class="family-print"><img src="img/memories/family1975.jpg" alt="${es?'Retrato familiar de 1975':'1975 family portrait'}"><div class="family-tear" aria-hidden="true"></div></div><div class="family-date">${es?'VERANO':'SUMMER'} · 1975</div></div><div class="echo-transcript"><h3>${full?(es?'Clara vuelve a casa':'Clara comes home'):(es?'Alguien falta aquí':'Someone is missing')}</h3><p>${full?(es?'La luz vuelve al papel. La niña ocupa su lugar entre los dos adultos. Ya no es un hueco. Es alguien.':'Light returns to the paper. The girl takes her place between the two adults. No longer a void. Someone.') : T('photo75')}</p></div><div class="row"><button class="btn" ${finish?'id="finishClara"':'data-x'}>${finish?(es?'Ver qué ha cambiado':'See what has changed'):T('close')}</button></div>`);
 if(finish) $('finishClara').onclick=()=>{E.closeD();ending()};
}
function keypad(n, check, title) {
 let v = ''; const draw = () => { $('kd').textContent = v.padEnd(n, '·') };
 box(`<p>${title}</p><div id="kd" style="font:700 34px monospace;letter-spacing:.3em;text-align:center;padding:10px;border-radius:10px;background:#062a12;color:#5cff8a;margin-bottom:10px"></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, 'OK'].map(k => `<button class="btn ghost" data-k="${k}" style="min-height:52px;font-size:20px">${k === 'C' ? '⌫' : k}</button>`).join('')}</div><div class="row"><button class="btn ghost" data-x>${T('close')}</button></div>`);
 draw(); $('dlg').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; E.sfx('click'); if (k === 'C') v = v.slice(0, -1); else if (k === 'OK') { if (check(v)) { E.closeD(); ui(); save() } else { v = ''; $('kd').animate([{ transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], 300) } } else if (v.length < n) v += k; draw() })
}
function radio() {
 box(`<p>${T('radio75')}</p><div id="rf" style="font:700 30px monospace;text-align:center;color:#ffcf7a;background:#2a1608;border-radius:10px;padding:10px"></div><input id="rs" type="range" min="88" max="108" step="0.1" value="92" style="width:100%;margin:16px 0;accent-color:#e9b55a"><p id="rt" class="small"></p><div class="row"><button class="btn" data-x>${T('close')}</button></div>`);
 const up = () => { const f = +$('rs').value; $('rf').textContent = T('radioTxt')(f); const hit = Math.abs(f - 96.6) < .25; $('rt').textContent = hit ? T('radioHit') : T('radioNo'); if (hit && !C.f.radio) { C.f.radio = 1; C.coins++; ui(); save(); E.sfx('motif') } else if (!hit) E.sfx('static') };
 $('rs').oninput = up; up()
}
function computer() {
 const login = () => box(`<div style="background:#008080;border-radius:6px;padding:16px;font-family:monospace"><div style="background:#c0c0c0;color:#000;border:2px outset #fff;padding:12px"><b style="display:block;background:#000080;color:#fff;padding:4px 8px;margin:-12px -12px 12px">Horizonte 95</b><p style="font:14px monospace;margin:6px 0">${T('pcUser')}</p><form id="pf"><input id="pp" type="password" autocomplete="off" placeholder="${T('pcPass')}" style="width:100%;min-height:44px;font:18px monospace;border:2px inset #fff;padding:0 8px;letter-spacing:.2em"><p id="pe" style="font:12px monospace;color:#800;min-height:16px;margin:6px 0">${T('pcHint')}</p><div class="row"><button class="btn" style="background:#c0c0c0;border:2px outset #fff">${T('ok')}</button><button type="button" class="btn ghost" data-x>${T('close')}</button></div></form></div></div>`);
 const desk = () => { box(`<div style="background:#008080;border-radius:6px;padding:14px;font-family:monospace;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center">${T('pcIcons').map((n, i) => `<button data-ic="${i}" style="color:#fff;font:13px monospace;min-height:72px"><span style="display:block;font-size:28px">${['✉', '▤', '♻', '⏻'][i]}</span>${n}</button>`).join('')}</div><div id="pw" style="margin-top:12px;background:#c0c0c0;color:#000;border:2px outset #fff;padding:10px;min-height:120px;font:14px/1.5 monospace"></div></div>`);
  $('dlg').querySelectorAll('[data-ic]').forEach(b => b.onclick = () => { E.sfx('click'); const i = +b.dataset.ic, w = $('pw');
   if (i === 0) w.innerHTML = T('mails').map(([a, m]) => `<p style="margin:0 0 10px"><b>${a}</b><br>${m}</p>`).join('');
   if (i === 1) { w.textContent = T('notes'); if (!C.f.notes) { find('notes'); ui(); save() } }
   if (i === 2) { w.innerHTML = `<p style="margin:0">🗎 ${T('trash')}</p><button id="rb" style="margin-top:8px;padding:6px 12px;background:#c0c0c0;border:2px outset #fff;font:13px monospace">${T('restoreBtn')}</button><canvas id="cb" width="96" height="96" style="display:none;margin-top:8px;image-rendering:pixelated;width:144px"></canvas><p id="ct" style="margin:6px 0 0"></p>`; $('rb').onclick = () => { const cv = $('cb'); cv.style.display = 'block'; const x = cv.getContext('2d'); x.fillStyle = '#9a7a5a'; x.fillRect(0, 0, 96, 96); x.fillStyle = '#e6c8a4'; x.fillRect(36, 22, 24, 26); x.fillStyle = '#5a3a2a'; x.fillRect(32, 16, 32, 10); x.fillRect(32, 22, 6, 24); x.fillRect(58, 22, 6, 24); x.fillStyle = '#c8372d'; x.fillRect(28, 50, 40, 46); x.fillStyle = '#8a5a3a'; x.fillRect(60, 64, 18, 20); for (let k = 0; k < 900; k++) { x.fillStyle = Math.random() < .5 ? '#000' : '#fff'; x.fillRect(Math.random() * 96, 60 + Math.random() * 36, 1, 1) } $('ct').textContent = T('trashTxt'); if (!C.f.trashR) { find('trashR'); ui(); save() } } }
   if (i === 3) E.closeD() }) };
 if (C.f.login) { desk(); return } login();
 $('pf').onsubmit = ev => { ev.preventDefault(); if ($('pp').value.trim().toUpperCase() === 'TOBY') { find('login'); E.sfx('get'); ui(); save(); desk(); render() } else { E.sfx('bad'); $('pe').textContent = T('pcBad') } }
}
function vhsPlay() {
 const es=L()==='es',lines=T('vhs');
 const shots=['img/s1995.jpg','img/memories/family1975.jpg','img/h2025.jpg','img/memories/family1975.jpg','img/s1975.jpg'];
 box(`<div class="vhs-deck"><div class="vhs-screen"><div id="vhsFrame" class="vhs-frame"></div><div class="vhs-noise"></div><div class="vhs-osd"><span>▶ PLAY</span><span id="vhsStamp">00:00</span></div><span class="vhs-date">24.12.2025 · 23:54</span></div><div class="vhs-hardware"><span>STEREO VHS</span><i></i><button id="vhsPause" aria-label="${es?'Pausar o reanudar':'Pause or resume'}">Ⅱ</button><button id="vhsReplay" aria-label="${es?'Reiniciar cinta':'Restart tape'}">↶</button></div></div><div class="echo-transcript"><p id="vs" aria-live="polite"></p></div><div class="row"><button class="btn" id="vx">${es?'Expulsar cinta':'Eject tape'}</button></div>`);
 let t0=performance.now(),paused=false,pausedAt=0,last=-1,alive=true,voiceStarted=false;
 const frame=$('vhsFrame'),label=$('vs'),stamp=$('vhsStamp');
 const fr=()=>{
  if (!alive||$('dlg').hidden||!frame.isConnected)return;
  const t=( (paused?pausedAt:performance.now())-t0 )/1000;
  stamp.textContent='00:'+String(Math.min(59,Math.floor(t))).padStart(2,'0');
  const k=Math.min(lines.length-1,Math.floor(t/3.6));
  if(k!==last){last=k;frame.style.backgroundImage=`url(${shots[k%shots.length]})`;frame.classList.remove('cut');void frame.offsetWidth;frame.classList.add('cut');label.textContent=lines[k];
    if(k>0&&!es)E.speak(lines[k],'nar');
  }
  if(es&&t>.6&&!voiceStarted&&!paused){voiceStarted=true;E.voice('vhs')}
  if(t>3.6*lines.length&&!C.f.vhsDone){C.f.vhsDone=1;save()}
  requestAnimationFrame(fr)
 };
 fr();E.sfx('static');
 $('vhsPause').onclick=()=>{if(paused){t0+=performance.now()-pausedAt;paused=false;frame.style.animationPlayState='running';$('vhsPause').textContent='Ⅱ';E.resumeVoice?.()}else{pausedAt=performance.now();paused=true;frame.style.animationPlayState='paused';$('vhsPause').textContent='▶';E.pauseVoice?.()}};
 $('vhsReplay').onclick=()=>{E.stopVoice?.();t0=performance.now();paused=false;frame.style.animationPlayState='running';last=-1;voiceStarted=false;$('vhsPause').textContent='Ⅱ';E.sfx('static')};
 $('vx').onclick=()=>{alive=false;E.stopVoice?.();E.closeD();say(C.f.restored?'vhsWatched':'afterVhs');if(!C.f.vhsScare){C.f.vhsScare=1;window.FEAR?.vhs()}ui();save()};
}
function astro() {
 box(`<p style="margin:0 0 8px"><b>${T('game').title}</b> · <span class="small">${T('game').goal(300)}</span></p><canvas id="ag" width="240" height="320" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:10px;background:#050318;touch-action:none;image-rendering:pixelated"></canvas><div class="row" id="ab"></div><div class="row"><button class="btn ghost" id="axx">${T('close')}</button></div>`);
 const cv = $('ag'), x = cv.getContext('2d'); let st = 'title', sx = 120, sc = 0, lives = 3, en = [], sh = [], tk = 0, fails = C.f.fails || 0, easy = false, alive = true, last = performance.now();
 const keys = {}; const kd = e => keys[e.key] = 1, ku = e => keys[e.key] = 0; addEventListener('keydown', kd); addEventListener('keyup', ku);
 const pos = e => { const r = cv.getBoundingClientRect(); sx = Math.max(12, Math.min(228, (e.clientX - r.left) / r.width * 240)) };
 cv.onpointerdown = e => { if (st !== 'play') { begin(); return } pos(e) }; cv.onpointermove = e => { if (e.buttons || e.pointerType !== 'mouse') pos(e) };
 const buttons = () => { $('ab').innerHTML = st === 'over' ? `<button class="btn" id="a1">${T('game').again}</button>${fails >= 2 ? `<button class="btn ghost" id="a2">${T('game').easy}</button>` : ''}${fails >= 3 ? `<button class="btn ghost" id="a3">${T('game').skip}</button>` : ''}` : '';
  $('a1') && ($('a1').onclick = () => { easy = false; begin() }); $('a2') && ($('a2').onclick = () => { easy = true; begin() }); $('a3') && ($('a3').onclick = win) };
 const begin = () => { st = 'play'; sc = 0; lives = easy ? 9 : 3; en = []; sh = []; E.sfx('blip'); buttons() };
 const win = () => { st = 'win'; find('win'); E.sfx('win'); buttons(); ui(); save() };
 const cleanup=()=>{alive=false;removeEventListener('keydown',kd);removeEventListener('keyup',ku)};
 const fr = () => { if (!alive || $('dlg').hidden || !$('ag')?.isConnected) {cleanup();return} const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; tk += dt;
  x.fillStyle = '#050318'; x.fillRect(0, 0, 240, 320); for (let i = 0; i < 50; i++) { x.fillStyle = i % 5 ? '#556' : '#fff'; x.fillRect((i * 47) % 240, ((i * 71) + tk * 30 * (1 + i % 3)) % 320, 1.5, 1.5) }
  if (st === 'play') { if (keys.ArrowLeft) sx -= 200 * dt; if (keys.ArrowRight) sx += 200 * dt; sx = Math.max(12, Math.min(228, sx));
   if (tk % .28 < dt) { sh.push([sx, 286]); }
   const rate = easy ? 1.1 : .75 - Math.min(.4, sc / 1000); if (Math.random() < dt / rate) en.push([12 + Math.random() * 216, -12, (easy ? 40 : 60) + Math.random() * 50 + sc / 8, Math.random() < .3 ? 'h' : 'g', Math.random() * 6]);
   sh.forEach(s => s[1] -= 320 * dt); sh = sh.filter(s => s[1] > -10); en.forEach(e => { e[1] += e[2] * dt; e[4] += dt * 3 });
   en = en.filter(e => { for (const s of sh) if (Math.abs(s[0] - e[0]) < 12 && Math.abs(s[1] - e[1]) < 12) { s[1] = -99; sc += 10; E.sfx('blip'); return false } if (e[1] > 300 && Math.abs(e[0] - sx) < 16 && e[1] < 316) { lives--; E.sfx('bad'); return false } return e[1] < 330 });
   if (lives <= 0) { st = 'over'; fails++; C.f.fails = fails; save(); buttons() } if (sc >= 300) win() }
  x.fillStyle = '#3cf2ff'; sh.forEach(s => x.fillRect(s[0] - 1, s[1] - 6, 2, 8));
  en.forEach(e => { if (e[3] === 'g') gear(x, e[0], e[1], 10, e[4], '#ffd257'); else { x.fillStyle = '#ff3da8'; x.beginPath(); x.moveTo(e[0] - 8, e[1] - 10); x.lineTo(e[0] + 8, e[1] - 10); x.lineTo(e[0] - 8, e[1] + 10); x.lineTo(e[0] + 8, e[1] + 10); x.fill() } });
  x.fillStyle = '#ff3da8'; x.beginPath(); x.moveTo(sx, 284); x.lineTo(sx - 12, 306); x.lineTo(sx + 12, 306); x.fill(); x.fillStyle = '#3cf2ff'; x.fillRect(sx - 2, 290, 4, 8);
  x.fillStyle = '#fff'; x.font = 'bold 12px monospace'; x.fillText(String(sc).padStart(5, '0'), 8, 16); x.fillText('♥'.repeat(Math.max(0, Math.min(lives, 9))), 170, 16);
  x.textAlign = 'center'; if (st === 'title') { x.fillStyle = '#3cf2ff'; x.font = 'bold 26px monospace'; x.fillText('ASTRO ECO', 120, 140); x.fillStyle = '#fff'; x.font = '12px monospace'; if (Math.sin(tk * 5) > 0) x.fillText(T('game').start, 120, 180) }
  if (st === 'over') { x.fillStyle = '#ff3da8'; x.font = 'bold 20px monospace'; x.fillText(T('game').over, 120, 150) }
  if (st === 'win') { x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, 100, 240, 120); x.fillStyle = '#ffd257'; x.font = 'bold 13px monospace'; const m = L() === 'es' ? ['PUNTUACIÓN MÁXIMA', 'CLARA', '19 - 07 - 1985', 'NO ME OLVIDES'] : ['HIGH SCORE', 'CLARA', '19 - 07 - 1985', 'DON’T FORGET ME']; m.forEach((s, i) => x.fillText(s, 120, 126 + i * 24)) }
  x.textAlign = 'left'; x.fillStyle = 'rgba(0,0,0,.2)'; for (let yy = 0; yy < 320; yy += 3) x.fillRect(0, yy, 240, 1); requestAnimationFrame(fr) };
 fr(); $('axx').onclick = () => { cleanup(); E.closeD(); if (C.f.win) say('winMsg'); ui(); save() }
}
function museumView() {
 const es=L()==='es';const echoes=(C.echoes||[]).filter(k=>ECHO_TEXT[k]);
 box(`<p><b>${T('museum')}</b> · <span class="small">${T('museumCount')(C.mus.length)}</span></p><div style="display:grid;gap:8px;max-height:56vh;overflow:auto">${C.mus.length ? C.mus.map(m => { const [n, d] = MUS.find(x => x[0] === m)[1][L()]; return `<div style="padding:10px 12px;border-radius:10px;background:#ffffff10"><b>${n}</b><br><span class="small">${d}</span></div>` }).join('') : `<span class="small">${T('museumEmpty')}</span>`}</div><section class="echo-collection"><h3>${es?'Ecos de la historia':'Story echoes'} · ${echoes.length}/3</h3>${Object.keys(ECHO_TEXT).map(k=>`<div class="echo-entry"><b>${echoes.includes(k)?'✦ '+ECHO_TEXT[k][L()][0]:(es?'Recuerdo por descubrir':'Undiscovered memory')}</b><span>${echoes.includes(k)?ECHO_TEXT[k][L()][1]:'···'}</span></div>`).join('')}</section><div class="row"><button class="btn" data-x>${T('close')}</button></div>`)
}
function hintIdx() { const f = C.f; if (!f.call) return 0; if (!f.photoSeen) return 1; if (!f.win) return 2; if (!f.cass) return 3; if (!f.played) return 4; if (!f.login) return 5; if (!f.notes) return 6; if (!f.vhs) return 7; if (!f.pol) return 8; if (!f.watched) return 9; if (!f.restored) return 10; return 11 }
function hint() {
 const es=L()==='es',show=()=>box(`<p>${T('hint')[hintIdx()]}</p><div class="row"><button class="btn" data-x>${T('close')}</button></div>`);
 box(`<p>${es?'Si estás atascado, Clara puede orientarte.':'If you are stuck, Clara can guide you.'}</p><button class="ch" id="hu">${es?'Pista gratis':'Free hint'}</button>${E.ads?.has()?`<button class="ch" id="ha">${es?'Ver anuncio voluntario · +2 monedas':'Optional ad · +2 coins'}</button>`:''}<div class="row"><button class="btn ghost" data-x>${T('close')}</button></div>`);
 $('hu').onclick=show;
 if($('ha'))$('ha').onclick=()=>{E.closeD();E.ads.rewarded(()=>{C.coins+=2;ui();save();show()},show)};
}

function ending(){
 C.done=1;save();E.ads?.stop();const [h,p]=T('end'),es=L()==='es';const promise=C.promise==='remember'?(es?'Cumpliste tu promesa: alguien recuerda a Clara.':'You kept your promise: someone remembers Clara.'):C.promise==='find'?(es?'Cumpliste tu promesa: encontraste a Clara.':'You kept your promise: you found Clara.'):'';
 $('end').innerHTML=`<div class="box"><div class="clara-memory"><img src="img/memories/return.jpg" alt=""></div><h2>${h}</h2><p>${p}</p>${promise?`<p class="promise-return">${promise}</p>`:''}<p class="small">${T('museumCount')(C.mus.length)}</p><p class="chapter-next">${T('next')}</p><div class="row"><button class="btn" id="e2m">${T('menu')}</button><button class="btn ghost" id="e2c">${es?'Seguir explorando':'Keep exploring'}</button><button class="btn ghost" id="e2s">${es?'Compartir':'Share'}</button></div></div>`;
 $('end').hidden=false;
 $('e2m').onclick=()=>{$('end').hidden=true;window.C2.stop();$('title').hidden=false};
 $('e2c').onclick=()=>{$('end').hidden=true;E.ads?.start()};
 $('e2s').onclick=async()=>{const text=(es?'He recuperado el verano que olvidamos en ECOS. ¿Qué recuerdos encontrarás tú?':'I recovered the summer we forgot in ECOS. What memories will you find?')+' '+location.href;try{if(navigator.share)await navigator.share({title:'ECOS',text});else{await navigator.clipboard.writeText(text);$('e2s').textContent=es?'Copiado':'Copied'}}catch(e){}};
}


/* ---------- INPUT ---------- */
let drag = null, moved = 0;
function bind() {
 const st = $('c2');
 st.onpointerdown = e => { drag = e.clientX; moved = 0 };
 st.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){panX+=e.key==='ArrowLeft'?80:-80;layout();e.preventDefault()}});
 new ResizeObserver(() => !window.C2.on && !$('c2').hidden && layout()).observe($('stage'));
 st.onpointermove = e => { const r=st.getBoundingClientRect();st.style.setProperty('--light-x',((e.clientX-r.left)/r.width*100)+'%');st.style.setProperty('--light-y',((e.clientY-r.top)/r.height*100)+'%');if (drag == null) return; const dx = e.clientX - drag; moved += Math.abs(dx); drag = e.clientX; panX += dx; layout() };
 st.onpointerup = () => drag = null; st.onpointerleave = () => drag = null; st.onpointercancel = () => drag = null;
 st.onclick = e => { if (e.detail!==0&&moved > 10) return; const b = e.target.closest('[data-h]'); if (!b) { const v = e.target.closest('.v'); if (v) { const r = v.getBoundingClientRect(), i = document.createElement('i'); i.className = 'tap'; i.style.left = (e.clientX - r.left) / r.width * 100 + '%'; i.style.top = (e.clientY - r.top) / r.height * 100 + '%'; v.appendChild(i); setTimeout(() => i.remove(), 520) } return } if (window.C2.on) act(b.dataset.h); else E.paintAct?.(b.dataset.h) };
 $('watch').addEventListener('click', e => { if (!window.C2.on) return; const b = e.target.closest('[data-c2e]'); if (b && !b.disabled) jump(b.dataset.c2e); if (e.target.closest('[data-c2m]')) museumView() });
 new ResizeObserver(() => window.C2.on && layout()).observe($('stage'))
}
let bound = false;
window.PAINT = { show(sc, extra, trans) { if (!bound) { bind(); bound = true } if (sc.room && sc.room !== lastPR) { lastPR = sc.room; focusReq = sc.fx ?? .5 } $('c2').hidden = false; renderScene(sc, extra, trans); if (!raf) draw() }, hide() { if (window.C2.on) return; $('c2').hidden = true; $('c2').innerHTML = ''; cancelAnimationFrame(raf); raf = 0 } };
window.C2 = {
 on: false,
 start(reset) { if (!bound) { bind(); bound = true } C = reset ? fresh() : load();focusReq=C.room==='salon'&&C.era==='1975'?.65:.5; this.on = true; document.body.classList.add('c2on'); E.pause3D(true); $('c2').hidden = false; $('c2').innerHTML = ''; render(); say(Object.keys(C.f).length ? `d_${C.room}_${C.room === 'salon' ? C.era : C.room === 'arcade' ? '1985' : '1995'}` : 'intro'); cancelAnimationFrame(raf); draw() },
 stop() { E.ads?.stop();$('claraBar').hidden=true;this.on = false; document.body.classList.remove('c2on'); $('c2').hidden = true; $('c2').innerHTML = ''; cancelAnimationFrame(raf); raf = 0; E.pause3D(false); E.setMusic(null) },
 room() { return C ? C.room : 'salon' }, hint, journal() { const J = T('J'), done = Object.keys(J).filter(k => C.f[k]); E.dlg(`<p><b>${T('jTitle')}</b></p><div style="display:grid;gap:8px;max-height:56vh;overflow:auto">${done.map(k => `<div style="padding:10px 12px;border-radius:10px;background:#ffffff10;border-left:3px solid var(--acc)">${J[k]}</div>`).join('') || `<span class="small">…</span>`}</div><p class="small" style="margin-top:12px">${T('jLeft')(Object.keys(J).length - done.length)}</p><div class="row"><button class="btn" data-x>${T('close')}</button></div>`) }, refresh() { render(); desc() }, has: () => { const s = load(); return Object.keys(s.f).length > 0 }
};

// Ensure painted mode is usable immediately, even when remote fonts or 3D assets are unavailable.
E.refresh?.();
