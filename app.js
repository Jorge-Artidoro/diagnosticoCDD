// ==========================================
// CONFIGURATION & GLOBAL STATE
// ==========================================

const subjects = [
    "una unidad formativa de alta complejidad conceptual", 
    "un módulo introductorio de nivelación", 
    "un taller de aplicación práctica", 
    "una secuencia de aprendizaje por proyectos", 
    "un seminario de profundización teórica"
];

const audiences = [
    "un grupo heterogéneo de estudiantes", 
    "un curso con alta matrícula", 
    "estudiantes en etapa inicial de su formación", 
    "un grupo en modalidad de aprendizaje híbrido", 
    "estudiantes con diversas necesidades educativas"
];

const challenges = [
    "notas una alta carga cognitiva intrínseca en el material", 
    "detectas una baja participación activa y desconexión", 
    "identificas múltiples barreras de acceso a la información", 
    "requieres promover la transferencia profunda de los saberes", 
    "debes mediar un proceso altamente abstracto y procedimental"
];

// Theoretical Templates aligned to DigCompEdu & MOCDD Chile (6 levels A1-C2)
const theoreticalTemplates = [
    {
        id: 'tpack_cognitivism',
        title: 'Carga Cognitiva y TPACK',
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>`,
        generate: (sub, aud, chal) => ({
            context: `Al planificar ${sub} para ${aud}, ${chal}. Basado en el Cognitivismo y la integración TPACK, ¿cómo configuras el recurso digital?`,
            options: [
                { level: 'A1', theory: 'Transmisión Lineal', samr: 'Sustitución', points: { tech: 1, ped: 1, content: 2 }, text: `Subo un documento PDF extenso con la teoría completa al aula virtual y pido que lo lean de forma autónoma.`, explanation: 'Etapa de Acceso (A1). Consumo pasivo y sustitución directa de papel por pantalla, provocando una alta carga cognitiva intrínseca.' },
                { level: 'A2', theory: 'Exploración Audiovisual', samr: 'Aumento', points: { tech: 1, ped: 2, content: 2 }, text: `Busco y comparto un video explicativo de YouTube de otro autor para introducir los conceptos principales.`, explanation: 'Etapa de Adopción (A2). Incorpora recursos multimedia preexistentes de manera instruccional básica para motivar a los estudiantes.' },
                { level: 'B1', theory: 'Modificación Adaptada', samr: 'Modificación', points: { tech: 2, ped: 2, content: 2 }, text: `Divido el contenido en secciones lógicas, presento diapositivas con organizadores visuales y grabo cápsulas explicativas de audio de 3 minutos.`, explanation: 'Etapa de Adaptación (B1). Integra principios cognitivistas de segmentación multimedia para reducir la carga cognitiva mediante andamiajes visuales y auditivos propios.' },
                { level: 'B2', theory: 'Diseño Estratégico', samr: 'Modificación', points: { tech: 2, ped: 3, content: 3 }, text: `Diseño una infografía interactiva personalizada y abro un foro de discusión moderado sobre puntos específicos del material.`, explanation: 'Etapa de Apropiación (B2). Selecciona y adecua tecnologías interactivas propias para contextualizar el aprendizaje y activar la interacción del estudiante.' },
                { level: 'C1', theory: 'Diseño Adaptativo', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 3 }, text: `Diseño un módulo digital hipermedial segmentado donde los alumnos eligen su ruta teórica y experimentan con simulaciones interactivas paso a paso.`, explanation: 'Etapa de Creación (C1). Desarrolla entornos enriquecidos de aprendizaje activo que otorgan autonomía, respetando ritmos individuales mediante interactividad.' },
                { level: 'C2', theory: 'Innovación Sistémica', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 4 }, text: `Implemento un entorno interactivo impulsado por analíticas de aprendizaje en tiempo real, adaptando automáticamente la complejidad del recurso según el progreso de cada estudiante.`, explanation: 'Etapa de Transformación (C2). Diseña arquitecturas de aprendizaje inteligente y experimenta de forma pionera con tecnologías de adaptación adaptativa.' }
            ]
        })
    },
    {
        id: 'samr_constructivism',
        title: 'Redefinición SAMR y Constructivismo',
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"></path></svg>`,
        generate: (sub, aud, chal) => ({
            context: `Durante ${sub} con ${aud}, ${chal}. Para promover el constructivismo y alcanzar niveles transformadores en tu diagnóstico, ¿qué acción diseñas?`,
            options: [
                { level: 'A1', theory: 'Conductismo Básico', samr: 'Sustitución', points: { tech: 1, ped: 1, content: 2 }, text: `Envío un cuestionario digital de opción múltiple para evaluar la retención de los datos leídos con calificación automática.`, explanation: 'Etapa de Acceso (A1). Sustituye una prueba impresa tradicional sin modificar el proceso cognitivo (memorización).' },
                { level: 'A2', theory: 'Retroalimentación Básica', samr: 'Aumento', points: { tech: 1, ped: 2, content: 2 }, text: `Envío una guía en procesador de texto digital para que la completen y puedan ver mis comentarios de retroalimentación en la nube.`, explanation: 'Etapa de Adopción (A2). Optimiza la entrega de retroalimentación escrita mediante herramientas en la nube (Aumento del modelo SAMR).' },
                { level: 'B1', theory: 'Colaboración Adaptada', samr: 'Modificación', points: { tech: 2, ped: 2, content: 2 }, text: `Solicito que construyan en parejas un mapa mental colaborativo en una pizarra digital compartida sistematizando los conceptos clave.`, explanation: 'Etapa de Adaptación (B1). Modifica la actividad introduciendo andamiaje social-constructivista mediante el trabajo colaborativo en red.' },
                { level: 'B2', theory: 'Apropiación Colaborativa', samr: 'Modificación', points: { tech: 2, ped: 3, content: 3 }, text: `Los estudiantes estructuran una wiki colaborativa de libre acceso del curso, organizando categorías y co-diseñando glosarios interactivos.`, explanation: 'Etapa de Apropiación (B2). Promueve una construcción estructurada y colectiva del saber donde el alumno asume roles activos y organiza información.' },
                { level: 'C1', theory: 'Construccionismo de Papert', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 3 }, text: `Orquesto un espacio donde los estudiantes programan animaciones conceptuales o modelan su propio simulador digital en línea.`, explanation: 'Etapa de Creación (C1). Aplica construccionismo activo (Seymour Papert). Los estudiantes programan y crean modelos digitales para externalizar y consolidar su pensamiento.' },
                { level: 'C2', theory: 'Transformación Social', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 4 }, text: `Los estudiantes diseñan y publican un podcast o video-documental interactivo en redes sociales reales, analizando el impacto y retroalimentación de la comunidad escolar.`, explanation: 'Etapa de Transformación (C2). Redefine los límites de la clase (SAMR). El estudiante moviliza competencias digitales para resolver o comunicar problemas del entorno real.' }
            ]
        })
    },
    {
        id: 'assure_inclusion',
        title: 'Análisis ASSURE y Accesibilidad',
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`,
        generate: (sub, aud, chal) => ({
            context: `Al realizar el análisis inicial de estudiantes (Modelo ASSURE) para ${sub} con ${aud}, ${chal}. Desde la CDD inclusiva, ¿qué decisión tecnológica tomas?`,
            options: [
                { level: 'A1', theory: 'Estandarización Pasiva', samr: 'Sustitución', points: { tech: 1, ped: 1, content: 2 }, text: `Genero un único archivo PDF estándar. Asumo que el estudiante que necesite adecuaciones puede utilizar herramientas integradas en su equipo por su cuenta.`, explanation: 'Etapa de Acceso (A1). Estandarización uniforme sin adaptaciones previas ni flexibilidad cognitiva.' },
                { level: 'A2', theory: 'Diversificación Básica', samr: 'Aumento', points: { tech: 1, ped: 2, content: 2 }, text: `Busco y comparto recursos complementarios en formato de audio y video preexistentes para apoyar a los estudiantes que tienen dificultades con la lectura.`, explanation: 'Etapa de Adopción (A2). Integra materiales digitales ajenos para dar alternativas de consumo de información.' },
                { level: 'B1', theory: 'Adaptación Inclusiva', samr: 'Modificación', points: { tech: 2, ped: 2, content: 2 }, text: `Diseño el material base estructurando títulos legibles y genero de forma manual una alternativa en versión audio leída por mí para facilitar la comprensión.`, explanation: 'Etapa de Adaptación (B1). Modifica los canales de acceso mediante diseño de materiales propios multimodales alternativos.' },
                { level: 'B2', theory: 'Apropiación Accesible', samr: 'Modificación', points: { tech: 2, ped: 3, content: 3 }, text: `Estructuro los materiales con contrastes de colores validados por pautas WCAG, agrego textos alternativos detallados en imágenes y subo el recurso en formatos editables y configurables.`, explanation: 'Etapa de Apropiación (B2). Adopta estándares de accesibilidad digital de forma proactiva para remover barreras físicas e intelectuales de lectura.' },
                { level: 'C1', theory: 'Diseño Universal (DUA)', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 3 }, text: `Diseño un Entorno Personal de Aprendizaje (PLE) interactivo que cumple con las pautas DUA, ofreciendo múltiples opciones de representación, expresión y motivación de manera nativa.`, explanation: 'Etapa de Creación (C1). Líder instruccional. Estructura el ecosistema educativo bajo el marco del Diseño Universal para el Aprendizaje, promoviendo la inclusión activa.' },
                { level: 'C2', theory: 'Codiseño Co-creativo', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 4 }, text: `Co-diseño el entorno digital junto con los estudiantes utilizando interfaces adaptativas controladas por voz, sistemas de lectura inmersiva inteligente y adaptaciones en tiempo real para necesidades específicas.`, explanation: 'Etapa de Transformación (C2). Redefinición extrema. Incorpora metodologías participativas y tecnologías asistivas avanzadas de forma co-creativa.' }
            ]
        })
    },
    {
        id: 'connectivism_ple',
        title: 'Conectivismo y Redes de Aprendizaje (PLE)',
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>`,
        generate: (sub, aud, chal) => ({
            context: `Al estructurar un ecosistema de aprendizaje digital bajo el Conectivismo de Siemens para ${sub} con ${aud}, ${chal}. ¿Cómo diseñas las actividades para fomentar el Entorno Personal de Aprendizaje (PLE) de los estudiantes?`,
            options: [
                { level: 'A1', theory: 'Transmisión Lineal', samr: 'Sustitución', points: { tech: 1, ped: 1, content: 2 }, text: `Les proporciono una lista cerrada de enlaces estáticos y carpetas compartidas con lecturas obligatorias preseleccionadas por mí.`, explanation: 'Etapa de Acceso (A1). Consumo pasivo y centralización de la información por parte del docente.' },
                { level: 'A2', theory: 'Exploración Externa', samr: 'Aumento', points: { tech: 1, ped: 2, content: 2 }, text: `Recomiendo que exploren una serie de portales y blogs educativos de referencia externa que seleccioné previamente para complementar la clase.`, explanation: 'Etapa de Adopción (A2). Exploración instrumental básica de repositorios preexistentes para complementar el aprendizaje.' },
                { level: 'B1', theory: 'Curación Colaborativa', samr: 'Modificación', points: { tech: 2, ped: 2, content: 2 }, text: `Enseño técnicas de búsqueda avanzada y les pido que agrupen y clasifiquen enlaces en un marcador social o tablero compartido por todo el grupo.`, explanation: 'Etapa de Adaptación (B1). Integra curación digital y colaboración básica en red para estructurar colectivamente el saber.' },
                { level: 'B2', theory: 'Curación Crítica', samr: 'Modificación', points: { tech: 2, ped: 3, content: 3 }, text: `Los estudiantes curan contenidos críticos de forma autónoma en tableros temáticos digitales, agregando justificaciones teóricas sobre la validez de las fuentes.`, explanation: 'Etapa de Apropiación (B2). Fomenta habilidades avanzadas de curación crítica, metadatos y gestión de la información digital.' },
                { level: 'C1', theory: 'Diseño PLE Autónomo', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 3 }, text: `Cada estudiante diseña su propio PLE enlazando lectores RSS, redes profesionales y repositorios personales para gestionar de forma autónoma su red de conocimiento.`, explanation: 'Etapa de Creación (C1). Empodera al estudiante para crear y gestionar de forma autónoma su propia red de aprendizaje continuo en la web.' },
                { level: 'C2', theory: 'Comunidades de Práctica', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 4 }, text: `Orquesto una comunidad de práctica abierta donde los estudiantes conectar sus PLEs con expertos y redes externas, co-diseñando foros globales de discusión y compartiendo saberes en red.`, explanation: 'Etapa de Transformación (C2). Redefinición conectivista plena (Siemens). El aprendizaje ocurre de forma distribuida en nodos externos conectados al medio global.' }
            ]
        })
    },
    {
        id: 'cdd_creation',
        title: 'Creación y Aula Invertida',
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>`,
        generate: (sub, aud, chal) => ({
            context: `Implementas la estrategia 'Flipped Classroom' en ${sub} para ${aud}, pero ${chal}. ¿Cómo movilizas la creación de recursos digitales para aprovechar la fase sincrónica?`,
            options: [
                { level: 'A1', theory: 'Clase Reversada Ineficaz', samr: 'Sustitución', points: { tech: 1, ped: 1, content: 2 }, text: `Asigno la lectura de un libro en casa y dedico todo el espacio presencial a dictar una clase teórica expositiva tradicional sobre las lecturas.`, explanation: 'Etapa de Acceso (A1). Aula tradicional que solo traslada el soporte físico a digital sin innovación pedagógica.' },
                { level: 'A2', theory: 'Exposición Asincrónica', samr: 'Aumento', points: { tech: 1, ped: 2, content: 2 }, text: `Grabo explicaciones teóricas en video para que los estudiantes las revisen antes y uso el tiempo presencial para resolver dudas de manera espontánea.`, explanation: 'Etapa de Adopción (A2). Exploración instrumental básica de la fase asincrónica; la interacción sincrónica sigue siendo reactiva.' },
                { level: 'B1', theory: 'Resolución Guiada', samr: 'Modificación', points: { tech: 2, ped: 2, content: 2 }, text: `Envío videos explicativos con preguntas interactivas y uso las estadísticas de respuestas para guiar una resolución de problemas colaborativa en la clase.`, explanation: 'Etapa de Adaptación (B1). Integra la analítica de aprendizaje asincrónica para optimizar la toma de decisiones y andamiar la fase sincrónica.' },
                { level: 'B2', theory: 'Estaciones Difeerenciadas', samr: 'Modificación', points: { tech: 2, ped: 3, content: 3 }, text: `Diseño cápsulas interactivas con rutas y organizo la sesión presencial en estaciones de trabajo diferenciadas con recursos tecnológicos según los perfiles detectados.`, explanation: 'Etapa de Apropiación (B2). Estructura dinámicas de diversificación tecnológica situadas, usando dispositivos de forma diferenciada.' },
                { level: 'C1', theory: 'Co-creación Activa', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 3 }, text: `Habiendo revisado la teoría autónomamente, los estudiantes dedican la sesión presencial a co-diseñar y evaluar de forma cruzada artefactos digitales interactivos.`, explanation: 'Etapa de Creación (C1). Fomenta el aprendizaje activo, la co-creación y la evaluación entre pares mediante el diseño colaborativo de recursos digitales.' },
                { level: 'C2', theory: 'Makerspace Conectado', samr: 'Redefinición', points: { tech: 3, ped: 3, content: 4 }, text: `La sesión presencial se convierte en un makerspace de desarrollo ágil de prototipos donde estudiantes validan sus recursos digitales con usuarios reales del entorno social.`, explanation: 'Etapa de Transformación (C2). Transforma el aula en un laboratorio de innovación abierta y aprendizaje en servicio conectado con el medio local.' }
            ]
        })
    }
];

// App State Variables
let activeQuestions = [];
let currentQuestionIndex = -1;
let selectedAnswers = [];
let speechRate = 0.95;
let studentEmail = "";
let isTransitioning = false;

// Accessibility & View States
let isHoverSpeechEnabled = false;
let hoverSpeechTimeout = null;
let lastSpokenElement = null;
let isDashboardActive = false;
let isDashboardAuthenticated = false;

// Audio Context for UI Sounds
let audioCtx = null;

// Speech Synthesis
const synth = window.speechSynthesis;
let currentSpeechUtterance = null;
let activeSpeakerButton = null;

// ==========================================
// DYNAMIC AUDIO SYNTHESIZER
// ==========================================
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playCardSelectSound() {
    try {
        initAudio();
        if (!audioCtx) return;
        
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.type = 'sine';
        // Snappy pop select tone
        osc.frequency.setValueAtTime(600, audioCtx.currentTime); 
        osc.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 0.06);
        
        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.06);
    } catch (e) {
        console.warn('Web Audio API error', e);
    }
}

function playNavigationSound() {
    try {
        initAudio();
        if (!audioCtx) return;
        
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.setValueAtTime(660, audioCtx.currentTime + 0.06);
        
        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.005, audioCtx.currentTime + 0.12);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.12);
    } catch (e) {
        console.warn('Web Audio API error', e);
    }
}

// ==========================================
// ACCESSIBILITY LOGIC (THEME & FONTS & HOVER READER)
// ==========================================
let currentFontScale = 1.0;

function initAccessibility() {
    // 1. Font scale sizing
    const increaseBtn = document.getElementById('font-increase-btn');
    const decreaseBtn = document.getElementById('font-decrease-btn');
    const resetBtn = document.getElementById('font-reset-btn');

    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => {
            if (currentFontScale < 1.4) {
                currentFontScale += 0.1;
                updateFontScale();
            }
        });
    }

    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => {
            if (currentFontScale > 0.8) {
                currentFontScale -= 0.1;
                updateFontScale();
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            currentFontScale = 1.0;
            updateFontScale();
        });
    }

    // 2. Dark/Light Mode Theme
    const themeBtn = document.getElementById('theme-toggle-btn');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    let savedTheme = localStorage.getItem('cdd-theme');
    if (!savedTheme) {
        savedTheme = systemPrefersDark.matches ? 'dark' : 'light';
    }
    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || (systemPrefersDark.matches ? 'dark' : 'light');
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
        });
    }

    // 3. Hover/Focus Automatic Immersive Reader Toggle
    const readerBtn = document.getElementById('reader-toggle-btn');
    if (readerBtn) {
        readerBtn.addEventListener('click', () => {
            isHoverSpeechEnabled = !isHoverSpeechEnabled;
            readerBtn.classList.toggle('reader-active', isHoverSpeechEnabled);
            initAudio();
            playNavigationSound();
            
            if (isHoverSpeechEnabled) {
                speakText("Lector por paso activado. Apunta o enfoca un elemento para escucharlo.", readerBtn);
            } else {
                stopSpeech();
                clearSpeakingHighlights();
                speakText("Lector por paso desactivado.", readerBtn);
            }
        });
    }

    // 4. Teacher Dashboard Toggle Button
    const dashboardBtn = document.getElementById('dashboard-toggle-btn');
    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', () => {
            stopSpeech();
            initAudio();
            playNavigationSound();
            
            isDashboardActive = !isDashboardActive;
            dashboardBtn.classList.toggle('dashboard-active', isDashboardActive);
            
            if (isDashboardActive) {
                if (isDashboardAuthenticated) {
                    renderDashboard();
                } else {
                    renderDashboardLogin();
                }
            } else {
                if (studentEmail) {
                    renderWelcome();
                } else {
                    renderLogin();
                }
            }
        });
    }

    // Clean voice synth when leaving/closing
    window.addEventListener('beforeunload', stopSpeech);

    setupHoverSpeechListeners(document.querySelector('.app-header'));
    setupHoverSpeechListeners(document.querySelector('.a11y-bar'));
}

function updateFontScale() {
    document.documentElement.style.setProperty('--body-font-size', `${currentFontScale}rem`);
    initAudio();
    playNavigationSound();
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('cdd-theme', theme);
    
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
        if (theme === 'dark') {
            themeIcon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
        } else {
            themeIcon.innerHTML = `
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="18.36" x2="5.64" y2="16.94"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            `;
        }
    }
}

// ==========================================
// HOVER / FOCUS READER CONTROLLERS
// ==========================================
function clearSpeakingHighlights() {
    document.querySelectorAll('[data-speaking="true"]').forEach(el => {
        el.removeAttribute('data-speaking');
    });
}

function handleElementHoverOrFocus(element, text) {
    if (!isHoverSpeechEnabled) return;
    if (lastSpokenElement === element && synth.speaking) return;

    clearTimeout(hoverSpeechTimeout);
    hoverSpeechTimeout = setTimeout(() => {
        clearSpeakingHighlights();
        element.setAttribute('data-speaking', 'true');
        lastSpokenElement = element;
        
        speakText(text, null, () => {
            element.removeAttribute('data-speaking');
        });
    }, 220); 
}

function setupHoverSpeechListeners(container) {
    if (!container) return;
    
    const elements = container.querySelectorAll('h1, h2, h3, h4, p, li, th, td, .option-card, .btn-primary, .btn-secondary, .btn-restart, .tag-chip, .level-badge, .review-item-choice, .review-theoretical-desc, .class-continuation-banner, textarea, input');
    
    elements.forEach(el => {
        let text = '';
        if (el.classList.contains('option-card')) {
            const optTextEl = el.querySelector('.option-text');
            text = `Opción de decisión: ${optTextEl ? optTextEl.innerText : el.innerText}`;
        } else if (el.tagName === 'INPUT' && el.type === 'email') {
            text = `Casilla de texto. Ingresa tu correo institucional U de C para registrar tu diagnóstico.`;
        } else if (el.classList.contains('class-continuation-banner')) {
            const qEl = el.querySelector('.class-continuation-question');
            text = `Pregunta desafiante de continuación de clases. ${qEl ? qEl.innerText : el.innerText}`;
        } else if (el.classList.contains('tag-chip')) {
            text = `Eje estratégico: ${el.innerText}`;
        } else if (el.classList.contains('metric-card')) {
            const val = el.querySelector('.metric-value');
            const tit = el.querySelector('.metric-title');
            text = `Métrica del curso: ${tit ? tit.innerText : ''}, valor: ${val ? val.innerText : ''}`;
        } else {
            text = el.innerText;
        }

        if (!text.trim()) return;

        // mouseenter
        el.addEventListener('mouseenter', () => {
            handleElementHoverOrFocus(el, text);
        });
        
        // mouseleave
        el.addEventListener('mouseleave', () => {
            clearTimeout(hoverSpeechTimeout);
            if (lastSpokenElement === el) {
                stopSpeech();
                clearSpeakingHighlights();
            }
        });
    });
}

// Global Capture Focus/Blur Event Listeners for Keyboard Navigation (WCAG 2.1)
document.addEventListener('focus', (e) => {
    if (!isHoverSpeechEnabled) return;
    const el = e.target;
    
    // Check if the element is focusable and we want to read it
    const focusableSelectors = 'h1, h2, h3, h4, p, li, th, td, .option-card, .btn-primary, .btn-secondary, .btn-restart, .tag-chip, .level-badge, .review-item-choice, .review-theoretical-desc, .class-continuation-banner, textarea, input, [tabindex="0"]';
    if (!el.matches(focusableSelectors)) return;
    
    let text = '';
    if (el.classList.contains('option-card')) {
        const optTextEl = el.querySelector('.option-text');
        text = `Opción de decisión: ${optTextEl ? optTextEl.innerText : el.innerText}`;
    } else if (el.tagName === 'INPUT' && el.type === 'email') {
        text = `Casilla de texto. Ingresa tu correo de la Universidad de Concepción para registrar tu diagnóstico.`;
    } else if (el.tagName === 'INPUT' && el.type === 'password') {
        text = `Casilla de contraseña para el docente.`;
    } else if (el.classList.contains('class-continuation-banner')) {
        const qEl = el.querySelector('.class-continuation-question');
        text = `Pregunta desafiante de continuación de clases. ${qEl ? qEl.innerText : el.innerText}`;
    } else if (el.classList.contains('tag-chip')) {
        text = `Eje estratégico: ${el.innerText}`;
    } else if (el.classList.contains('metric-card')) {
        const val = el.querySelector('.metric-value');
        const tit = el.querySelector('.metric-title');
        text = `Métrica del curso: ${tit ? tit.innerText : ''}, valor: ${val ? val.innerText : ''}`;
    } else {
        text = el.innerText || el.getAttribute('aria-label') || el.title || '';
    }

    if (!text.trim()) return;

    clearTimeout(hoverSpeechTimeout);
    hoverSpeechTimeout = setTimeout(() => {
        clearSpeakingHighlights();
        el.setAttribute('data-speaking', 'true');
        lastSpokenElement = el;
        
        speakText(text, null, () => {
            el.removeAttribute('data-speaking');
        });
    }, 150); // Snappy 150ms delay for fluid keyboard navigation
}, true);

document.addEventListener('blur', (e) => {
    clearTimeout(hoverSpeechTimeout);
    const el = e.target;
    if (lastSpokenElement === el) {
        stopSpeech();
        clearSpeakingHighlights();
    }
}, true);

// ==========================================
// VOICE SYNTHESIS (TTS) BASE
// ==========================================
function stopSpeech() {
    if (synth && synth.speaking) {
        synth.cancel();
    }
    if (activeSpeakerButton) {
        activeSpeakerButton.classList.remove('speaking-active');
        activeSpeakerButton = null;
    }
}

function getSpanishVoice() {
    if (!synth) return null;
    const voices = synth.getVoices();
    
    // Prioritize Latin American Spanish voices
    const latamCodes = ['es-MX', 'es-CL', 'es-AR', 'es-CO', 'es-PE', 'es-US', 'es-419'];
    for (const code of latamCodes) {
        const found = voices.find(v => v.lang.toLowerCase() === code.toLowerCase() || v.lang.toLowerCase().startsWith(code.toLowerCase()));
        if (found) return found;
    }
    
    // Fallback to any Spanish voice starting with 'es'
    let voice = voices.find(v => v.lang.startsWith('es-') || v.lang === 'es');
    if (!voice) {
        voice = voices.find(v => v.lang.includes('es') || v.lang.includes('ES'));
    }
    return voice || null;
}

function speakText(text, btnElement, onEndCallback = null) {
    if (!('speechSynthesis' in window)) {
        return;
    }

    if (activeSpeakerButton === btnElement && synth.speaking) {
        stopSpeech();
        return;
    }

    stopSpeech(); 

    currentSpeechUtterance = new SpeechSynthesisUtterance(text);
    const espVoice = getSpanishVoice();
    if (espVoice) {
        currentSpeechUtterance.voice = espVoice;
    }
    currentSpeechUtterance.lang = 'es-ES';
    currentSpeechUtterance.rate = speechRate;

    activeSpeakerButton = btnElement;
    currentSpeechUtterance.onstart = () => {
        if (activeSpeakerButton) activeSpeakerButton.classList.add('speaking-active');
    };

    currentSpeechUtterance.onend = () => {
        if (activeSpeakerButton) activeSpeakerButton.classList.remove('speaking-active');
        activeSpeakerButton = null;
        if (onEndCallback) onEndCallback();
    };

    currentSpeechUtterance.onerror = () => {
        if (activeSpeakerButton) activeSpeakerButton.classList.remove('speaking-active');
        activeSpeakerButton = null;
        if (onEndCallback) onEndCallback();
    };

    synth.speak(currentSpeechUtterance);
}

// ==========================================
// CASE GENERATOR
// ==========================================
function generateTest(numberOfQuestions = 5) {
    let selectedQuestions = [];
    let shuffledTemplates = [...theoreticalTemplates].sort(() => 0.5 - Math.random());
    
    for (let i = 0; i < Math.min(numberOfQuestions, shuffledTemplates.length); i++) {
        let sub = subjects[Math.floor(Math.random() * subjects.length)];
        let aud = audiences[Math.floor(Math.random() * audiences.length)];
        let chal = challenges[Math.floor(Math.random() * challenges.length)];
        
        let qData = shuffledTemplates[i].generate(sub, aud, chal);
        
        selectedQuestions.push({
            id: `q_gen_${i}`,
            templateId: shuffledTemplates[i].id,
            title: shuffledTemplates[i].title,
            context: qData.context,
            icon: shuffledTemplates[i].icon,
            options: qData.options
        });
    }
    return selectedQuestions;
}

// ==========================================
// VIEW CONTROLLER
// ==========================================
const appContent = document.getElementById('app-content');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

function initApp() {
    initAccessibility();
    renderLogin();
}

function renderDashboardLogin() {
    stopSpeech();
    progressContainer.style.display = 'none';
    
    appContent.innerHTML = `
        <div class="login-card fade-in">
            <h2 class="welcome-lead" tabindex="0">
                Acceso Exclusivo para el Docente / Administrador
            </h2>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem; font-size: 0.9rem;" tabindex="0">
                Por favor, ingrese sus credenciales para acceder a la analítica de estudiantes.
            </p>
            
            <div class="reflection-box" style="margin-bottom: 1.5rem; text-align: left;">
                <div class="input-group" style="margin-bottom: 1rem;">
                    <label for="admin-email-input" class="input-label" tabindex="0">Usuario (Correo):</label>
                    <input 
                        type="email" 
                        id="admin-email-input" 
                        class="input-field" 
                        placeholder="profesor@udec.cl" 
                        value="profesor@udec.cl"
                        aria-required="true"
                    >
                </div>
                <div class="input-group">
                    <label for="admin-password-input" class="input-label" tabindex="0">Clave de Acceso:</label>
                    <input 
                        type="password" 
                        id="admin-password-input" 
                        class="input-field" 
                        placeholder="••••••••" 
                        aria-required="true"
                    >
                    <p id="admin-error" class="error-message" role="alert" tabindex="0" style="display: none; color: hsl(0, 85%, 60%); font-weight: 500; font-size: 0.85rem; margin-top: 8px;">
                        Error: Credenciales incorrectas. Verifique e intente nuevamente.
                    </p>
                </div>
            </div>
            
            <div style="display: flex; gap: 10px;">
                <button id="admin-back-btn" class="btn-secondary" style="flex: 1;" aria-label="Volver al inicio">
                    Volver
                </button>
                <button id="admin-login-submit-btn" class="btn-primary" style="flex: 2;" aria-label="Iniciar sesión administrador">
                    Iniciar Sesión
                </button>
            </div>
        </div>
    `;

    const emailInput = document.getElementById('admin-email-input');
    const passwordInput = document.getElementById('admin-password-input');
    const submitBtn = document.getElementById('admin-login-submit-btn');
    const backBtn = document.getElementById('admin-back-btn');
    const errorMsg = document.getElementById('admin-error');

    const handleAdminLogin = () => {
        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value.trim();

        if (email === 'profesor@udec.cl' && password === 'udec_cdd_2026') {
            isDashboardAuthenticated = true;
            playNavigationSound();
            renderDashboard();
        } else {
            playNavigationSound();
            errorMsg.style.display = 'block';
            passwordInput.focus();
            if (isHoverSpeechEnabled) {
                speakText("Error: Credenciales incorrectas. Verifique e intente nuevamente.", null);
            }
        }
    };

    submitBtn.addEventListener('click', handleAdminLogin);
    backBtn.addEventListener('click', () => {
        isDashboardActive = false;
        const dashboardBtn = document.getElementById('dashboard-toggle-btn');
        if (dashboardBtn) dashboardBtn.classList.remove('dashboard-active');
        playNavigationSound();
        if (studentEmail) {
            renderWelcome();
        } else {
            renderLogin();
        }
    });

    passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleAdminLogin();
        }
    });

    setupHoverSpeechListeners(appContent);
    setTimeout(() => passwordInput.focus(), 100);
}

// 1. Login View (Gate udec.cl)
function renderLogin() {
    stopSpeech();
    isDashboardActive = false;
    const dashboardBtn = document.getElementById('dashboard-toggle-btn');
    if (dashboardBtn) dashboardBtn.classList.remove('dashboard-active');
    
    progressContainer.style.display = 'none';
    
    appContent.innerHTML = `
        <div class="login-card fade-in">
            <h2 class="welcome-lead" tabindex="0">
                Bienvenido al Diagnóstico de Competencia Digital Docente. Por favor, ingresa tu correo institucional para comenzar.
            </h2>
            
            <div class="reflection-box" style="margin-bottom: 1.5rem;">
                <div class="input-group">
                    <label for="student-email-input" class="input-label" tabindex="0">Correo Institucional UdeC:</label>
                    <input 
                        type="email" 
                        id="student-email-input" 
                        class="input-field" 
                        placeholder="ejemplo@udec.cl" 
                        aria-required="true"
                    >
                    <p id="email-error" class="error-message" role="alert" tabindex="0">
                        Error: Debes ingresar un correo válido de la Universidad de Concepción (@udec.cl).
                    </p>
                </div>
            </div>
            
            <button id="login-submit-btn" class="btn-primary" style="width: 100%;" aria-label="Ingresar e iniciar el diagnóstico">
                Ingresar al Sistema
            </button>
        </div>
    `;

    const emailInput = document.getElementById('student-email-input');
    const submitBtn = document.getElementById('login-submit-btn');
    const errorMsg = document.getElementById('email-error');

    const handleLogin = () => {
        const email = emailInput.value.trim().toLowerCase();
        // Regex validation for udec.cl
        const udecRegex = /^[a-zA-Z0-9._%+-]+@udec\.cl$/;
        
        if (udecRegex.test(email)) {
            studentEmail = email;
            playNavigationSound();
            renderWelcome();
        } else {
            playNavigationSound();
            errorMsg.style.display = 'block';
            emailInput.focus();
            if (isHoverSpeechEnabled) {
                speakText("Error: Debes ingresar un correo válido de la Universidad de Concepción, que termine en arroba udec punto ce ele.", null);
            }
        }
    };

    submitBtn.addEventListener('click', handleLogin);
    emailInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });

    setupHoverSpeechListeners(appContent);
    setTimeout(() => emailInput.focus(), 100);
}

// 2. Welcome View
function renderWelcome() {
    stopSpeech();
    progressContainer.style.display = 'none';
    
    appContent.innerHTML = `
        <div class="welcome-card fade-in">
            <h2 class="welcome-lead" tabindex="0" style="margin-bottom: 1rem;">
                Sesión Iniciada: <strong style="color: var(--primary);">${studentEmail}</strong>
            </h2>
            <p style="color: var(--text-muted); margin-bottom: 2rem; font-size: 0.95rem;" tabindex="0">
                Alineado al marco europeo DigCompEdu, al Marco Orientador de Competencias Digitales Docentes (MOCDD Chile), y a los modelos tecno-pedagógicos TPACK, SAMR y ASSURE. Teorías de aprendizaje: Cognitivismo, Constructivismo y Conectivismo. El DUA se considera como marco de diseño transversal.
            </p>
            
            <div class="feature-alert" role="region" aria-label="Características del diagnóstico" tabindex="0">
                <p class="feature-alert-title">Instrucciones del Diagnóstico:</p>
                <ul class="feature-list">
                    <li class="feature-item" tabindex="0">Evaluarás 5 casos prácticos situados basados en teorías de aprendizaje y modelos didácticos digitales.</li>
                    <li class="feature-item" tabindex="0">Las opciones han sido redactadas para minimizar sesgos y evitar que el participante identifique niveles de desempeño predeterminados.</li>
                    <li class="feature-item" tabindex="0">Al final del reporte visual, recibirás una pregunta reflexiva desafiante y personalizada de continuación de clases.</li>
                    <li class="feature-item" tabindex="0">Tus resultados serán registrados para el análisis y retroalimentación pedagógica del docente.</li>
                </ul>
            </div>
            
            <button id="start-survey-btn" class="btn-primary" aria-label="Comenzar autoevaluación digital">
                Comenzar Diagnóstico
            </button>
        </div>
    `;

    document.getElementById('start-survey-btn').addEventListener('click', () => {
        initAudio();
        playNavigationSound();
        startSurvey();
    });

    setupHoverSpeechListeners(appContent);
}

function startSurvey() {
    isTransitioning = false;
    activeQuestions = generateTest(5);
    currentQuestionIndex = 0;
    selectedAnswers = [];
    progressContainer.style.display = 'block';
    renderQuestion();
}

function renderQuestion() {
    stopSpeech();
    const q = activeQuestions[currentQuestionIndex];
    updateProgressBar();

    const optionsWithIndices = q.options.map((opt, i) => ({ opt, originalIndex: i }));
    const scrambled = [...optionsWithIndices].sort(() => Math.random() - 0.5);

    let optionsHtml = '';
    scrambled.forEach((item, index) => {
        optionsHtml += `
            <div 
                role="radio" 
                aria-checked="false"
                tabindex="0"
                class="option-card"
                data-payload="${encodeURIComponent(JSON.stringify({ ...item.opt, originalIndex: item.originalIndex }))}"
                aria-label="Opción ${index + 1}: ${item.opt.text}"
            >
                <div class="option-radio" aria-hidden="true"></div>
                <div class="option-text">
                    ${item.opt.text}
                </div>
            </div>
        `;
    });

    appContent.innerHTML = `
        <div class="fade-in">
            <div class="question-header">
                <h2 id="question-title" class="question-title" tabindex="0">Pregunta ${currentQuestionIndex + 1} de ${activeQuestions.length}: ${q.title}</h2>
                <div class="audio-controls-panel">
                    <span class="speed-slider-label">Voz:</span>
                    <input type="range" id="speech-speed" class="speed-slider" min="0.6" max="1.5" step="0.1" value="${speechRate}" aria-label="Velocidad del lector de voz">
                    <button 
                        id="tts-question-btn" 
                        class="btn-audio" 
                        title="Escuchar caso y opciones" 
                        aria-label="Escuchar caso y opciones de respuesta"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="case-box">
                <div class="case-icon-wrapper" aria-hidden="true">
                    ${q.icon}
                </div>
                <p id="question-context" class="case-text" tabindex="0">
                    ${q.context}
                </p>
            </div>

            <div class="options-group" role="radiogroup" aria-labelledby="question-title">
                ${optionsHtml}
            </div>
        </div>
    `;

    const cards = appContent.querySelectorAll('.option-card');
    cards.forEach(card => {
        card.addEventListener('click', () => handleOptionSelection(card));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOptionSelection(card);
            }
        });
    });

    const speedInput = document.getElementById('speech-speed');
    speedInput.addEventListener('input', (e) => {
        speechRate = parseFloat(e.target.value);
        if (synth.speaking && activeSpeakerButton) {
            triggerTTSQuestion();
        }
    });

    const ttsBtn = document.getElementById('tts-question-btn');
    ttsBtn.addEventListener('click', () => {
        triggerTTSQuestion();
    });

    setupHoverSpeechListeners(appContent);

    setTimeout(() => {
        if (cards.length > 0) cards[0].focus();
    }, 100);
}

function triggerTTSQuestion() {
    const q = activeQuestions[currentQuestionIndex];
    const cards = appContent.querySelectorAll('.option-card .option-text');
    let textToRead = `Pregunta ${currentQuestionIndex + 1} de ${activeQuestions.length}. Título: ${q.title}. Situación: ${q.context}. Opciones de decisión: `;
    cards.forEach((el, index) => {
        textToRead += `Opción ${index + 1}: ${el.innerText}. `;
    });
    
    const btn = document.getElementById('tts-question-btn');
    speakText(textToRead, btn);
}

function handleOptionSelection(cardElement) {
    if (isTransitioning) return;
    isTransitioning = true;

    stopSpeech();
    playCardSelectSound();
    
    const siblings = appContent.querySelectorAll('.option-card');
    siblings.forEach(el => {
        el.classList.remove('selected');
        el.setAttribute('aria-checked', 'false');
    });
    
    cardElement.classList.add('selected');
    cardElement.setAttribute('aria-checked', 'true');
    
    let data;
    try {
        data = JSON.parse(decodeURIComponent(cardElement.getAttribute('data-payload')));
    } catch (e) {
        console.error("Error decoding option payload:", e);
        isTransitioning = false; // Reset lock on error
        return;
    }
    
    setTimeout(() => {
        selectedAnswers.push({
            questionId: activeQuestions[currentQuestionIndex].id,
            templateId: activeQuestions[currentQuestionIndex].templateId,
            questionTitle: activeQuestions[currentQuestionIndex].title,
            questionContext: activeQuestions[currentQuestionIndex].context,
            choiceText: data.text,
            level: data.level,
            theory: data.theory,
            samr: data.samr,
            explanation: data.explanation,
            points: data.points
        });
        
        isTransitioning = false;
        if (currentQuestionIndex < activeQuestions.length - 1) {
            currentQuestionIndex++;
            renderQuestion();
        } else {
            renderResults();
        }
    }, 380);
}

function updateProgressBar() {
    progressBar.style.width = `${(currentQuestionIndex / activeQuestions.length) * 100}%`;
    progressText.innerText = `${currentQuestionIndex + 1} / ${activeQuestions.length}`;
}

// ==========================================
// METACOGNITIVE QUESTION GENERATOR
// ==========================================
function generatePersonalizedReflectiveQuestion(metrics) {
    const avgLevel = metrics.level;
    
    if (avgLevel.includes('A1')) {
        return "Dado que tu perfil actual se sitúa en Novicio (A1), enfocado principalmente en la transmisión instrumental y tareas de sustitución simple de soportes, ¿cómo planificas expandir tu práctica didáctica digital para que tus estudiantes usen las tecnologías como creadores activos y no solo como consumidores pasivos en tu asignatura?";
    } else if (avgLevel.includes('A2')) {
        return "Con un nivel de Explorador (A2), has comenzado a incorporar recursos digitales de forma guiada para enriquecer la motivación del aula. ¿De qué manera podrías dar el salto pedagógico y pasar de proponer recursos existentes a diseñar y co-crear tus propios materiales interactivos alineados a los objetivos del currículum?";
    } else if (avgLevel.includes('B1')) {
        return "Tu perfil de Integrador (B1) demuestra una adaptación e integración activa de recursos en el currículum. Siendo esta una etapa intermedia de maestría, ¿cuáles consideras que son las principales tensiones didácticas que enfrentas al pasar de 'Modificar' actividades a 'Redefinir' completamente el espacio de aprendizaje en tu planificación?";
    } else if (avgLevel.includes('B2')) {
        return "Con un nivel de Experto (B2), utilizas la tecnología de forma contextualizada y estratégica en el aula. ¿Cómo podrías enriquecer tus próximas planificaciones incorporando andamiajes universales de accesibilidad (DUA) que garanticen múltiples formas de representación y expresión para todos tus alumnos de manera nativa?";
    } else if (avgLevel.includes('C1')) {
        return "Como Líder (C1) en la creación de recursos inclusivos y andamiajes adaptativos, ¿cuál consideras que es tu rol estratégico y de mentoría en el desarrollo profesional digital de tus pares docentes dentro del establecimiento, ayudándolos a transitar desde niveles instrumentales (A1/A2) hacia la innovación?";
    } else { // C2
        return "Como Pionero (C2) en la transformación digital y codiseño abierto conectado, ¿cuál es el principal desafío que visualizas al integrar tecnologías emergentes de vanguardia para conectarlas de forma efectiva con el aprendizaje en servicio y resolver problemáticas de tu comunidad escolar?";
    }
}

function calculateMetrics() {
    let counts = { 'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0, 'C2': 0 };
    let totalT = 0, totalP = 0, totalC = 0;
    let samrCounts = { 'Sustitución': 0, 'Aumento': 0, 'Modificación': 0, 'Redefinición': 0 };

    selectedAnswers.forEach(ans => {
        counts[ans.level]++;
        totalT += ans.points.tech;
        totalP += ans.points.ped;
        totalC += ans.points.content;
        
        if (ans.samr === 'Sustitución') samrCounts['Sustitución']++;
        else if (ans.samr === 'Aumento') samrCounts['Aumento']++;
        else if (ans.samr === 'Modificación') samrCounts['Modificación']++;
        else if (ans.samr === 'Redefinición') samrCounts['Redefinición']++;
    });

    // Determine level based on highest frequency (MOCDD Chile stages)
    let predominant = 'A1';
    let maxVal = -1;
    Object.keys(counts).forEach(lvl => {
        if (counts[lvl] > maxVal) {
            maxVal = counts[lvl];
            predominant = lvl;
        }
    });

    let levelText = '';
    let levelDesc = '';
    if (predominant === 'A1') {
        levelText = 'A1 - Novicio (Acceso)';
        levelDesc = 'Uso mayormente instrumental pasivo de la tecnología para la sustitución analógica simple.';
    } else if (predominant === 'A2') {
        levelText = 'A2 - Explorador (Adopción)';
        levelDesc = 'Exploración de materiales existentes con fines motivacionales sin planeación estructural compleja.';
    } else if (predominant === 'B1') {
        levelText = 'B1 - Integrador (Adaptación)';
        levelDesc = 'Integración consciente y adaptación de andamiajes colaborativos y multimedia.';
    } else if (predominant === 'B2') {
        levelText = 'B2 - Experto (Apropiación)';
        levelDesc = 'Uso contextualizado y diseño dinámico personalizado de evaluación y material digital.';
    } else if (predominant === 'C1') {
        levelText = 'C1 - Líder (Creación)';
        levelDesc = 'Diseña y promueve recursos inclusivos DUA, guiando la integración digital en la comunidad.';
    } else {
        levelText = 'C2 - Pionero (Transformación)';
        levelDesc = 'Redefine metodologías con tecnologías disruptivas conectando el aula con el entorno social.';
    }

    return {
        level: levelText,
        badge: predominant,
        desc: levelDesc,
        tpack: [totalC, totalP, totalT],
        samrData: [samrCounts['Sustitución'] + samrCounts['Aumento'], samrCounts['Modificación'], samrCounts['Redefinición']]
    };
}

// ==========================================
// RESULTS & LOCAL STORAGE DATA REGISTER
// ==========================================
function renderResults() {
    stopSpeech();
    progressContainer.style.display = 'none';
    const metrics = calculateMetrics();

    // 1. Dynamic generation of custom reflective question
    const reflectionQuestion = generatePersonalizedReflectiveQuestion(metrics);

    // 2. Save student results to localStorage database
    const attemptData = {
        email: studentEmail,
        timestamp: new Date().toLocaleString(),
        metrics: {
            level: metrics.level,
            badge: metrics.badge,
            desc: metrics.desc,
            tpack: metrics.tpack,
            samrData: metrics.samrData
        },
        answers: selectedAnswers.map(ans => ({
            title: ans.questionTitle,
            templateId: ans.templateId,
            level: ans.level,
            choiceText: ans.choiceText,
            explanation: ans.explanation,
            theory: ans.theory
        })),
        reflection: reflectionQuestion
    };

    let currentRecords = [];
    try {
        currentRecords = JSON.parse(localStorage.getItem('udec-cdd-results')) || [];
    } catch (e) {
        currentRecords = [];
    }
    // Avoid duplicate records for identical sessions if reloading
    const duplicate = currentRecords.find(r => r.email === studentEmail && r.timestamp === attemptData.timestamp);
    if (!duplicate) {
        currentRecords.push(attemptData);
        localStorage.setItem('udec-cdd-results', JSON.stringify(currentRecords));
    }

    // Compile ASSURE timeline HTML and spoken accessibility summary (WCAG 2.1)
    let assureHtml = '';
    let assureSummaryText = 'Resultados del Modelo ASSURE: ';
    const assureOrder = [
        { id: 'A', name: 'Analizar Estudiantes', desc: 'Inclusión y DUA', template: 'assure_inclusion' },
        { id: 'S', name: 'Señalar Objetivos', desc: 'Metas y PLE', template: 'connectivism_ple' },
        { id: 'S', name: 'Seleccionar Medios', desc: 'Recurso y TPACK', template: 'tpack_cognitivism' },
        { id: 'U', name: 'Utilizar Medios', desc: 'Aula y SAMR', template: 'samr_constructivism' },
        { id: 'R', name: 'Requerir Participación', desc: 'Creación activa', template: 'cdd_creation' },
        { id: 'E', name: 'Evaluar y Revisar', desc: 'Meta-evaluación', template: 'overall' }
    ];

    assureOrder.forEach(item => {
        let lvl = 'A1';
        if (item.template === 'overall') {
            lvl = metrics.badge || 'A1';
        } else {
            const studentAns = selectedAnswers.find(ans => ans.templateId === item.template);
            lvl = studentAns ? studentAns.level : 'A1';
        }
        const levelClass = lvl.toLowerCase();
        assureSummaryText += `Fase ${item.id} ${item.name} nivel ${lvl}. `;
        
        assureHtml += `
            <div class="assure-card">
                <div>
                    <div class="assure-card-id">${item.id}</div>
                    <div class="assure-card-name">${item.name}</div>
                    <div class="assure-card-desc">${item.desc}</div>
                </div>
                <div>
                    <span class="level-badge ${levelClass}" style="padding: 2px 5px; font-size: 0.65rem; font-weight: 700;">${lvl}</span>
                </div>
            </div>
        `;
    });

    // Compile review HTML
    let reviewHtml = '';
    selectedAnswers.forEach(ans => {
        const badgeClass = ans.level.toLowerCase();
        reviewHtml += `
            <div class="review-item" tabindex="0">
                <div class="review-item-header">
                    <span class="review-item-title">${ans.questionTitle}</span>
                    <span class="level-badge ${badgeClass}">${ans.level} - ${ans.samr}</span>
                </div>
                <p class="review-item-context">${ans.questionContext}</p>
                <div class="review-item-choice">
                    <strong>Tu decisión:</strong> ${ans.choiceText}
                </div>
                <div class="review-theoretical-desc">
                    <strong>Análisis:</strong> ${ans.explanation}
                </div>
            </div>
        `;
    });

    appContent.innerHTML = `
        <div class="fade-in">
            <div class="results-header">
                <h2 class="question-title" tabindex="0">Reporte de Competencia Digital Docente</h2>
                <p class="app-subtitle" style="color: var(--text-muted); margin-top: 0.25rem;" tabindex="0">
                    Alineado a DigCompEdu y MOCDD Chile | Sesión de <strong>${studentEmail}</strong>
                </p>
                
                <div class="audio-controls-panel" style="margin-top: 1rem; width: fit-content; margin-left: auto; margin-right: auto;">
                    <span class="speed-slider-label">Voz:</span>
                    <input type="range" id="speech-speed" class="speed-slider" min="0.6" max="1.5" step="0.1" value="${speechRate}" aria-label="Velocidad del lector">
                    <button 
                        id="tts-results-btn" 
                        class="btn-audio" 
                        title="Escuchar reporte completo de evaluación" 
                        aria-label="Escuchar reporte completo de evaluación, incluyendo gráficos y análisis detallado"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="results-badge-container" tabindex="0">
                <div class="badge-graphic" aria-hidden="true" style="outline-color: var(--primary); color: var(--primary); background-color: var(--accent-bg);">${metrics.badge}</div>
                <div class="badge-text-box">
                    <span class="badge-cdd-label">Diagnóstico de Nivel Alcanzado</span>
                    <h3 class="badge-cdd-title">${metrics.level}</h3>
                    <p class="badge-cdd-desc">${metrics.desc}</p>
                </div>
            </div>

            <div class="charts-grid">
                <div class="chart-card" tabindex="0">
                    <h4 class="chart-title">Equilibrio TPACK</h4>
                    <span class="chart-subtitle">Integración Tecnológica y Pedagógica</span>
                    <div class="chart-container">
                        <canvas id="tpackChart" aria-label="Gráfico radial del equilibrio TPACK"></canvas>
                    </div>
                </div>

                <div class="chart-card" tabindex="0">
                    <h4 class="chart-title">Modelo SAMR</h4>
                    <span class="chart-subtitle">Frecuencia por nivel de transformación</span>
                    <div class="chart-container">
                        <canvas id="samrChart" aria-label="Gráfico de barras de frecuencia de niveles SAMR"></canvas>
                    </div>
                </div>
            </div>

            <!-- ASSURE Model progression timeline -->
            <div class="chart-card" tabindex="0" style="margin-top: 1.5rem; margin-bottom: 1.5rem;" aria-label="${assureSummaryText}">
                <h4 class="chart-title">Alineación con el Modelo ASSURE</h4>
                <span class="chart-subtitle">Nivel de Competencia Digital Docente (CDD) por fase del diseño instruccional</span>
                <div class="assure-timeline" aria-hidden="true">
                    ${assureHtml}
                </div>
            </div>

            <!-- Personalized reflective continuation question (No textarea, just display prompt) -->
            <div class="class-continuation-banner" tabindex="0" role="region" aria-label="Desafío de continuación de clase">
                <p class="class-continuation-header">Próxima Clase: Desafío de Continuación</p>
                <p class="class-continuation-question">
                    ${reflectionQuestion}
                </p>
            </div>

            <div class="review-section">
                <h4 class="review-section-title" tabindex="0">Análisis Detallado de Decisiones</h4>
                ${reviewHtml}
            </div>

            <div style="text-align: center; margin-top: 3.5rem;" class="no-print">
                <button id="print-report-btn" class="btn-primary" style="margin-right: 10px; background-color: var(--accent-color); box-shadow: 0 4px 14px 0 rgba(6, 182, 212, 0.35);">
                    Imprimir / Descargar Reporte (PDF)
                </button>
                <button id="restart-survey-btn" class="btn-primary">
                    Reevaluar (Casos Nuevos)
                </button>
                <div style="margin-top: 1.5rem;">
                    <button id="go-welcome-btn" class="btn-restart" aria-label="Volver a la portada">
                        Volver a la Portada
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('restart-survey-btn').addEventListener('click', () => {
        playNavigationSound();
        startSurvey();
    });
    
    document.getElementById('go-welcome-btn').addEventListener('click', () => {
        playNavigationSound();
        renderWelcome();
    });

    document.getElementById('print-report-btn').addEventListener('click', () => {
        playNavigationSound();
        window.print();
    });

    const speedInput = document.getElementById('speech-speed');
    speedInput.addEventListener('input', (e) => {
        speechRate = parseFloat(e.target.value);
        if (synth.speaking && activeSpeakerButton) {
            triggerTTSResults(metrics, reflectionQuestion);
        }
    });

    const ttsBtn = document.getElementById('tts-results-btn');
    ttsBtn.addEventListener('click', () => {
        triggerTTSResults(metrics, reflectionQuestion);
    });

    setupHoverSpeechListeners(appContent);

    setTimeout(() => {
        buildCharts(metrics);
    }, 150);
}

