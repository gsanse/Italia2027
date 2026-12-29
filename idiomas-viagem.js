// Sanseveros · English / Italiano. # slots reuse numbers from the Portuguese itinerary.
(() => {
const exact={
"09h–12h; entrada confirmada às 09h (12 ingressos)":["09:00–12:00; entry confirmed at 09:00 (12 tickets)","09:00–12:00; ingresso confermato alle 09:00 (12 biglietti)"],
"Museus Vaticanos, Capela Sistina, Escola de Atenas e Basílica de São Pedro. Ingressos confirmados para 12 pessoas às 09h. Conferir o ponto de encontro no voucher e a acessibilidade do percurso.":["Vatican Museums, Sistine Chapel, The School of Athens and St Peter’s Basilica. Tickets confirmed for 12 people at 09:00. Check the meeting point on the voucher and route accessibility.","Musei Vaticani, Cappella Sistina, Scuola di Atene e Basilica di San Pietro. Biglietti confermati per 12 persone alle 09:00. Verificare il punto di ritrovo sul voucher e l’accessibilità del percorso."],
"Deslocamento para o ponto de encontro indicado no voucher; chegada recomendada até 08h30":["Head to the meeting point specified on the voucher; recommended arrival by 08:30","Trasferimento al punto di ritrovo indicato sul voucher; arrivo consigliato entro le 08:30"],
"Museus Vaticanos, Capela Sistina e Escola de Atenas · entrada confirmada às 09h para 12 pessoas":["Vatican Museums, Sistine Chapel and The School of Athens · Entry confirmed for 12 people at 09:00","Musei Vaticani, Cappella Sistina e Scuola di Atene · Ingresso confermato alle 09:00 per 12 persone"],
"PRIORIDADE DO ROTEIRO DE LUCAS: 08h30: chegada recomendada ao ponto de encontro indicado no voucher. 09h–12h: Museus Vaticanos, com foco na Capela Sistina e na Escola de Atenas (12 ingressos confirmados às 09h).|12h–13h30: almoço nas proximidades.|14h: visita à Basílica de São Pedro, conforme filas, acesso e funcionamento.|Dia de caminhada intensa: prever pausas, alternativas de deslocamento e possibilidade de visita reduzida.":["Lucas’s priorities — 08:30: recommended arrival at the meeting point specified on the voucher. 09:00–12:00: Vatican Museums, especially the Sistine Chapel and The School of Athens (12 tickets confirmed for 09:00).|12:00–13:30 · Lunch nearby.|14:00 · St Peter’s Basilica, subject to queues, access and opening times.|Expect plenty of walking; plan breaks, transport alternatives and a shorter visit if needed.","Priorità di Lucas — 08:30: arrivo consigliato al punto di ritrovo indicato sul voucher. 09:00–12:00: Musei Vaticani, in particolare Cappella Sistina e Scuola di Atene (12 biglietti confermati alle 09:00).|12:00–13:30 · Pranzo nei dintorni.|14:00 · Basilica di San Pietro, secondo code, accessibilità e apertura.|Si camminerà molto; prevedere soste, mezzi alternativi e la possibilità di accorciare la visita."],
"Conferir horário e emissão na Trenitalia.":["Check times and tickets with Trenitalia.","Verificare orari e biglietti su Trenitalia."],"Piazza dei Miracoli · Torre com hora marcada, a reservar. Catedral e exterior do Batistério.":["Piazza dei Miracoli · Timed tower admission to be booked. Cathedral and Baptistery exterior.","Piazza dei Miracoli · Salita alla Torre da prenotare. Cattedrale e Battistero dall’esterno."],"Torre Guinigi, Santa Maria della Rosa, Via del Fosso e casa da família. Muralhas de bicicleta, Piazza dell’Anfiteatro e Via Fillungo.":["Torre Guinigi, Santa Maria della Rosa, Via del Fosso and the family home. Cycle on the walls, then visit Piazza dell’Anfiteatro and Via Fillungo.","Torre Guinigi, Santa Maria della Rosa, Via del Fosso e casa di famiglia. Giro in bici sulle mura, Piazza dell’Anfiteatro e Via Fillungo."],"28/12 · Conferir na Trenitalia os três trens regionais e a emissão dos bilhetes para os quatro viajantes, sobretudo a saída de Firenze SMN.":["28/12 · Check all three regional trains and tickets for four with Trenitalia, especially the departure from Firenze SMN.","28/12 · Verificare su Trenitalia i tre regionali e i biglietti per quattro, soprattutto la partenza da Firenze SMN."],"28/12 · Comprar a entrada com hora marcada para a Torre de Pisa. Reservar o almoço em Lucca e a subida à Torre Guinigi.":["28/12 · Buy timed admission to the Leaning Tower of Pisa. Book lunch in Lucca and the Guinigi Tower climb.","28/12 · Acquistare il biglietto a orario per la Torre di Pisa. Prenotare il pranzo a Lucca e la salita alla Torre Guinigi."],

"27/12 às 10h30 · Catedral, Batistério e Campanário por fora. Em 29/12, fila às 09h45 para a visita gratuita à catedral a partir das 10h15.": ["27 Dec at 10:30 · Cathedral, Baptistery and bell tower from outside. On 29 Dec, join the queue at 09:45 for free cathedral admission from 10:15.","27/12 alle 10:30 · Esterno di cattedrale, battistero e campanile. Il 29/12, in fila alle 09:45 per la visita gratuita alla cattedrale dalle 10:15."],
"14h30 · Travessia da ponte e caminhada pelo Arno. Às 15h15, se houver tempo, seguir pelo Oltrarno até o exterior do Palazzo Pitti.": ["14:30 · Cross the bridge and walk along the Arno. At 15:15, if time permits, continue through Oltrarno to see Palazzo Pitti from outside.","14:30 · Attraversare il ponte e passeggiare lungo l’Arno. Alle 15:15, se c’è tempo, proseguire per l’Oltrarno fino all’esterno di Palazzo Pitti."],
"10h15 · Torre e Batistério por fora na Piazza dei Miracoli. Às 11h, visita à Catedral de Pisa se houver bilhetes gratuitos na praça.": ["10:15 · See the tower and Baptistery from outside in Piazza dei Miracoli. At 11:00, visit Pisa Cathedral if free tickets are available in the square.","10:15 · Torre e Battistero dall’esterno in Piazza dei Miracoli. Alle 11:00, visita al Duomo di Pisa se sono disponibili biglietti gratuiti in piazza."],
"14h15 · Piazza Napoleone, San Michele in Foro, Via Fillungo e Torre Guinigi. Às 15h15, Piazza dell’Anfiteatro. Às 15h45, caminhada pelas muralhas.": ["14:15 · Piazza Napoleone, San Michele in Foro, Via Fillungo and Torre Guinigi. Piazza dell’Anfiteatro at 15:15, then a walk on the city walls at 15:45.","14:15 · Piazza Napoleone, San Michele in Foro, Via Fillungo e Torre Guinigi. Piazza dell’Anfiteatro alle 15:15 e passeggiata sulle mura alle 15:45."],
"Chegada às 15h45 · Entrada às 16h15 · Visita até 18h30.": ["Arrive at 15:45 · Admission at 16:15 · Visit until 18:30.","Arrivo alle 15:45 · Ingresso alle 16:15 · Visita fino alle 18:30."],
"Via dei Servi 66/R · Chegada às 10h35 · Visita das 11h às 12h.": ["Via dei Servi 66/R · Arrive at 10:35 · Visit from 11:00 to 12:00.","Via dei Servi 66/R · Arrivo alle 10:35 · Visita dalle 11:00 alle 12:00."],
"Galleria dell’Accademia · Chegada às 13h · Visita das 13h45 às 15h.": ["Galleria dell’Accademia · Arrive at 13:00 · Visit from 13:45 to 15:00.","Galleria dell’Accademia · Arrivo alle 13:00 · Visita dalle 13:45 alle 15:00."],
"11h30 · Piazza della Repubblica. Às 12h, seguir até a Signoria para ver o Palazzo Vecchio por fora e as esculturas da Loggia dei Lanzi.": ["11:30 · Piazza della Repubblica. At noon, head to Piazza della Signoria for the exterior of Palazzo Vecchio and the sculptures in the Loggia dei Lanzi.","11:30 · Piazza della Repubblica. A mezzogiorno, in Piazza della Signoria per l’esterno di Palazzo Vecchio e le sculture della Loggia dei Lanzi."],
"15h45 · Mirante sobre Florença ao entardecer. Acesso gratuito. Táxi opcional para a subida.": ["15:45 · Views over Florence at sunset. Free access. A taxi is an option for the climb.","15:45 · Panorama su Firenze al tramonto. Accesso gratuito. Possibilità di salire in taxi."],
"11h15–12h15 · Sacristia Nova de Michelangelo e Capela dos Príncipes. Ingressos a adquirir. Depois, mercado de couro e almoço no Mercado Central.": ["11:15–12:15 · Michelangelo’s New Sacristy and the Chapel of the Princes. Tickets still to buy. Afterwards, the leather market and lunch at the Central Market.","11:15–12:15 · Sagrestia Nuova di Michelangelo e Cappella dei Principi. Biglietti da acquistare. A seguire, mercato della pelle e pranzo al Mercato Centrale."],
"14h–15h · Visita opcional aos túmulos de Michelangelo e Galileu. Comprar ingresso se escolherem entrar.": ["14:00–15:00 · Optional visit to the tombs of Michelangelo and Galileo. Buy a ticket if you decide to enter.","14:00–15:00 · Visita facoltativa alle tombe di Michelangelo e Galileo. Acquistare il biglietto se si decide di entrare."],
 "Introdução": [
  "Introduction",
  "Introduzione"
 ],
 "Mapa": [
  "Map",
  "Mappa"
 ],
 "Participantes": [
  "Travellers",
  "Partecipanti"
 ],
 "Atrações": [
  "Attractions",
  "Attrazioni"
 ],
 "Calendário": [
  "Calendar",
  "Calendario"
 ],
 "Origens": [
  "Origins",
  "Origini"
 ],
 "📋 Roteiro detalhado": [
  "📋 Detailed itinerary",
  "📋 Itinerario dettagliato"
 ],
 "Voos": [
  "Flights",
  "Voli"
 ],
 "Trens": [
  "Trains",
  "Treni"
 ],
 "Hotéis": [
  "Hotels",
  "Hotel"
 ],
 "Carro": [
  "Car",
  "Auto"
 ],
 "Pendências": [
  "Open tasks",
  "Da fare"
 ],
 "🇮🇹 Conhecendo as Raízes — A Família Sansevero na Itália": [
  "🇮🇹 Exploring Our Roots — The Sansevero Family in Italy",
  "🇮🇹 Alla scoperta delle radici — La famiglia Sansevero in Italia"
 ],
 "Florença · Pisa · Lucca · Milão · Turim · Roma · Camerota · Costa Amalfitana · Nápoles": [
  "Florence · Pisa · Lucca · Milan · Turin · Rome · Camerota · Amalfi Coast · Naples",
  "Firenze · Pisa · Lucca · Milano · Torino · Roma · Camerota · Costiera Amalfitana · Napoli"
 ],
 "🇮🇹 Nossa história: raízes, encontros e gerações": [
  "🇮🇹 Our story: roots, reunions and generations",
  "🇮🇹 La nostra storia: radici, incontri e generazioni"
 ],
 "Toda família é feita de histórias. A nossa atravessa gerações, países e oceanos.": [
  "Every family is made up of stories. Ours spans generations, countries and oceans.",
  "Ogni famiglia è fatta di storie. La nostra attraversa generazioni, paesi e oceani."
 ],
 "A viagem dos Sanseveros à Itália nasceu de um desejo que vai muito além de conhecer cidades famosas ou visitar monumentos históricos. É uma oportunidade de celebrar nossas origens, reunir a família e descobrir os lugares que fazem parte de uma história muito maior do que cada um de nós.": [
  "The Sansevero family's journey to Italy grew out of a wish that goes far beyond discovering famous cities or visiting historic monuments. It is an opportunity to celebrate our origins, bring the family together and discover places that belong to a story much bigger than any one of us.",
  "Il viaggio della famiglia Sansevero in Italia nasce da un desiderio che va ben oltre la scoperta di città famose o la visita di monumenti storici. È un'occasione per celebrare le nostre origini, riunire la famiglia e scoprire i luoghi che fanno parte di una storia molto più grande di ciascuno di noi."
 ],
 "Nossa trajetória foi construída por muitas pessoas: antepassados que viveram na Itália, familiares que atravessaram o Atlântico em busca de novos caminhos e gerações que cresceram no Brasil, preservando, cada uma à sua maneira, os vínculos com suas origens.": [
  "Our story has been shaped by many people: ancestors who lived in Italy, relatives who crossed the Atlantic in search of new opportunities, and generations who grew up in Brazil, each preserving their ties to their roots in their own way.",
  "Il nostro percorso è stato costruito da molte persone: antenati vissuti in Italia, familiari che hanno attraversato l'Atlantico in cerca di nuove opportunità e generazioni cresciute in Brasile, conservando, ciascuna a modo proprio, il legame con le proprie radici."
 ],
 "Entre esses personagens está <strong>Alfonso Sansiviero</strong>, um dos nossos antepassados italianos, cuja trajetória nos ajuda a compreender parte dessa história. Mas ele é apenas um dos muitos nomes, experiências e acontecimentos que contribuíram para formar a família que somos hoje.": [
  "Among them is <strong>Alfonso Sansiviero</strong>, one of our Italian ancestors, whose life helps us understand part of that story. His story is one of many that have shaped our family, alongside countless other lives, experiences and events.",
  "Tra loro c'è <strong>Alfonso Sansiviero</strong>, uno dei nostri antenati italiani, il cui percorso di vita ci aiuta a comprendere una parte di questa storia. Il suo nome si intreccia con tante altre vite, esperienze e vicende che hanno fatto di noi la famiglia che siamo oggi."
 ],
 "❤️ Três gerações, uma viagem": [
  "❤️ Three generations, one journey",
  "❤️ Tre generazioni, un viaggio"
 ],
 "Para alguns, será a oportunidade de revisitar lugares conhecidos. Para outros, a primeira experiência na Itália. Para todos, uma chance de compartilhar momentos que dificilmente aconteceriam da mesma forma em nosso cotidiano.": [
  "For some, it will be a chance to revisit familiar places. For others, it will be their first experience of Italy. For everyone, it will be an opportunity to share moments that would rarely unfold in quite the same way in our everyday lives.",
  "Per alcuni sarà l'occasione di ritornare in luoghi familiari. Per altri sarà la prima esperienza in Italia. Per tutti sarà un'opportunità di condividere momenti che difficilmente vivremmo allo stesso modo nella quotidianità."
 ],
 "🌿 Camerota: um encontro com nossas origens": [
  "🌿 Camerota: reconnecting with our roots",
  "🌿 Camerota: un incontro con le nostre origini"
 ],
 "Nossa jornada passará por Florença, Pisa, Lucca, Milão, Turim e Roma, reunindo arte, história, gastronomia e paisagens italianas. Mas <strong>Camerota</strong>, uma pequena cidade da Campânia, terá um significado especial: é um lugar ligado a parte das nossas raízes familiares.": [
  "Our journey will take us through Florence, Pisa, Lucca, Milan, Turin and Rome, bringing together Italian art, history, food and landscapes. But <strong>Camerota</strong>, a small town in Campania, will hold special meaning: it is a place connected to part of our family's roots.",
  "Il nostro viaggio toccherà Firenze, Pisa, Lucca, Milano, Torino e Roma, tra arte, storia, gastronomia e paesaggi italiani. Ma <strong>Camerota</strong>, un piccolo comune della Campania, avrà un significato speciale: è un luogo legato a una parte delle nostre radici familiari."
 ],
 "Caminhar por suas ruas, conhecer suas igrejas e observar a paisagem será também uma maneira de imaginar a vida daqueles que vieram antes de nós. Não esperamos encontrar todas as respostas sobre nosso passado, mas conhecer melhor os lugares e as histórias que ajudam a explicar de onde viemos.": [
  "Walking its streets, visiting its churches and taking in the landscape will also be a way to imagine the lives of those who came before us. We do not expect to find every answer about our past, but we hope to better understand the places and stories that help explain where we come from.",
  "Passeggiare per le sue strade, visitare le sue chiese e osservare il paesaggio sarà anche un modo per immaginare la vita di chi ci ha preceduto. Non ci aspettiamo di trovare tutte le risposte sul nostro passato, ma di conoscere meglio i luoghi e le storie che ci aiutano a capire da dove veniamo."
 ],
 "✨ O que levaremos de volta": [
  "✨ What we will bring home",
  "✨ Quello che porteremo a casa"
 ],
 "Uma viagem como esta não se mede apenas pelos quilômetros percorridos ou pelas atrações visitadas. Ela será feita de conversas à mesa, fotografias em família, descobertas inesperadas, histórias relembradas e, provavelmente, alguns imprevistos que acabarão se tornando boas lembranças.": [
  "A journey like this cannot be measured solely in kilometres travelled or sights visited. It will be made up of conversations around the table, family photographs, unexpected discoveries, stories recalled and, probably, a few unforeseen events that will become fond memories.",
  "Un viaggio come questo non si misura soltanto in chilometri percorsi o luoghi visitati. Sarà fatto di conversazioni a tavola, fotografie di famiglia, scoperte inattese, ricordi condivisi e, probabilmente, qualche imprevisto che finirà per diventare un bel ricordo."
 ],
 "<strong>Vamos à Itália para conhecer um pouco mais do nosso passado, aproveitar o presente juntos e criar histórias para as próximas gerações.</strong> Porque nossas raízes ajudam a contar de onde viemos. Mas é a família que continua escrevendo a história.": [
  "<strong>We are going to Italy to discover a little more about our past, enjoy the present together and create stories for future generations.</strong> Our roots help tell the story of where we come from, but it is our family that continues to write it.",
  "<strong>Andiamo in Italia per conoscere un po' meglio il nostro passato, vivere insieme il presente e creare storie per le prossime generazioni.</strong> Perché le nostre radici ci aiutano a raccontare da dove veniamo, ma è la famiglia che continua a scrivere la storia."
 ],
 "🧭 Mapa ilustrativo do roteiro": [
  "🧭 Illustrated itinerary map",
  "🧭 Mappa illustrata dell'itinerario"
 ],
 "Uma visão geral dos destinos e das datas da viagem. Mapa ilustrado em aquarela para visualizar as etapas da viagem. Consulte o calendário para horários e reservas atualizados.": [
  "An overview of the destinations and travel dates. This illustrated watercolour map shows the stages of our journey. See the calendar for updated times and reservations.",
  "Una panoramica delle destinazioni e delle date del viaggio. La mappa illustrata ad acquerello mostra le tappe del nostro percorso. Consultate il calendario per gli orari e le prenotazioni aggiornati."
 ],
 "Ampliar o mapa": [
  "Enlarge map",
  "Ingrandisci la mappa"
 ],
 "— bate-volta de trem, com retorno a Milão no mesmo dia e sem pernoite em Turim.": [
  "— day trip by train, returning to Milan the same day, with no overnight stay in Turin.",
  "— gita in giornata in treno, con rientro a Milano lo stesso giorno e senza pernottamento a Torino."
 ],
 "Mapa em aquarela da viagem dos Sanseveros pela Itália, com destinos, datas, trajetos e participantes": [
  "Watercolour map of the Sansevero family's journey through Italy, showing destinations, dates, routes and travellers",
  "Mappa ad acquerello del viaggio della famiglia Sansevero in Italia, con destinazioni, date, percorsi e partecipanti"
 ],
 "👨‍👩‍👧‍👦 Quem vai viajar": [
  "👨‍👩‍👧‍👦 Who is travelling",
  "👨‍👩‍👧‍👦 Chi partecipa al viaggio"
 ],
 "Primeiro grupo": [
  "First group",
  "Primo gruppo"
 ],
 "Joaquim, Hilda, Perla, Gabriel, Lucas, Giovanni, Marina, Pedro e Arthur se juntam à viagem.": [
  "Joaquim, Hilda, Perla, Gabriel, Lucas, Giovanni, Marina, Pedro and Arthur join the trip.",
  "Joaquim, Hilda, Perla, Gabriel, Lucas, Giovanni, Marina, Pedro e Arthur si uniscono al viaggio."
 ],
 "Etapas da viagem": [
  "Stages of the journey",
  "Tappe del viaggio"
 ],
 "🎂 Aniversários": [
  "🎂 Birthdays",
  "🎂 Compleanni"
 ],
 "O roteiro considera pausas e deslocamentos confortáveis para os familiares mais velhos.": [
  "The itinerary allows for breaks and comfortable travel for older family members.",
  "L'itinerario prevede pause e spostamenti comodi per i familiari più anziani."
 ],
 "Espaço reservado para foto de Lucas": [
  "Space reserved for Lucas's photograph",
  "Spazio riservato alla fotografia di Lucas"
 ],
 "🌿 Camerota: nossas origens": [
  "🌿 Camerota: our origins",
  "🌿 Camerota: le nostre origini"
 ],
 "Em <strong>7 de janeiro de 2027</strong>, a viagem ganha um significado especial: conhecer a região de onde vieram os antepassados da família Sansevero. A visita ao antigo povoado de <strong>Camerota</strong> é diferente do pernoite em <strong>Marina di Camerota</strong>, a localidade costeira.": [
  "On <strong>7 January 2027</strong>, the journey takes on a special meaning: discovering the region our Sansevero ancestors came from. Visiting the historic village of <strong>Camerota</strong> is distinct from the overnight stay in <strong>Marina di Camerota</strong>, the seaside town.",
  "Il <strong>7 gennaio 2027</strong>, il viaggio assume un significato speciale: conoscere la regione da cui provenivano gli antenati della famiglia Sansevero. La visita all'antico borgo di <strong>Camerota</strong> è distinta dal pernottamento a <strong>Marina di Camerota</strong>, la località costiera."
 ],
 "🏰 Camerota, o vilarejo histórico": [
  "🏰 Camerota, the historic village",
  "🏰 Camerota, il borgo storico"
 ],
 "Castello Marchesale no centro histórico de Camerota, província de Salerno": [
  "Castello Marchesale in the historic centre of Camerota, province of Salerno",
  "Castello Marchesale nel centro storico di Camerota, provincia di Salerno"
 ],
 "Castelo de Camerota · imagem do artigo": [
  "Camerota Castle · image from the article",
  "Castello di Camerota · immagine tratta dall'articolo"
 ],
 "Situado no Cilento, na província de Salerno, o antigo povoado conserva referências medievais. O artigo da Villamirella destaca o <strong>Castello di Camerota</strong> e as igrejas de <strong>San Nicola</strong>, <strong>San Francesco</strong> e <strong>Santa Maria delle Grazie</strong>.": [
  "Located in Cilento, in the province of Salerno, the historic village retains traces of its medieval past. The Villamirella article highlights the <strong>Castello di Camerota</strong> and the churches of <strong>San Nicola</strong>, <strong>San Francesco</strong> and <strong>Santa Maria delle Grazie</strong>.",
  "Situato nel Cilento, in provincia di Salerno, l'antico borgo conserva testimonianze medievali. L'articolo di Villamirella mette in risalto il <strong>Castello di Camerota</strong> e le chiese di <strong>San Nicola</strong>, <strong>San Francesco</strong> e <strong>Santa Maria delle Grazie</strong>."
 ],
 "Os locais são sugestões de visita, sujeitos a horários, acessibilidade e condições do dia.": [
  "These are suggested places to visit, subject to opening hours, accessibility and conditions on the day.",
  "I luoghi sono proposte di visita, soggette agli orari, all'accessibilità e alle condizioni della giornata."
 ],
 "Conhecer o artigo da Villamirella ↗": [
  "Read the Villamirella article ↗",
  "Leggi l'articolo di Villamirella ↗"
 ],
 "🌊 Marina di Camerota, junto ao mar": [
  "🌊 Marina di Camerota, by the sea",
  "🌊 Marina di Camerota, sul mare"
 ],
 "Vista aérea de Marina di Camerota enviada pela família": [
  "Aerial view of Marina di Camerota provided by the family",
  "Veduta aerea di Marina di Camerota inviata dalla famiglia"
 ],
 "Depois da visita ao povoado histórico, a programação segue para <strong>Marina di Camerota</strong>, com hospedagem na <strong>La casa di Filomena</strong>, Via Nazario Sauro 15.": [
  "After visiting the historic village, we continue to <strong>Marina di Camerota</strong>, staying at <strong>La casa di Filomena</strong>, Via Nazario Sauro 15.",
  "Dopo la visita al borgo storico, il programma prosegue a <strong>Marina di Camerota</strong>, con soggiorno presso <strong>La casa di Filomena</strong>, Via Nazario Sauro 15."
 ],
 "Fotografia aérea de Marina di Camerota enviada pela família.": [
  "Aerial photograph of Marina di Camerota provided by the family.",
  "Fotografia aerea di Marina di Camerota inviata dalla famiglia."
 ],
 "⛪ Santa Maria delle Grazie — a igreja do batismo de Alfonso": [
  "⛪ Santa Maria delle Grazie — the church where Alfonso was baptised",
  "⛪ Santa Maria delle Grazie — la chiesa del battesimo di Alfonso"
 ],
 "No centro histórico de <strong>Camerota</strong>, a igreja de <strong>Santa Maria delle Grazie</strong> é identificada no registro familiar como o local do batismo de <strong>Alfonso Sansiviero, em 20 de agosto de 1868</strong>. É uma parada especialmente significativa para a visita de 7 de janeiro.": [
  "In the historic centre of <strong>Camerota</strong>, the church of <strong>Santa Maria delle Grazie</strong> is identified in the family record as the place where <strong>Alfonso Sansiviero was baptised on 20 August 1868</strong>. It is a particularly meaningful stop on our visit of 7 January.",
  "Nel centro storico di <strong>Camerota</strong>, la chiesa di <strong>Santa Maria delle Grazie</strong> è indicata nel registro di famiglia come il luogo del battesimo di <strong>Alfonso Sansiviero, avvenuto il 20 agosto 1868</strong>. È una tappa particolarmente significativa della visita del 7 gennaio."
 ],
 "Ver fotos e informações da igreja em Camerota ↗": [
  "See photographs and information about the church in Camerota ↗",
  "Guarda le fotografie e le informazioni sulla chiesa di Camerota ↗"
 ],
 "A fotografia exibida acima é do Castello Marchesale de Camerota, não da igreja. A imagem de Santa Maria delle Grazie em Lentiscosa é de outro edifício e não foi utilizada.": [
  "The photograph shown above depicts Camerota's Castello Marchesale, not the church. The image of Santa Maria delle Grazie in Lentiscosa depicts a different building and has not been used.",
  "La fotografia mostrata sopra raffigura il Castello Marchesale di Camerota, non la chiesa. L'immagine di Santa Maria delle Grazie a Lentiscosa raffigura un altro edificio e non è stata utilizzata."
 ],
 "📜 Um capítulo da história da família": [
  "📜 A chapter in our family history",
  "📜 Un capitolo della storia della famiglia"
 ],
 "A passagem por Camerota nos leva a um capítulo das origens da nossa família. Foi ali, na igreja de Santa Maria delle Grazie, que <strong>Alfonso Sansiviero</strong> foi batizado em 20 de agosto de 1868, segundo o registro de batismo. No Brasil, seu registro de casamento traz o prenome <strong>Affonso</strong>.": [
  "Our visit to Camerota takes us back to a chapter in our family's origins. According to the baptismal register, it was there, in the church of Santa Maria delle Grazie, that <strong>Alfonso Sansiviero</strong> was baptised on 20 August 1868. In Brazil, his marriage record gives his first name as <strong>Affonso</strong>.",
  "La visita a Camerota ci riporta a un capitolo delle origini della nostra famiglia. Secondo il registro battesimale, fu proprio lì, nella chiesa di Santa Maria delle Grazie, che <strong>Alfonso Sansiviero</strong> fu battezzato il 20 agosto 1868. In Brasile, il suo atto di matrimonio riporta il nome <strong>Affonso</strong>."
 ],
 "Alfonso foi pai de <strong>Raphael</strong>, que por sua vez foi pai de <strong>Joaquim César Sansevero</strong>. Joaquim e <strong>Hilda Sansevero</strong> são pais de três filhos, cujos ramos chegam à quinta geração a partir de Alfonso:": [
  "Alfonso’s son <strong>Raphael</strong> was the father of <strong>Joaquim César Sansevero</strong>. Joaquim and <strong>Hilda Sansevero</strong> have three children. Their grandchildren are the fifth generation, counting Alfonso as the first:",
  "Alfonso era il padre di <strong>Raphael</strong>, a sua volta padre di <strong>Joaquim César Sansevero</strong>. Joaquim e <strong>Hilda Sansevero</strong> hanno tre figli. I loro nipoti rappresentano la quinta generazione, contando Alfonso come prima:"
 ],
 "<strong>Perla</strong>, mãe de Lucas e Gabriel.": [
  "<strong>Perla</strong>, mother of Lucas and Gabriel.",
  "<strong>Perla</strong>, madre di Lucas e Gabriel."
 ],
 "<strong>Gláucio</strong>, pai de Maria Luiza (Malu) e Miguel.": [
  "<strong>Gláucio</strong>, father of Maria Luiza (Malu) and Miguel.",
  "<strong>Gláucio</strong>, padre di Maria Luiza (Malu) e Miguel."
 ],
 "<strong>Giovanni</strong>, pai de Pedro e Arthur.": [
  "<strong>Giovanni</strong>, father of Pedro and Arthur.",
  "<strong>Giovanni</strong>, padre di Pedro e Arthur."
 ],
 "Na visita a Camerota, Joaquim e Hilda terão a companhia de filhos e netos para conhecer de perto o lugar onde começa esse ramo da história da família.": [
  "On the visit to Camerota, Joaquim and Hilda will be joined by their children and grandchildren to discover first-hand the place where this branch of the family story begins.",
  "Durante la visita a Camerota, Joaquim e Hilda saranno accompagnati da figli e nipoti per conoscere da vicino il luogo in cui ha inizio questo ramo della storia familiare."
 ],
 "Foto de Hilda": [
  "Photo of Hilda",
  "Foto di Hilda"
 ],
 "Foto de Joaquim": [
  "Photo of Joaquim",
  "Foto di Joaquim"
 ],
 "Foto de Nanda": [
  "Photo of Nanda",
  "Foto di Nanda"
 ],
 "Foto de Gláucio": [
  "Photo of Gláucio",
  "Foto di Gláucio"
 ],
 "Foto de Perla": [
  "Photo of Perla",
  "Foto di Perla"
 ],
 "Foto de Giovanni": [
  "Photo of Giovanni",
  "Foto di Giovanni"
 ],
 "Foto de Marina": [
  "Photo of Marina",
  "Foto di Marina"
 ],
 "Foto de Lucas": [
  "Photo of Lucas",
  "Foto di Lucas"
 ],
 "Foto de Pedro": [
  "Photo of Pedro",
  "Foto di Pedro"
 ],
 "Foto de Arthur": [
  "Photo of Arthur",
  "Foto di Arthur"
 ],
 "Foto de Malu": [
  "Photo of Malu",
  "Foto di Malu"
 ],
 "Foto de Gabriel": [
  "Photo of Gabriel",
  "Foto di Gabriel"
 ],
 "Foto de Miguel": [
  "Photo of Miguel",
  "Foto di Miguel"
 ],
 "Embarques": [
  "Departures",
  "Partenze"
 ],
 "Chegada e Florença": [
  "Arrival and Florence",
  "Arrivo e Firenze"
 ],
 "Florença leve": [
  "Florence at leisure",
  "Firenze con calma"
 ],
 "Pisa e Lucca": [
  "Pisa and Lucca",
  "Pisa e Lucca"
 ],
 "Duomo e Uffizi": [
  "Duomo and Uffizi",
  "Duomo e Uffizi"
 ],
 "Leonardo, David e Milão": [
  "Leonardo, David and Milan",
  "Leonardo, David e Milano"
 ],
 "Milão · Última Ceia e Réveillon": [
  "Milan · The Last Supper and New Year’s Eve",
  "Milano · Cenacolo e Capodanno"
 ],
 "Milão · Brera e Navigli": [
  "Milan · Brera and Navigli",
  "Milano · Brera e Navigli"
 ],
 "Roma · Trevi, Panteão e Mariuccia": [
  "Rome · Trevi, Pantheon and Mariuccia",
  "Roma · Trevi, Pantheon e Mariuccia"
 ],
 "Roma · Vittoriano e Santo Inácio": [
  "Rome · Vittoriano and St Ignatius",
  "Roma · Vittoriano e Sant’Ignazio"
 ],
 "Vaticano · Museus e Basílica": [
  "Vatican City · Museums and Basilica",
  "Vaticano · Musei e Basilica"
 ],
 "Roma · Coliseu, Via del Corso e Piazza di Spagna": [
  "Rome · Colosseum, Via del Corso and Piazza di Spagna",
  "Roma · Colosseo, Via del Corso e Piazza di Spagna"
 ],
 "Camerota": [
  "Camerota",
  "Camerota"
 ],
 "Costa Amalfitana opcional e Nápoles": [
  "Optional Amalfi Coast detour and Naples",
  "Costiera Amalfitana facoltativa e Napoli"
 ],
 "Nápoles e Milão": [
  "Naples and Milan",
  "Napoli e Milano"
 ],
 "Voos de retorno": [
  "Return flights",
  "Voli di ritorno"
 ],
 "Chegada ao Brasil": [
  "Arrival in Brazil",
  "Arrivo in Brasile"
 ],
 "Milão — destino da chegada à Itália": [
  "Milan — arrival in Italy",
  "Milano — arrivo in Italia"
 ],
 "Duomo de Florença — chegada à Toscana": [
  "Florence Cathedral — arrival in Tuscany",
  "Duomo di Firenze — arrivo in Toscana"
 ],
 "Ponte Vecchio — passeio tranquilo por Florença": [
  "Ponte Vecchio — a leisurely walk in Florence",
  "Ponte Vecchio — passeggiata tranquilla a Firenze"
 ],
 "Torre de Pisa — bate-volta a Pisa e Lucca": [
  "Leaning Tower — day trip to Pisa and Lucca",
  "Torre di Pisa — gita a Pisa e Lucca"
 ],
 "Galleria degli Uffizi · entrada às 16h15": [
  "Uffizi Gallery · entry at 16:15",
  "Galleria degli Uffizi · ingresso alle 16:15"
 ],
 "David de Michelangelo — Galleria dell’Accademia": [
  "Michelangelo’s David — Accademia Gallery",
  "David di Michelangelo — Galleria dell’Accademia"
 ],
 "Santa Maria delle Grazie — visita planejada à Última Ceia": [
  "Santa Maria delle Grazie — planned visit to The Last Supper",
  "Santa Maria delle Grazie — visita prevista al Cenacolo"
 ],
 "Navigli — passeio de Ano-Novo em Milão": [
  "Navigli — New Year’s Day walk in Milan",
  "Navigli — passeggiata di Capodanno a Milano"
 ],
 "Piazza Castello — Turim": [
  "Piazza Castello — Turin",
  "Piazza Castello — Torino"
 ],
 "Fontana di Trevi — chegada a Roma": [
  "Trevi Fountain — arrival in Rome",
  "Fontana di Trevi — arrivo a Roma"
 ],
 "Vittoriano — passeio pelo centro de Roma": [
  "Vittoriano — walk through central Rome",
  "Vittoriano — passeggiata nel centro di Roma"
 ],
 "A Escola de Atenas, afresco de Rafael nos Museus Vaticanos.": [
  "The School of Athens, Raphael’s fresco in the Vatican Museums.",
  "La Scuola di Atene, affresco di Raffaello ai Musei Vaticani."
 ],
 "Coliseu — Roma": [
  "Colosseum — Rome",
  "Colosseo — Roma"
 ],
 "Casas do povoado de Camerota no alto do penhasco.": [
  "Houses on the clifftop in Camerota.",
  "Case del borgo di Camerota in cima alla rupe."
 ],
 "Costa Amalfitana — deslocamento até Nápoles": [
  "Amalfi Coast — journey to Naples",
  "Costiera Amalfitana — viaggio verso Napoli"
 ],
 "Pizza napolitana — passeio em Nápoles": [
  "Neapolitan pizza — exploring Naples",
  "Pizza napoletana — passeggiata a Napoli"
 ],
 "Milão — partida para o Brasil": [
  "Milan — departure for Brazil",
  "Milano — partenza per il Brasile"
 ],
 "Fotografia escolhida pela família: Baía de Guanabara, Pão de Açúcar e Botafogo, Rio de Janeiro — chegada ao Brasil": [
  "Family photo selection — Guanabara Bay, Sugarloaf Mountain and Botafogo, Rio de Janeiro. Arrival in Brazil",
  "Foto scelta dalla famiglia — Baia di Guanabara, Pan di Zucchero e Botafogo, Rio de Janeiro. Arrivo in Brasile"
 ],
 "Diário de Bordo": [
  "Travel Diary",
  "Diario di viaggio"
 ],
 "Álbum Vivo": [
  "Living Album",
  "Album vivo"
 ],
 "07 a 09/01": [
  "7–9 Jan",
  "7–9 gen"
 ],
 "26 e 30/12 · 03, 09 e 10/01": [
  "26 and 30 Dec · 3, 9 and 10 Jan",
  "26 e 30 dic · 3, 9 e 10 gen"
 ],
 "4 na Toscana de 26 a 30/12. Em Milão, 13 a partir da chegada do grupo TAP, na noite de 30 para 31/12. Em 03/01, 12 seguem a Roma e Nanda volta ao Brasil. Em 07/01, Lucas se despede e 11 seguem para Nápoles.": [
  "Four in Tuscany from 26 to 30 Dec. All 13 together in Milan once the TAP group arrives overnight on 30–31 Dec. On 03/01, 12 continue to Rome and Nanda flies home to Brazil. On 07/01, Lucas leaves and 11 continue to Naples.",
  "In Toscana in quattro dal 26 al 30 dicembre. A Milano in 13 con l’arrivo del gruppo TAP nella notte tra il 30 e il 31 dicembre. Il 03/01 si prosegue in 12 per Roma e Nanda rientra in Brasile. Il 07/01 Lucas saluta il gruppo e gli altri 11 partono per Napoli."
 ],
 "📍 Lugares que vamos conhecer": [
  "📍 Places we’ll visit",
  "📍 Luoghi da scoprire"
 ],
 "Galeria alinhada ao roteiro diário. Atrações prioritárias do roteiro de Lucas aparecem com suas datas; passeios adicionais são opcionais.": [
  "The photos follow our daily itinerary. The dates highlight Lucas’s suggested priorities. Additional visits are optional.",
  "Le foto seguono l’itinerario giorno per giorno. Le visite prioritarie proposte da Lucas sono indicate con le rispettive date. Le altre sono facoltative."
 ],
 "Florença · 29 e 30/12": [
  "Florence · 29 and 30 Dec",
  "Firenze · 29 e 30/12"
 ],
 "3 museus para 4 pessoas, com 12 ingressos confirmados. Total de € 143,56.": [
  "3 museums for 4 visitors, 12 tickets confirmed. Total €143.56.",
  "3 musei per 4 persone, 12 biglietti confermati. Totale € 143,56."
 ],
 "27 e 29/12": [
  "27 and 29 Dec",
  "27 e 29/12"
 ],
 "Duomo de Florença": [
  "Florence Cathedral",
  "Duomo di Firenze"
 ],
 "Florença · Ponte histórica sobre o rio Arno": [
  "Florence · Historic bridge over the Arno",
  "Firenze · Ponte storico sull’Arno"
 ],
 "Torre Inclinada": [
  "Leaning Tower",
  "Torre pendente"
 ],
 "Pisa · Piazza dei Miracoli · Visita externa": [
  "Pisa · Piazza dei Miracoli · Exterior only",
  "Pisa · Piazza dei Miracoli · Visita esterna"
 ],
 "Lucca · Praça histórica e caminhada pelas muralhas": [
  "Lucca · Historic square and a walk along the city walls",
  "Lucca · Piazza storica e passeggiata sulle mura"
 ],
 "Florença · 16h15": [
  "Florence · 16:15",
  "Firenze · 16:15"
 ],
 "4 ingressos confirmados · € 42,00": [
  "4 tickets confirmed · €42.00",
  "4 biglietti confermati · € 42,00"
 ],
 "Regras de ingresso": [
  "Admission rules",
  "Condizioni di ingresso"
 ],
 "Museu Interativo Leonardo da Vinci": [
  "Leonardo da Vinci Interactive Museum",
  "Museo interattivo Leonardo da Vinci"
 ],
 "Florença · 11h": [
  "Florence · 11:00",
  "Firenze · 11:00"
 ],
 "4 ingressos confirmados · € 37,56": [
  "4 tickets confirmed · €37.56",
  "4 biglietti confermati · € 37,56"
 ],
 "David de Michelangelo": [
  "Michelangelo’s David",
  "David di Michelangelo"
 ],
 "Florença · Galleria dell’Accademia · 13h45": [
  "Florence · Galleria dell’Accademia · 13:45",
  "Firenze · Galleria dell’Accademia · 13:45"
 ],
 "4 ingressos confirmados · € 64,00": [
  "4 tickets confirmed · €64.00",
  "4 biglietti confermati · € 64,00"
 ],
 "Duomo de Milão": [
  "Milan Cathedral",
  "Duomo di Milano"
 ],
 "Milão · Catedral e Piazza del Duomo": [
  "Milan · Cathedral and Piazza del Duomo",
  "Milano · Cattedrale e Piazza del Duomo"
 ],
 "Última Ceia": [
  "The Last Supper",
  "Il Cenacolo"
 ],
 "Milão · 15h previstas · faltam 4 entradas": [
  "Milan · Planned for 15:00 · 4 more tickets needed",
  "Milano · Visita prevista alle 15:00 · Mancano 4 biglietti"
 ],
 "Ver horários no roteiro de Lucas": [
  "See times in Lucas’s itinerary",
  "Orari nell’itinerario di Lucas"
 ],
 "Exterior de Santa Maria delle Grazie": [
  "Exterior of Santa Maria delle Grazie",
  "Esterno di Santa Maria delle Grazie"
 ],
 "Castello Sforzesco, Parco Sempione e Arco della Pace": [
  "Castello Sforzesco, Parco Sempione and Arco della Pace",
  "Castello Sforzesco, Parco Sempione e Arco della Pace"
 ],
 "Castello Sforzesco ao anoitecer": [
  "Castello Sforzesco at dusk",
  "Castello Sforzesco al tramonto"
 ],
 "Brera, Piazza del Carmine e Piazza San Marco": [
  "Brera, Piazza del Carmine and Piazza San Marco",
  "Brera, Piazza del Carmine e Piazza San Marco"
 ],
 "Santa Maria del Carmine, em Brera": [
  "Santa Maria del Carmine in Brera",
  "Santa Maria del Carmine a Brera"
 ],
 "Via Roma e Piazza San Carlo": [
  "Via Roma and Piazza San Carlo",
  "Via Roma e Piazza San Carlo"
 ],
 "Após 10h30; almoço às 12h": [
  "After 10:30, lunch at 12:00",
  "Dopo le 10:30, pranzo alle 12:00"
 ],
 "Piazza San Carlo, Turim": [
  "Piazza San Carlo, Turin",
  "Piazza San Carlo, Torino"
 ],
 "· Domínio público": [
  "· Public domain",
  "· Pubblico dominio"
 ],
 "Visita às 13h · retirar a gratuidade de Miguel": [
  "Visit at 13:00 · Collect Miguel’s free ticket",
  "Visita alle 13:00 · Ritirare il biglietto gratuito di Miguel"
 ],
 "Palazzo Reale, Turim": [
  "Palazzo Reale, Turin",
  "Palazzo Reale, Torino"
 ],
 "Catedral de Turim": [
  "Turin Cathedral",
  "Duomo di Torino"
 ],
 "Fontana di Trevi e Panteão": [
  "Trevi Fountain and Pantheon",
  "Fontana di Trevi e Pantheon"
 ],
 "À noite · Panteão por fora": [
  "Evening · Pantheon exterior",
  "Sera · Pantheon dall’esterno"
 ],
 "Passeio diurno": [
  "Daytime visit",
  "Visita diurna"
 ],
 "Igreja de Santo Inácio de Loyola": [
  "Church of St Ignatius of Loyola",
  "Chiesa di Sant’Ignazio di Loyola"
 ],
 "Igreja de Santo Inácio, Roma": [
  "Church of St Ignatius, Rome",
  "Chiesa di Sant’Ignazio, Roma"
 ],
 "Basílica de São Pedro": [
  "St Peter’s Basilica",
  "Basilica di San Pietro"
 ],
 "Vaticano · Visita ao Vaticano": [
  "Vatican City · Vatican visit",
  "Città del Vaticano · Visita in Vaticano"
 ],
 "Museus Vaticanos, Capela Sistina e Escola de Atenas": [
  "Vatican Museums, Sistine Chapel and The School of Athens",
  "Musei Vaticani, Cappella Sistina e Scuola di Atene"
 ],
 "09h–12h; ingresso a confirmar": [
  "09:00–12:00 · Tickets to be confirmed",
  "09:00–12:00 · Biglietti da confermare"
 ],
 "A Escola de Atenas, de Rafael": [
  "Raphael’s The School of Athens",
  "La Scuola di Atene di Raffaello"
 ],
 "Rafael · foto de Wilfredor": [
  "Raphael · Photo by Wilfredor",
  "Raffaello · Foto di Wilfredor"
 ],
 "Coliseu": [
  "Colosseum",
  "Colosseo"
 ],
 "Roma · 09h15 · 12 ingressos confirmados": [
  "Rome · 09:15 · 12 tickets confirmed",
  "Roma · 09:15 · 12 biglietti confermati"
 ],
 "Via del Corso e Piazza di Spagna": [
  "Via del Corso and Piazza di Spagna",
  "Via del Corso e Piazza di Spagna"
 ],
 "14h e 16h": [
  "14:00 and 16:00",
  "14:00 e 16:00"
 ],
 "Escadaria da Piazza di Spagna": [
  "Spanish Steps",
  "Scalinata di Trinità dei Monti"
 ],
 "Vila ancestral": [
  "Our ancestral village",
  "Il paese dei nostri antenati"
 ],
 "Camerota · Visita às origens da família": [
  "Camerota · Exploring our family roots",
  "Camerota · Alla scoperta delle origini della famiglia"
 ],
 "Camerota, o povoado histórico": [
  "Camerota’s historic village",
  "Il borgo storico di Camerota"
 ],
 "Costa e vilarejos": [
  "Coast and villages",
  "Costa e borghi"
 ],
 "Desvio opcional · Os três carros devem ser devolvidos em Napoli Centrale até 18h": [
  "Optional detour · Return all three cars to Napoli Centrale by 18:00",
  "Deviazione facoltativa · Restituire tutte e tre le auto a Napoli Centrale entro le 18:00"
 ],
 "Positano, na Costa Amalfitana": [
  "Positano on the Amalfi Coast",
  "Positano sulla Costiera Amalfitana"
 ],
 "Centro histórico e sabores de Nápoles": [
  "Naples’ historic centre and local flavours",
  "Centro storico e sapori di Napoli"
 ],
 "Piazza San Gaetano · Pizza a portafoglio e comida de rua; passeio antes do trem para Milão": [
  "Piazza San Gaetano · Pizza a portafoglio and street food before the train to Milan",
  "Piazza San Gaetano · Pizza a portafoglio e cibo di strada prima del treno per Milano"
 ],
 "📅 Calendário completo": [
  "📅 Full calendar",
  "📅 Calendario completo"
 ],
 "Toque numa data ou fotografia para consultar o programa do dia. As fotografias destacam destinos e atrações do roteiro. Ao selecionar uma data, veja a imagem ampliada e o programa completo; algumas imagens são ilustrativas.": [
  "Select a date or photo to see a larger image and the day’s programme. The photos show places on our route. Some are illustrative.",
  "Seleziona una data o una foto per ingrandire l’immagine e leggere il programma della giornata. Le foto mostrano le tappe del viaggio. Alcune sono illustrative."
 ],
 "Anterior": [
  "Previous",
  "Precedente"
 ],
 "Próximo": [
  "Next",
  "Successivo"
 ],
 "Povoado histórico de Camerota ·": [
  "Historic village of Camerota ·",
  "Borgo storico di Camerota ·"
 ],
 "Para o passeio, vale priorizar o centro histórico, pausas em locais planos e tempo para fotografias e conversas. Reservar tempo para ouvir as histórias de Joaquim, com o roteiro de perguntas impresso. Gravar o depoimento em vídeo com sua autorização. O check-in na hospedagem em Marina di Camerota vai até as 18h.": [
  "Allow plenty of time in the old town for photos, conversation and breaks on level ground. Bring the printed questions and set aside time to listen to Joaquim’s stories. Ask his permission before recording him on video. Check-in in Marina di Camerota closes at 18:00.",
  "Diamo la precedenza al centro storico, con soste in piano e tempo per foto e conversazioni. Portiamo le domande stampate e dedichiamo del tempo ai racconti di Joaquim. Registriamo la sua testimonianza in video con il suo consenso. A Marina di Camerota il check-in termina alle 18:00."
 ],
 "🗺️ Roteiro detalhado · Lucas": [
  "🗺️ Lucas’s detailed itinerary",
  "🗺️ Itinerario dettagliato di Lucas"
 ],
 "De": [
  "From",
  "Dal"
 ],
 ", as atrações, os horários detalhados, a sequência de visitas e os passeios do PDF de Lucas são a": [
  ", the attractions, times, order of visits and outings in Lucas’s PDF form the",
  ", le attrazioni, gli orari, l’ordine delle visite e le escursioni del PDF di Lucas costituiscono il"
 ],
 "programação prioritária": [
  "core programme",
  "programma prioritario"
 ],
 "do calendário familiar. Horários de atrações são planejados e dependem de ingressos, abertura e acessibilidade;": [
  "for the family. Visits depend on tickets, opening times and accessibility. The",
  "della famiglia. Gli orari dipendono dai biglietti, dalle aperture e dall’accessibilità. Le"
 ],
 "reservas confirmadas de trens, voos e hotéis prevalecem": [
  "confirmed train, flight and hotel bookings take precedence",
  "prenotazioni confermate di treni, voli e hotel hanno la precedenza"
 ],
 "Mercado opcional": [
  "Optional market visit",
  "Mercato facoltativo"
 ],
 "Preparação para o almoço": [
  "Get ready for lunch",
  "Prepararsi per il pranzo"
 ],
 "Almoço": [
  "Lunch",
  "Pranzo"
 ],
 "Saída para a Última Ceia; chegar 30 minutos antes das 15h": [
  "Leave for The Last Supper. Arrive 30 minutes before the 15:00 visit",
  "Partenza per il Cenacolo. Arrivare 30 minuti prima della visita delle 15:00"
 ],
 "Janela prevista para a Última Ceia. Ainda faltam 4 entradas para as 15h": [
  "Planned visit to The Last Supper. We still need 4 tickets for 15:00",
  "Visita prevista al Cenacolo. Mancano ancora 4 biglietti per le 15:00"
 ],
 "Retorno ao hotel e descanso": [
  "Return to the hotel to rest",
  "Rientro in hotel e riposo"
 ],
 "À noite": [
  "Evening",
  "In serata"
 ],
 "Jantar livre, Galleria Vittorio Emanuele II e opção All’Antico Vinaio": [
  "Dinner at your leisure, Galleria Vittorio Emanuele II and an optional stop at All’Antico Vinaio",
  "Cena libera, Galleria Vittorio Emanuele II ed eventuale sosta all’Antico Vinaio"
 ],
 "Réveillon na região do Duomo": [
  "New Year’s Eve near the Duomo",
  "Capodanno in zona Duomo"
 ],
 "Brera, Piazza del Carmine, Piazza San Marco e aperitivo nos Navigli, como opção para quem preferir passear no feriado.": [
  "Brera, Piazza del Carmine, Piazza San Marco and an aperitivo in Navigli for anyone who feels like going out on New Year’s Day.",
  "Brera, Piazza del Carmine, Piazza San Marco e aperitivo sui Navigli per chi desidera uscire il giorno di Capodanno."
 ],
 "Manhã": [
  "Morning",
  "Mattina"
 ],
 "Descanso e café no hotel": [
  "Rest and breakfast at the hotel",
  "Riposo e colazione in hotel"
 ],
 "Saída para Brera": [
  "Leave for Brera",
  "Partenza per Brera"
 ],
 "Almoço em Brera": [
  "Lunch in Brera",
  "Pranzo a Brera"
 ],
 "Piazza del Carmine, Piazza San Marco, lojas, cafés e região da Pinacoteca": [
  "Piazza del Carmine, Piazza San Marco, shops, cafés and the area around the art gallery",
  "Piazza del Carmine, Piazza San Marco, negozi, caffè e dintorni della Pinacoteca"
 ],
 "Deslocamento até Navigli": [
  "Head to Navigli",
  "Trasferimento ai Navigli"
 ],
 "Via Roma, Piazza San Carlo, Musei Reali/Palazzo Reale (visita prevista às 13h) e Catedral; adaptar aos trens confirmados e ao aniversário do Miguel.": [
  "Via Roma, Piazza San Carlo, Musei Reali/Palazzo Reale (planned for 13:00) and the cathedral. Allow for train times and Miguel’s birthday.",
  "Via Roma, Piazza San Carlo, Musei Reali/Palazzo Reale (visita prevista alle 13:00) e Duomo. Tenere conto degli orari dei treni e del compleanno di Miguel."
 ],
 "Preparação e café (grupo de Lucas)": [
  "Get ready and have breakfast (Lucas’s group)",
  "Preparativi e colazione (gruppo di Lucas)"
 ],
 "Frecciarossa confirmado: Gláucio, Nanda, Malu e Miguel": [
  "Frecciarossa confirmed for Gláucio, Nanda, Malu and Miguel",
  "Frecciarossa confermato per Gláucio, Nanda, Malu e Miguel"
 ],
 "Antes das 09h29": [
  "Before 09:29",
  "Prima delle 09:29"
 ],
 "Encontro na estação antes do embarque no Italo": [
  "Meet at the station before boarding the Italo train",
  "Ritrovo in stazione prima di salire sul treno Italo"
 ],
 "Italo 9904: Joaquim e Hilda descem em Porta Susa às 10h18. Giovanni, Marina, Pedro e Arthur chegam a Porta Nuova às 10h30. Bilhetes de Perla, Gabriel e Lucas a verificar.": [
  "Italo 9904. Joaquim and Hilda get off at Porta Susa at 10:18. Giovanni, Marina, Pedro and Arthur arrive at Porta Nuova at 10:30. Check tickets for Perla, Gabriel and Lucas.",
  "Italo 9904. Joaquim e Hilda scendono a Porta Susa alle 10:18. Giovanni, Marina, Pedro e Arthur arrivano a Porta Nuova alle 10:30. Verificare i biglietti di Perla, Gabriel e Lucas."
 ],
 "Após 10h30": [
  "After 10:30",
  "Dopo le 10:30"
 ],
 "Encontro dos grupos; Via Roma até Piazza San Carlo": [
  "Meet up and walk along Via Roma to Piazza San Carlo",
  "Ritrovo dei gruppi e passeggiata lungo Via Roma fino a Piazza San Carlo"
 ],
 "Musei Reali / Palazzo Reale — chegar com antecedência. Três entradas emitidas no primeiro grupo. Retirar a gratuidade de Miguel e conferir os demais comprovantes": [
  "Musei Reali / Palazzo Reale. Arrive early. Three tickets issued for the first group. Collect Miguel’s free ticket and check the remaining vouchers",
  "Musei Reali / Palazzo Reale. Arrivare in anticipo. Tre biglietti emessi per il primo gruppo. Ritirare il biglietto gratuito di Miguel e controllare gli altri titoli d’ingresso"
 ],
 "Grupo do Italo na estação": [
  "Italo group at the station",
  "Gruppo Italo in stazione"
 ],
 "Frecciarossa confirmado: retorno do grupo de quatro": [
  "Frecciarossa confirmed for the return journey of the group of four",
  "Frecciarossa confermato per il rientro del gruppo di quattro"
 ],
 "Jantar livre; aniversário de Miguel": [
  "Dinner at your leisure and Miguel’s birthday celebration",
  "Cena libera e festeggiamenti per il compleanno di Miguel"
 ],
 "Fontana di Trevi, exterior do Panteão, restaurante Mariuccia, Monumento Vittorio Emanuele II, Igreja de Santo Inácio e Osteria da Fortunata. Restaurantes sem reserva confirmada.": [
  "Trevi Fountain, Pantheon exterior, Mariuccia, the Vittorio Emanuele II Monument, Church of St Ignatius and Osteria da Fortunata. Restaurant bookings unconfirmed.",
  "Fontana di Trevi, esterno del Pantheon, ristorante Mariuccia, Vittoriano, Chiesa di Sant’Ignazio e Osteria da Fortunata. Prenotazioni dei ristoranti da confermare."
 ],
 "Café, malas e preparação do check-out": [
  "Breakfast, packing and preparations for check-out",
  "Colazione, bagagli e preparativi per il check-out"
 ],
 "Passeio e almoço livres; check-out até 12h": [
  "Free time for sightseeing and lunch. Check out by 12:00",
  "Passeggiata e pranzo liberi. Check-out entro le 12:00"
 ],
 "Check-in Gioberti Art Hotel (estimativa)": [
  "Estimated check-in at Gioberti Art Hotel",
  "Check-in previsto al Gioberti Art Hotel"
 ],
 "Fontana di Trevi e exterior do Panteão. Jantar no Mariuccia a confirmar": [
  "Trevi Fountain and Pantheon exterior. Dinner at Mariuccia to be confirmed",
  "Fontana di Trevi e Pantheon dall’esterno. Cena da Mariuccia da confermare"
 ],
 "Vittoriano, terraço panorâmico e possível visita ao interior do Panteão, conforme disponibilidade. Alternativas de passeio ou compras em subgrupos": [
  "Vittoriano, panoramic terrace and a possible visit inside the Pantheon, subject to availability. Smaller groups may go sightseeing or shopping",
  "Vittoriano, terrazza panoramica ed eventuale visita al Pantheon, secondo disponibilità. In alternativa, passeggiate o shopping in piccoli gruppi"
 ],
 "Retorno ao hotel": [
  "Return to the hotel",
  "Rientro in hotel"
 ],
 "Osteria da Fortunata (reserva pendente)": [
  "Osteria da Fortunata (booking pending)",
  "Osteria da Fortunata (prenotazione da confermare)"
 ],
 "Museus Vaticanos, Capela Sistina, Escola de Atenas e Basílica de São Pedro. Confirmar os ingressos para os museus e a acessibilidade do percurso.": [
  "Vatican Museums, Sistine Chapel, The School of Athens and St Peter’s Basilica. Check museum tickets and route accessibility.",
  "Musei Vaticani, Cappella Sistina, Scuola di Atene e Basilica di San Pietro. Verificare i biglietti dei musei e l’accessibilità del percorso."
 ],
 "Acordar, café e preparação": [
  "Wake up, have breakfast and get ready",
  "Sveglia, colazione e preparativi"
 ],
 "Deslocamento para os Museus Vaticanos": [
  "Head to the Vatican Museums",
  "Trasferimento ai Musei Vaticani"
 ],
 "Museus Vaticanos, Capela Sistina e Escola de Atenas · horário pretendido, ainda sem reserva": [
  "Vatican Museums, Sistine Chapel and The School of Athens · Preferred time, not yet booked",
  "Musei Vaticani, Cappella Sistina e Scuola di Atene · Orario desiderato, ancora da prenotare"
 ],
 "Almoço livre": [
  "Lunch at your leisure",
  "Pranzo libero"
 ],
 "Basílica de São Pedro; verificar regras de entrada e filas": [
  "St Peter’s Basilica. Check entry rules and queues",
  "Basilica di San Pietro. Verificare modalità di accesso e code"
 ],
 "Fim da tarde": [
  "Late afternoon",
  "Tardo pomeriggio"
 ],
 "Noite": [
  "Evening",
  "Sera"
 ],
 "Jantar livre": [
  "Dinner at your leisure",
  "Cena libera"
 ],
 "Coliseu, Fórum Romano conforme tempo disponível, Via del Corso e Piazza di Spagna; considerar o feriado da Epifania.": [
  "Colosseum, Roman Forum if time permits, Via del Corso and Piazza di Spagna. Allow for the Epiphany holiday.",
  "Colosseo, Foro Romano se il tempo lo permette, Via del Corso e Piazza di Spagna. Tenere conto della festività dell’Epifania."
 ],
 "Deslocamento até o Coliseu": [
  "Head to the Colosseum",
  "Trasferimento al Colosseo"
 ],
 "Via del Corso: lojas e compras": [
  "Shopping on Via del Corso",
  "Negozi e shopping in Via del Corso"
 ],
 "Fim da tarde / noite": [
  "Late afternoon / evening",
  "Tardo pomeriggio / sera"
 ],
 "Passeio e jantar para comemorar o aniversário de Pedro": [
  "Walk and dinner to celebrate Pedro’s birthday",
  "Passeggiata e cena per festeggiare il compleanno di Pedro"
 ],
 "Volta ao hotel e malas": [
  "Return to the hotel and pack",
  "Rientro in hotel e preparazione dei bagagli"
 ],
 "✈️ Voos da família": [
  "✈️ Family flights",
  "✈️ Voli della famiglia"
 ],
 "Todos os horários são locais. Os horários dos voos GOL e Air France foram conferidos nos bilhetes. Para Nanda e o grupo TAP, usamos as informações da família. Consulte cada reserva para alterações de horário.": [
  "All times are local. GOL and Air France times were checked against the tickets. Details for Nanda and the TAP group come from the family. Check each booking for schedule changes.",
  "Tutti gli orari sono locali. Gli orari GOL e Air France sono stati verificati sui biglietti. Per Nanda e il gruppo TAP le informazioni provengono dalla famiglia. Controllare eventuali variazioni in ogni prenotazione."
 ],
 "chegada a Milão Linate às 13h55 e trem saindo de Milano Centrale às 18h09. Nanda chega a Malpensa (MXP, Terminal 1) às 09h25, horário confirmado pela família; os demais chegam a Linate (LIN) às 13h55.": [
  "arrival at Milan Linate at 13:55 and train from Milano Centrale at 18:09. Nanda arrives at Malpensa (MXP, Terminal 1) at 09:25, as confirmed by the family. The others arrive at Linate (LIN) at 13:55.",
  "arrivo a Milano Linate alle 13:55 e treno da Milano Centrale alle 18:09. Nanda arriva a Malpensa (MXP, Terminal 1) alle 09:25, come confermato dalla famiglia. Gli altri arrivano a Linate (LIN) alle 13:55."
 ],
 "🚄 Trens": [
  "🚄 Trains",
  "🚄 Treni"
 ],
 "Data": [
  "Date",
  "Data"
 ],
 "Trecho": [
  "Route",
  "Tratta"
 ],
 "Horário": [
  "Time",
  "Orario"
 ],
 "Situação": [
  "Status",
  "Stato"
 ],
 "🏨 Hospedagens": [
  "🏨 Accommodation",
  "🏨 Alloggi"
 ],
 "🚗 Sul da Itália": [
  "🚗 Southern Italy",
  "🚗 Sud Italia"
 ],
 "Retirada em Napoli Centrale": [
  "Pick-up at Napoli Centrale",
  "Ritiro a Napoli Centrale"
 ],
 "O trem chega às 09h18. Gláucio, Perla e Giovanni retiram os carros na Ecovia, em Napoli Centrale / Garibaldi. São três reservas distintas de Audi A3 Sportback automático ou similar.": [
  "The train arrives at 09:18. Gláucio, Perla and Giovanni collect the cars from Ecovia at Napoli Centrale / Garibaldi. Three separate bookings for automatic Audi A3 Sportbacks or similar.",
  "Il treno arriva alle 09:18. Gláucio, Perla e Giovanni ritirano le auto da Ecovia a Napoli Centrale / Garibaldi. Tre prenotazioni distinte per Audi A3 Sportback con cambio automatico o simili."
 ],
 "Verificar o espaço dos porta-malas, as franquias, coberturas e exclusões de cada seguro.": [
  "Check boot space, insurance excesses, cover and exclusions for each car.",
  "Verificare la capienza dei bagagliai, le franchigie, le coperture e le esclusioni di ogni polizza."
 ],
 "08/01 · até 18h": [
  "08/01 · by 18:00",
  "08/01 · entro le 18:00"
 ],
 "Três devoluções em Napoli Centrale": [
  "Returning all three cars at Napoli Centrale",
  "Riconsegna delle tre auto a Napoli Centrale"
 ],
 "A Costa Amalfitana é opcional. Sair cedo de Marina di Camerota e planejar a chegada à estação às 17h. Incluir pausas, trânsito e abastecimento no cálculo.": [
  "The Amalfi Coast detour is optional. Leave Marina di Camerota early and aim to reach the station at 17:00. Allow time for breaks, traffic and refuelling.",
  "La deviazione in Costiera Amalfitana è facoltativa. Partire presto da Marina di Camerota per arrivare in stazione alle 17:00. Calcolare soste, traffico e rifornimento."
 ],
 "Se a margem de uma hora estiver em risco, cortar o desvio.": [
  "Skip the detour if it puts the one-hour buffer at risk.",
  "Evitare la deviazione se si rischia di perdere il margine di un’ora."
 ],
 "Gláucio, Perla e Giovanni entregam os três carros até 18h em Napoli Centrale / Garibaldi.": [
  "Gláucio, Perla and Giovanni must return all three cars to Napoli Centrale / Garibaldi by 18:00.",
  "Gláucio, Perla e Giovanni riconsegnano le tre auto a Napoli Centrale / Garibaldi entro le 18:00."
 ],
 "08 e 09/01 · Nápoles": [
  "8 and 9 Jan · Naples",
  "8 e 9 gennaio · Napoli"
 ],
 "Da estação aos hotéis": [
  "From the station to the hotels",
  "Dalla stazione agli hotel"
 ],
 "Avisar os hotéis da chegada. Gláucio, Malu e Miguel precisam chegar ao B&B I 4 Elementi até 19h. Os demais ficam no Napolit’amo Hotel Medina.": [
  "Notify the hotels of arrival times. Gláucio, Malu and Miguel must reach B&B I 4 Elementi by 19:00. The others are staying at Napolit’amo Hotel Medina.",
  "Comunicare l’orario di arrivo agli hotel. Gláucio, Malu e Miguel devono arrivare al B&B I 4 Elementi entro le 19:00. Gli altri alloggiano al Napolit’amo Hotel Medina."
 ],
 "Dia 09/01 sem carro. Combinar onde guardar as malas até a saída do trem para Milão às 17h25.": [
  "No car on 09/01. Arrange luggage storage until the 17:25 train to Milan.",
  "Il 09/01 saremo senza auto. Organizzare il deposito bagagli fino al treno delle 17:25 per Milano."
 ],
 "✅ Painel de pendências": [
  "✅ Open tasks",
  "✅ Cose da fare"
 ],
 "Aqui aparecem apenas as tarefas pendentes ou em andamento. A marcação “Já conferi” é pessoal e fica neste navegador.": [
  "Only outstanding tasks appear here. Your check marks are saved in this browser for your own use.",
  "Qui compaiono solo le attività ancora aperte. Le tue spunte restano personali e vengono salvate in questo browser."
 ],
 "Categoria": [
  "Category",
  "Categoria"
 ],
 "Todas": [
  "All",
  "Tutte"
 ],
 "Hospedagem": [
  "Accommodation",
  "Alloggi"
 ],
 "Transporte": [
  "Transport",
  "Trasporti"
 ],
 "Passeios": [
  "Sightseeing",
  "Visite"
 ],
 "Documentação": [
  "Documents",
  "Documenti"
 ],
 "Status": [
  "Status",
  "Stato"
 ],
 "Todos": [
  "All",
  "Tutti"
 ],
 "Pendente": [
  "Pending",
  "Da fare"
 ],
 "Em andamento": [
  "In progress",
  "In corso"
 ],
 "Atualizar status": [
  "Refresh status",
  "Aggiorna stato"
 ],
 "Carregando status oficial…": [
  "Loading official status…",
  "Caricamento dello stato ufficiale…"
 ],
 "Limpar minhas marcações": [
  "Clear my check marks",
  "Cancella le mie spunte"
 ],
 "As alterações de status oficial são feitas no arquivo": [
  "Official updates are made in the",
  "Lo stato ufficiale viene aggiornato nel file"
 ],
 "do repositório. As marcações pessoais não alteram o roteiro de ninguém.": [
  "file in the repository. Personal check marks do not change anyone’s itinerary.",
  "del repository. Le spunte personali non modificano l’itinerario di nessuno."
 ],
 "✉️ Envie sugestões ou correções": [
  "✉️ Send suggestions or corrections",
  "✉️ Invia suggerimenti o correzioni"
 ],
 "Encontrou alguma informação incorreta ou tem uma sugestão para a viagem? Envie seu feedback para a organização.": [
  "Spotted an error or have a suggestion for the trip? Send a message to the organisers.",
  "Hai notato un errore o hai un suggerimento per il viaggio? Scrivi agli organizzatori."
 ],
 "Seu nome": [
  "Your name",
  "Il tuo nome"
 ],
 "Assunto": [
  "Subject",
  "Oggetto"
 ],
 "Correção do roteiro": [
  "Itinerary correction",
  "Correzione dell’itinerario"
 ],
 "Reserva ou transporte": [
  "Booking or transport",
  "Prenotazione o trasporto"
 ],
 "Sugestão de passeio": [
  "Sightseeing suggestion",
  "Proposta di visita"
 ],
 "Outro feedback": [
  "Other feedback",
  "Altri commenti"
 ],
 "Mensagem": [
  "Message",
  "Messaggio"
 ],
 "✉️ Enviar feedback por e-mail": [
  "✉️ Send feedback by email",
  "✉️ Invia un commento via e-mail"
 ],
 "O botão abre seu aplicativo de e-mail com a mensagem preparada para": [
  "This button opens your email app with a draft addressed to",
  "Il pulsante apre l’app di posta con una bozza indirizzata a"
 ],
 ". Revise e confirme o envio no aplicativo. O site não armazena sua mensagem.": [
  ". Review and send it there. This site does not store your message.",
  ". Controlla e invia il messaggio dall’app. Il sito non lo conserva."
 ],
 "Fechar mapa": [
  "Close map",
  "Chiudi mappa"
 ],
 "Roteiro": [
  "Itinerary",
  "Itinerario"
 ],
 "Cúpula e fachada do Duomo de Florença sob um céu nublado.": [
  "Florence Cathedral’s dome and façade under cloudy skies.",
  "Cupola e facciata del Duomo di Firenze sotto un cielo nuvoloso."
 ],
 "Casas coloridas da Ponte Vecchio sobre o rio Arno.": [
  "Colourful houses on Ponte Vecchio over the Arno.",
  "Case colorate sul Ponte Vecchio sopra l’Arno."
 ],
 "Torre de Pisa à direita da catedral na Piazza dei Miracoli.": [
  "Leaning Tower to the right of Pisa Cathedral in Piazza dei Miracoli.",
  "Torre di Pisa a destra del Duomo in Piazza dei Miracoli."
 ],
 "Piazza dell’Anfiteatro, em Lucca, iluminada ao anoitecer.": [
  "Piazza dell’Anfiteatro in Lucca lit up at dusk.",
  "Piazza dell’Anfiteatro a Lucca illuminata al tramonto."
 ],
 "Pátio da Galleria degli Uffizi com a torre do Palazzo Vecchio ao fundo.": [
  "Uffizi courtyard with the Palazzo Vecchio tower behind it.",
  "Piazzale degli Uffizi con la torre di Palazzo Vecchio sullo sfondo."
 ],
 "Ornitóptero vertical de Leonardo da Vinci exposto no museu interativo de Florença.": [
  "Leonardo da Vinci’s vertical ornithopter at the interactive museum in Florence.",
  "Ornitottero verticale di Leonardo da Vinci al museo interattivo di Firenze."
 ],
 "David de Michelangelo de corpo inteiro na Galleria dell’Accademia.": [
  "Full-length view of Michelangelo’s David at the Accademia.",
  "David di Michelangelo a figura intera alla Galleria dell’Accademia."
 ],
 "Fachada de mármore e pináculos do Duomo de Milão.": [
  "Marble façade and spires of Milan Cathedral.",
  "Facciata in marmo e guglie del Duomo di Milano."
 ],
 "Exterior de Santa Maria delle Grazie, em Milão.": [
  "Exterior of Santa Maria delle Grazie in Milan.",
  "Esterno di Santa Maria delle Grazie a Milano."
 ],
 "Castello Sforzesco e a fonte iluminada ao anoitecer em Milão.": [
  "Castello Sforzesco and its illuminated fountain at dusk in Milan.",
  "Castello Sforzesco e fontana illuminata al tramonto a Milano."
 ],
 "Fachada de tijolos de Santa Maria del Carmine, em Brera.": [
  "Brick façade of Santa Maria del Carmine in Brera.",
  "Facciata in mattoni di Santa Maria del Carmine a Brera."
 ],
 "Canal dos Navigli com barcos e restaurantes nas duas margens.": [
  "Navigli canal with boats and restaurants on both banks.",
  "Canale dei Navigli con barche e ristoranti su entrambe le sponde."
 ],
 "Praça San Carlo, em Turim, com arcadas e igrejas ao fundo.": [
  "Piazza San Carlo in Turin, with arcades and churches in the background.",
  "Piazza San Carlo a Torino, con portici e chiese sullo sfondo."
 ],
 "Fachada do Palazzo Reale de Turim vista da praça.": [
  "Façade of Turin’s Royal Palace seen from the square.",
  "Facciata del Palazzo Reale di Torino vista dalla piazza."
 ],
 "Fachada da Catedral de Turim vista da praça.": [
  "Façade of Turin Cathedral seen from the square.",
  "Facciata del Duomo di Torino vista dalla piazza."
 ],
 "Esculturas da Fontana di Trevi sobre o espelho d’água.": [
  "Trevi Fountain sculptures above the water.",
  "Sculture della Fontana di Trevi sopra lo specchio d’acqua."
 ],
 "Fachada do Vittoriano com colunas e duas quadrigas no alto.": [
  "Vittoriano façade with columns and two quadrigas above.",
  "Facciata del Vittoriano con colonne e due quadrighe in alto."
 ],
 "Fachada da Igreja de Santo Inácio de Loyola, em Roma.": [
  "Façade of the Church of St Ignatius of Loyola in Rome.",
  "Facciata della Chiesa di Sant’Ignazio di Loyola a Roma."
 ],
 "Fachada e cúpula da Basílica de São Pedro vistas de Roma.": [
  "Façade and dome of St Peter’s Basilica seen from Rome.",
  "Facciata e cupola della Basilica di San Pietro viste da Roma."
 ],
 "Arcadas externas do Coliseu sob o céu azul de Roma.": [
  "Outer arches of the Colosseum under Rome’s blue sky.",
  "Arcate esterne del Colosseo sotto il cielo azzurro di Roma."
 ],
 "Escadaria da Piazza di Spagna com a Trinità dei Monti ao fundo.": [
  "Spanish Steps with Trinità dei Monti above.",
  "Scalinata di Piazza di Spagna con Trinità dei Monti sullo sfondo."
 ],
 "Casas de Positano na encosta sobre o mar da Costa Amalfitana.": [
  "Houses in Positano overlooking the Amalfi Coast.",
  "Case di Positano sul pendio affacciato sul mare della Costiera Amalfitana."
 ],
 "Pizza a portafoglio na Piazza San Gaetano, em Nápoles.": [
  "Pizza a portafoglio in Piazza San Gaetano, Naples.",
  "Pizza a portafoglio in Piazza San Gaetano a Napoli."
 ],
 "Filtrar por categoria": [
  "Filter by category",
  "Filtra per categoria"
 ],
 "Filtrar por status": [
  "Filter by status",
  "Filtra per stato"
 ],
 "Como podemos identificar você?": [
  "What should we call you?",
  "Come ti chiami?"
 ],
 "Conte o que devemos revisar ou acrescentar…": [
  "What should we review or add?",
  "Che cosa dovremmo rivedere o aggiungere?"
 ],
 "Mapa ampliado": [
  "Enlarged map",
  "Mappa ingrandita"
 ],
 "Acesso rápido": [
  "Quick links",
  "Accesso rapido"
 ],
 "Florença": [
  "Florence",
  "Firenze"
 ],
 "Milão": [
  "Milan",
  "Milano"
 ],
 "Roma": [
  "Rome",
  "Roma"
 ],
 "Nápoles": [
  "Naples",
  "Napoli"
 ],
 "Gláucio, Malu e Miguel": [
  "Gláucio, Malu and Miguel",
  "Gláucio, Malu e Miguel"
 ],
 "Seis trechos conferidos nos bilhetes de Gláucio, Malu e Miguel.": [
  "Six flight segments checked against the tickets for Gláucio, Malu and Miguel.",
  "Sei tratte verificate sui biglietti di Gláucio, Malu e Miguel."
 ],
 "Grupo de Brasília (saída de Recife)": [
  "Brasília group (departing from Recife)",
  "Gruppo di Brasília (partenza da Recife)"
 ],
 "Air France (operadora)": [
  "Operated by Air France",
  "Operato da Air France"
 ],
 "LATAM · novo horário a verificar por reserva": [
  "LATAM · check the new time on each booking",
  "LATAM · verificare il nuovo orario per ogni prenotazione"
 ],
 "LATAM · Giovanni, Pedro, Arthur, Joaquim e Hilda": [
  "LATAM · Giovanni, Pedro, Arthur, Joaquim and Hilda",
  "LATAM · Giovanni, Pedro, Arthur, Joaquim e Hilda"
 ],
 "Azul · Perla e Gabriel": [
  "Azul · Perla and Gabriel",
  "Azul · Perla e Gabriel"
 ],
 "Já conferi (somente para mim)": [
  "Checked (only on this device)",
  "Verificato (solo su questo dispositivo)"
 ],
 "Nenhuma tarefa encontrada com esses filtros.": [
  "No tasks match these filters.",
  "Nessuna attività corrisponde ai filtri."
 ],
 "Nenhuma pendência em aberto.": [
  "No outstanding tasks.",
  "Nessuna attività in sospeso."
 ],
 "Limpar suas marcações pessoais neste navegador?": [
  "Clear your check marks in this browser?",
  "Cancellare le tue spunte in questo browser?"
 ],
 "dados compartilhados": [
  "shared list",
  "elenco condiviso"
 ],
 "exibindo lista incorporada; status oficial temporariamente indisponível": [
  "saved list shown, live status temporarily unavailable",
  "elenco incorporato, stato ufficiale temporaneamente non disponibile"
 ],
 "Conhecendo as Raízes — A Família Sansevero na Itália": [
  "Exploring Our Roots — The Sansevero Family in Italy",
  "Alla scoperta delle radici — La famiglia Sansevero in Italia"
 ],
 "Camerota no alto do penhasco": [
  "Camerota on the clifftop",
  "Camerota sulla rupe"
 ]
};
const templates={
"# · Estar em Firenze S. M. Novella. Conferir o painel de partidas.|#–# · Firenze S. M. Novella → Pisa Centrale.|# · Caminhada até a Piazza dei Miracoli. Prever cerca de # min, com margem para a saída da estação.|#–# · Piazza dei Miracoli. Tentar reservar a Torre de Pisa entre # e # (cerca de €# por pessoa). Chegar # min antes do horário comprado. A subida e a descida levam cerca de # min. Catedral incluída no bilhete da torre. Batistério por fora e fotos.|# · Caminhar até a estação Pisa San Rossore. Atenção à mudança de estação.|#–# · Pisa San Rossore → Lucca. Alternativa #–#. Se usarem esse trem, avisem o restaurante e revejam a subida à Guinigi.|#–# · Almoço em Lucca. Provar os tordelli lucchesi. Para subir à Guinigi no horário, pedir a conta cedo e sair com tempo para caminhar.|Trattoria da Leo · Via Tegrimi, # · até #|Trattoria da Giulio · Via delle Conce, # · até #|#–# · Torre Guinigi · Via Sant’Andrea · # degraus. Reservar a subida.|#–# · Santa Maria della Rosa · Via della Rosa, #.|#–# · Via del Fosso · seguir o canal de sul a norte.|#–# · Piazza San Francesco · igreja por fora.|#–# · Via del Fosso · parada na casa da família.|#–# · Bicicleta nas muralhas ao pôr do sol, por volta das #. Confirmar luzes e devolução antes de sair.|Cicli Bizzarri · Piazza Santa Maria, #|Poli · Piazza Santa Maria, #|#–# · Piazza dell’Anfiteatro.|#–# · Via Fillungo · Mi Casa, nº # (cozinha e vidros italianos), Zazzi, nº # (echarpes de produção própria, até #), e Cose Di..., nº # (enfeites, louças e bijuterias).|#–# · Café e buccellato na Taddeucci · Piazza San Michele, #.|#–# · La Boutique dei Golosi · Via San Paolino, #. Azeites, balsâmicos, vinhos e limoncello. Fecha às #.|# · Caminhar até a estação de Lucca (# a # min).|#–# · Lucca → Firenze S. M. Novella. Alternativa #–#. Para voltar cedo, #–#, saindo da Via Fillungo até #, sem as paradas seguintes.":["# · Be at Firenze S. M. Novella and check the departure board.|#–# · Firenze S. M. Novella → Pisa Centrale.|# · Walk to Piazza dei Miracoli. Allow about # min plus time to leave the station.|#–# · Piazza dei Miracoli. Aim to book the Leaning Tower between # and # (about €# per person). Arrive # min before the booked time. Allow about # min for the climb and descent. The tower ticket includes the cathedral. See the Baptistery from outside and take photos.|# · Walk to Pisa San Rossore station. Do not return to Pisa Centrale.|#–# · Pisa San Rossore → Lucca. Backup train #–#. If you take it, call the restaurant and reconsider the Guinigi climb.|#–# · Lunch in Lucca. Try the tordelli lucchesi. Ask for the bill early to allow time to walk to Torre Guinigi.|Trattoria da Leo · Via Tegrimi, # · until #|Trattoria da Giulio · Via delle Conce, # · until #|#–# · Torre Guinigi · Via Sant’Andrea · # steps. Book the climb.|#–# · Santa Maria della Rosa · Via della Rosa, #.|#–# · Via del Fosso · follow the canal from south to north.|#–# · Piazza San Francesco · church exterior.|#–# · Via del Fosso · stop at the family home.|#–# · Cycle along the walls at sunset, around #. Check the lights and return time before leaving.|Cicli Bizzarri · Piazza Santa Maria, #|Poli · Piazza Santa Maria, #|#–# · Piazza dell’Anfiteatro.|#–# · Via Fillungo · Mi Casa, no. # (kitchenware and Italian glass), Zazzi, no. # (their own scarves, until #), and Cose Di..., no. # (decor, crockery and costume jewellery).|#–# · Coffee and buccellato at Taddeucci · Piazza San Michele, #.|#–# · La Boutique dei Golosi · Via San Paolino, #. Olive oils, balsamic vinegars, wines and limoncello. Closes at #.|# · Walk to Lucca station (# to # min).|#–# · Lucca → Firenze S. M. Novella. Backup train #–#. For the early train, #–#, leave Via Fillungo by # and skip the remaining stops.","# · Arrivo a Firenze S. M. Novella. Controllare il tabellone delle partenze.|#–# · Firenze S. M. Novella → Pisa Centrale.|# · A piedi fino a Piazza dei Miracoli. Calcolare circa # min più il tempo per uscire dalla stazione.|#–# · Piazza dei Miracoli. Cercare un ingresso alla Torre tra le # e le # (circa €# a persona). Presentarsi # min prima del turno. Calcolare circa # min per la salita e la discesa. Il biglietto include la Cattedrale. Battistero dall’esterno e foto.|# · A piedi fino alla stazione di Pisa San Rossore. Non tornare a Pisa Centrale.|#–# · Pisa San Rossore → Lucca. Alternativa #–#. In questo caso avvisate il ristorante e rivalutate la salita alla Guinigi.|#–# · Pranzo a Lucca. Assaggiate i tordelli lucchesi. Chiedete il conto in anticipo per avere il tempo di raggiungere la Torre Guinigi.|Trattoria da Leo · Via Tegrimi, # · fino alle #|Trattoria da Giulio · Via delle Conce, # · fino alle #|#–# · Torre Guinigi · Via Sant’Andrea · # gradini. Prenotare la salita.|#–# · Santa Maria della Rosa · Via della Rosa, #.|#–# · Via del Fosso · seguire il canale da sud a nord.|#–# · Piazza San Francesco · chiesa dall’esterno.|#–# · Via del Fosso · sosta alla casa di famiglia.|#–# · Giro in bici sulle mura al tramonto, verso le #. Controllare le luci e l’orario di riconsegna prima di partire.|Cicli Bizzarri · Piazza Santa Maria, #|Poli · Piazza Santa Maria, #|#–# · Piazza dell’Anfiteatro.|#–# · Via Fillungo · Mi Casa, n. # (articoli da cucina e vetri italiani), Zazzi, n. # (sciarpe di produzione propria, fino alle #) e Cose Di..., n. # (decorazioni, stoviglie e bigiotteria).|#–# · Caffè e buccellato da Taddeucci · Piazza San Michele, #.|#–# · La Boutique dei Golosi · Via San Paolino, #. Oli, aceti balsamici, vini e limoncello. Chiude alle #.|# · A piedi fino alla stazione di Lucca (da # a # min).|#–# · Lucca → Firenze S. M. Novella. Alternativa #–#. Per anticipare il rientro, #–#, lasciare Via Fillungo entro le # e saltare le ultime tappe."],

 "faz # em #": ["turns # on #","compie # anni il #"],
 "# de dezembro de # — # de janeiro de #": [
  "# December # — # January #",
  "# dicembre # — # gennaio #"
 ],
 "# dias · encontro de # familiares": [
  "# days · # family members reunited",
  "# giorni · # familiari riuniti"
 ],
 "Sanseveros na Itália · #": [
  "Sansevero family in Italy · #",
  "La famiglia Sansevero in Italia · #"
 ],
 "Em dezembro de #, treze integrantes da família embarcam para a Itália. Joaquim e Hilda estarão acompanhados de filhos, netos e outros familiares, em uma viagem que reúne diferentes gerações, idades, expectativas e maneiras de descobrir o mundo.": [
  "In December #, thirteen members of the family will set off for Italy. Joaquim and Hilda will be accompanied by their children, grandchildren and other relatives, on a journey that brings together different generations, ages, expectations and ways of discovering the world.",
  "Nel dicembre #, tredici membri della famiglia partiranno per l'Italia. Joaquim e Hilda saranno accompagnati da figli, nipoti e altri familiari, in un viaggio che riunisce generazioni, età, aspettative e modi diversi di scoprire il mondo."
 ],
 "# · Milão ↔ Turim": [
  "# · Milan ↔ Turin",
  "# · Milano ↔ Torino"
 ],
 "Grupo de #": [
  "Group arriving on #",
  "Gruppo del #"
 ],
 "Primeiro grupo · # pessoas": [
  "First group · # people",
  "Primo gruppo · # persone"
 ],
 "Gláucio, Nanda, Malu e Miguel viajam desde #.": [
  "Gláucio, Nanda, Malu and Miguel travel from #.",
  "Gláucio, Nanda, Malu e Miguel viaggiano dal #."
 ],
 "Turim · # anos de Miguel": [
  "Turin · Miguel’s #th birthday",
  "Torino · Miguel compie # anni"
 ],
 "# · Voos de volta": [
  "# · Return flights",
  "# · Voli di ritorno"
 ],
 "Na Itália de # a # ·": [
  "In Italy from # to # ·",
  "In Italia dal # al # ·"
 ],
 "Milão → Florença → Milão → Roma → Nápoles → Milão. O grupo pernoita em Marina di Camerota em # e em Nápoles em #. A viagem completa vai de # a #. Nanda volta em #.": [
  "Milan → Florence → Milan → Rome → Naples → Milan. Overnight stays in Marina di Camerota on # and Naples on #. The full trip runs from # to #. Nanda returns on #.",
  "Milano → Firenze → Milano → Roma → Napoli → Milano. Pernottamenti a Marina di Camerota il # e a Napoli il #. Il viaggio va dal # all’#. Nanda rientra il #."
 ],
 "Nossa família reunida na Itália: # participantes. Quatro pessoas começam o roteiro na Toscana. As outras nove se juntam a elas em Milão.": [
  "Our family in Italy. Four of the # travellers start in Tuscany. The other nine join them in Milan.",
  "La famiglia si ritrova in Italia. Quattro dei # partecipanti iniziano il viaggio in Toscana. Gli altri nove li raggiungono a Milano."
 ],
 "Segundo grupo · # pessoas": [
  "Second group · # people",
  "Secondo gruppo · # persone"
 ],
 "# · Miguel completa # anos, com comemoração em Milão após Turim. # · Pedro completa # anos em Roma.": [
  "# · Miguel turns #. We’ll celebrate in Milan after Turin. # · Pedro turns # in Rome.",
  "# · Miguel compie # anni. Festeggeremo a Milano al ritorno da Torino. # · Pedro compie # anni a Roma."
 ],
 "Exterior em # · Visita gratuita à Catedral de Santa Maria del Fiore em #, sem ingresso.": [
  "Exterior on # · Free visit to Santa Maria del Fiore Cathedral on #, no ticket required.",
  "Esterno il # · Visita gratuita alla Cattedrale di Santa Maria del Fiore il #, senza biglietto."
 ],
 "# a #": [
  "# to #",
  "# al #"
 ],
 "sobre os horários de transporte estimados no PDF. Em #, mantém-se o deslocamento confirmado via Nápoles para Camerota.": [
  "over estimated travel times in the PDF. On # we travel to Camerota via Naples as confirmed.",
  "sugli orari di viaggio stimati nel PDF. Il # resta confermato il viaggio a Camerota via Napoli."
 ],
 "🏛️ Milão · #": [
  "🏛️ Milan · #",
  "🏛️ Milano · #"
 ],
 "(faltam # entradas), Castello Sforzesco, Parco Sempione, Arco della Pace e Réveillon na região do Duomo.": [
  "(# more tickets needed), Castello Sforzesco, Parco Sempione, Arco della Pace and New Year’s Eve near the Duomo.",
  "(mancano # biglietti), Castello Sforzesco, Parco Sempione, Arco della Pace e Capodanno in zona Duomo."
 ],
 "🍹 Milão · #": [
  "🍹 Milan · #",
  "🍹 Milano · #"
 ],
 "👑 Turim · #": [
  "👑 Turin · #",
  "👑 Torino · #"
 ],
 "Italo #: seis bilhetes confirmados, com embarque em Torino Porta Nuova.": [
  "Italo #. Six tickets confirmed from Torino Porta Nuova.",
  "Italo #. Sei biglietti confermati con partenza da Torino Porta Nuova."
 ],
 "🍕 Roma · #": [
  "🍕 Rome · #",
  "🍕 Roma · #"
 ],
 "# · manhã": [
  "# · morning",
  "# · mattina"
 ],
 "Frecciarossa #, Milão → Roma. # bilhetes conferidos. Nanda segue para Malpensa pela manhã": [
  "Frecciarossa #, Milan → Rome. All # tickets checked. Nanda heads to Malpensa in the morning",
  "Frecciarossa #, Milano → Roma. Verificati # biglietti. Nanda parte per Malpensa in mattinata"
 ],
 "# · noite": [
  "# · evening",
  "# · sera"
 ],
 "# · livre": [
  "# · flexible",
  "# · orario libero"
 ],
 "# · jantar": [
  "# · dinner",
  "# · cena"
 ],
 "🎨 Vaticano · #": [
  "🎨 Vatican City · #",
  "🎨 Vaticano · #"
 ],
 "🏟️ Roma · #": [
  "🏟️ Rome · #",
  "🏟️ Roma · #"
 ],
 "Entrada confirmada no Coliseu (# ingressos); Fórum Romano e Palatino conforme ritmo do grupo": [
  "Confirmed Colosseum entry (# tickets). Roman Forum and Palatine Hill at the group’s pace",
  "Ingresso confermato al Colosseo (# biglietti). Foro Romano e Palatino secondo il ritmo del gruppo"
 ],
 "Fonte principal das atrações: “Roteiro de Viagem: Milão + Turim + Roma”, preparado por Lucas, versão recebida em #, páginas #. Os horários são estimativas, salvo quando há confirmação expressa. Os comprovantes e as atualizações da família prevalecem sobre a proposta de Lucas.": [
  "Main source for sightseeing plans — Lucas’s “Roteiro de Viagem: Milão + Turim + Roma”, received on #, pages #. Times are estimates unless expressly confirmed. Booking documents and family updates take precedence over Lucas’s proposals.",
  "Fonte principale per le visite — “Roteiro de Viagem: Milão + Turim + Roma” di Lucas, versione ricevuta il #, pagine #. Gli orari sono indicativi salvo conferma esplicita. Fanno fede i documenti di prenotazione e gli aggiornamenti della famiglia."
 ],
 "Conexão de #:": [
  "Connection on #:",
  "Coincidenza del #:"
 ],
 "Atualização de # · # viajantes · # reservas confirmadas · # PIDs recebidas": [
  "Updated # · # travellers · # bookings confirmed · # international driving permits received",
  "Aggiornamento del # · # viaggiatori · # prenotazioni confermate · # patenti internazionali ricevute"
 ],
 "Itália em Família · #": [
  "Italy with the family · #",
  "In Italia con la famiglia · #"
 ],
 "Versão # · horários sujeitos a alterações · sem localizadores ou números de bilhete": [
  "Version # · Times may change · Booking references and ticket numbers omitted",
  "Versione # · Orari soggetti a variazioni · Codici di prenotazione e numeri dei biglietti omessi"
 ],
 "Gláucio, Malu e Miguel: G# #, GRU # → Fortaleza #; G# #, Fortaleza # → Paris # (#).|Nanda: LA#, GRU # → Milão Malpensa; chegada confirmada em # às #, Terminal #.|Revisão final: conferir passaportes, documentação de viagem de Miguel já resolvida, certificados Visa/AIG emitidos (validação documental em andamento), check-in dos voos, transporte e cópias offline.": [
  "Gláucio, Malu and Miguel: G# #, GRU # → Fortaleza #, G# #, Fortaleza # → Paris # (#).|Nanda: LA#, GRU # → Milan Malpensa, confirmed arrival on # at #, Terminal #.|Final checks — passports, Miguel’s travel documents (sorted), Visa/AIG certificates (issued, documents under review), flight check-in, transport and offline copies.",
  "Gláucio, Malu e Miguel: G# #, GRU # → Fortaleza #, G# #, Fortaleza # → Parigi # (#).|Nanda: LA#, GRU # → Milano Malpensa, arrivo confermato il # alle #, Terminal #.|Ultimi controlli — passaporti, documenti di viaggio di Miguel (in regola), certificati Visa/AIG (emessi, verifica documentale in corso), check-in dei voli, trasporti e copie offline."
 ],
 "Gláucio, Malu e Miguel: G# #, Paris CDG # → Milão Linate #.|Nanda chega a Milão Malpensa (MXP), Terminal #, às # no LA#; Gláucio, Malu e Miguel chegam a Linate (LIN) às #. Confirmar encontro e deslocamento até Milano Centrale.|Trem Milano Centrale # → Firenze SMN #.|# · Chegada prevista à Residenza San Lorenzo Firenze. Hospedagem reconfirmada em #; check-in online confirmado.|# · Jantar perto da hospedagem e descanso.|Separar €# em espécie para a taxa municipal. Consultar em privado as instruções da hospedagem.": [
  "Gláucio, Malu and Miguel: G# #, Paris CDG # → Milan Linate #.|Nanda arrives at Milan Malpensa (MXP), Terminal #, at # on LA#. Gláucio, Malu and Miguel arrive at Linate (LIN) at #. Confirm where to meet and how to reach Milano Centrale.|Train from Milano Centrale # → Firenze SMN #.|# · Expected arrival at Residenza San Lorenzo Firenze. Stay reconfirmed on # and online check-in confirmed.|# · Dinner near the accommodation and rest.|Set aside €# in cash for the city tax. Consult the private arrival instructions.",
  "Gláucio, Malu e Miguel: G# #, Parigi CDG # → Milano Linate #.|Nanda arriva a Milano Malpensa (MXP), Terminal #, alle # con il volo LA#. Gláucio, Malu e Miguel arrivano a Linate (LIN) alle #. Confermare il punto di ritrovo e il trasferimento a Milano Centrale.|Treno Milano Centrale # → Firenze SMN #.|# · Arrivo previsto alla Residenza San Lorenzo Firenze. Soggiorno riconfermato il # e check-in online confermato.|# · Cena nei dintorni e riposo.|Tenere da parte €# in contanti per la tassa di soggiorno. Consultare in privato le istruzioni per l’accesso."
 ],
 "# · Café da manhã.|# · Piazza del Duomo, Batistério e Campanário por fora. A catedral fecha para visitas aos domingos.|# · Piazza della Repubblica.|# · Piazza della Signoria, Palazzo Vecchio por fora e Loggia dei Lanzi.|# · Almoço.|# · Ponte Vecchio e caminhada às margens do Arno.|# · Oltrarno e exterior do Palazzo Pitti, se houver tempo.|# · Piazzale Michelangelo, vista panorâmica e pôr do sol. Acesso gratuito; táxi opcional para evitar a subida.|# · Café, gelato e iluminação natalina.|# · Jantar.": [
  "# · Breakfast.|# · Piazza del Duomo, Baptistery and bell tower from outside. The cathedral is closed to visitors on Sundays.|# · Piazza della Repubblica.|# · Piazza della Signoria, exterior of Palazzo Vecchio and Loggia dei Lanzi.|# · Lunch.|# · Ponte Vecchio and a walk along the Arno.|# · Oltrarno and exterior of Palazzo Pitti, if time permits.|# · Piazzale Michelangelo, panoramic views and sunset. Free access; taxi optional to avoid the uphill walk.|# · Coffee, gelato and Christmas lights.|# · Dinner.",
  "# · Colazione.|# · Piazza del Duomo, Battistero e Campanile dall’esterno. La domenica la cattedrale è chiusa alle visite.|# · Piazza della Repubblica.|# · Piazza della Signoria, Palazzo Vecchio dall’esterno e Loggia dei Lanzi.|# · Pranzo.|# · Ponte Vecchio e passeggiata lungo l’Arno.|# · Oltrarno ed esterno di Palazzo Pitti, se c’è tempo.|# · Piazzale Michelangelo, panorama e tramonto. Accesso gratuito; taxi facoltativo per evitare la salita.|# · Caffè, gelato e luminarie natalizie.|# · Cena."
 ],
 "# · Café da manhã. Às #, chegada à estação. Horários previstos dos trens regionais. Conferir a emissão dos três trechos.|#–# · Firenze SMN → Pisa Centrale, regional #.|# · Caminhada pelo centro e travessia do Arno.|# · Piazza dei Miracoli, Torre de Pisa e Batistério por fora.|# · Visita à Catedral de Pisa, se houver bilhetes gratuitos disponíveis na bilheteria da praça.|# · Caminhada até Pisa San Rossore.|#–# · Pisa San Rossore → Lucca, regional #.|# · Almoço em Lucca.|# · Piazza Napoleone e San Michele in Foro. Seguir pela Via Fillungo e passar pela Torre Guinigi.|# · Piazza dell’Anfiteatro. Às #, caminhada pelas muralhas.|# · Volta à estação.|#–# · Lucca → Firenze SMN, regional #. Alternativa às #, com chegada às #.|# · Jantar em Florença.": [
  "# · Breakfast. Reach the station at #. Regional train times are provisional. Check tickets for all three legs.|#–# · Firenze SMN → Pisa Centrale, regional train #.|# · Walk through the centre and cross the Arno.|# · Piazza dei Miracoli, Leaning Tower and Baptistery from outside.|# · Visit Pisa Cathedral if free tickets are available at the ticket office in the square.|# · Walk to Pisa San Rossore.|#–# · Pisa San Rossore → Lucca, regional train #.|# · Lunch in Lucca.|# · Piazza Napoleone and San Michele in Foro. Follow Via Fillungo past Torre Guinigi.|# · Piazza dell’Anfiteatro. Walk along the city walls at #.|# · Return to the station.|#–# · Lucca → Firenze SMN, regional train #. Alternative departure at #, arriving at #.|# · Dinner in Florence.",
  "# · Colazione. Arrivo in stazione alle #. Orari indicativi dei regionali. Verificare l’emissione dei biglietti per tutte e tre le tratte.|#–# · Firenze SMN → Pisa Centrale, regionale #.|# · Passeggiata in centro e attraversamento dell’Arno.|# · Piazza dei Miracoli, Torre di Pisa e Battistero dall’esterno.|# · Visita al Duomo di Pisa se ci sono biglietti gratuiti alla biglietteria della piazza.|# · A piedi fino a Pisa San Rossore.|#–# · Pisa San Rossore → Lucca, regionale #.|# · Pranzo a Lucca.|# · Piazza Napoleone e San Michele in Foro. Proseguire per Via Fillungo passando dalla Torre Guinigi.|# · Piazza dell’Anfiteatro. Alle # passeggiata sulle mura.|# · Rientro in stazione.|#–# · Lucca → Firenze SMN, regionale #. In alternativa partenza alle # e arrivo alle #.|# · Cena a Firenze."
 ],
 "# · Fila para a visita gratuita ao Duomo, com abertura às #.|#–# · Visita interna às Capelas dos Médici (Sacristia Nova de Michelangelo e Capela dos Príncipes). Ingressos a adquirir.|# · Mercado de couro e Mercado Central. Almoço às #.|#–# · Opcional: visita à Basílica de Santa Croce (túmulos de Michelangelo e Galileu). Ingresso a adquirir se optarem pela visita; alternativa: passeio pelo centro e compras.|# · Caminhada até a galeria para chegar às #.|#–# · Galleria degli Uffizi. # ingressos confirmados. Salvar o PDF com as quatro entradas e levar os documentos para comprovar as tarifas reduzida e gratuita.|# · Jantar.|Grupo de Brasília: LA# Brasília # → Recife # de # (alteração comunicada, a verificar por reserva).": [
  "# · Queue for free admission to the Duomo, which opens at #.|#–# · Visit inside the Medici Chapels (Michelangelo’s New Sacristy and Chapel of the Princes). Tickets still to be purchased.|# · Leather market and Mercato Centrale. Lunch at #.|#–# · Optional: visit to the Basilica of Santa Croce (tombs of Michelangelo and Galileo). Buy a ticket if you choose to visit; alternatively, walk and shop in the centre.|# · Walk to the gallery to arrive by #.|#–# · Uffizi Gallery. # tickets confirmed. Save the PDF with all four tickets and bring proof of eligibility for reduced and free admission.|# · Dinner.|Brasília group: LA# Brasília # → Recife # on #. Check the notified change on each booking.",
  "# · In fila per l’ingresso gratuito al Duomo, apertura alle #.|#–# · Visita interna delle Cappelle Medicee (Sagrestia Nuova di Michelangelo e Cappella dei Principi). Biglietti da acquistare.|# · Mercato della pelle e Mercato Centrale. Pranzo alle #.|#–# · Facoltativo: visita alla Basilica di Santa Croce (tombe di Michelangelo e Galileo). Biglietto da acquistare se si decide di visitarla; in alternativa, passeggiata in centro e shopping.|# · A piedi verso la galleria per arrivare alle #.|#–# · Galleria degli Uffizi. # biglietti confermati. Salvare il PDF con i quattro ingressi e portare i documenti per le riduzioni e le gratuità.|# · Cena.|Gruppo di Brasília: LA# Brasília # → Recife # del #. Verificare la variazione comunicata su ogni prenotazione."
 ],
 "# · Café da manhã; às #, organizar as malas.|# · Check-out antecipado sugerido. A hospedagem não guarda malas após a saída.|# · Chegar ao KiPoint da estação Firenze SMN, junto à plataforma # (depósito a confirmar).|# · Sair da estação a pé; chegada prevista ao Museu Leonardo às #, com margem para a entrada das #.|#–# · Museu Interativo Leonardo da Vinci, Via dei Servi #/R. # ingressos confirmados. Salvar os quatro bilhetes individuais e levar a carteira de estudante válida.|# · Almoço perto da Accademia.|# · Chegada à galeria.|#–# · Galleria dell’Accademia e David de Michelangelo. # ingressos confirmados. Levar documento italiano para a tarifa reduzida e comprovante de idade para o menor.|# · Piazza della Santissima Annunziata e tempo livre.|# · Jantar antecipado.|# · Retirada das malas na estação.|Trem Firenze SMN # → Milano Centrale #.|Grupo de Brasília tem chegada prevista a Recife às # no LA#, se confirmada a alteração; conexão programada de # até o TP#. TP# Recife # → Lisboa #; TP# Lisboa # → Milão Malpensa #.|Just Hotel Milano; chegada tardia do grupo TAP.|Sugestão de Lucas: após a chegada do grupo TAP a Malpensa, retirar bagagens e seguir em transfer ou ônibus para o Just Hotel Milano; priorizar descanso. Confirmar o traslado e avisar o hotel da chegada após a meia-noite. O planejamento considera # para o TP#, sujeito à conferência dos bilhetes TAP.": [
  "# · Breakfast. Pack at #.|# · Early check-out suggested. No luggage storage after check-out.|# · Reach KiPoint by platform # at Firenze SMN (storage to be confirmed).|# · Walk from the station. Expected arrival at the Leonardo museum at #, ahead of the # entry.|#–# · Leonardo da Vinci Interactive Museum, Via dei Servi #/R. # tickets confirmed. Save all four individual tickets and bring a valid student card.|# · Lunch near the Accademia.|# · Arrive at the gallery.|#–# · Accademia Gallery and Michelangelo’s David. # tickets confirmed. Bring Italian ID for the reduced rate and proof of age for the minor.|# · Piazza della Santissima Annunziata and free time.|# · Early dinner.|# · Collect luggage at the station.|Train Firenze SMN # → Milano Centrale #.|Brasília group due in Recife at # on LA# if the change is confirmed. Planned connection of # before TP#. TP# Recife # → Lisbon #, TP# Lisbon # → Milan Malpensa #.|Just Hotel Milano. Late arrival for the TAP group.|Lucas suggests collecting luggage at Malpensa and taking a transfer or bus to Just Hotel Milano to rest. Confirm the transfer and notify the hotel of arrival after midnight. The plan assumes # for TP#, subject to ticket checks.",
  "# · Colazione. Preparare i bagagli alle #.|# · Consigliato il check-out anticipato. La struttura non custodisce i bagagli dopo la partenza.|# · Arrivo al KiPoint di Firenze SMN presso il binario # (deposito da confermare).|# · Partenza a piedi dalla stazione. Arrivo previsto al Museo Leonardo alle #, in anticipo sull’ingresso delle #.|#–# · Museo interattivo Leonardo da Vinci, Via dei Servi #/R. # ingressi confermati. Salvare i quattro biglietti individuali e portare il tesserino studentesco valido.|# · Pranzo vicino all’Accademia.|# · Arrivo alla galleria.|#–# · Galleria dell’Accademia e David di Michelangelo. # biglietti confermati. Portare un documento italiano per la riduzione e un documento che attesti l’età del minore.|# · Piazza della Santissima Annunziata e tempo libero.|# · Cena anticipata.|# · Ritiro dei bagagli in stazione.|Treno Firenze SMN # → Milano Centrale #.|Gruppo di Brasília in arrivo a Recife alle # con LA# se la variazione sarà confermata. Scalo previsto di # prima del TP#. TP# Recife # → Lisbona #, TP# Lisbona # → Milano Malpensa #.|Just Hotel Milano. Arrivo tardivo del gruppo TAP.|Lucas suggerisce di ritirare i bagagli a Malpensa e raggiungere il Just Hotel Milano con un transfer o in autobus per riposare. Confermare il transfer e avvisare l’hotel dell’arrivo dopo mezzanotte. L’arrivo previsto è alle # per il TP#, da verificare sui biglietti."
 ],
 "PRIORIDADE DO ROTEIRO DE LUCAS: almoço por volta de #; saída às # para a Última Ceia de Leonardo da Vinci, horário desejado das # (chegar às # com ingresso). A família ainda busca # entradas. O atendimento de grupos informou lotação em dezembro; a tentativa recente para # segue sem confirmação.|#–#: Castello Sforzesco, Parco Sempione e Arco della Pace.|Retorno ao hotel para descanso; à noite Galleria Vittorio Emanuele II, opção de lanche no All’Antico Vinaio e Réveillon na região do Duomo por volta de #–#.|Adaptar deslocamentos e pausas a Hilda e Joaquim; confirmar funcionamento e acesso no feriado.": [
  "Lucas’s priorities — lunch around #. Leave at # for Leonardo da Vinci’s Last Supper, aiming for # (arrive at # with tickets). We still need # tickets. Group bookings reported December fully booked. The recent request for # remains unconfirmed.|#–# · Castello Sforzesco, Parco Sempione and Arco della Pace.|Rest at the hotel. In the evening, Galleria Vittorio Emanuele II, an optional bite at All’Antico Vinaio and New Year’s Eve near the Duomo around #–#.|Plan transport and breaks around Hilda and Joaquim. Check holiday opening and access.",
  "Priorità di Lucas — pranzo verso le #. Partenza alle # per il Cenacolo di Leonardo da Vinci, visita desiderata alle # (arrivo alle # con biglietto). Mancano ancora # biglietti. L’ufficio gruppi ha comunicato il tutto esaurito per dicembre. Il recente tentativo per le # è ancora senza conferma.|#–# · Castello Sforzesco, Parco Sempione e Arco della Pace.|Riposo in hotel. In serata Galleria Vittorio Emanuele II, eventuale spuntino all’Antico Vinaio e Capodanno in zona Duomo verso le #–#.|Adattare spostamenti e soste alle esigenze di Hilda e Joaquim. Verificare aperture e accessi festivi."
 ],
 "PRIORIDADE DO ROTEIRO DE LUCAS: manhã livre após o Réveillon; saída por volta de # para Brera e almoço às #.|#–#: ruas e cafés de Brera, Piazza del Carmine, Piazza San Marco e arredores da Pinacoteca de Brera.|#–#: aperitivo nos Navigli; retorno ao hotel e descanso para Turim no dia seguinte.|Confirmar funcionamento de estabelecimentos no feriado; permitir pausas e opções de retorno antecipado.": [
  "Lucas’s priorities — free morning after New Year’s Eve. Leave around # for Brera and have lunch at #.|#–# · Brera’s streets and cafés, Piazza del Carmine, Piazza San Marco and the area around the Pinacoteca di Brera.|#–# · Aperitivo in Navigli. Return to the hotel to rest before Turin tomorrow.|Check holiday opening hours. Allow breaks and the option to return early.",
  "Priorità di Lucas — mattina libera dopo i festeggiamenti. Partenza verso le # per Brera e pranzo alle #.|#–# · Vie e caffè di Brera, Piazza del Carmine, Piazza San Marco e dintorni della Pinacoteca di Brera.|#–# · Aperitivo sui Navigli. Rientro in hotel e riposo in vista di Torino il giorno dopo.|Controllare le aperture festive. Prevedere soste e possibilità di rientro anticipato."
 ],
 "PRIORIDADE DO ROTEIRO DE LUCAS: após reunião dos grupos, caminhada pela Via Roma até a Piazza San Carlo; almoço nas proximidades sugerido às #; chegar à bilheteria às #.|#: Musei Reali/Palazzo Reale (visita prevista para o grupo). Gláucio, Nanda e Malu têm entradas emitidas. Retirar a gratuidade de Miguel com passaporte e reunir os bilhetes dos demais.|#–#: Catedral de Turim, conforme funcionamento e ingressos.|Miguel completa # anos. Comemoração no jantar em Milão após o retorno de Turim.|TRENS DOCUMENTADOS: Gláucio, Nanda, Malu e Miguel — Frecciarossa #, Milano Centrale # → Torino Porta Nuova #; volta FR #, # → # (confirmados). Giovanni, Marina, Pedro e Arthur: Italo #–#; Joaquim e Hilda: mesmo trem, descendo em Porta Susa às #. Os seis retornam no Italo #–#, com bilhetes confirmados. Bilhetes de Perla, Gabriel e Lucas a verificar.|Encontro sugerido após #; ajustar passeio ao horário real de chegada e retorno de cada grupo.": [
  "Lucas’s priorities — meet up and walk along Via Roma to Piazza San Carlo. Lunch nearby suggested at #. Reach the ticket office at #.|# · Musei Reali/Palazzo Reale, planned group visit. Tickets issued for Gláucio, Nanda and Malu. Use Miguel’s passport to collect his free ticket and gather everyone else’s tickets.|#–# · Turin Cathedral, subject to opening hours and tickets.|Miguel turns #. Birthday dinner in Milan after Turin.|Documented trains — Gláucio, Nanda, Malu and Miguel take Frecciarossa #, Milano Centrale # → Torino Porta Nuova #, returning on FR #, # → # (confirmed). Giovanni, Marina, Pedro and Arthur take Italo #–#. Joaquim and Hilda take the same train to Porta Susa at #. All six return on Italo #–# with confirmed tickets. Check tickets for Perla, Gabriel and Lucas.|Suggested meeting after #. Adjust the visit to each group’s actual train times.",
  "Priorità di Lucas — ritrovo e passeggiata per Via Roma fino a Piazza San Carlo. Pranzo in zona suggerito alle #. Arrivo in biglietteria alle #.|# · Musei Reali/Palazzo Reale, visita prevista per il gruppo. Biglietti emessi per Gláucio, Nanda e Malu. Ritirare il biglietto gratuito di Miguel con il suo passaporto e riunire gli altri biglietti.|#–# · Duomo di Torino, secondo apertura e disponibilità di biglietti.|Miguel compie # anni. Cena di compleanno a Milano al ritorno da Torino.|Treni documentati — Gláucio, Nanda, Malu e Miguel sul Frecciarossa #, Milano Centrale # → Torino Porta Nuova #, ritorno FR #, # → # (confermati). Giovanni, Marina, Pedro e Arthur su Italo #–#. Joaquim e Hilda scendono dallo stesso treno a Porta Susa alle #. Tutti e sei rientrano con Italo #–#, biglietti confermati. Verificare quelli di Perla, Gabriel e Lucas.|Ritrovo suggerito dopo le #. Adattare la visita agli orari effettivi dei gruppi."
 ],
 "PRIORIDADE DO ROTEIRO DE LUCAS: após a chegada a Roma e o check-in no Gioberti Art Hotel, ver a Fontana di Trevi e o exterior do Panteão; jantar no Mariuccia, Campo de’ Fiori (reserva pendente).|TRANSPORTE CONFIRMADO: Frecciarossa #, Milano Centrale # → Roma Termini #; # bilhetes conferidos, incluindo Perla, Gabriel e Lucas.|Nanda segue separadamente para Malpensa e retorna ao Brasil no voo LA#, MXP # → GRU #.|Gioberti Art Hotel: reserva vigente de Gláucio, Malu e Miguel é para # hóspedes; a antiga reserva de # hóspedes foi cancelada. Para o núcleo Giovanni, conferir ocupação dos dois quartos. Prever deslocamento e check-in antes do passeio noturno.": [
  "Lucas’s priorities — arrive in Rome, check in at Gioberti Art Hotel, see the Trevi Fountain and Pantheon exterior, then dinner at Mariuccia in Campo de’ Fiori (booking pending).|Confirmed travel — Frecciarossa #, Milano Centrale # → Roma Termini #. All # tickets checked, including Perla, Gabriel and Lucas.|Nanda travels separately to Malpensa and flies back to Brazil on LA#, MXP # → GRU #.|Gioberti Art Hotel — current booking for Gláucio, Malu and Miguel covers # guests. The previous booking for # was cancelled. Check occupancy of Giovanni’s two rooms. Allow time for transfer and check-in before going out.",
  "Priorità di Lucas — arrivo a Roma, check-in al Gioberti Art Hotel, Fontana di Trevi e Pantheon dall’esterno, poi cena da Mariuccia a Campo de’ Fiori (prenotazione da confermare).|Viaggio confermato — Frecciarossa #, Milano Centrale # → Roma Termini #. Verificati # biglietti, compresi quelli di Perla, Gabriel e Lucas.|Nanda raggiunge separatamente Malpensa e torna in Brasile con il volo LA#, MXP # → GRU #.|Gioberti Art Hotel — prenotazione attuale di Gláucio, Malu e Miguel per # ospiti. La precedente per # è stata cancellata. Verificare l’occupazione delle due camere di Giovanni. Prevedere tempo per trasferimento e check-in prima di uscire."
 ],
 "PRIORIDADE DO ROTEIRO DE LUCAS: dia flexível, com possibilidade de subgrupos para outlet, museus ou centro histórico.|Se quiserem conhecer o interior do Panteão, conferir disponibilidade e horário para hoje.|Para o grupo que passear na cidade, Monumento a Vittorio Emanuele II e terraço panorâmico, com preços, horários e acessibilidade a conferir.|#–#: retorno ao hotel; por volta de #: Igreja de Santo Inácio de Loyola.|Jantar na Osteria da Fortunata, reserva pendente.|Manter ritmo confortável para os familiares idosos.": [
  "Lucas’s priorities — flexible day. Smaller groups may visit an outlet, museums or the historic centre.|Check availability and times today for a visit inside the Pantheon.|For those exploring the city, the Vittorio Emanuele II Monument and panoramic terrace. Check prices, opening hours and accessibility.|#–# · Return to the hotel. Around # visit the Church of St Ignatius of Loyola.|Dinner at Osteria da Fortunata, booking pending.|Keep a comfortable pace for older relatives.",
  "Priorità di Lucas — giornata flessibile, anche in piccoli gruppi per outlet, musei o centro storico.|Per visitare il Pantheon, verificare disponibilità e orari di oggi.|Per chi resta in città, Vittoriano e terrazza panoramica. Verificare prezzi, orari e accessibilità.|#–# · Rientro in hotel. Verso le # visita alla Chiesa di Sant’Ignazio di Loyola.|Cena all’Osteria da Fortunata, prenotazione da confermare.|Mantenere un ritmo comodo per i familiari più anziani."
 ],
 "PRIORIDADE DO ROTEIRO DE LUCAS: #–# Museus Vaticanos, com foco na Capela Sistina e na Escola de Atenas (compra presencial proposta por Lucas; horário sem reserva confirmada e estratégia ainda a definir).|#–#: almoço nas proximidades.|#: visita à Basílica de São Pedro, conforme filas, acesso e funcionamento.|Dia de caminhada intensa: prever pausas, alternativas de deslocamento e possibilidade de visita reduzida.": [
  "Lucas’s priorities — #–# Vatican Museums, especially the Sistine Chapel and The School of Athens. Lucas suggests buying tickets on site. No confirmed booking or final decision yet.|#–# · Lunch nearby.|# · St Peter’s Basilica, subject to queues, access and opening times.|Expect plenty of walking. Plan breaks, transport alternatives and a shorter visit if needed.",
  "Priorità di Lucas — #–# Musei Vaticani, in particolare Cappella Sistina e Scuola di Atene. Lucas propone l’acquisto sul posto. Orario non prenotato e modalità ancora da decidere.|#–# · Pranzo nei dintorni.|# · Basilica di San Pietro, secondo code, accessibilità e apertura.|Si camminerà molto. Prevedere soste, mezzi alternativi e la possibilità di accorciare la visita."
 ],
 "PRIORIDADE DO ROTEIRO DE LUCAS: #: chegada recomendada à entrada do complexo. #: entrada no Coliseu (# ingressos confirmados); Fórum Romano e Palatino conforme tempo e disposição; almoço por volta de #.|#: Via del Corso para lojas e compras; #: Piazza di Spagna e escadaria.|Levar documentos de identificação. Os ingressos de Pedro e Malu foram emitidos com tarifa reduzida e os de Gabriel e Miguel, com gratuidade. Confirmar com o Coliseu se o ingresso de Pedro precisa de ajuste.|Pedro completa # anos; comemoração no jantar.|Conferir funcionamento no feriado da Epifania; retorno ao hotel por volta de # para arrumar malas.": [
  "Lucas’s priorities — arrive at the complex entrance by #. Colosseum entry at # (# tickets confirmed). Roman Forum and Palatine Hill if time and energy allow. Lunch around #.|# · Shopping on Via del Corso. # · Piazza di Spagna and the Spanish Steps.|Bring ID. Pedro and Malu were issued reduced-price tickets, and Gabriel and Miguel received free tickets. Check with the Colosseum whether Pedro’s ticket needs to be changed.|Pedro turns #. Celebrate over dinner.|Check Epiphany opening hours. Return to the hotel around # to pack.",
  "Priorità di Lucas — arrivo consigliato all’ingresso del complesso alle #. Ingresso al Colosseo alle # (# biglietti confermati). Foro Romano e Palatino secondo tempo ed energie. Pranzo verso le #.|# · Shopping in Via del Corso. # · Piazza di Spagna e scalinata.|Portare i documenti d’identità. Per Pedro e Malu sono stati emessi biglietti ridotti, per Gabriel e Miguel biglietti gratuiti. Chiedere al Colosseo se occorre modificare il biglietto di Pedro.|Pedro compie # anni. Festeggiamenti a cena.|Verificare le aperture per l’Epifania. Rientro in hotel verso le # per preparare le valigie."
 ],
 "Lucas se despede em Roma. Os # viajantes seguem no Frecciarossa #, Roma Termini # → Napoli Centrale #.|# · Gláucio, Perla e Giovanni retiram os três carros Ecovia em Napoli Centrale / Garibaldi. Audi A# Sportback automático ou similar. Conferir os seguros e o espaço dos porta-malas para as bagagens dos # viajantes.|Camerota · Visita ao centro histórico, castelo e igrejas conforme acesso. Levar as perguntas impressas e reservar tempo para o depoimento de Joaquim.|Marina di Camerota · Pernoite na La casa di Filomena. Check-in das # às #, com aviso de chegada. Ajustar a visita para respeitar esse limite.|Gláucio, Perla e Giovanni já receberam suas PIDs.": [
  "Lucas says goodbye in Rome. The remaining # travellers take Frecciarossa #, Roma Termini # → Napoli Centrale #.|# · Gláucio, Perla and Giovanni collect three cars from Ecovia at Napoli Centrale / Garibaldi. Automatic Audi A# Sportback or similar. Check insurance and luggage space for # travellers.|Camerota · Visit the historic centre, castle and churches where accessible. Bring the printed questions and set aside time for Joaquim’s account.|Marina di Camerota · Overnight at La casa di Filomena. Check in between # and # and notify the hosts of arrival. Plan the visit around this deadline.|Gláucio, Perla and Giovanni have received their international driving permits.",
  "Lucas saluta il gruppo a Roma. Gli altri # viaggiatori prendono il Frecciarossa #, Roma Termini # → Napoli Centrale #.|# · Gláucio, Perla e Giovanni ritirano le tre auto Ecovia a Napoli Centrale / Garibaldi. Audi A# Sportback automatica o simile. Verificare assicurazioni e spazio per i bagagli degli # viaggiatori.|Camerota · Centro storico, castello e chiese secondo accessibilità. Portare le domande stampate e dedicare tempo alla testimonianza di Joaquim.|Marina di Camerota · Pernottamento presso La casa di Filomena. Check-in dalle # alle # con preavviso. Organizzare la visita rispettando questo limite.|Gláucio, Perla e Giovanni hanno ricevuto le patenti internazionali."
 ],
 "Sair cedo de Marina di Camerota. Calcular o retorno a Napoli Centrale com trânsito, pausas e abastecimento. Se a previsão ultrapassar #, seguir diretamente para Nápoles. Reavaliar antes de cada parada na costa.|# · Meta de chegada à estação, com uma hora de margem para a entrega.|Até # · Gláucio, Perla e Giovanni devolvem os três carros na Ecovia em Napoli Centrale / Garibaldi.|Gláucio, Malu e Miguel devem avisar o B&B I # Elementi da chegada e fazer check-in até #. Os demais ficam no Napolit’amo Hotel Medina.": [
  "Leave Marina di Camerota early. Allow for traffic, breaks and refuelling on the return to Napoli Centrale. If arrival looks later than #, go straight to Naples. Reassess before each coastal stop.|# · Target arrival at the station, an hour before the return deadline.|By # · Gláucio, Perla and Giovanni return all three cars to Ecovia at Napoli Centrale / Garibaldi.|Gláucio, Malu and Miguel must notify B&B I # Elementi and check in by #. The others stay at Napolit’amo Hotel Medina.",
  "Partire presto da Marina di Camerota. Calcolare traffico, soste e rifornimento per il rientro a Napoli Centrale. Se l’arrivo previsto supera le #, andare direttamente a Napoli. Rivalutare prima di ogni sosta sulla costa.|# · Arrivo previsto in stazione con un’ora di margine per la riconsegna.|Entro le # · Gláucio, Perla e Giovanni riconsegnano le tre auto a Ecovia a Napoli Centrale / Garibaldi.|Gláucio, Malu e Miguel devono avvisare il B&B I # Elementi e fare il check-in entro le #. Gli altri soggiornano al Napolit’amo Hotel Medina."
 ],
 "Os três carros já foram devolvidos. Após o check-out, combinar onde deixar as malas e seguir a pé ou de táxi conforme o ritmo do grupo.|Trem Frecciarossa # Napoli Centrale # → Milano Centrale #: # bilhetes confirmados em duas reservas (# viajantes + Giovanni, Marina, Pedro e Arthur).|Gláucio, Malu e Miguel: Moxy Milan Linate Airport.|Grupo TAP: ibis Milano Malpensa Aeroporto para Joaquim, Hilda, Perla, Gabriel, Giovanni, Marina, Pedro e Arthur; ocupação dos quartos de Giovanni a corrigir; reserva de Perla, Gabriel, Joaquim e Hilda confirmada.|Sugestão gastronômica: centro histórico de Nápoles, Piazza San Gaetano, pizza a portafoglio e outras comidas de rua, conforme o tempo disponível.|Combinar com antecedência o transporte de Milano Centrale para os hotéis de Linate e Malpensa e avisar sobre a chegada tardia.": [
  "All three cars will have been returned. After check-out, arrange luggage storage and walk or take taxis at the group’s pace.|Frecciarossa # Napoli Centrale # → Milano Centrale #. # tickets confirmed across two bookings (# travellers plus Giovanni, Marina, Pedro and Arthur).|Gláucio, Malu and Miguel stay at Moxy Milan Linate Airport.|TAP group at ibis Milano Malpensa Aeroporto — Joaquim, Hilda, Perla, Gabriel, Giovanni, Marina, Pedro and Arthur. Correct occupancy for Giovanni’s rooms. Perla, Gabriel, Joaquim and Hilda’s booking is confirmed.|If time allows, try pizza a portafoglio and other street food in Naples’ historic centre around Piazza San Gaetano.|Arrange transport from Milano Centrale to the Linate and Malpensa hotels in advance. Notify both of late arrival.",
  "Le tre auto saranno già state restituite. Dopo il check-out organizzare il deposito bagagli e muoversi a piedi o in taxi secondo il ritmo del gruppo.|Frecciarossa # Napoli Centrale # → Milano Centrale #. # biglietti confermati in due prenotazioni (# viaggiatori più Giovanni, Marina, Pedro e Arthur).|Gláucio, Malu e Miguel al Moxy Milan Linate Airport.|Gruppo TAP all’ibis Milano Malpensa Aeroporto — Joaquim, Hilda, Perla, Gabriel, Giovanni, Marina, Pedro e Arthur. Correggere l’occupazione delle camere di Giovanni. Confermata la prenotazione di Perla, Gabriel, Joaquim e Hilda.|Tempo permettendo, pizza a portafoglio e altre specialità di strada nel centro storico di Napoli, in zona Piazza San Gaetano.|Organizzare in anticipo il trasporto da Milano Centrale agli hotel di Linate e Malpensa e avvisare dell’arrivo tardivo."
 ],
 "Gláucio, Malu e Miguel: G# # LIN # → CDG #; G# # CDG # → FOR #.|Grupo TAP: TP# MXP # → LIS #; TP# LIS # → REC #.": [
  "Gláucio, Malu and Miguel: G# # LIN # → CDG #, G# # CDG # → FOR #.|TAP group: TP# MXP # → LIS #, TP# LIS # → REC #.",
  "Gláucio, Malu e Miguel: G# # LIN # → CDG #, G# # CDG # → FOR #.|Gruppo TAP: TP# MXP # → LIS #, TP# LIS # → REC #."
 ],
 "Gláucio, Malu e Miguel: G# #, Fortaleza # → Guarulhos #.|Recife → Brasília: Joaquim, Hilda, Giovanni, Pedro e Arthur no LA#, #–#. Perla e Gabriel no AD#, #–#.|Verificar o trecho doméstico de Marina. O retorno individual de Lucas está fora deste roteiro.": [
  "Gláucio, Malu and Miguel: G# #, Fortaleza # → Guarulhos #.|Recife → Brasília: Joaquim, Hilda, Giovanni, Pedro and Arthur on LA#, #–#. Perla and Gabriel on AD#, #–#.|Check Marina’s domestic flight. Lucas’s separate return is outside this itinerary.",
  "Gláucio, Malu e Miguel: G# #, Fortaleza # → Guarulhos #.|Recife → Brasília: Joaquim, Hilda, Giovanni, Pedro e Arthur sul volo LA#, #–#. Perla e Gabriel sul volo AD#, #–#.|Verificare il volo interno di Marina. Il rientro autonomo di Lucas non fa parte di questo itinerario."
 ],
 "Reserva confirmada pelo voucher para Gláucio, Nanda, Malu e Miguel (# pessoas), #. Check-in # a partir das #; check-out # às #. Reserva reconfirmada em # e check-in online confirmado. Taxa municipal de €# em espécie. Guardar as instruções de entrada em privado.": [
  "Voucher checked for Gláucio, Nanda, Malu and Miguel (# guests), #. Check-in on # from #, check-out on # at #. Reconfirmed on #, online check-in confirmed. City tax of €# in cash. Keep entry instructions private.",
  "Voucher verificato per Gláucio, Nanda, Malu e Miguel (# ospiti), #. Check-in il # dalle #, check-out il # alle #. Prenotazione riconfermata il # e check-in online confermato. Tassa di soggiorno di €# in contanti. Tenere riservate le istruzioni di accesso."
 ],
 "Reservas: Gláucio/Nanda/Malu/Miguel (#, voucher conferido); Perla/Lucas/Gabriel (#); Joaquim/Hilda (#); Giovanni/Marina/Pedro/Arthur (# quartos duplos Standard, # adultos registrados na reserva, em nome de Giovanni). Total # de # pessoas com hospedagem identificada. Café da manhã incluído nos dois quartos de Giovanni. Check-in # após #; saída # até #. Reserva de Giovanni não reembolsável. Comunicar a chegada tardia dos dois grupos.": [
  "Gláucio/Nanda/Malu/Miguel (#, voucher checked), Perla/Lucas/Gabriel (#), Joaquim/Hilda (#), Giovanni/Marina/Pedro/Arthur (# Standard doubles with # adults listed on Giovanni’s booking). Rooms identified for # of # travellers. Breakfast included in both of Giovanni’s rooms. Check-in on # after #, check-out on # by #. Giovanni’s booking is non-refundable. Notify the hotel that both groups arrive late.",
  "Gláucio/Nanda/Malu/Miguel (#, voucher verificato), Perla/Lucas/Gabriel (#), Joaquim/Hilda (#), Giovanni/Marina/Pedro/Arthur (# doppie Standard con # adulti indicati nella prenotazione di Giovanni). Alloggio individuato per # persone su #. Colazione inclusa nelle due camere di Giovanni. Check-in il # dopo le #, check-out il # entro le #. Prenotazione di Giovanni non rimborsabile. Avvisare l’hotel dell’arrivo tardivo dei due gruppi."
 ],
 "Reservas: Gláucio/Malu/Miguel (#, reserva vigente e pedido de duas camas de solteiro e um sofá-cama aprovado); Perla/Lucas/Gabriel (#); Joaquim/Hilda (#); Giovanni/Marina/Pedro/Arthur (# quartos Standard em nome de Giovanni). ATENÇÃO: reserva de Giovanni registra somente # adulto em cada quarto, total # adultos, embora o núcleo tenha #; solicitar ajuste para # e reconfirmar tarifas. Total # de # com quartos identificados, mas # hóspedes dependem de correção de ocupação. Check-in # #–#; saída # até #.": [
  "Gláucio/Malu/Miguel (#, current booking with two single beds and a sofa bed approved), Perla/Lucas/Gabriel (#), Joaquim/Hilda (#), Giovanni/Marina/Pedro/Arthur (# Standard rooms under Giovanni’s name). Important — Giovanni’s booking lists only # adult per room, # in total for a group of #. Request a correction to # and reconfirm rates. Rooms identified for # of # people, but # guests still need the occupancy correction. Check-in on # from # to #, check-out on # by #.",
  "Gláucio/Malu/Miguel (#, prenotazione attiva con richiesta approvata di due letti singoli e un divano letto), Perla/Lucas/Gabriel (#), Joaquim/Hilda (#), Giovanni/Marina/Pedro/Arthur (# camere Standard a nome di Giovanni). Attenzione — la prenotazione di Giovanni indica solo # adulto per camera, # in totale per un gruppo di # persone. Chiedere la rettifica a # e riconfermare le tariffe. Camere individuate per # persone su #, ma per # ospiti occorre correggere l’occupazione. Check-in il # dalle # alle #, check-out il # entro le #."
 ],
 "Três reservas distintas: Gláucio/Malu/Miguel (#, voucher conferido); Perla/Gabriel/Joaquim/Hilda (quádruplo previsto para #, mas comprovante registra # adultos: corrigir); Giovanni/Marina/Pedro/Arthur (quarto quádruplo, # adultos registrados, café incluído). Total # de # com hospedagem identificada; corrigir ocupação do quarto de Perla. ATENÇÃO: o comprovante de Perla informa acesso aos andares superiores somente por escadas. Confirmar o andar do quarto dos idosos e possibilidade de térreo. Check-in # #–#; avisar chegada e verificar pré-pagamento por transferência. Saída do quarto de Gláucio em # entre # e #. Combinar saída mais cedo caso necessária.": [
  "Three bookings — Gláucio/Malu/Miguel (#, voucher checked), Perla/Gabriel/Joaquim/Hilda (quadruple for # but only # adults listed, correction needed), Giovanni/Marina/Pedro/Arthur (quadruple, # adults listed, breakfast included). Rooms identified for # of # travellers. Perla’s voucher indicates stairs only to upper floors. Check Joaquim and Hilda’s floor and ask about ground-floor access. Check-in on # from # to #. Notify the hosts and verify prepayment by bank transfer. Gláucio’s room checks out on # between # and #. Arrange earlier departure if needed.",
  "Tre prenotazioni — Gláucio/Malu/Miguel (#, voucher verificato), Perla/Gabriel/Joaquim/Hilda (quadrupla per # ma figurano solo # adulti, da correggere), Giovanni/Marina/Pedro/Arthur (quadrupla, # adulti registrati, colazione inclusa). Alloggio individuato per # persone su #. Il voucher di Perla indica che i piani superiori sono accessibili solo tramite scale. Verificare il piano per Joaquim e Hilda e chiedere una camera al piano terra. Check-in il # dalle # alle #. Avvisare dell’arrivo e verificare il pagamento anticipato con bonifico. Check-out della camera di Gláucio il # tra le # e le #. Concordare un’eventuale partenza anticipata."
 ],
 "Quatro reservas distintas no hotel: Perla/Gabriel (Standard, # adultos, cama casal solicitada); Joaquim/Hilda (Standard, # adultos, camas solteiro solicitadas); Giovanni/Marina (quarto Econômico, # adultos, cama casal solicitada); Pedro/Arthur (quarto Standard, # adultos registrados na reserva, camas solteiro solicitadas). Os dois quartos de Giovanni registram quatro adultos no total. Distribuição Giovanni/Marina e Pedro/Arthur sugerida; combinar preferências de camas, se necessário. Todas as reservas com café, não reembolsáveis; check-in # após #, saída # #–#. Com o B&B I # Elementi, # de # viajantes com hospedagem identificada. Hotel sem estacionamento.": [
  "Four bookings — Perla/Gabriel (Standard, # adults, double bed requested), Joaquim/Hilda (Standard, # adults, twin beds requested), Giovanni/Marina (Economy, # adults, double bed requested), Pedro/Arthur (Standard, # adults listed on the booking, twin beds requested). Giovanni’s two rooms list four adults. The proposed pairings for these rooms and bed preferences can be adjusted as needed. All bookings include breakfast and are non-refundable. Check-in on # after #, check-out on # from # to #. Together with B&B I # Elementi, accommodation identified for # of # travellers. No hotel parking.",
  "Quattro prenotazioni — Perla/Gabriel (Standard, # adulti, richiesto letto matrimoniale), Joaquim/Hilda (Standard, # adulti, richiesti letti singoli), Giovanni/Marina (Economy, # adulti, richiesto letto matrimoniale), Pedro/Arthur (Standard, # adulti indicati nella prenotazione, richiesti letti singoli). Le due camere di Giovanni riportano quattro adulti. Abbinamenti proposti, da concordare insieme alle preferenze per i letti. Tutte le prenotazioni includono la colazione e non sono rimborsabili. Check-in il # dopo le #, check-out il # dalle # alle #. Insieme al B&B I # Elementi, alloggio individuato per # persone su #. Hotel senza parcheggio."
 ],
 "Gláucio, Malu e Miguel: reserva para # pessoas no B&B I # Elementi, #. Check-in #–#, saída #–#. Somando as quatro reservas no Napolit'amo Hotel Medina, # de # viajantes têm hospedagem identificada em Nápoles. O B&B pede aviso prévio do horário de chegada. Pedido de duas camas de solteiro e um sofá-cama aprovado.": [
  "Gláucio, Malu and Miguel — # guests at B&B I # Elementi, #. Check-in #–#, check-out #–#. Including the four bookings at Napolit’amo Hotel Medina, accommodation identified for # of # travellers in Naples. Notify the B&B of arrival time in advance. Request for two single beds and a sofa bed approved.",
  "Gláucio, Malu e Miguel — # ospiti al B&B I # Elementi, #. Check-in #–#, check-out #–#. Con le quattro prenotazioni al Napolit’amo Hotel Medina, alloggio individuato per # viaggiatori su # a Napoli. Comunicare in anticipo l’arrivo al B&B. Accolta la richiesta di due letti singoli e un divano letto."
 ],
 "Voucher conferido para Gláucio, Malu e Miguel (# hóspedes). Check-in a partir das # e saída até #.": [
  "Voucher checked for Gláucio, Malu and Miguel (# guests). Check-in from # and check-out by #.",
  "Voucher verificato per Gláucio, Malu e Miguel (# ospiti). Check-in dalle # e check-out entro le #."
 ],
 "Reservas distintas: Perla Cristina — # quartos confirmados para Joaquim, Hilda, Perla e Gabriel (# pessoas); Giovanni — # quartos (um Twin e um Duplo) em seu nome para o núcleo Giovanni/Marina/Pedro/Arthur, MAS comprovante registra apenas # adulto em cada quarto, total # adultos; corrigir ocupação para # e confirmar nomes e tarifas. Ambas #; check-in após #, saída até #. Reserva de Giovanni sem café da manhã e não reembolsável; transfer para MXP é pago e sujeito a disponibilidade. Total # hóspedes com quartos identificados, mas ocupação do núcleo de Giovanni requer correção.": [
  "Separate bookings — Perla Cristina has # confirmed rooms for Joaquim, Hilda, Perla and Gabriel (# people). Giovanni has # rooms (one twin and one double) for Giovanni/Marina/Pedro/Arthur, but the voucher lists # adult per room, # in total. Correct to # and confirm names and rates. Both bookings cover #. Check-in after # and check-out by #. Giovanni’s booking excludes breakfast and is non-refundable. MXP transfer costs extra and is subject to availability. Rooms identified for # guests, pending Giovanni’s occupancy correction.",
  "Prenotazioni separate — Perla Cristina ha # camere confermate per Joaquim, Hilda, Perla e Gabriel (# persone). Giovanni ha # camere (una doppia con letti singoli e una matrimoniale) per Giovanni/Marina/Pedro/Arthur, ma il voucher indica # adulto per camera, # in totale. Correggere a # e confermare nomi e tariffe. Entrambe le prenotazioni coprono il periodo #. Check-in dopo le # e check-out entro le #. Prenotazione di Giovanni senza colazione e non rimborsabile. Transfer per MXP a pagamento e soggetto a disponibilità. Camere individuate per # ospiti, da correggere l’occupazione per Giovanni."
 ],
 "Antes do embarque · Seguro viagem: os quatro certificados Visa/AIG foram emitidos. Em #, a elegibilidade documental de Gláucio, Malu e Miguel ainda não estava validada. Solicitar confirmação à Visa e guardar certificados, comprovantes e contatos de assistência offline.": [
  "Before departure · Four Visa/AIG certificates issued. As of #, eligibility checks for Gláucio, Malu and Miguel were still pending. Ask Visa for confirmation and save certificates, supporting documents and assistance contacts offline.",
  "Prima della partenza · Emessi i quattro certificati Visa/AIG. Al # la verifica dei requisiti per Gláucio, Malu e Miguel era ancora in corso. Chiedere conferma a Visa e salvare offline certificati, documenti e contatti di assistenza."
 ],
 "# · Distribuir as bagagens dos # viajantes entre os três porta-malas; conferir espaço e organizar os volumes já previstos.": [
  "# · Divide the # travellers’ luggage among the three cars. Check space and arrange the bags.",
  "# · Distribuire i bagagli degli # viaggiatori nei tre bagagliai. Verificare lo spazio e sistemare le valigie."
 ],
 "# · Última Ceia em Milão. Ainda faltam # entradas. Horário desejado no roteiro: #; tentativa recente para # não foi confirmada. Conferir os bilhetes já obtidos e combinar alternativa para quem ficar sem entrada.": [
  "# · The Last Supper in Milan. Still need # tickets for #. The attempt for # is unconfirmed. Check existing tickets and plan an alternative for anyone without one.",
  "# · Cenacolo a Milano. Mancano # biglietti per le #. Tentativo per le # non confermato. Controllare i biglietti già acquistati e prevedere un’alternativa per chi resta senza."
 ],
 "# · Museus Vaticanos e Capela Sistina para # pessoas. Sem reserva confirmada. Verificar o percurso acessível antes de escolher a modalidade. As # são uma preferência.": [
  "# · Vatican Museums and Sistine Chapel for #. No booking confirmed. Check the accessible route before choosing tickets. Preferred time #.",
  "# · Musei Vaticani e Cappella Sistina per # persone. Nessuna prenotazione confermata. Verificare il percorso accessibile prima di scegliere il biglietto. Orario preferito alle #."
 ],
 "# · Gioberti Art Hotel, Roma. Pedir confirmação escrita para Giovanni, Marina, Pedro e Arthur. Os dois quartos registram apenas um adulto cada.": [
  "# · Gioberti Art Hotel, Rome. Get written confirmation for Giovanni, Marina, Pedro and Arthur. Both rooms list just one adult each.",
  "# · Gioberti Art Hotel, Roma. Chiedere conferma scritta per Giovanni, Marina, Pedro e Arthur. Risulta un solo adulto per camera."
 ],
 "# · La casa di Filomena, Marina di Camerota. Corrigir de dois para quatro os hóspedes da reserva de Perla, Gabriel, Joaquim e Hilda.": [
  "# · La casa di Filomena, Marina di Camerota. Change the booking for Perla, Gabriel, Joaquim and Hilda from two guests to four.",
  "# · La casa di Filomena, Marina di Camerota. Correggere da due a quattro gli ospiti della prenotazione di Perla, Gabriel, Joaquim e Hilda."
 ],
 "# · ibis Milano Malpensa. Ajustar de dois para quatro os hóspedes nos quartos de Giovanni, Marina, Pedro e Arthur. A reserva separada de Perla, Gabriel, Joaquim e Hilda já registra quatro adultos.": [
  "# · ibis Milano Malpensa. Correct occupancy from two to four for Giovanni, Marina, Pedro and Arthur. The separate booking for Perla, Gabriel, Joaquim and Hilda already lists four.",
  "# · ibis Milano Malpensa. Rettificare da due a quattro gli ospiti per Giovanni, Marina, Pedro e Arthur. La prenotazione separata di Perla, Gabriel, Joaquim e Hilda riporta già quattro ospiti."
 ],
 "# · La casa di Filomena: o comprovante de Perla menciona acesso aos andares superiores somente por escadas. Confirmar o andar do quarto de Joaquim e Hilda e possibilidade de térreo.": [
  "# · La casa di Filomena. Perla’s voucher indicates stairs only to upper floors. Confirm Joaquim and Hilda’s floor and ask about a ground-floor room.",
  "# · La casa di Filomena. Il voucher di Perla indica solo scale per i piani superiori. Verificare il piano di Joaquim e Hilda e la possibilità di una camera al piano terra."
 ],
 "# · LA# Brasília–Recife. Verificar quais reservas receberam a alteração para #–#. Os bilhetes originais de Perla, Gabriel, Joaquim, Hilda, Giovanni, Pedro e Arthur trazem #–#.": [
  "# · LA# Brasília–Recife. Check which bookings changed to #–#. The original tickets for Perla, Gabriel, Joaquim, Hilda, Giovanni, Pedro and Arthur show #–#.",
  "# · LA# Brasília–Recife. Verificare per quali prenotazioni vale il nuovo orario #–#. I biglietti originali di Perla, Gabriel, Joaquim, Hilda, Giovanni, Pedro e Arthur indicano #–#."
 ],
 "# e # · Identificar os trechos domésticos de Marina entre Brasília e Recife nas reservas dela.": [
  "# and # · Find Marina’s domestic flights between Brasília and Recife in her bookings.",
  "# e # · Individuare i voli interni tra Brasília e Recife nelle prenotazioni di Marina."
 ],
 "# e # · O grupo já confirmou os voos TAP. Conferir nomes e horários nos bilhetes individuais da ida e de quem retorna com o grupo.": [
  "# and # · TAP flights confirmed by the group. Check names and times on individual outbound and return tickets.",
  "# e # · Voli TAP confermati dal gruppo. Controllare nomi e orari sui singoli biglietti di andata e ritorno."
 ],
 "# · Conexão em Recife. Conferir nas reservas LATAM/TAP se será preciso retirar as malas e despachá-las novamente antes do TP# das #.": [
  "# · Recife connection. Check LATAM/TAP bookings to see whether bags must be collected and checked in again before TP# at #.",
  "# · Scalo a Recife. Verificare nelle prenotazioni LATAM/TAP se occorre ritirare e imbarcare nuovamente i bagagli prima del TP# delle #."
 ],
 "# · Preparativos da mala praticamente concluídos, segundo Gláucio em #. Conferência final: transporte para Guarulhos, check-in dos voos quando disponível, horários de apresentação, passaportes, documentos, equipamentos, pesagem e cópias offline.": [
  "# · Gláucio reported packing nearly complete on #. Check transport to Guarulhos, flight check-in when available, reporting times, passports, documents, equipment, baggage weight and offline copies.",
  "# · Il # Gláucio ha indicato che i bagagli erano quasi pronti. Verificare trasporto a Guarulhos, check-in appena disponibile, orari di presentazione, passaporti, documenti, attrezzatura, peso e copie offline."
 ],
 "# · Combinar o ponto de encontro em Milano Centrale entre Nanda e o grupo que chega a Linate.": [
  "# · Agree where Nanda and the group arriving at Linate will meet at Milano Centrale.",
  "# · Concordare il punto di ritrovo a Milano Centrale tra Nanda e il gruppo in arrivo a Linate."
 ],
 "# · Florença: reserva reconfirmada e check-in online concluído. Resta guardar as instruções de entrada em privado e separar €# em espécie para taxa municipal.": [
  "# · Florence. Stay reconfirmed and online check-in complete. Keep arrival instructions private and set aside €# in cash for city tax.",
  "# · Firenze. Soggiorno riconfermato e check-in online completato. Conservare in privato le istruzioni e preparare €# in contanti per la tassa di soggiorno."
 ],
 "# · Os # ingressos de Florença foram emitidos, organizados e seus códigos conferidos. Salvar offline nos aparelhos e levar documentos para as tarifas especiais.": [
  "# · All # Florence tickets issued, sorted and codes checked. Save offline and bring proof of eligibility for special rates.",
  "# · Tutti i # biglietti di Firenze sono stati emessi e ordinati, con codici verificati. Salvarli offline e portare i documenti per le tariffe agevolate."
 ],
 "# · Conferir a emissão dos trens regionais para os quatro viajantes. Saídas previstas de Florença às #, de Pisa San Rossore às # e de Lucca às #.": [
  "# · Check that regional train tickets have been issued for all four travellers. Planned departures from Florence at #, Pisa San Rossore at # and Lucca at #.",
  "# · Verificare l’emissione dei biglietti regionali per tutti e quattro. Partenze previste da Firenze alle #, Pisa San Rossore alle # e Lucca alle #."
 ],
 "# · Pisa. A torre está prevista por fora. Para entrar na catedral, verificar o bilhete gratuito no local, conforme disponibilidade.": [
  "# · Pisa. View the tower from outside. Check local availability of free cathedral tickets.",
  "# · Pisa. Torre dall’esterno. Verificare sul posto la disponibilità di biglietti gratuiti per il Duomo."
 ],
 "# · KiPoint na plataforma # de Firenze SMN: horário conferido (#–#). Confirmar capacidade/reserva para deixar as malas às # e retirar às #; sair da estação até # para o Museu Leonardo às #.": [
  "# · KiPoint by platform # at Firenze SMN. Hours checked (#–#). Confirm space or booking for luggage from # to #. Leave the station by # for the Leonardo museum at #.",
  "# · KiPoint al binario # di Firenze SMN. Orario verificato (#–#). Confermare disponibilità o prenotazione per il deposito dalle # alle #. Uscire dalla stazione entro le # per il Museo Leonardo alle #."
 ],
 "# · Combinar o traslado de Malpensa ao Just Hotel para os nove viajantes e avisar o hotel da chegada após a meia-noite. O grupo de Florença chega de trem às #.": [
  "# · Arrange transport from Malpensa to Just Hotel for nine and notify the hotel of arrival after midnight. The Florence group arrives by train at #.",
  "# · Organizzare il trasferimento da Malpensa al Just Hotel per nove persone e avvisare dell’arrivo dopo mezzanotte. Il gruppo da Firenze arriva in treno alle #."
 ],
 "# · Turim. Conferir apenas os bilhetes de Perla, Gabriel e Lucas. Os quatro Frecciarossa e os seis Italo de cada sentido já estão documentados.": [
  "# · Turin. Only Perla, Gabriel and Lucas’s tickets remain to be checked. Four Frecciarossa and six Italo tickets documented each way.",
  "# · Torino. Restano da verificare solo i biglietti di Perla, Gabriel e Lucas. Documentati quattro biglietti Frecciarossa e sei Italo per tratta."
 ],
 "# · Musei Reali às #. Três entradas do núcleo de Gláucio emitidas e conferidas. Retirar a gratuidade de Miguel com documento original e reunir comprovantes dos demais grupos. Recomenda-se chegar à bilheteria às #.": [
  "# · Musei Reali at #. Three tickets issued for Gláucio’s group. Bring original ID for Miguel’s free ticket and gather the other groups’ vouchers. Aim to reach the ticket office at #.",
  "# · Musei Reali alle #. Tre biglietti emessi per il gruppo di Gláucio. Ritirare la gratuità di Miguel con documento originale e riunire i voucher degli altri gruppi. Arrivo consigliato in biglietteria alle #."
 ],
 "# · Combinar a saída de Nanda para Malpensa antes do voo das #, separadamente da ida do grupo à estação de trem.": [
  "# · Arrange Nanda’s transfer to Malpensa before her # flight, separately from the group going to the station.",
  "# · Organizzare il trasferimento di Nanda a Malpensa per il volo delle #, separatamente dal gruppo diretto in stazione."
 ],
 "# e # · Se a família mantiver os jantares do roteiro de Lucas, verificar reservas no Mariuccia e na Osteria da Fortunata, respectivamente.": [
  "# and # · If following Lucas’s dinner plans, check bookings at Mariuccia and Osteria da Fortunata respectively.",
  "# e # · Se si confermano le cene proposte da Lucas, verificare le prenotazioni rispettivamente da Mariuccia e all’Osteria da Fortunata."
 ],
 "# · Coliseu: # ingressos emitidos. Os três do núcleo de Gláucio foram separados e auditados. Levar documentos das tarifas reduzidas e gratuidades; chegada recomendada às #.": [
  "# · Colosseum. # tickets issued, including three checked and set aside for Gláucio’s group. Bring proof for reduced and free admission. Recommended arrival at #.",
  "# · Colosseo. Emessi # biglietti, di cui tre verificati e separati per il gruppo di Gláucio. Portare i documenti per riduzioni e gratuità. Arrivo consigliato alle #."
 ],
 "# · Conferir os seguros de cada contrato Ecovia, incluindo coberturas, franquias e exclusões. Verificar caução, cartão físico e documentos de cada motorista.": [
  "# · Check cover, excesses and exclusions for each Ecovia contract. Check deposits, physical cards and each driver’s documents.",
  "# · Verificare coperture, franchigie ed esclusioni di ogni contratto Ecovia. Controllare cauzioni, carte fisiche e documenti di ogni conducente."
 ],
 "# · La casa di Filomena. Avisar a hora de chegada e conferir o pré-pagamento por transferência indicado no voucher de Gláucio.": [
  "# · La casa di Filomena. Notify the hosts of arrival time and check the advance bank transfer specified on Gláucio’s voucher.",
  "# · La casa di Filomena. Comunicare l’orario di arrivo e verificare il bonifico anticipato indicato nel voucher di Gláucio."
 ],
 "# · Levar o roteiro impresso em uma folha A# para a entrevista em Camerota e preparar câmera, bateria e espaço para gravar o depoimento em vídeo.": [
  "# · Bring the printed A# interview questions to Camerota. Prepare the camera, battery and storage for the video recording.",
  "# · Portare a Camerota le domande per l’intervista stampate su un foglio A#. Preparare fotocamera, batteria e spazio di memoria per il video."
 ],
 "# · Avaliar o trânsito na saída de Marina di Camerota. Voltar diretamente a Nápoles se o desvio pela Costa Amalfitana comprometer a chegada prevista às #. Os três motoristas devem devolver os carros até # em Napoli Centrale.": [
  "# · Check traffic leaving Marina di Camerota. Go straight to Naples if the Amalfi Coast detour jeopardises arrival by #. All three drivers must return their cars to Napoli Centrale by #.",
  "# · Controllare il traffico alla partenza da Marina di Camerota. Puntare direttamente su Napoli se la Costiera mette a rischio l’arrivo alle #. Riconsegnare tutte e tre le auto a Napoli Centrale entro le #."
 ],
 "# · Avisar os dois hotéis do horário de chegada. O B&B I # Elementi recebe até #. Combinar o deslocamento da estação aos hotéis após a entrega dos três veículos.": [
  "# · Notify both hotels of arrival times. B&B I # Elementi accepts arrivals until #. Arrange transport from the station after returning the three cars.",
  "# · Avvisare entrambi gli hotel dell’arrivo. Il B&B I # Elementi accoglie fino alle #. Organizzare il trasferimento dalla stazione dopo la riconsegna delle tre auto."
 ],
 "# · O trem chega a Milano Centrale às #. Combinar o deslocamento para Linate (#) e para o ibis em Cardano al Campo (#). Avisar as duas hospedagens da chegada tardia.": [
  "# · Train arrives at Milano Centrale at #. Arrange transfers to Linate (#) and the ibis in Cardano al Campo (#). Notify both hotels of late arrival.",
  "# · Arrivo a Milano Centrale alle #. Organizzare i trasferimenti per Linate (#) e l’ibis di Cardano al Campo (#). Avvisare entrambi gli hotel dell’arrivo tardivo."
 ],
 "# · Combinar horário, capacidade e valor do traslado do ibis para Malpensa para os oito viajantes do grupo TAP.": [
  "# · Confirm time, capacity and fare for the transfer from the ibis to Malpensa for the eight TAP travellers.",
  "# · Concordare orario, capienza e prezzo del transfer dall’ibis a Malpensa per gli otto viaggiatori TAP."
 ],
 "Chegada confirmada pela família em # às # (horário local).": [
  "Family confirmed arrival on # at # local time.",
  "Arrivo confermato dalla famiglia il # alle # ora locale."
 ],
 "A família confirmou os voos TAP de nove pessoas na ida e oito na volta. Lucas deixa o roteiro em Roma, em #. Falta conferir os bilhetes individuais e os trechos domésticos de Marina. No LA#, o aviso de alteração indica saída às # e chegada às #. Sete bilhetes originais indicam #–#. Conferir a mudança em cada reserva.": [
  "The family confirmed TAP flights for nine outbound and eight returning. Lucas leaves in Rome on #. Check individual tickets and Marina’s domestic flights. The LA# change notice gives departure at # and arrival at #. Seven original tickets show #–#. Check each booking.",
  "La famiglia ha confermato i voli TAP per nove persone all’andata e otto al ritorno. Lucas saluta il gruppo a Roma il #. Verificare i singoli biglietti e i voli interni di Marina. L’avviso per il volo LA# indica partenza alle # e arrivo alle #. Sette biglietti originali riportano #–#. Verificare ogni prenotazione."
 ],
 "# bilhetes conferidos: Gláucio, Nanda, Malu e Miguel.": [
  "# tickets checked for Gláucio, Nanda, Malu and Miguel.",
  "# biglietti verificati per Gláucio, Nanda, Malu e Miguel."
 ],
 "Horário e valor previstos, emissão a confirmar · €# para quatro.": [
  "Estimated time and fare, tickets to be confirmed · €# for four.",
  "Orario e prezzo indicativi, emissione da confermare · €# per quattro."
 ],
 "# bilhetes confirmados": [
  "# tickets confirmed",
  "# biglietti confermati"
 ],
 "Milano Centrale → Torino Porta Nuova · Italo # (Giovanni, Marina, Pedro, Arthur); Joaquim/Hilda descem em Torino Porta Susa": [
  "Milano Centrale → Torino Porta Nuova · Italo # (Giovanni, Marina, Pedro, Arthur). Joaquim/Hilda get off at Torino Porta Susa",
  "Milano Centrale → Torino Porta Nuova · Italo # (Giovanni, Marina, Pedro, Arthur). Joaquim/Hilda scendono a Torino Porta Susa"
 ],
 "# bilhetes Italo e # Frecciarossa neste sentido. Conferir Perla, Gabriel e Lucas.": [
  "# Italo and # Frecciarossa tickets this way. Check Perla, Gabriel and Lucas’s tickets.",
  "# biglietti Italo e # Frecciarossa in questa direzione. Verificare quelli di Perla, Gabriel e Lucas."
 ],
 "Torino Porta Nuova → Milano Centrale · Italo # (Giovanni, Marina, Pedro, Arthur, Joaquim e Hilda)": [
  "Torino Porta Nuova → Milano Centrale · Italo # (Giovanni, Marina, Pedro, Arthur, Joaquim and Hilda)",
  "Torino Porta Nuova → Milano Centrale · Italo # (Giovanni, Marina, Pedro, Arthur, Joaquim e Hilda)"
 ],
 "# de # bilhetes conferidos, incluindo Perla, Gabriel e Lucas. Nanda retorna ao Brasil de avião.": [
  "# of # tickets checked, including Perla, Gabriel and Lucas. Nanda flies back to Brazil.",
  "# biglietti su # verificati, inclusi quelli di Perla, Gabriel e Lucas. Nanda rientra in Brasile in aereo."
 ],
 "# bilhetes confirmados em duas reservas (# + #)": [
  "# tickets confirmed across two bookings (# + #)",
  "# biglietti confermati in due prenotazioni (# + #)"
 ],
 "Napoli Centrale → Milano Centrale · Frecciarossa # (inclui Giovanni, Marina, Pedro e Arthur)": [
  "Napoli Centrale → Milano Centrale · Frecciarossa # (including Giovanni, Marina, Pedro and Arthur)",
  "Napoli Centrale → Milano Centrale · Frecciarossa # (inclusi Giovanni, Marina, Pedro e Arthur)"
 ],
 "# bilhetes confirmados: # passageiros em uma reserva e # (Giovanni, Marina, Pedro e Arthur) em outra": [
  "# tickets confirmed, # passengers on one booking and # (Giovanni, Marina, Pedro and Arthur) on the other",
  "# biglietti confermati, # passeggeri in una prenotazione e # (Giovanni, Marina, Pedro e Arthur) nell’altra"
 ]
};
const number=/\d+h(?:\d{2})?|\d+(?:[.,/–]\d+)*/g;
const time=s=>s.replace(/\b(\d{1,2})h(\d{2})?\b/g,(_,h,m)=>h+':'+(m||'00'));
function translate(s,lang){
 if(!s||lang==='pt-BR')return s;
 const i=lang==='en'?0:1;
 if(Object.hasOwn(exact,s))return exact[s][i];
 const parts=s.match(number)||[],key=s.replace(number,'#');
 if(Object.hasOwn(templates,key)){
  const line=templates[key][i];
  if(line.split('#').length===parts.length+1){
   let n=0;
   return line.replace(/#/g,()=>{const val=parts[n++];return val==='5h20'&&s.includes('conexão programada')?'5 h 20 min':time(val)});
  }
 }
 return time(s).replace(/\bRegional (\d+)/g,lang==='it'?'Regionale $1':'Regional train $1').replace('(+1 dia)',lang==='it'?'(+1 giorno)':'(+1 day)');
}
window.tripTranslate=translate;
})();