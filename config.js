var config = {
    style: 'mapbox://styles/pinto02/cmjn6zsd4005z01sgcjagcyev',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoicGludG8wMiIsImEiOiJjbWpuNnU5d2QxM3ExM2tzZGpvbml3OHVrIn0.HuQWbfaErKSbuklk62Dd5A',
    showMarkers: true,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'La Tierra en directo: terremotos de M2,5+ los últimos 7 días',
    subtitle: 'Un recorrido guiado para ver dónde tiembla más el planeta',
    byline: 'Por Álvaro Pinto Orbis, a 27 de diciembre de 2025',
    footer: 'Fuente: USGS. <br> Creado usando el template de <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a>.',
    chapters: [
    {
        id: 'intro',
        alignment: 'center',
        hidden: false,
        title: 'La Tierra en movimiento',
        image: '',
        description: `
<p>
Puede que ahora mismo estés sentado, tranquilo, sin notar absolutamente nada.
</p>

<p>
Pero mientras lees esto, la Tierra se está moviendo. No en un solo lugar, sino en
decenas de puntos repartidos por todo el planeta.
</p>

<p><em>Escucha antes de comenzar.</em></p>

<audio controls style="width: 100%; margin-top: 10px;">
    <source src="./assets/audiointro_sismos.mp3" type="audio/mpeg">
    Tu navegador no soporta audio.
</audio>

<p style="margin-top: 10px;">
Desliza hacia abajo. El mapa se moverá contigo.
</p>
`,
        location: {
            center: [-135, 40],
            zoom: 2.8,
            pitch: 0,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: false,
        callback: '',
        onChapterEnter: [],
        onChapterExit: []
    },
    {
            id: 'slug-style-id',
            alignment: 'left',
            hidden: false,
            title: 'Un territorio que nunca duerme: los terremotos de la Costa Oeste',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/19060419_San_Francisco_Earthquake_-_The_New_York_Times.jpg/1200px-19060419_San_Francisco_Earthquake_-_The_New_York_Times.jpg?20220309203703',
            description: 'Si acercamos el mapa a la costa oeste de Norteamérica, el patrón es claro desde el primer vistazo: la actividad sísmica aquí es constante. No se trata de un evento puntual, sino de una región donde la Tierra libera energía prácticamente todos los días. <br><br> Según los registros del United States Geological Survey (USGS), esta franja del planeta concentra miles de terremotos cada año, la mayoría de ellos de baja magnitud (generalmente por debajo de 4). Organismos geológicos internacionales coinciden en que esta elevada frecuencia es una señal clara de un sistema tectónico activo, aunque muchos de estos seísmos pasen desapercibidos para la población. <br><br> La explicación está en la interacción entre la placa del Pacífico y la placa Norteamericana, que no colisionan de frente, sino que se deslizan lateralmente a lo largo de grandes sistemas de fallas. De acuerdo con estudios de referencia en tectónica de placas (USGS; British Geological Survey), este tipo de límites transformantes generan una liberación continua de energía. La más conocida es la falla de San Andrés, que atraviesa California a lo largo de más de 1.200 kilómetros y actúa como una auténtica frontera tectónica. <br><br> El mapa de calor permite ver algo que los puntos individuales no siempre muestran: la repetición de terremotos en los mismos corredores geográficos. Instituciones como el Instituto Geológico y Minero de España (IGME) destacan que este tipo de concentraciones espaciales reflejan zonas donde la tensión se acumula y se libera de forma recurrente, dejando una huella clara de la dinámica interna del planeta. En áreas densamente pobladas, incluso terremotos moderados pueden sentirse en superficie, recordando que millones de personas viven sobre un terreno en constante reajuste.',
            location: {
                center: [-121.9455, 37.7471666666667, 10.03],
                zoom: 6,
                pitch: 40,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Alaska: el epicentro silencioso del planeta',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Alaska_earthquakes.jpg/640px-Alaska_earthquakes.jpg',
            description: 'Si en California la actividad sísmica es frecuente, en Alaska el fenómeno alcanza otra escala. Según los datos del United States Geological Survey (USGS), esta región registra más terremotos que cualquier otro estado de Estados Unidos y concentra una parte significativa de la energía sísmica liberada a nivel global. Diversos informes del USGS Earthquake Hazards Program sitúan a Alaska como una de las zonas sísmicamente más activas del planeta. <br><br> Bajo Alaska y el arco de las Islas Aleutianas, la placa del Pacífico se introduce lentamente bajo la placa Norteamericana en un proceso conocido como subducción. Este tipo de límite tectónico, ampliamente documentado por organismos como el USGS y la National Oceanic and Atmospheric Administration (NOAA), es especialmente eficiente acumulando tensión y liberándola en forma de terremotos recurrentes, muchos de ellos de magnitud moderada o alta. <br><br> El mapa de calor revela una franja casi continua de actividad sísmica que se extiende a lo largo de miles de kilómetros, desde el Pacífico norte hasta el golfo de Alaska. No es una coincidencia: los registros instrumentales del USGS muestran que esta zona produce terremotos con gran frecuencia y ha sido escenario de algunos de los eventos más potentes jamás medidos. <br><br> Un ejemplo clave es el terremoto de 1964, de magnitud 9,2, considerado uno de los mayores de la historia moderna. Aun así, muchos de los seismos actuales pasan desapercibidos para el gran público porque ocurren en regiones poco pobladas o bajo el océano, una circunstancia que instituciones como el USGS y la NOAA señalan como clave en la percepción del riesgo sísmico. <br><br> Alaska funciona así como una auténtica válvula tectónica del planeta, un lugar donde la Tierra libera energía de forma constante y profunda. Observar este mapa no solo permite ver dónde tiembla más el suelo, sino comprender por qué algunas regiones son estructuralmente mucho más inestables que otras.',
            location: {
                center: [-154.30261, 58.64597],
                zoom: 3.76,
                pitch: 0,
                bearing: 0,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'third-identifier',
            alignment: 'left',
            hidden: false,
            title: 'El choque invisible bajo el Caribe',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Haiti_7.2_M_Earthquake_of_14_August_2021_%28cropped%29.jpg/640px-Haiti_7.2_M_Earthquake_of_14_August_2021_%28cropped%29.jpg',
            description: 'En el Caribe y Centroamérica, la actividad sísmica tiene una particularidad inquietante: no ocurre en lugares remotos, sino muy cerca de zonas densamente pobladas. Según el United States Geological Survey (USGS), en esta región interactúan varias placas tectónicas y microplacas que se mueven en direcciones distintas, generando un sistema sísmico especialmente complejo. <br><br> Bajo el arco centroamericano y el Caribe convergen, entre otras, la placa del Caribe, la placa Norteamericana y la placa del Pacífico. Esta superposición de límites tectónicos — descrita tanto por el USGS como por el European-Mediterranean Seismological Centre (EMSC) — provoca terremotos frecuentes y difíciles de anticipar, incluso cuando no alcanzan magnitudes extremas. <br><br> El mapa de calor muestra con claridad dos zonas especialmente activas: la franja sísmica que recorre la costa pacífica de Centroamérica y la intensa concentración de terremotos en la isla de La Española, donde se sitúan Haití y la República Dominicana. En estos territorios, organismos regionales de gestión del riesgo señalan que incluso terremotos de magnitud moderada pueden tener consecuencias muy graves debido a la vulnerabilidad de las infraestructuras y a la alta densidad de población. <br><br> Esta combinación de actividad sísmica constante y elevada exposición humana convierte al Caribe en uno de los puntos más sensibles del planeta frente a los riesgos geológicos. Aquí, los terremotos no son solo un fenómeno natural: son también un desafío social, económico y político, como recuerdan de forma recurrente los informes del USGS y de agencias de protección civil regionales. <br><br> Observar estos patrones ayuda a entender una idea clave: el riesgo sísmico no depende únicamente de la magnitud de un terremoto, sino del lugar donde ocurre y de la capacidad de las sociedades para anticiparse, prepararse y responder.',
            location: {
                center: [-80.73536, 14.71174],
                zoom: 3.00,
                pitch: 0.00,
                bearing: 0.00
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fourth-chapter',
            alignment: 'fully',
            hidden: false,
            title: 'Chile y los Andes: donde nacen los grandes terremotos',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Terremoto_de_1944%2C_San_Juan%2C_Argentina.jpg/640px-Terremoto_de_1944%2C_San_Juan%2C_Argentina.jpg',
            description: 'Si hay un lugar en el planeta donde nacen los grandes terremotos, ese es el margen andino. La franja sísmica que recorre Chile y el oeste de Argentina está asociada a uno de los procesos geológicos más intensos conocidos: la subducción de la placa de Nazca bajo la placa Sudamericana. Según el United States Geological Survey (USGS), este tipo de límite tectónico es responsable de algunos de los terremotos más potentes jamás registrados. <br><br> En esta región, una placa oceánica se hunde lentamente bajo un continente. Este movimiento, descrito de forma sistemática por el USGS y por organismos geológicos internacionales, acumula enormes cantidades de energía durante décadas o incluso siglos, que se liberan de forma abrupta en grandes terremotos. <br><br> El mapa de calor muestra una alineación casi perfecta de seismos paralela a la costa del Pacífico, un patrón característico de las zonas de subducción. A diferencia de otros límites tectónicos, aquí los terremotos no solo son frecuentes, sino que pueden alcanzar grandes profundidades y magnitudes excepcionales, algo ampliamente documentado por el USGS y la National Oceanic and Atmospheric Administration (NOAA). <br><br> Chile ha sido escenario de algunos de los terremotos más intensos de la historia instrumental, incluidos eventos capaces de generar tsunamis y modificar de forma duradera el relieve. Aunque muchos de estos seismos ocurren lejos de grandes núcleos urbanos, su energía es tal que sus efectos pueden sentirse a miles de kilómetros, como señalan también informes del Instituto Geológico y Minero de España (IGME) sobre tectónica de subducción. <br><br> La actividad sísmica en los Andes recuerda una idea clave: los terremotos no dependen solo de la frecuencia, sino del tipo de interacción entre placas. En este caso, la Tierra libera su energía con menor regularidad, pero de una forma mucho más violenta.',
            location: {
                center: [-69.51374, -26.22983],
                zoom: 3,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fifth-chapter',
            alignment: 'right',
            hidden: false,
            title: 'El Anillo de Fuego del Pacífico: la franja sísmica más activa del planeta',
            image: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Pacific_Ring_of_Fire.svg',
            description: 'Si ampliamos la mirada hacia el Pacífico, el mapa se ilumina casi por completo. No es una exageración: esta región concentra algunos de los niveles más altos de actividad sísmica del planeta. Según el United States Geological Survey (USGS), gran parte de los terremotos globales se producen en los márgenes que rodean el océano Pacífico, una franja conocida como el Anillo de Fuego. <br><br> Este patrón no es casual. A lo largo de esta enorme región interactúan numerosas placas tectónicas, muchas de ellas en zonas de subducción, donde una placa oceánica se hunde bajo otra. Organismos como el USGS y el European-Mediterranean Seismological Centre (EMSC) señalan que este tipo de límites tectónicos son especialmente eficientes a la hora de generar terremotos frecuentes y, en ocasiones, de gran magnitud. <br><br> Países como Japón, Filipinas, Indonesia o Papúa–Nueva Guinea se sitúan directamente sobre este cinturón tectónico. De acuerdo con datos recopilados por el USGS y por el Smithsonian Institution, el Anillo de Fuego concentra aproximadamente el 75% de los volcanes activos del mundo y una parte muy significativa de los terremotos registrados a escala global. <br><br> El mapa de calor ayuda a entender esta dinámica de un solo vistazo. Más que eventos aislados, lo que aparece es un sistema continuo de cinturones sísmicos que se extienden durante miles de kilómetros. Esta continuidad visual recuerda una idea fundamental: la actividad sísmica del planeta no está repartida al azar, sino organizada siguiendo la arquitectura profunda de la Tierra.',
            location: {
                center: [135.33788, 9.49772],
                zoom: 2,
                pitch: 20,
                bearing: 10
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sixth-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Actividad sísmica en Europa, África y Asia Occidental',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Terremoto_centro_Italia_2016_-_Amatrice_-_farmacia_%2829033930040%29.jpg/640px-Terremoto_centro_Italia_2016_-_Amatrice_-_farmacia_%2829033930040%29.jpg',
            description: 'Alejandonos del Pacífico y mirando hacia Europa, África y Asia Occidental, el patrón cambia claramente. Aquí la actividad sísmica existe, pero aparece de forma más fragmentada y dispersa. Según el United States Geological Survey (USGS), los terremotos en esta parte del mundo no se organizan en un único gran cinturón continuo, sino en varias zonas activas bien delimitadas. <br><br> El mapa de calor muestra concentraciones claras en regiones como el Mediterráneo oriental, el Cáucaso, Anatolia o el sur de Asia. Son áreas donde los terremotos se repiten con cierta frecuencia, pero separadas entre sí por amplias zonas de relativa estabilidad. Este comportamiento contrasta con la continuidad casi ininterrumpida del Anillo de Fuego del Pacífico. <br><br> La explicación está en los procesos tectónicos que dominan esta región. De acuerdo con estudios del USGS y del European-Mediterranean Seismological Centre (EMSC), gran parte de esta actividad está asociada a colisiones entre placas continentales y a grandes sistemas de fallas internas. Es el caso de la interacción entre la placa Africana y la Euroasiática en el Mediterráneo, o entre la placa Indoaustraliana y la Euroasiática en Asia. <br><br> En estos contextos, la energía tectónica no se libera de forma tan concentrada ni tan frecuente como en las zonas de subducción oceánica, pero puede generar terremotos muy destructivos cuando se acumula durante largos periodos de tiempo. Observar este mapa ayuda a entender que la sismicidad global adopta formas muy distintas según el tipo de choque entre placas, y que el riesgo sísmico no depende solo de cuántos terremotos hay, sino de cómo y dónde se producen.',
            location: {
                center: [20.96535, 37.11373],
                zoom: 3.00,
                pitch: 0.00,
                bearing: 0.00
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'seventh-chapter',
            alignment: 'fully',
            hidden: false,
            title: 'CONCLUSIÓN: Un planeta en movimiento',
            image: '',
            description: `
<p>
Después de recorrer el mapa, quizá algo haya cambiado.
</p>

<p>
Ya no vemos puntos aislados ni cifras abstractas.
Vemos un planeta que se ajusta, que libera tensión,
que nunca está completamente en reposo.
</p>

<p>
Algunos terremotos pasan desapercibidos.
Otros dejan huellas profundas.
Pero todos forman parte del mismo sistema.
</p>

<p><em>Escucha para cerrar el recorrido.</em></p>

<audio controls style="width: 100%; margin-top: 10px;">
    <source src="./assets/audiofinal_sismos.mp3" type="audio/mpeg">
    Tu navegador no soporta audio.
</audio>

<p style="margin-top: 10px;">
Este es el final del mapa, pero no del movimiento.
</p>
`,
            location: {
                center: [-41.87625, 32.44910],
                zoom: 1,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};