function triggerTTSResults(metrics, reflectionQuestion) {
    let textToRead = `Reporte de Resultados del Diagnóstico. Tu perfil de competencia digital docente de acuerdo al marco DigCompEdu y MOCDD Chile es: ${metrics.level}. Justificación del perfil: ${metrics.desc}. `;
    
    textToRead += `En el balance de tus conocimientos tecno-pedagógicos TPACK, obtuviste un puntaje acumulado de: ${metrics.tpack[0]} puntos en Contenido, ${metrics.tpack[1]} puntos en Pedagogía y ${metrics.tpack[2]} puntos en Tecnología. `;
    
    textToRead += `En tu nivel de transformación digital del modelo SAMR, registraste un total de ${metrics.samrData[0]} decisiones clasificadas en Mejora, ${metrics.samrData[1]} en Modificación y ${metrics.samrData[2]} en Redefinición. `;
    
    textToRead += `Atención. Desafío para la próxima clase: esta será la pregunta con la que continuaremos en el aula presencial: ${reflectionQuestion}. `;
    
    textToRead += `A continuación, se detalla el análisis de tus respuestas caso a caso. `;
    selectedAnswers.forEach((ans, idx) => {
        textToRead += `Caso número ${idx + 1}: ${ans.questionTitle}. Escogiste la alternativa enfocada en ${ans.theory}. Justificación: ${ans.explanation} `;
    });

    const btn = document.getElementById('tts-results-btn');
    speakText(textToRead, btn);
}

// ==========================================
// TEACHER ANALYTICS DASHBOARD HELPERS
// ==========================================
function getTheoryStyle(answers) {
    if (!answers || answers.length === 0) return 'Ninguno';
    let counts = { 'Conductista': 0, 'Cognitivista': 0, 'Constructivista': 0, 'DUA': 0 };
    answers.forEach(ans => {
        const theoryText = (ans.theory || '').toLowerCase();
        if (theoryText.includes('dua') || theoryText.includes('universal') || theoryText.includes('inclusiv')) {
            counts['DUA']++;
        } else if (theoryText.includes('construct') || theoryText.includes('papert') || theoryText.includes('creación') || theoryText.includes('artefactos') || theoryText.includes('construccionismo')) {
            counts['Constructivista']++;
        } else if (theoryText.includes('cognit') || theoryText.includes('mayer') || theoryText.includes('segmentación') || theoryText.includes('híbrido') || theoryText.includes('socrático')) {
            counts['Cognitivista']++;
        } else {
            counts['Conductista']++;
        }
    });
    let predominant = 'DUA';
    let maxVal = -1;
    Object.keys(counts).forEach(k => {
        if (counts[k] > maxVal) {
            maxVal = counts[k];
            predominant = k;
        }
    });
    return predominant;
}

function getTpackTrend(tpackArray) {
    if (!tpackArray || tpackArray.length !== 3) return 'No determinado';
    const [ck, pk, tk] = tpackArray;
    if (ck === pk && pk === tk) return 'Equilibrado (TPACK)';
    
    // Find maximum
    let maxVal = Math.max(ck, pk, tk);
    if (maxVal === ck && maxVal === pk) return 'Enfoque Contenido-Pedagógico (CK/PK)';
    if (maxVal === ck && maxVal === tk) return 'Enfoque Contenido-Tecnológico (CK/TK)';
    if (maxVal === pk && maxVal === tk) return 'Enfoque Pedagógico-Tecnológico (PK/TK)';
    
    if (ck === maxVal) return 'Enfoque Contenido (CK)';
    if (pk === maxVal) return 'Enfoque Pedagógico (PK)';
    return 'Enfoque Tecnológico (TK)';
}

function getInternationalDenomination(badge) {
    const b = (badge || 'A1').toUpperCase();
    if (b === 'A1') return 'Novicio (Acceso)';
    if (b === 'A2') return 'Explorador (Adopción)';
    if (b === 'B1') return 'Integrador (Adaptación)';
    if (b === 'B2') return 'Experto (Apropiación)';
    if (b === 'C1') return 'Líder (Creación)';
    if (b === 'C2') return 'Pionero (Transformación)';
    return 'Novicio (Acceso)';
}

// ==========================================
// TEACHER ANALYTICS DASHBOARD
// ==========================================
function renderDashboard() {
    stopSpeech();
    progressContainer.style.display = 'none';

    // Retrieve localStorage student attempts
    let records = [];
    try {
        records = JSON.parse(localStorage.getItem('udec-cdd-results')) || [];
    } catch (e) {
        records = [];
    }

    // Calculate aggregated stats
    const totalStudents = records.length;
    let counts = { 'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0, 'C2': 0 };
    let samrCounts = { 'S/A': 0, 'Modificación': 0, 'Redefinición': 0 };

    records.forEach(r => {
        const badge = r.metrics.badge || 'A1';
        if (counts[badge] !== undefined) counts[badge]++;
        
        const samr = r.metrics.samrData || [0, 0, 0];
        samrCounts['S/A'] += samr[0];
        samrCounts['Modificación'] += samr[1];
        samrCounts['Redefinición'] += samr[2];
    });

    // Find predominant level
    let predominantLevel = 'Ninguno';
    let maxLCount = -1;
    Object.keys(counts).forEach(k => {
        if (counts[k] > maxLCount) {
            maxLCount = counts[k];
            predominantLevel = k;
        }
    });
    if (totalStudents === 0) predominantLevel = '-';

    // Calculate aggregated ASSURE levels for the course
    let assureTotals = {
        'A': { 'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0, 'C2': 0 },
        'S_obj': { 'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0, 'C2': 0 },
        'S_med': { 'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0, 'C2': 0 },
        'U': { 'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0, 'C2': 0 },
        'R': { 'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0, 'C2': 0 },
        'E': { 'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0, 'C2': 0 }
    };

    records.forEach(r => {
        r.answers.forEach(ans => {
            const lvl = ans.level || 'A1';
            if (ans.templateId === 'assure_inclusion' && assureTotals['A'][lvl] !== undefined) assureTotals['A'][lvl]++;
            if (ans.templateId === 'connectivism_ple' && assureTotals['S_obj'][lvl] !== undefined) assureTotals['S_obj'][lvl]++;
            if (ans.templateId === 'tpack_cognitivism' && assureTotals['S_med'][lvl] !== undefined) assureTotals['S_med'][lvl]++;
            if (ans.templateId === 'samr_constructivism' && assureTotals['U'][lvl] !== undefined) assureTotals['U'][lvl]++;
            if (ans.templateId === 'cdd_creation' && assureTotals['R'][lvl] !== undefined) assureTotals['R'][lvl]++;
        });
        const overallLvl = r.metrics.badge || 'A1';
        if (assureTotals['E'][overallLvl] !== undefined) assureTotals['E'][overallLvl]++;
    });

    function getPredominantPhaseLevel(countsObj) {
        let maxVal = -1;
        let pred = 'A1';
        Object.keys(countsObj).forEach(lvl => {
            if (countsObj[lvl] > maxVal) {
                maxVal = countsObj[lvl];
                pred = lvl;
            }
        });
        return totalStudents > 0 ? pred : '-';
    }

    const classAssureLevels = {
        'A': getPredominantPhaseLevel(assureTotals['A']),
        'S_obj': getPredominantPhaseLevel(assureTotals['S_obj']),
        'S_med': getPredominantPhaseLevel(assureTotals['S_med']),
        'U': getPredominantPhaseLevel(assureTotals['U']),
        'R': getPredominantPhaseLevel(assureTotals['R']),
        'E': getPredominantPhaseLevel(assureTotals['E'])
    };

    let dbAssureHtml = '';
    let dbAssureSummary = 'Resultados consolidados del Modelo ASSURE para el curso: ';
    const assureCourseOrder = [
        { id: 'A', name: 'Analizar Estudiantes', desc: 'Inclusión y DUA', val: classAssureLevels['A'] },
        { id: 'S', name: 'Señalar Objetivos', desc: 'Metas y PLE', val: classAssureLevels['S_obj'] },
        { id: 'S', name: 'Seleccionar Medios', desc: 'Recurso y TPACK', val: classAssureLevels['S_med'] },
        { id: 'U', name: 'Utilizar Medios', desc: 'Aula y SAMR', val: classAssureLevels['U'] },
        { id: 'R', name: 'Requerir Participación', desc: 'Creación activa', val: classAssureLevels['R'] },
        { id: 'E', name: 'Evaluar y Revisar', desc: 'Meta-evaluación', val: classAssureLevels['E'] }
    ];

    assureCourseOrder.forEach(item => {
        const lvl = item.val || 'A1';
        const levelClass = lvl === '-' ? 'a1' : lvl.toLowerCase();
        dbAssureSummary += `Fase ${item.id} ${item.name} nivel ${lvl}. `;
        
        dbAssureHtml += `
            <div class="assure-card">
                <div>
                    <div class="assure-card-id">${item.id}</div>
                    <div class="assure-card-name">${item.name}</div>
                    <div class="assure-card-desc">${item.desc}</div>
                </div>
                <div>
                    <span class="level-badge ${levelClass}" style="padding: 2px 5px; font-size: 0.65rem; font-weight: 700;">${lvl}</span>
                </div>
            </div>
        `;
    });

    // Renders table rows
    let tableRows = '';
    if (totalStudents === 0) {
        tableRows = `
            <tr>
                <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 2rem;">
                    No hay registros cargados. Usa "Generar Alumnos de Prueba" para simular datos.
                </td>
            </tr>
        `;
    } else {
        records.forEach((r, idx) => {
            const levelClass = r.metrics.badge ? r.metrics.badge.toLowerCase() : 'a1';
            const samrTrend = r.metrics.samrData[2] > r.metrics.samrData[0] ? 'Redefinición' : 'Mejora/Modificación';
            const theoryStyle = getTheoryStyle(r.answers);
            const tpackTrend = getTpackTrend(r.metrics.tpack);
            const denom = getInternationalDenomination(r.metrics.badge);
            
            tableRows += `
                <tr onclick="if(event.target.tagName !== 'INPUT') showStudentDetailModal(${idx})" tabindex="0" onkeydown="if((event.key === 'Enter' || event.key === ' ') && event.target.tagName !== 'INPUT') showStudentDetailModal(${idx})">
                    <td class="no-print" style="text-align: center;" onclick="event.stopPropagation();">
                        <input type="checkbox" class="db-select-student" data-idx="${idx}" aria-label="Seleccionar alumno ${r.email}">
                    </td>
                    <td style="font-weight: 600;">${r.email}</td>
                    <td><span class="level-badge ${levelClass}">${r.metrics.badge || 'A1'}</span></td>
                    <td>${denom}</td>
                    <td><span style="font-weight: 500; color: var(--accent-color);">${theoryStyle}</span></td>
                    <td>${tpackTrend}</td>
                    <td>${samrTrend}</td>
                </tr>
            `;
        });
    }

    appContent.innerHTML = `
        <div class="dashboard-container fade-in">
            <div class="question-header">
                <div>
                    <h2 class="question-title" tabindex="0">Dashboard del Profesor</h2>
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;" class="no-print">
                        Sesión: <strong style="color: var(--primary);">profesor@udec.cl</strong> | 
                        <a href="#" id="admin-logout-link" style="color: hsl(0, 85%, 60%); text-decoration: underline; font-weight: 600;">Cerrar Sesión</a>
                    </p>
                </div>
                <div class="btn-sec-group no-print">
                    <button id="db-load-mock-btn" class="btn-secondary" style="border-color: var(--accent-color); color: var(--accent-color);">
                        Generar Alumnos de Prueba
                    </button>
                    <button id="db-clear-btn" class="btn-secondary" style="border-color: hsl(0, 85%, 65%); color: hsl(0, 85%, 60%);">
                        Limpiar Datos
                    </button>
                </div>
            </div>

            <!-- Metrics indicators grid -->
            <div class="dashboard-metrics-grid">
                <div class="metric-card" tabindex="0">
                    <span class="metric-title">Alumnos Registrados</span>
                    <span class="metric-value">${totalStudents}</span>
                </div>
                <div class="metric-card" tabindex="0">
                    <span class="metric-title">Competencia Predominante</span>
                    <span class="metric-value" style="color: var(--primary);">${predominantLevel}</span>
                </div>
                <div class="metric-card" tabindex="0">
                    <span class="metric-title">Decisiones Redefinición</span>
                    <span class="metric-value" style="color: var(--accent-color);">${samrCounts['Redefinición']}</span>
                </div>
            </div>

            <div class="dashboard-toolbar">
                <div class="search-wrapper no-print">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input type="text" id="db-search-input" class="search-input" placeholder="Buscar por email..." aria-label="Buscar alumno por correo electrónico">
                </div>
                <p style="font-size: 0.85rem; color: var(--text-muted);" tabindex="0">
                    * Haz clic en una fila para ver el análisis situado detallado y su pregunta de continuación.
                </p>
            </div>

            <!-- Table of student records -->
            <div class="table-wrapper">
                <table class="student-table" aria-label="Tabla de registro de estudiantes">
                    <thead>
                        <tr>
                            <th class="no-print" style="width: 40px; text-align: center;">
                                <input type="checkbox" id="db-select-all" aria-label="Seleccionar todos los alumnos">
                            </th>
                            <th>Alumno</th>
                            <th>Nivel MOCDD</th>
                            <th>Denominación Internacional</th>
                            <th>Estilo Teoría</th>
                            <th>Tendencia TPACK</th>
                            <th>Tendencia SAMR</th>
                        </tr>
                    </thead>
                    <tbody id="db-table-body">
                        ${tableRows}
                    </tbody>
                </table>
            </div>

            <!-- Dashboard Aggregate Charts Grid -->
            <div class="charts-grid" style="margin-top: 2.5rem;">
                <div class="chart-card" tabindex="0">
                    <h4 class="chart-title">Distribución de Niveles MOCDD</h4>
                    <span class="chart-subtitle">Frecuencia por clasificación CDD</span>
                    <div class="chart-container">
                        <canvas id="dbLevelChart" aria-label="Gráfico de distribución de niveles del curso"></canvas>
                    </div>
                </div>

                <div class="chart-card" tabindex="0">
                    <h4 class="chart-title">Consolidado SAMR General</h4>
                    <span class="chart-subtitle">Sumatoria total de decisiones pedagógicas</span>
                    <div class="chart-container">
                        <canvas id="dbSamrChart" aria-label="Gráfico consolidado SAMR de decisiones del curso"></canvas>
                    </div>
                </div>
            </div>

            <!-- Course ASSURE Consolidation -->
            <div class="chart-card" tabindex="0" style="margin-top: 2rem;" aria-label="${dbAssureSummary}">
                <h4 class="chart-title">Consolidado del Modelo ASSURE del Curso</h4>
                <span class="chart-subtitle">Nivel de competencia predominante del curso por fase instruccional</span>
                <div class="assure-timeline" aria-hidden="true">
                    ${dbAssureHtml}
                </div>
            </div>

            <!-- Modal for drilldown details container -->
            <div id="modal-container"></div>
        </div>
    `;

    // Search filter trigger
    const searchInput = document.getElementById('db-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();
            const rows = appContent.querySelectorAll('#db-table-body tr');
            rows.forEach(row => {
                const emailCell = row.querySelector('td');
                if (emailCell) {
                    const text = emailCell.innerText.toLowerCase();
                    row.style.display = text.includes(term) ? '' : 'none';
                }
            });
        });
    }

    // Load mock data handler
    document.getElementById('db-load-mock-btn').addEventListener('click', () => {
        generateMockStudentData();
        renderDashboard();
    });

    // Clear data handler
    document.getElementById('db-clear-btn').addEventListener('click', () => {
        const selectedCheckboxes = appContent.querySelectorAll('.db-select-student:checked');
        
        if (selectedCheckboxes.length > 0) {
            if (confirm(`¿Estás seguro de que deseas eliminar permanentemente los ${selectedCheckboxes.length} registros seleccionados?`)) {
                const indicesToDelete = Array.from(selectedCheckboxes)
                    .map(cb => parseInt(cb.getAttribute('data-idx')))
                    .sort((a, b) => b - a);
                
                indicesToDelete.forEach(idx => {
                    records.splice(idx, 1);
                });
                
                localStorage.setItem('udec-cdd-results', JSON.stringify(records));
                renderDashboard();
            }
        } else {
            if (confirm("¿Estás seguro de que deseas eliminar permanentemente TODOS los registros guardados?")) {
                localStorage.removeItem('udec-cdd-results');
                renderDashboard();
            }
        }
    });

    // Bind Select All checkbox
    const selectAllCheckbox = document.getElementById('db-select-all');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', (e) => {
            const isChecked = e.target.checked;
            const rowCheckboxes = appContent.querySelectorAll('.db-select-student');
            rowCheckboxes.forEach(cb => {
                cb.checked = isChecked;
            });
        });
    }

    setupHoverSpeechListeners(appContent);

    // Bind logout link event
    const logoutLink = document.getElementById('admin-logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            isDashboardAuthenticated = false;
            isDashboardActive = false;
            const dbBtn = document.getElementById('dashboard-toggle-btn');
            if (dbBtn) dbBtn.classList.remove('dashboard-active');
            playNavigationSound();
            if (studentEmail) {
                renderWelcome();
            } else {
                renderLogin();
            }
        });
    }

    // Build dashboard charts async
    setTimeout(() => {
        buildDashboardCharts(counts, samrCounts);
    }, 150);
}

function showStudentDetailModal(idx) {
    let records = [];
    try {
        records = JSON.parse(localStorage.getItem('udec-cdd-results')) || [];
    } catch (e) {
        return;
    }
    const student = records[idx];
    if (!student) return;

    // Add class modal-open to body for print layout optimization
    document.body.classList.add('modal-open');

    // Compile ASSURE timeline HTML and spoken accessibility summary (WCAG 2.1)
    let assureHtml = '';
    let assureSummaryText = 'Resultados del Modelo ASSURE del estudiante: ';
    const assureOrder = [
        { id: 'A', name: 'Analizar Estudiantes', desc: 'Inclusión y DUA', template: 'assure_inclusion' },
        { id: 'S', name: 'Señalar Objetivos', desc: 'Metas y PLE', template: 'connectivism_ple' },
        { id: 'S', name: 'Seleccionar Medios', desc: 'Recurso y TPACK', template: 'tpack_cognitivism' },
        { id: 'U', name: 'Utilizar Medios', desc: 'Aula y SAMR', template: 'samr_constructivism' },
        { id: 'R', name: 'Requerir Participación', desc: 'Creación activa', template: 'cdd_creation' },
        { id: 'E', name: 'Evaluar y Revisar', desc: 'Meta-evaluación', template: 'overall' }
    ];

    assureOrder.forEach(item => {
        let lvl = 'A1';
        if (item.template === 'overall') {
            lvl = student.metrics.badge || 'A1';
        } else {
            const studentAns = student.answers.find(ans => ans.templateId === item.template);
            lvl = studentAns ? studentAns.level : 'A1';
        }
        const levelClass = lvl.toLowerCase();
        assureSummaryText += `Fase ${item.id} ${item.name} nivel ${lvl}. `;
        
        assureHtml += `
            <div class="assure-card">
                <div>
                    <div class="assure-card-id">${item.id}</div>
                    <div class="assure-card-name">${item.name}</div>
                    <div class="assure-card-desc">${item.desc}</div>
                </div>
                <div>
                    <span class="level-badge ${levelClass}" style="padding: 2px 5px; font-size: 0.65rem; font-weight: 700;">${lvl}</span>
                </div>
            </div>
        `;
    });

    // Compile answer review rows
    let answersHtml = '';
    student.answers.forEach((ans, i) => {
        answersHtml += `
            <div style="border-bottom: 1px solid var(--border-color); padding-bottom: 8px; margin-bottom: 8px;">
                <strong>Pregunta ${i + 1}: ${ans.title}</strong>
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">Nivel: <span class="level-badge ${ans.level.toLowerCase()}">${ans.level}</span></p>
                <p style="margin-top: 4px; font-size: 0.9rem;"><strong>Decisión:</strong> ${ans.choiceText}</p>
                <p style="margin-top: 4px; font-size: 0.85rem; font-style: italic; color: var(--accent-color);"><strong>Justificación:</strong> ${ans.explanation}</p>
            </div>
        `;
    });

    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `
        <div class="modal-body">
            <header class="modal-header">
                <h4 class="modal-title" tabindex="0">Detalles: ${student.email}</h4>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button class="btn-secondary no-print modal-print-btn" style="padding: 4px 10px; font-size: 0.8rem; border-color: var(--primary);">Imprimir PDF</button>
                    <button class="btn-primary no-print modal-back-btn" style="padding: 4px 10px; font-size: 0.8rem;">Volver al Dashboard</button>
                    <button class="modal-close-btn" aria-label="Cerrar modal" style="position: static; font-size: 1.5rem; line-height: 1;">&times;</button>
                </div>
            </header>
            <div class="modal-scrollable">
                <div tabindex="0">
                    <strong>Fecha de Evaluación:</strong> ${student.timestamp}
                </div>
                <div tabindex="0">
                    <strong>Nivel MOCDD CDD Alcanzado:</strong>
                    <span class="level-badge ${student.metrics.badge.toLowerCase()}" style="margin-left: 6px;">
                        ${student.metrics.level}
                    </span>
                    <p style="margin-top: 6px; font-size: 0.9rem; color: var(--text-muted);">${student.metrics.desc}</p>
                </div>
                
                <!-- Detailed graphs display inside Modal -->
                <div class="modal-charts-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px; margin-bottom: 15px;">
                    <div class="chart-card" tabindex="0" style="padding: 10px;">
                        <h5 style="margin: 0 0 10px 0; text-align: center; font-size: 0.9rem;">Equilibrio TPACK</h5>
                        <div style="position: relative; height: 180px;">
                            <canvas id="modalTpackChart"></canvas>
                        </div>
                    </div>
                    <div class="chart-card" tabindex="0" style="padding: 10px;">
                        <h5 style="margin: 0 0 10px 0; text-align: center; font-size: 0.9rem;">Progresión SAMR</h5>
                        <div style="position: relative; height: 180px;">
                            <canvas id="modalSamrChart"></canvas>
                        </div>
                    </div>
                </div>
                
                <!-- Detailed ASSURE timeline inside Modal -->
                <div class="chart-card" tabindex="0" style="margin-top: 15px; margin-bottom: 15px; padding: 15px;" aria-label="${assureSummaryText}">
                    <h5 style="margin: 0 0 10px 0; text-align: center; font-size: 0.9rem;">Alineación con el Modelo ASSURE</h5>
                    <div class="assure-timeline" aria-hidden="true">
                        ${assureHtml}
                    </div>
                </div>
                
                <!-- Continuation Reflection display inside Modal -->
                <div class="class-continuation-banner" tabindex="0" style="margin-top: 0; margin-bottom: 15px;">
                    <p class="class-continuation-header">Pregunta de Continuación para la Clase</p>
                    <p class="class-continuation-question" style="font-size: 0.95rem;">
                        ${student.reflection}
                    </p>
                </div>

                <div tabindex="0" style="border-top: 1px dashed var(--border-color); padding-top: 1rem;">
                    <h5 style="font-family: var(--font-heading); font-weight: 700; margin-bottom: 1rem;">Respuestas Situadas:</h5>
                    ${answersHtml}
                </div>
            </div>
        </div>
    `;

    document.getElementById('modal-container').appendChild(modalOverlay);

    // Bind close modal triggers
    const closeModal = () => {
        document.body.classList.remove('modal-open');
        modalOverlay.remove();
        initAudio();
        playNavigationSound();
    };

    modalOverlay.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    modalOverlay.querySelector('.modal-back-btn').addEventListener('click', closeModal);
    modalOverlay.querySelector('.modal-print-btn').addEventListener('click', () => {
        window.print();
    });
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    setupHoverSpeechListeners(modalOverlay);
    modalOverlay.querySelector('.modal-title').focus();

    // Render drill-down student charts inside modal using student's specific metrics
    setTimeout(() => {
        const mCtx1 = document.getElementById('modalTpackChart').getContext('2d');
        new Chart(mCtx1, {
            type: 'radar',
            data: {
                labels: ['CK', 'PK', 'TK'],
                datasets: [{
                    label: 'Puntaje',
                    data: student.metrics.tpack,
                    backgroundColor: 'rgba(59, 130, 246, 0.25)',
                    borderColor: 'rgba(30, 64, 175, 1)',
                    pointBackgroundColor: 'rgba(30, 64, 175, 1)',
                    borderWidth: 2,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        min: 0,
                        ticks: { display: false },
                        pointLabels: { font: { size: 10, weight: '600' } }
                    }
                },
                plugins: { legend: { display: false } }
            }
        });

        const mCtx2 = document.getElementById('modalSamrChart').getContext('2d');
        new Chart(mCtx2, {
            type: 'bar',
            data: {
                labels: ['Sust/Aum', 'Modif', 'Redef'],
                datasets: [{
                    label: 'Decisiones',
                    data: student.metrics.samrData,
                    backgroundColor: ['#94a3b8', '#60a5fa', '#1e40af'],
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1, precision: 0 }
                    }
                },
                plugins: { legend: { display: false } }
            }
        });
    }, 100);
}

function buildDashboardCharts(counts, samrCounts) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark' || 
                   (!document.documentElement.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    const textColor = isDark ? '#f1f5f9' : '#0f172a';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';

    // 1. Levels Distribution Bar Chart
    const ctx1 = document.getElementById('dbLevelChart').getContext('2d');
    new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
            datasets: [{
                data: [counts['A1'], counts['A2'], counts['B1'], counts['B2'], counts['C1'], counts['C2']],
                backgroundColor: [
                    'rgba(148, 163, 184, 0.7)',
                    'rgba(245, 158, 11, 0.7)',
                    'rgba(96, 165, 250, 0.7)',
                    'rgba(37, 99, 235, 0.7)',
                    'rgba(192, 132, 252, 0.7)',
                    'rgba(168, 85, 247, 0.7)'
                ],
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { grid: { display: false }, ticks: { color: textColor } },
                y: { grid: { color: gridColor }, beginAtZero: true, ticks: { color: textColor, precision: 0, stepSize: 1 } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 2. SAMR Consolidated Sum Bar Chart
    const ctx2 = document.getElementById('dbSamrChart').getContext('2d');
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['Mejora', 'Modificación', 'Redefinición'],
            datasets: [{
                data: [samrCounts['S/A'], samrCounts['Modificación'], samrCounts['Redefinición']],
                backgroundColor: ['#64748b', '#2563eb', '#7e22ce'],
                borderRadius: 6,
                barPercentage: 0.5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { grid: { display: false }, ticks: { color: textColor } },
                y: { grid: { color: gridColor }, beginAtZero: true, ticks: { color: textColor, precision: 0 } }
            },
            plugins: { legend: { display: false } }
        }
    });
}

function generateMockStudentData() {
    const mockEmails = [
        "carlos.valenzuela@udec.cl",
        "maria.perez@udec.cl",
        "andrea.soto@udec.cl",
        "javier.campos@udec.cl",
        "loreto.riquelme@udec.cl"
    ];

    const mockLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const mockSamrs = ['Sustitución', 'Aumento', 'Modificación', 'Redefinición'];

    let mockRecords = [];
    try {
        mockRecords = JSON.parse(localStorage.getItem('udec-cdd-results')) || [];
    } catch (e) {
        mockRecords = [];
    }

    mockEmails.forEach((email, idx) => {
        // Randomly select level mapping for mock student
        const randIndex = Math.floor(Math.random() * mockLevels.length);
        const badge = mockLevels[randIndex];
        
        let levelText = '';
        let levelDesc = '';
        if (badge === 'A1') {
            levelText = 'A1 - Novicio (Acceso)';
            levelDesc = 'Uso mayormente instrumental pasivo de la tecnología para la sustitución analógica simple.';
        } else if (badge === 'A2') {
            levelText = 'A2 - Explorador (Adopción)';
            levelDesc = 'Exploración de materiales existentes con fines motivacionales sin planeación estructural compleja.';
        } else if (badge === 'B1') {
            levelText = 'B1 - Integrador (Adaptación)';
            levelDesc = 'Integración consciente y adaptación de andamiajes colaborativos y multimedia.';
        } else if (badge === 'B2') {
            levelText = 'B2 - Experto (Apropiación)';
            levelDesc = 'Uso contextualizado y diseño dinámico personalizado de evaluación y material digital.';
        } else if (badge === 'C1') {
            levelText = 'C1 - Líder (Creación)';
            levelDesc = 'Diseña y promueve recursos inclusivos DUA, guiando la integración digital en la comunidad.';
        } else {
            levelText = 'C2 - Pionero (Transformación)';
            levelDesc = 'Redefine metodologías con tecnologías disruptivas conectando el aula con el entorno social.';
        }

        const metricsMock = {
            level: levelText,
            badge: badge,
            desc: levelDesc,
            tpack: [
                Math.floor(Math.random() * 8) + 6,
                Math.floor(Math.random() * 8) + 6,
                Math.floor(Math.random() * 8) + 6
            ],
            samrData: [
                Math.floor(Math.random() * 3),
                Math.floor(Math.random() * 3),
                Math.floor(Math.random() * 3)
            ]
        };

        const customReflection = generatePersonalizedReflectiveQuestion(metricsMock);

        const mockAnswers = [
            { title: 'Análisis ASSURE y Accesibilidad', templateId: 'assure_inclusion', level: badge, choiceText: 'Diseño universal de accesibilidad auditada.', explanation: 'Selecciona apoyos accesibles para reducir barreras operativas.', theory: 'Diseño Universal (DUA)', samr: 'Modificación' },
            { title: 'Conectivismo y Redes de Aprendizaje (PLE)', templateId: 'connectivism_ple', level: badge, choiceText: 'Curación digital y sindicación de contenidos.', explanation: 'Fomenta la autonomía del PLE individual.', theory: 'Conectivismo (Siemens)', samr: 'Redefinición' },
            { title: 'Carga Cognitiva y TPACK', templateId: 'tpack_cognitivism', level: badge, choiceText: 'Material multimedia segmentado interactivamente.', explanation: 'Aplica el principio de segmentación de Mayer.', theory: 'Cognitivismo (Mayer)', samr: 'Redefinición' },
            { title: 'Redefinición SAMR y Constructivismo', templateId: 'samr_constructivism', level: badge, choiceText: 'Construcción de simuladores y portafolios interactivos.', explanation: 'Promueve el construccionismo activo.', theory: 'Construccionismo (Papert)', samr: 'Redefinición' },
            { title: 'Creación y Aula Invertida', templateId: 'cdd_creation', level: badge, choiceText: 'Clase como laboratorio de creación de artefactos.', explanation: 'Fomenta la fase sincrónica activa.', theory: 'Creación de Artefactos', samr: 'Modificación' }
        ];

        const attempt = {
            email: email,
            timestamp: new Date(Date.now() - (idx + 1) * 3600 * 1000 * 24).toLocaleString(),
            metrics: metricsMock,
            answers: mockAnswers,
            reflection: customReflection
        };

        mockRecords.push(attempt);
    });

    localStorage.setItem('udec-cdd-results', JSON.stringify(mockRecords));
}

// ==========================================
// PROGRESS BAR CONTROLLER
// ==========================================
function buildCharts(metrics) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark' || 
                   (!document.documentElement.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    const textColor = isDark ? '#f1f5f9' : '#0f172a';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
    const primaryColor = isDark ? 'hsl(224, 76%, 65%)' : 'hsl(224, 76%, 45%)';
    const primaryGlow = isDark ? 'rgba(147, 197, 253, 0.25)' : 'rgba(30, 58, 138, 0.15)';

    const ctx1 = document.getElementById('tpackChart').getContext('2d');
    new Chart(ctx1, {
        type: 'radar',
        data: {
            labels: ['Contenido (CK)', 'Pedagogía (PK)', 'Tecnología (TK)'],
            datasets: [{
                label: 'Competencia',
                data: metrics.tpack,
                backgroundColor: primaryGlow,
                borderColor: primaryColor,
                pointBackgroundColor: primaryColor,
                pointBorderColor: '#ffffff',
                pointHoverBackgroundColor: '#ffffff',
                pointHoverBorderColor: primaryColor,
                borderWidth: 3,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    min: 0,
                    max: 20,
                    ticks: { display: false, stepSize: 4 },
                    grid: { color: gridColor },
                    angleLines: { color: gridColor },
                    pointLabels: {
                        color: textColor,
                        font: {
                            family: 'Outfit, sans-serif',
                            size: 11,
                            weight: '600'
                        }
                    }
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return ` ${context.label}: ${context.raw} puntos`;
                        }
                    }
                }
            }
        }
    });

    const ctx2 = document.getElementById('samrChart').getContext('2d');
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['Mejora (S/A)', 'Modificación', 'Redefinición'],
            datasets: [{
                data: metrics.samrData,
                backgroundColor: [
                    isDark ? 'rgba(148, 163, 184, 0.8)' : 'rgba(100, 116, 139, 0.8)',
                    isDark ? 'rgba(96, 165, 250, 0.8)' : 'rgba(37, 99, 235, 0.8)',
                    isDark ? 'rgba(168, 85, 247, 0.8)' : 'rgba(126, 34, 206, 0.8)'
                ],
                borderRadius: 8,
                borderWidth: 0,
                barPercentage: 0.6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    grid: { display: false },
                    ticks: {
                        color: textColor,
                        font: { family: 'Inter, sans-serif', size: 11, weight: '500' }
                    }
                },
                y: {
                    grid: { color: gridColor },
                    beginAtZero: true,
                    ticks: {
                        color: textColor,
                        stepSize: 1,
                        precision: 0,
                        font: { family: 'Inter, sans-serif', size: 10 }
                    }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// ==========================================
// INITIALIZER TRIGGER
// ==========================================
window.addEventListener('DOMContentLoaded', initApp);

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        // Voice catcher
    };
}
