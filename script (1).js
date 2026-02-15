/* ========================================
   STROBURRY IA - JAVASCRIPT
   Complete AI Assistant with Calculator & Formulas
   ======================================== */

// ========================================
// GLOBAL STATE
// ========================================

const STATE = {
    currentLanguage: 'es',
    currentSpecialty: 'general',
    currentMode: 'internet',
    isDarkMode: true,
    isAdminActive: false,
    blockedWords: [],
    learnedData: {},
    chatHistory: [],
    adminCode: 'Odie260181'
};

// ========================================
// TRANSLATIONS
// ========================================

const TRANSLATIONS = {
    es: {
        general: 'Chat General',
        science: 'Ciencia',
        math: 'Matemáticas',
        technology: 'Tecnología',
        ai: 'IA',
        education: 'Educación',
        travel: 'Viajes',
        news: 'Noticias',
        physics: 'Física',
        biology: 'Biología',
        chemistry: 'Química',
        medicine: 'Medicina',
        astronomy: 'Astronomía',
        weather: 'Clima',
        algebra: 'Álgebra',
        geometry: 'Geometría',
        calculus: 'Cálculo',
        statistics: 'Estadística',
        programming: 'Programación',
        mode: 'Modo',
        language: 'Idioma',
        admin: 'Admin',
        activateAdmin: 'Activar Admin',
        deactivateAdmin: 'Desactivar Admin',
        adminActive: '¡Modo admin activado!',
        teachStroburry: 'Enseñar a Stroburry',
        blockWords: 'Bloquear Palabras',
        memory: 'Memoria',
        darkMode: 'Modo Oscuro',
        clearChat: 'Limpiar Chat',
        downloadChat: 'Descargar Chat',
        ready: 'Listo',
        welcomeTitle: '¡Bienvenido a Stroburry IA!',
        welcomeMessage: 'Tu asistente inteligente con calculadora científica, 100 fórmulas, Wikipedia, clima, noticias, y mucho más.',
        calcFeature: 'Calculadora Científica',
        formulasFeature: '100 Fórmulas',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Idiomas',
        inputPlaceholder: 'Escribe tu mensaje...',
        hint1: 'Ej: "clima en París", "chiste", "Bitcoin", "noticias", "foto de gato"',
        loading: 'Procesando...',
        teach: 'Enseñar',
        add: 'Agregar',
        viewBlocked: 'Ver Bloqueadas',
        clearBlocked: 'Limpiar Bloqueadas',
        saveMemory: 'Guardar Memoria',
        clearMemory: 'Limpiar Memoria',
        exportMemory: 'Exportar Memoria',
        importMemory: 'Importar Memoria',
        internet: 'INTERNET (Wikipedia/Weather/Time)',
        offline: 'Offline + Modo Internet',
        adminCode: 'Ingresa código admin...',
        teachQuestion: 'Pregunta (ej: capital de méxico)',
        teachAnswer: 'Respuesta (ej: Ciudad de México)',
        blockWord: 'Agregar palabra bloqueada...'
    },
    en: {
        general: 'General Chat',
        science: 'Science',
        math: 'Mathematics',
        technology: 'Technology',
        ai: 'AI',
        education: 'Education',
        travel: 'Travel',
        news: 'News',
        physics: 'Physics',
        biology: 'Biology',
        chemistry: 'Chemistry',
        medicine: 'Medicine',
        astronomy: 'Astronomy',
        weather: 'Weather',
        algebra: 'Algebra',
        geometry: 'Geometry',
        calculus: 'Calculus',
        statistics: 'Statistics',
        programming: 'Programming',
        mode: 'Mode',
        language: 'Language',
        admin: 'Admin',
        activateAdmin: 'Activate Admin',
        deactivateAdmin: 'Deactivate Admin',
        adminActive: 'Admin mode activated!',
        teachStroburry: 'Teach Stroburry',
        blockWords: 'Block Words',
        memory: 'Memory',
        darkMode: 'Dark Mode',
        clearChat: 'Clear Chat',
        downloadChat: 'Download Chat',
        ready: 'Ready',
        welcomeTitle: 'Welcome to Stroburry IA!',
        welcomeMessage: 'Your intelligent assistant with scientific calculator, 100 formulas, Wikipedia, weather, news, and much more.',
        calcFeature: 'Scientific Calculator',
        formulasFeature: '100 Formulas',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Languages',
        inputPlaceholder: 'Type your message...',
        hint1: 'Ex: "weather in Paris", "joke", "Bitcoin", "news", "cat photo"',
        loading: 'Processing...',
        teach: 'Teach',
        add: 'Add',
        viewBlocked: 'View Blocked',
        clearBlocked: 'Clear Blocked',
        saveMemory: 'Save Memory',
        clearMemory: 'Clear Memory',
        exportMemory: 'Export Memory',
        importMemory: 'Import Memory',
        internet: 'INTERNET (Wikipedia/Weather/Time)',
        offline: 'Offline + Internet Mode',
        adminCode: 'Enter admin code...',
        teachQuestion: 'Question (ex: capital of mexico)',
        teachAnswer: 'Answer (ex: Mexico City)',
        blockWord: 'Add blocked word...'
    },
    fr: {
        general: 'Chat Général',
        science: 'Science',
        math: 'Mathématiques',
        technology: 'Technologie',
        ai: 'IA',
        education: 'Éducation',
        travel: 'Voyage',
        news: 'Actualités',
        physics: 'Physique',
        biology: 'Biologie',
        chemistry: 'Chimie',
        medicine: 'Médecine',
        astronomy: 'Astronomie',
        weather: 'Météo',
        algebra: 'Algèbre',
        geometry: 'Géométrie',
        calculus: 'Calcul',
        statistics: 'Statistiques',
        programming: 'Programmation',
        mode: 'Mode',
        language: 'Langue',
        admin: 'Admin',
        activateAdmin: 'Activer Admin',
        deactivateAdmin: 'Désactiver Admin',
        adminActive: 'Mode admin activé!',
        teachStroburry: 'Enseigner à Stroburry',
        blockWords: 'Bloquer des Mots',
        memory: 'Mémoire',
        darkMode: 'Mode Sombre',
        clearChat: 'Effacer Chat',
        downloadChat: 'Télécharger Chat',
        ready: 'Prêt',
        welcomeTitle: 'Bienvenue à Stroburry IA!',
        welcomeMessage: 'Votre assistant intelligent avec calculatrice scientifique, 100 formules et connexion internet.',
        calcFeature: 'Calculatrice Scientifique',
        formulasFeature: '100 Formules',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Langues',
        inputPlaceholder: 'Tapez votre message...',
        hint1: 'Ex: "sqrt(144)", "Qu\'est-ce que E=mc²?", "2x + 5 = 15"',
        loading: 'Traitement...',
        teach: 'Enseigner',
        add: 'Ajouter',
        viewBlocked: 'Voir Bloqués',
        clearBlocked: 'Effacer Bloqués',
        saveMemory: 'Sauvegarder Mémoire',
        clearMemory: 'Effacer Mémoire',
        exportMemory: 'Exporter Mémoire',
        importMemory: 'Importer Mémoire',
        internet: 'INTERNET (Wikipedia/Météo/Heure)',
        offline: 'Offline + Mode Internet',
        adminCode: 'Entrez le code admin...',
        teachQuestion: 'Question (ex: capitale du mexique)',
        teachAnswer: 'Réponse (ex: Mexico)',
        blockWord: 'Ajouter mot bloqué...'
    },
    de: {
        general: 'Allgemeiner Chat',
        science: 'Wissenschaft',
        math: 'Mathematik',
        technology: 'Technologie',
        ai: 'KI',
        education: 'Bildung',
        travel: 'Reisen',
        news: 'Nachrichten',
        physics: 'Physik',
        biology: 'Biologie',
        chemistry: 'Chemie',
        medicine: 'Medizin',
        astronomy: 'Astronomie',
        weather: 'Wetter',
        algebra: 'Algebra',
        geometry: 'Geometrie',
        calculus: 'Kalkül',
        statistics: 'Statistik',
        programming: 'Programmierung',
        mode: 'Modus',
        language: 'Sprache',
        admin: 'Admin',
        activateAdmin: 'Admin Aktivieren',
        deactivateAdmin: 'Admin Deaktivieren',
        adminActive: 'Admin-Modus aktiviert!',
        teachStroburry: 'Stroburry Beibringen',
        blockWords: 'Wörter Blockieren',
        memory: 'Speicher',
        darkMode: 'Dunkler Modus',
        clearChat: 'Chat Löschen',
        downloadChat: 'Chat Herunterladen',
        ready: 'Bereit',
        welcomeTitle: 'Willkommen bei Stroburry IA!',
        welcomeMessage: 'Ihr intelligenter Assistent mit wissenschaftlichem Taschenrechner, 100 Formeln und Internetverbindung.',
        calcFeature: 'Wissenschaftlicher Rechner',
        formulasFeature: '100 Formeln',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Sprachen',
        inputPlaceholder: 'Nachricht eingeben...',
        hint1: 'z.B.: "sqrt(144)", "Was ist E=mc²?", "2x + 5 = 15"',
        loading: 'Verarbeitung...',
        teach: 'Lehren',
        add: 'Hinzufügen',
        viewBlocked: 'Blockierte Anzeigen',
        clearBlocked: 'Blockierte Löschen',
        saveMemory: 'Speicher Sichern',
        clearMemory: 'Speicher Löschen',
        exportMemory: 'Speicher Exportieren',
        importMemory: 'Speicher Importieren',
        internet: 'INTERNET (Wikipedia/Wetter/Zeit)',
        offline: 'Offline + Internet-Modus',
        adminCode: 'Admin-Code eingeben...',
        teachQuestion: 'Frage (z.B.: Hauptstadt von Mexiko)',
        teachAnswer: 'Antwort (z.B.: Mexiko-Stadt)',
        blockWord: 'Blockiertes Wort hinzufügen...'
    },
    ko: {
        general: '일반 채팅',
        science: '과학',
        math: '수학',
        technology: '기술',
        ai: 'AI',
        education: '교육',
        travel: '여행',
        news: '뉴스',
        physics: '물리학',
        biology: '생물학',
        chemistry: '화학',
        medicine: '의학',
        astronomy: '천문학',
        weather: '날씨',
        algebra: '대수학',
        geometry: '기하학',
        calculus: '미적분',
        statistics: '통계',
        programming: '프로그래밍',
        mode: '모드',
        language: '언어',
        admin: '관리자',
        activateAdmin: '관리자 활성화',
        deactivateAdmin: '관리자 비활성화',
        adminActive: '관리자 모드 활성화!',
        teachStroburry: 'Stroburry 가르치기',
        blockWords: '단어 차단',
        memory: '메모리',
        darkMode: '다크 모드',
        clearChat: '채팅 지우기',
        downloadChat: '채팅 다운로드',
        ready: '준비됨',
        welcomeTitle: 'Stroburry IA에 오신 것을 환영합니다!',
        welcomeMessage: '과학 계산기, 100개의 공식, 인터넷 연결을 갖춘 지능형 어시스턴트입니다.',
        calcFeature: '과학 계산기',
        formulasFeature: '100개 공식',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5개 언어',
        inputPlaceholder: '메시지를 입력하세요...',
        hint1: '예: "sqrt(144)", "E=mc²이란?", "2x + 5 = 15"',
        loading: '처리 중...',
        teach: '가르치기',
        add: '추가',
        viewBlocked: '차단된 보기',
        clearBlocked: '차단 지우기',
        saveMemory: '메모리 저장',
        clearMemory: '메모리 지우기',
        exportMemory: '메모리 내보내기',
        importMemory: '메모리 가져오기',
        internet: '인터넷 (Wikipedia/날씨/시간)',
        offline: '오프라인 + 인터넷 모드',
        adminCode: '관리자 코드 입력...',
        teachQuestion: '질문 (예: 멕시코 수도)',
        teachAnswer: '답변 (예: 멕시코시티)',
        blockWord: '차단 단어 추가...'
    }
};

// ========================================
// 100 FORMULAS DATABASE
// ========================================

const FORMULAS = {
    // Physics Formulas (50)
    physics: [
        { name: 'Energía Cinética', formula: 'E = (1/2)mv²', description: 'Energía de un objeto en movimiento', category: 'Mecánica' },
        { name: 'Energía Potencial', formula: 'E = mgh', description: 'Energía debido a la posición', category: 'Mecánica' },
        { name: 'Segunda Ley de Newton', formula: 'F = ma', description: 'Fuerza = masa × aceleración', category: 'Mecánica' },
        { name: 'Trabajo', formula: 'W = Fd', description: 'Trabajo = fuerza × distancia', category: 'Mecánica' },
        { name: 'Potencia', formula: 'P = W/t', description: 'Potencia = trabajo / tiempo', category: 'Mecánica' },
        { name: 'Momento', formula: 'p = mv', description: 'Momento = masa × velocidad', category: 'Mecánica' },
        { name: 'Ley de Gravitación Universal', formula: 'F = G(m₁m₂)/r²', description: 'Fuerza gravitacional entre dos masas', category: 'Mecánica' },
        { name: 'Velocidad', formula: 'v = d/t', description: 'Velocidad = distancia / tiempo', category: 'Cinemática' },
        { name: 'Aceleración', formula: 'a = Δv/Δt', description: 'Cambio de velocidad en el tiempo', category: 'Cinemática' },
        { name: 'Ecuación de Movimiento', formula: 'd = v₀t + (1/2)at²', description: 'Distancia con aceleración constante', category: 'Cinemática' },
        { name: 'Ecuación de Velocidad Final', formula: 'v = v₀ + at', description: 'Velocidad final con aceleración', category: 'Cinemática' },
        { name: 'Ecuación de Velocidad-Distancia', formula: 'v² = v₀² + 2ad', description: 'Relación velocidad-distancia', category: 'Cinemática' },
        { name: 'Densidad', formula: 'ρ = m/V', description: 'Densidad = masa / volumen', category: 'Mecánica' },
        { name: 'Presión', formula: 'P = F/A', description: 'Presión = fuerza / área', category: 'Fluidos' },
        { name: 'Ley de Hooke', formula: 'F = -kx', description: 'Fuerza de un resorte', category: 'Mecánica' },
        { name: 'Impulso', formula: 'J = FΔt', description: 'Impulso = fuerza × tiempo', category: 'Mecánica' },
        { name: 'Energía de Einstein', formula: 'E = mc²', description: 'Equivalencia masa-energía', category: 'Relatividad' },
        { name: 'Ley de Coulomb', formula: 'F = k(q₁q₂)/r²', description: 'Fuerza electrostática', category: 'Electromagnetismo' },
        { name: 'Ley de Ohm', formula: 'V = IR', description: 'Voltaje = corriente × resistencia', category: 'Electricidad' },
        { name: 'Potencia Eléctrica', formula: 'P = VI', description: 'Potencia = voltaje × corriente', category: 'Electricidad' },
        { name: 'Energía Eléctrica', formula: 'E = Pt', description: 'Energía = potencia × tiempo', category: 'Electricidad' },
        { name: 'Resistencias en Serie', formula: 'R_total = R₁ + R₂ + R₃...', description: 'Resistencia total en serie', category: 'Electricidad' },
        { name: 'Resistencias en Paralelo', formula: '1/R_total = 1/R₁ + 1/R₂ + 1/R₃...', description: 'Resistencia total en paralelo', category: 'Electricidad' },
        { name: 'Campo Eléctrico', formula: 'E = F/q', description: 'Campo eléctrico = fuerza / carga', category: 'Electromagnetismo' },
        { name: 'Capacitancia', formula: 'C = Q/V', description: 'Capacitancia = carga / voltaje', category: 'Electricidad' },
        { name: 'Energía en Capacitor', formula: 'E = (1/2)CV²', description: 'Energía almacenada en capacitor', category: 'Electricidad' },
        { name: 'Frecuencia', formula: 'f = 1/T', description: 'Frecuencia = 1 / período', category: 'Ondas' },
        { name: 'Velocidad de Onda', formula: 'v = fλ', description: 'Velocidad = frecuencia × longitud de onda', category: 'Ondas' },
        { name: 'Ley de Snell', formula: 'n₁sin(θ₁) = n₂sin(θ₂)', description: 'Refracción de la luz', category: 'Óptica' },
        { name: 'Ley de Lentes Delgadas', formula: '1/f = 1/d_o + 1/d_i', description: 'Relación focal en lentes', category: 'Óptica' },
        { name: 'Magnitud Aumento', formula: 'm = -d_i/d_o', description: 'Aumento en lentes', category: 'Óptica' },
        { name: 'Energía de Fotón', formula: 'E = hf', description: 'Energía = constante Planck × frecuencia', category: 'Cuántica' },
        { name: 'Efecto Fotoeléctrico', formula: 'E_k = hf - φ', description: 'Energía cinética de electrones', category: 'Cuántica' },
        { name: 'Longitud de Onda de De Broglie', formula: 'λ = h/p', description: 'Dualidad onda-partícula', category: 'Cuántica' },
        { name: 'Primera Ley Termodinámica', formula: 'ΔU = Q - W', description: 'Conservación de energía', category: 'Termodinámica' },
        { name: 'Calor Específico', formula: 'Q = mcΔT', description: 'Calor = masa × calor específico × cambio temp', category: 'Termodinámica' },
        { name: 'Dilatación Lineal', formula: 'ΔL = αL₀ΔT', description: 'Cambio de longitud por temperatura', category: 'Termodinámica' },
        { name: 'Ley de Gases Ideales', formula: 'PV = nRT', description: 'Presión × volumen = moles × R × temperatura', category: 'Termodinámica' },
        { name: 'Ecuación de Bernoulli', formula: 'P + (1/2)ρv² + ρgh = constante', description: 'Conservación energía en fluidos', category: 'Fluidos' },
        { name: 'Ecuación de Continuidad', formula: 'A₁v₁ = A₂v₂', description: 'Flujo en tubo', category: 'Fluidos' },
        { name: 'Fuerza de Empuje', formula: 'F_e = ρVg', description: 'Principio de Arquímedes', category: 'Fluidos' },
        { name: 'Tensión Superficial', formula: 'γ = F/L', description: 'Tensión = fuerza / longitud', category: 'Fluidos' },
        { name: 'Ley de Stefan-Boltzmann', formula: 'P = σAT⁴', description: 'Radiación de cuerpo negro', category: 'Termodinámica' },
        { name: 'Ley de Wien', formula: 'λ_max = b/T', description: 'Longitud de onda máxima', category: 'Termodinámica' },
        { name: 'Período de Péndulo', formula: 'T = 2π√(L/g)', description: 'Período de oscilación', category: 'Oscilaciones' },
        { name: 'Frecuencia Angular', formula: 'ω = 2πf', description: 'Velocidad angular', category: 'Oscilaciones' },
        { name: 'Fuerza Centrípeta', formula: 'F_c = mv²/r', description: 'Fuerza hacia el centro', category: 'Movimiento Circular' },
        { name: 'Aceleración Centrípeta', formula: 'a_c = v²/r', description: 'Aceleración circular', category: 'Movimiento Circular' },
        { name: 'Velocidad Angular', formula: 'ω = v/r', description: 'Velocidad angular = velocidad / radio', category: 'Movimiento Circular' },
        { name: 'Momento de Inercia', formula: 'I = mr²', description: 'Resistencia a rotación', category: 'Rotación' }
    ],
    
    // Chemistry Formulas (50)
    chemistry: [
        { name: 'Masa Molar', formula: 'M = m/n', description: 'Masa molar = masa / moles', category: 'Estequiometría' },
        { name: 'Número de Moles', formula: 'n = m/M', description: 'Moles = masa / masa molar', category: 'Estequiometría' },
        { name: 'Número de Avogadro', formula: 'N = n × N_A', description: 'N_A = 6.022×10²³', category: 'Estequiometría' },
        { name: 'Concentración Molar', formula: 'M = n/V', description: 'Molaridad = moles / litros', category: 'Soluciones' },
        { name: 'Dilución', formula: 'M₁V₁ = M₂V₂', description: 'Relación de dilución', category: 'Soluciones' },
        { name: 'Porcentaje Masa', formula: '%m = (m_soluto/m_solución) × 100', description: 'Concentración en %', category: 'Soluciones' },
        { name: 'Fracción Molar', formula: 'X = n_componente/n_total', description: 'Proporción molar', category: 'Soluciones' },
        { name: 'Densidad', formula: 'd = m/V', description: 'Densidad = masa / volumen', category: 'Propiedades' },
        { name: 'Ley de Gases Ideales', formula: 'PV = nRT', description: 'Ecuación de estado', category: 'Gases' },
        { name: 'Ley de Boyle', formula: 'P₁V₁ = P₂V₂', description: 'A temperatura constante', category: 'Gases' },
        { name: 'Ley de Charles', formula: 'V₁/T₁ = V₂/T₂', description: 'A presión constante', category: 'Gases' },
        { name: 'Ley de Gay-Lussac', formula: 'P₁/T₁ = P₂/T₂', description: 'A volumen constante', category: 'Gases' },
        { name: 'Ley Combinada Gases', formula: '(P₁V₁)/T₁ = (P₂V₂)/T₂', description: 'Combinación de leyes', category: 'Gases' },
        { name: 'Presión Parcial', formula: 'P_i = X_i × P_total', description: 'Ley de Dalton', category: 'Gases' },
        { name: 'Densidad de Gas', formula: 'd = (PM)/(RT)', description: 'Densidad en condiciones variables', category: 'Gases' },
        { name: 'Velocidad Cuadrática Media', formula: 'v_rms = √(3RT/M)', description: 'Velocidad promedio moléculas', category: 'Gases' },
        { name: 'Energía de Ionización', formula: 'E = 13.6(Z²/n²) eV', description: 'Energía para remover electrón', category: 'Átomica' },
        { name: 'Ecuación de Planck', formula: 'E = hf', description: 'Energía de fotón', category: 'Cuántica' },
        { name: 'Ecuación de Einstein', formula: 'E = hf - φ', description: 'Efecto fotoeléctrico', category: 'Cuántica' },
        { name: 'Longitud de Onda', formula: 'λ = c/f', description: 'Relación onda-frecuencia', category: 'Espectroscopia' },
        { name: 'Energía de Enlace', formula: 'ΔH = Σ(enlaces rotos) - Σ(enlaces formados)', description: 'Cambio entálpico', category: 'Termoquímica' },
        { name: 'Ecuación de Arrhenius', formula: 'k = Ae^(-E_a/RT)', description: 'Constante de velocidad', category: 'Cinética' },
        { name: 'Velocidad de Reacción', formula: 'v = k[A]^m[B]^n', description: 'Ley de velocidad', category: 'Cinética' },
        { name: 'Vida Media', formula: 't_{1/2} = 0.693/k', description: 'Reacción de primer orden', category: 'Cinética' },
        { name: 'Constante de Equilibrio', formula: 'K_c = [productos]/[reactivos]', description: 'Equilibrio químico', category: 'Equilibrio' },
        { name: 'Cociente de Reacción', formula: 'Q = [productos]/[reactivos]', description: 'Estado actual', category: 'Equilibrio' },
        { name: 'Principio de Le Chatelier', formula: 'K_p = K_c(RT)^Δn', description: 'Relación K_p y K_c', category: 'Equilibrio' },
        { name: 'pH', formula: 'pH = -log[H⁺]', description: 'Acidez', category: 'Ácido-Base' },
        { name: 'pOH', formula: 'pOH = -log[OH⁻]', description: 'Basicidad', category: 'Ácido-Base' },
        { name: 'Relación pH-pOH', formula: 'pH + pOH = 14', description: 'A 25°C', category: 'Ácido-Base' },
        { name: 'Constante de Ionización', formula: 'K_a = [H⁺][A⁻]/[HA]', description: 'Ácido débil', category: 'Ácido-Base' },
        { name: 'pK_a', formula: 'pK_a = -log(K_a)', description: 'Fuerza ácida', category: 'Ácido-Base' },
        { name: 'Ecuación Henderson-Hasselbalch', formula: 'pH = pK_a + log([A⁻]/[HA])', description: 'Buffer', category: 'Ácido-Base' },
        { name: 'Producto Iónico Agua', formula: 'K_w = [H⁺][OH⁻] = 1×10⁻¹⁴', description: 'A 25°C', category: 'Ácido-Base' },
        { name: 'Entalpía de Reacción', formula: 'ΔH = H_productos - H_reactivos', description: 'Cambio entálpico', category: 'Termoquímica' },
        { name: 'Entropía de Reacción', formula: 'ΔS = S_productos - S_reactivos', description: 'Cambio entrópico', category: 'Termoquímica' },
        { name: 'Energía Libre Gibbs', formula: 'ΔG = ΔH - TΔS', description: 'Espontaneidad', category: 'Termoquímica' },
        { name: 'Relación ΔG-K', formula: 'ΔG° = -RT ln(K)', description: 'Energía libre estándar', category: 'Termoquímica' },
        { name: 'Ecuación de Nernst', formula: 'E = E° - (RT/nF)ln(Q)', description: 'Potencial celda', category: 'Electroquímica' },
        { name: 'Ley de Faraday', formula: 'm = (QM)/(nF)', description: 'Masa depositada', category: 'Electroquímica' },
        { name: 'Carga Eléctrica', formula: 'Q = It', description: 'Coulombios', category: 'Electroquímica' },
        { name: 'Conductividad', formula: 'κ = 1/R', description: 'Inversa resistencia', category: 'Electroquímica' },
        { name: 'Presión Osmótica', formula: 'π = MRT', description: 'Propiedades coligativas', category: 'Soluciones' },
        { name: 'Elevación Ebulloscópica', formula: 'ΔT_e = K_e × m', description: 'Aumento punto ebullición', category: 'Soluciones' },
        { name: 'Descenso Crioscópico', formula: 'ΔT_f = K_f × m', description: 'Disminución punto fusión', category: 'Soluciones' },
        { name: 'Ley de Raoult', formula: 'P_solución = X_solvente × P°_solvente', description: 'Presión vapor', category: 'Soluciones' },
        { name: 'Molalidad', formula: 'm = n_soluto/kg_solvente', description: 'Concentración molal', category: 'Soluciones' },
        { name: 'Normalidad', formula: 'N = (n × M)', description: 'Equivalentes por litro', category: 'Soluciones' },
        { name: 'ppm', formula: 'ppm = (mg_soluto/L_solución)', description: 'Partes por millón', category: 'Soluciones' },
        { name: 'Rendimiento', formula: '%R = (real/teórico) × 100', description: 'Porcentaje rendimiento', category: 'Estequiometría' }
    ]
};

// ========================================
// CALCULATOR FUNCTIONS
// ========================================

class ScientificCalculator {
    static degreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    static evaluate(expression) {
        try {
            let original = expression;
            let normalized = expression.toLowerCase();

            // Natural language processing for calculations
            // Suma/addition
            const sumaMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?suma (?:de )?(\d+\.?\d*)\s*(?:y|mas|\+)\s*(\d+\.?\d*)/);
            if (sumaMatch) {
                const [, a, b] = sumaMatch;
                const result = parseFloat(a) + parseFloat(b);
                return { result, type: 'calculation', expression: `${a} + ${b}` };
            }

            // Resta/subtraction
            const restaMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?resta (?:de )?(\d+\.?\d*)\s*(?:y|menos|\-)\s*(\d+\.?\d*)/);
            if (restaMatch) {
                const [, a, b] = restaMatch;
                const result = parseFloat(a) - parseFloat(b);
                return { result, type: 'calculation', expression: `${a} - ${b}` };
            }

            // Multiplicación/multiplication
            const multMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?multiplicaci[oó]n (?:de )?(\d+\.?\d*)\s*(?:por|x|\*)\s*(\d+\.?\d*)/);
            if (multMatch) {
                const [, a, b] = multMatch;
                const result = parseFloat(a) * parseFloat(b);
                return { result, type: 'calculation', expression: `${a} × ${b}` };
            }

            // División/division
            const divMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?divisi[oó]n (?:de )?(\d+\.?\d*)\s*(?:entre|dividido por|\/)\s*(\d+\.?\d*)/);
            if (divMatch) {
                const [, a, b] = divMatch;
                const result = parseFloat(a) / parseFloat(b);
                return { result, type: 'calculation', expression: `${a} ÷ ${b}` };
            }

            // Raíz cuadrada (natural language)
            const raizMatch = normalized.match(/(?:cual es |cuanto es )?(?:la )?ra[ií]z (?:cuadrada )?(?:de )?(\d+\.?\d*)/);
            if (raizMatch) {
                const num = parseFloat(raizMatch[1]);
                const result = Math.sqrt(num);
                return { result, type: 'calculation', expression: `√${num}` };
            }

            // Seno en grados (natural language)
            const senoMatch = normalized.match(/(?:cual es |cuanto es )?(?:el )?seno (?:de )?(\d+\.?\d*)/);
            if (senoMatch) {
                const degrees = parseFloat(senoMatch[1]);
                const result = Math.sin(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `sen(${degrees}°)` };
            }

            // Coseno en grados (natural language)
            const cosenoMatch = normalized.match(/(?:cual es |cuanto es )?(?:el )?coseno (?:de )?(\d+\.?\d*)/);
            if (cosenoMatch) {
                const degrees = parseFloat(cosenoMatch[1]);
                const result = Math.cos(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `cos(${degrees}°)` };
            }

            // Tangente en grados (natural language)
            const tangenteMatch = normalized.match(/(?:cual es |cuanto es )?(?:la )?tangente (?:de )?(\d+\.?\d*)/);
            if (tangenteMatch) {
                const degrees = parseFloat(tangenteMatch[1]);
                const result = Math.tan(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `tan(${degrees}°)` };
            }

            // Potencia (natural language)
            const potenciaMatch = normalized.match(/(?:cuanto es )?(\d+\.?\d*)\s*(?:elevado a|a la potencia de|a la)\s*(\d+\.?\d*)/);
            if (potenciaMatch) {
                const [, base, exp] = potenciaMatch;
                const result = Math.pow(parseFloat(base), parseFloat(exp));
                return { result, type: 'calculation', expression: `${base}^${exp}` };
            }

            // Normalize mathematical expression
            normalized = normalized
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/√/g, 'sqrt')
                .replace(/π/g, 'Math.PI')
                .replace(/raiz\s+de\s+(\d+\.?\d*)/g, 'Math.sqrt($1)')
                .replace(/sqrt\(([^)]+)\)/g, 'Math.sqrt($1)')
                .replace(/sqrt\s+(\d+\.?\d*)/g, 'Math.sqrt($1)')
                .replace(/\^/g, '**')
                // Trigonometry in DEGREES
                .replace(/sen\((\d+\.?\d*)\)/g, (match, deg) => `Math.sin(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/cos\((\d+\.?\d*)\)/g, (match, deg) => `Math.cos(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/tan\((\d+\.?\d*)\)/g, (match, deg) => `Math.tan(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/sin\((\d+\.?\d*)\)/g, (match, deg) => `Math.sin(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/log/g, 'Math.log10')
                .replace(/ln/g, 'Math.log')
                .replace(/abs/g, 'Math.abs')
                .replace(/ceil/g, 'Math.ceil')
                .replace(/floor/g, 'Math.floor')
                .replace(/round/g, 'Math.round')
                .replace(/exp/g, 'Math.exp')
                .replace(/e(?![a-z])/g, 'Math.E');

            // Solve simple algebra (x and y)
            const algebraMatch = normalized.match(/(\d*\.?\d*)x\s*([+\-])\s*(\d+\.?\d*)\s*=\s*(\d+\.?\d*)/);
            if (algebraMatch) {
                const [, a, op, b, result] = algebraMatch;
                const coef = parseFloat(a || 1);
                const constant = parseFloat(b);
                const target = parseFloat(result);
                
                let x;
                if (op === '+') {
                    x = (target - constant) / coef;
                } else {
                    x = (target + constant) / coef;
                }
                return { result: x, type: 'algebra', equation: original };
            }

            // Evaluate mathematical expression
            const result = eval(normalized);
            return { result, type: 'calculation', expression: original };
            
        } catch (error) {
            throw new Error('Error en el cálculo: ' + error.message);
        }
    }

    static factorial(n) {
        if (n === 0 || n === 1) return 1;
        return n * this.factorial(n - 1);
    }
}

// ========================================
// AI RESPONSE SYSTEM
// ========================================

class AISystem {
    constructor() {
        this.responses = {
            // Multilingual greetings
            greetings: {
                es: ['¡Hola! Soy Stroburry IA. ¿En qué puedo ayudarte hoy? 🍓', '¡Hola! ¿Cómo estás? Estoy aquí para lo que necesites.', '¡Saludos! ¿Qué puedo hacer por ti hoy?', '¡Hola! Un placer ayudarte. ¿Qué necesitas?'],
                en: ['Hello! I\'m Stroburry IA. How can I help you today? 🍓', 'Hi there! How are you? I\'m here to assist you.', 'Greetings! What can I do for you today?', 'Hello! Nice to help you. What do you need?'],
                fr: ['Bonjour! Je suis Stroburry IA. Comment puis-je vous aider aujourd\'hui? 🍓', 'Salut! Comment allez-vous? Je suis là pour vous aider.', 'Bonjour! Que puis-je faire pour vous aujourd\'hui?', 'Salut! Ravi de vous aider. De quoi avez-vous besoin?'],
                de: ['Hallo! Ich bin Stroburry IA. Wie kann ich Ihnen heute helfen? 🍓', 'Hallo! Wie geht es Ihnen? Ich bin hier um zu helfen.', 'Grüße! Was kann ich heute für Sie tun?', 'Hallo! Schön, Ihnen zu helfen. Was brauchen Sie?'],
                ko: ['안녕하세요! 저는 Stroburry IA입니다. 오늘 무엇을 도와드릴까요? 🍓', '안녕! 어떻게 지내세요? 도와드리겠습니다.', '반갑습니다! 오늘 무엇을 도와드릴까요?', '안녕하세요! 도와드리게 되어 기쁩니다. 무엇이 필요하세요?']
            },
            thanks: {
                es: ['¡De nada! ¿Hay algo más en lo que pueda ayudarte? 😊', '¡Con mucho gusto! ¿Necesitas algo más?', '¡Para eso estoy aquí! ¿Algo más?', '¡Un placer ayudarte! ¿Necesitas algo más?'],
                en: ['You\'re welcome! Is there anything else I can help you with? 😊', 'My pleasure! Do you need anything else?', 'That\'s what I\'m here for! Anything else?', 'Happy to help! Need anything else?'],
                fr: ['De rien! Y a-t-il autre chose que je puisse faire pour vous? 😊', 'Avec plaisir! Avez-vous besoin d\'autre chose?', 'C\'est pour ça que je suis là! Autre chose?', 'Ravi de vous aider! Besoin d\'autre chose?'],
                de: ['Gern geschehen! Kann ich Ihnen noch mit etwas helfen? 😊', 'Mit Vergnügen! Brauchen Sie noch etwas?', 'Dafür bin ich da! Noch etwas?', 'Gerne geholfen! Brauchen Sie noch etwas?'],
                ko: ['천만에요! 다른 도움이 필요하세요? 😊', '기쁘게 도와드렸습니다! 더 필요한 것이 있나요?', '제가 여기 있는 이유입니다! 다른 것?', '도와드려서 기쁩니다! 더 필요한가요?']
            },
            farewell: {
                es: ['¡Hasta luego! Que tengas un excelente día. 👋', '¡Adiós! Vuelve cuando necesites ayuda. 😊', '¡Nos vemos! Cuídate mucho.', '¡Chao! Siempre estaré aquí para ayudarte.'],
                en: ['Goodbye! Have a great day. 👋', 'See you! Come back whenever you need help. 😊', 'Take care! See you soon.', 'Bye! I\'ll always be here to help.'],
                fr: ['Au revoir! Passez une excellente journée. 👋', 'À bientôt! Revenez quand vous aurez besoin d\'aide. 😊', 'Prenez soin de vous! À bientôt.', 'Salut! Je serai toujours là pour vous aider.'],
                de: ['Auf Wiedersehen! Haben Sie einen schönen Tag. 👋', 'Bis bald! Kommen Sie zurück wenn Sie Hilfe brauchen. 😊', 'Passen Sie auf sich auf! Bis bald.', 'Tschüss! Ich bin immer hier um zu helfen.'],
                ko: ['안녕히 가세요! 좋은 하루 보내세요. 👋', '또 봐요! 도움이 필요할 때 다시 오세요. 😊', '조심하세요! 곧 봐요.', '안녕! 항상 도와드리겠습니다.']
            },
            unknown: ['Interesante pregunta. Déjame buscar eso para ti.', 'No estoy completamente seguro, pero voy a buscar información.', 'Esa es una buena pregunta.']
        };
    }

    async generateResponse(message, specialty, mode) {
        // Check for blocked words
        const hasBlockedWord = STATE.blockedWords.some(word => 
            message.toLowerCase().includes(word.toLowerCase())
        );
        
        if (hasBlockedWord) {
            return 'Lo siento, tu mensaje contiene una palabra bloqueada.';
        }

        // Check learned data first
        const learned = this.checkLearnedData(message);
        if (learned) {
            return learned;
        }

        // Try to calculate
        if (this.isCalculation(message)) {
            try {
                const calc = ScientificCalculator.evaluate(message);
                if (calc.type === 'algebra') {
                    return `Resolviendo: ${calc.equation}\n\nResultado: x = ${calc.result}`;
                } else {
                    return `Cálculo: ${calc.expression}\n\nResultado: ${calc.result}`;
                }
            } catch (error) {
                return 'Error en el cálculo. Verifica la sintaxis.';
            }
        }

        // Check for formula request
        const formulaResponse = this.findFormula(message);
        if (formulaResponse) {
            return formulaResponse;
        }

        // Generate contextual response based on specialty
        return this.generateContextualResponse(message, specialty, mode);
    }

    isCalculation(message) {
        const calcPatterns = [
            /\d+\s*[+\-x×÷*/^]\s*\d+/,
            /sqrt\(/,
            /raiz\s+de/,
            /\d+x\s*[+\-]\s*\d+\s*=\s*\d+/,
            /sen\(|cos\(|tan\(/,
            /sin\(|cos\(|tan\(/,
            /log\(|ln\(/,
            // Natural language patterns
            /suma (?:de )?\d+/,
            /resta (?:de )?\d+/,
            /multiplicaci[oó]n (?:de )?\d+/,
            /divisi[oó]n (?:de )?\d+/,
            /ra[ií]z (?:cuadrada )?(?:de )?\d+/,
            /seno (?:de )?\d+/,
            /coseno (?:de )?\d+/,
            /tangente (?:de )?\d+/,
            /\d+\s*elevado a/,
            /cuanto es.*\d+/,
            /cual es.*\d+/
        ];
        
        return calcPatterns.some(pattern => pattern.test(message.toLowerCase()));
    }

    checkLearnedData(message) {
        const normalized = message.toLowerCase().trim();
        for (const [question, answer] of Object.entries(STATE.learnedData)) {
            if (normalized.includes(question.toLowerCase())) {
                return answer;
            }
        }
        return null;
    }

    findFormula(message) {
        const normalized = message.toLowerCase();
        
        // Search in all formulas
        for (const category in FORMULAS) {
            for (const formula of FORMULAS[category]) {
                if (normalized.includes(formula.name.toLowerCase()) ||
                    normalized.includes(formula.formula.toLowerCase())) {
                    return this.formatFormula(formula);
                }
            }
        }
        
        // List all formulas if requested
        if (normalized.includes('fórmula') || normalized.includes('formula')) {
            if (normalized.includes('física') || normalized.includes('physics')) {
                return this.listFormulas('physics');
            } else if (normalized.includes('química') || normalized.includes('chemistry')) {
                return this.listFormulas('chemistry');
            }
        }
        
        return null;
    }

    formatFormula(formula) {
        return `📐 ${formula.name}\n\nFórmula: ${formula.formula}\n\nDescripción: ${formula.description}\n\nCategoría: ${formula.category}`;
    }

    listFormulas(category) {
        const formulas = FORMULAS[category];
        const categoryName = category === 'physics' ? 'Física' : 'Química';
        
        let response = `📚 Fórmulas de ${categoryName} (${formulas.length} disponibles):\n\n`;
        
        // Group by category
        const grouped = {};
        formulas.forEach(f => {
            if (!grouped[f.category]) grouped[f.category] = [];
            grouped[f.category].push(f);
        });
        
        for (const [cat, forms] of Object.entries(grouped)) {
            response += `\n${cat}:\n`;
            forms.forEach((f, i) => {
                if (i < 5) { // Show first 5 of each category
                    response += `  • ${f.name}: ${f.formula}\n`;
                }
            });
        }
        
        response += '\n\nPara ver una fórmula específica, pregúntame por su nombre.';
        return response;
    }

    async generateContextualResponse(message, specialty, mode) {
        const normalized = message.toLowerCase();

        // Detect language from greeting
        let detectedLang = STATE.currentLanguage;
        
        // Greetings detection (multilingual)
        const greetingPatterns = {
            es: /\b(hola|buenos días|buenas tardes|buenas noches|hey|saludos|qué tal|cómo estás)\b/,
            en: /\b(hello|hi|hey|good morning|good afternoon|good evening|greetings|howdy|what's up|how are you)\b/,
            fr: /\b(bonjour|salut|bonsoir|coucou|allô|comment allez-vous|comment ça va|ça va)\b/,
            de: /\b(hallo|guten tag|guten morgen|guten abend|grüß gott|servus|moin|wie geht es|wie gehts)\b/,
            ko: /\b(안녕|안녕하세요|반갑습니다|좋은 아침|안녕히)\b/
        };

        let isGreeting = false;
        for (const [lang, pattern] of Object.entries(greetingPatterns)) {
            if (pattern.test(normalized)) {
                isGreeting = true;
                detectedLang = lang;
                break;
            }
        }

        if (isGreeting) {
            const greetings = this.responses.greetings[detectedLang] || this.responses.greetings.es;
            return greetings[Math.floor(Math.random() * greetings.length)];
        }

        // Thanks detection (multilingual)
        const thanksPatterns = {
            es: /\b(gracias|muchas gracias|te agradezco|mil gracias|grax)\b/,
            en: /\b(thanks|thank you|thx|ty|appreciate|grateful)\b/,
            fr: /\b(merci|merci beaucoup|je vous remercie)\b/,
            de: /\b(danke|danke schön|vielen dank|dankeschön)\b/,
            ko: /\b(감사|감사합니다|고마워|고맙습니다)\b/
        };

        for (const [lang, pattern] of Object.entries(thanksPatterns)) {
            if (pattern.test(normalized)) {
                const thanks = this.responses.thanks[lang] || this.responses.thanks.es;
                return thanks[Math.floor(Math.random() * thanks.length)];
            }
        }

        // Farewell detection (multilingual)
        const farewellPatterns = {
            es: /\b(adiós|adios|hasta luego|hasta pronto|nos vemos|chao|bye|me voy)\b/,
            en: /\b(goodbye|bye|see you|farewell|see ya|later|take care)\b/,
            fr: /\b(au revoir|adieu|à bientôt|à plus|salut|ciao)\b/,
            de: /\b(auf wiedersehen|tschüss|bis bald|bis dann|ciao|servus)\b/,
            ko: /\b(안녕히 가세요|잘 가|다음에 봐|또 봐)\b/
        };

        for (const [lang, pattern] of Object.entries(farewellPatterns)) {
            if (pattern.test(normalized)) {
                const farewell = this.responses.farewell[lang] || this.responses.farewell.es;
                return farewell[Math.floor(Math.random() * farewell.length)];
            }
        }

        // How are you responses (multilingual)
        if (normalized.match(/comment (allez-vous|ça va)|ça va\?/)) {
            return '¡Très bien, merci! Je suis prêt à vous aider. Et vous? 😊';
        }
        if (normalized.match(/wie (geht es|gehts)/)) {
            return '¡Mir geht es sehr gut, danke! Ich bin bereit zu helfen. Und Ihnen? 😊';
        }
        if (normalized.match(/어떻게|잘 지내/)) {
            return '잘 지내고 있어요, 감사합니다! 도와드릴 준비가 되어 있습니다. 당신은요? 😊';
        }

        // Weather requests
        if (normalized.includes('clima') || normalized.includes('weather') || normalized.includes('temperatura') || 
            normalized.includes('météo') || normalized.includes('wetter') || normalized.includes('날씨')) {
            if (mode === 'internet') {
                return await this.getWeatherInfo(message);
            } else {
                const weatherMsg = {
                    es: 'Para obtener información del clima, activa el modo Internet.',
                    en: 'To get weather information, activate Internet mode.',
                    fr: 'Pour obtenir des informations météo, activez le mode Internet.',
                    de: 'Um Wetterinformationen zu erhalten, aktivieren Sie den Internet-Modus.',
                    ko: '날씨 정보를 얻으려면 인터넷 모드를 활성화하세요.'
                };
                return weatherMsg[STATE.currentLanguage] || weatherMsg.es;
            }
        }

        // Random fact
        if ((normalized.includes('dato curioso') || normalized.includes('dato interesante') || 
             normalized.includes('random fact') || normalized.includes('fun fact') || 
             normalized.includes('curiosidad')) && mode === 'internet') {
            return await this.getRandomFact();
        }

        // Quote
        if ((normalized.includes('frase') || normalized.includes('quote') || 
             normalized.includes('cita inspiradora') || normalized.includes('inspiración')) && mode === 'internet') {
            return await this.getRandomQuote();
        }

        // Joke
        if ((normalized.includes('chiste') || normalized.includes('joke') || 
             normalized.includes('cuéntame un chiste') || normalized.includes('tell me a joke') ||
             normalized.includes('hazme reír')) && mode === 'internet') {
            return await this.getJoke();
        }

        // Dog image
        if ((normalized.includes('perro') || normalized.includes('dog') || 
             normalized.includes('perrito') || normalized.includes('puppy')) && 
            (normalized.includes('imagen') || normalized.includes('photo') || 
             normalized.includes('foto') || normalized.includes('picture') ||
             normalized.includes('muéstrame') || normalized.includes('show me')) && mode === 'internet') {
            return await this.getDogImage();
        }

        // Cat image
        if ((normalized.includes('gato') || normalized.includes('cat') || 
             normalized.includes('gatito') || normalized.includes('kitten')) && 
            (normalized.includes('imagen') || normalized.includes('photo') || 
             normalized.includes('foto') || normalized.includes('picture') ||
             normalized.includes('muéstrame') || normalized.includes('show me')) && mode === 'internet') {
            return await this.getCatImage();
        }

        // Advice
        if ((normalized.includes('consejo') || normalized.includes('advice') || 
             normalized.includes('recomendación') || normalized.includes('suggestion')) && mode === 'internet') {
            return await this.getAdvice();
        }

        // News
        if ((normalized.includes('noticias') || normalized.includes('news') || 
             normalized.includes('actualidad') || normalized.includes('últimas noticias')) && mode === 'internet') {
            return await this.getNews();
        }

        // Crypto prices
        if ((normalized.includes('criptomoneda') || normalized.includes('crypto') || 
             normalized.includes('bitcoin') || normalized.includes('ethereum') ||
             normalized.includes('precio') && (normalized.includes('btc') || normalized.includes('eth'))) && mode === 'internet') {
            return await this.getCryptoPrices();
        }

        // Country info
        const countryMatch = normalized.match(/(?:información|info|datos|tell me|cuéntame).*?(?:sobre|about|de)\s+([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+?)(?:\s|$)/);
        if (countryMatch && (normalized.includes('país') || normalized.includes('country')) && mode === 'internet') {
            return await this.getCountryInfo(countryMatch[1].trim());
        }

        // Time requests
        if (normalized.includes('hora') || normalized.includes('time') || normalized.includes('qué hora') ||
            normalized.includes('heure') || normalized.includes('uhrzeit') || normalized.includes('시간')) {
            const timeMsg = {
                es: `La hora actual es: ${new Date().toLocaleTimeString('es-ES')} ⏰`,
                en: `Current time is: ${new Date().toLocaleTimeString('en-US')} ⏰`,
                fr: `L'heure actuelle est: ${new Date().toLocaleTimeString('fr-FR')} ⏰`,
                de: `Die aktuelle Zeit ist: ${new Date().toLocaleTimeString('de-DE')} ⏰`,
                ko: `현재 시간: ${new Date().toLocaleTimeString('ko-KR')} ⏰`
            };
            return timeMsg[STATE.currentLanguage] || timeMsg.es;
        }

        // Date requests
        if (normalized.includes('fecha') || normalized.includes('date') || normalized.includes('día') ||
            normalized.includes('datum') || normalized.includes('날짜')) {
            const dateMsg = {
                es: `La fecha actual es: ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                en: `Current date is: ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                fr: `La date actuelle est: ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                de: `Das aktuelle Datum ist: ${new Date().toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                ko: `현재 날짜: ${new Date().toLocaleDateString('ko-KR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`
            };
            return dateMsg[STATE.currentLanguage] || dateMsg.es;
        }

        // Wikipedia search - improved detection
        const wikiPatterns = [
            /(?:qué es|que es|define|definición de|explica|explicame|cuéntame sobre|habla sobre|información sobre|info sobre)\s+(.+)/i,
            /(?:what is|define|explain|tell me about|information about|info about)\s+(.+)/i,
            /(?:qu'est-ce que|qu'est ce que|définis|explique|parle de)\s+(.+)/i,
            /(?:was ist|definiere|erkläre|erzähl über)\s+(.+)/i,
            /(?:무엇|설명|알려줘|정보)\s+(.+)/i,
            /(?:quién es|quien es)\s+(.+)/i,
            /(?:who is)\s+(.+)/i
        ];

        for (const pattern of wikiPatterns) {
            const match = message.match(pattern);
            if (match && mode === 'internet') {
                const query = match[1].trim();
                return await this.searchWikipedia(query);
            }
        }

        // Direct search command
        if ((normalized.includes('busca en wikipedia') || normalized.includes('search wikipedia') || 
             normalized.includes('wikipedia')) && mode === 'internet') {
            const query = message
                .replace(/busca en wikipedia|search wikipedia|wikipedia|buscar|search/gi, '')
                .replace(/:|sobre|about/gi, '')
                .trim();
            if (query.length > 0) {
                return await this.searchWikipedia(query);
            }
        }

        // Specialty-specific responses
        if (specialty === 'math') {
            return this.getMathResponse(message);
        } else if (specialty === 'science') {
            return this.getScienceResponse(message);
        } else {
            return this.getGeneralResponse(message);
        }
    }

    getMathResponse(message) {
        const responses = {
            es: [
                'En matemáticas, ese es un concepto muy interesante. ¿Podrías darme más detalles? 🔢',
                'Matemáticamente hablando, hay varias formas de abordar esto. ¿Qué específicamente te interesa? 📐',
                'Me encanta ayudar con matemáticas. ¿Tienes algún dato específico o quieres que te explique algo? 🧮'
            ],
            en: [
                'In mathematics, that\'s a very interesting concept. Could you give me more details? 🔢',
                'Mathematically speaking, there are several ways to approach this. What specifically interests you? 📐',
                'I love helping with math. Do you have any specific data or want me to explain something? 🧮'
            ],
            fr: [
                'En mathématiques, c\'est un concept très intéressant. Pourriez-vous me donner plus de détails? 🔢',
                'Mathématiquement parlant, il y a plusieurs façons d\'aborder cela. Qu\'est-ce qui vous intéresse spécifiquement? 📐',
                'J\'adore aider avec les mathématiques. Avez-vous des données spécifiques ou voulez-vous que j\'explique quelque chose? 🧮'
            ],
            de: [
                'In der Mathematik ist das ein sehr interessantes Konzept. Könnten Sie mir mehr Details geben? 🔢',
                'Mathematisch gesehen gibt es mehrere Möglichkeiten, dies anzugehen. Was interessiert Sie speziell? 📐',
                'Ich helfe gerne bei Mathematik. Haben Sie spezifische Daten oder möchten Sie, dass ich etwas erkläre? 🧮'
            ],
            ko: [
                '수학에서 그것은 매우 흥미로운 개념입니다. 더 자세히 알려주시겠어요? 🔢',
                '수학적으로 말하면, 이것을 접근하는 여러 방법이 있습니다. 구체적으로 무엇이 궁금하세요? 📐',
                '수학을 도와드리는 것을 좋아합니다. 특정 데이터가 있거나 설명을 원하시나요? 🧮'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    getScienceResponse(message) {
        const responses = {
            es: [
                'Desde el punto de vista científico, esto es fascinante. ¿Qué aspecto específico te interesa más? 🔬',
                'La ciencia nos dice que hay muchos factores a considerar aquí. ¿Quieres que profundicemos en algo? 🧪',
                'Ese es un tema científico muy interesante. ¡Me encanta! ¿Qué parte quieres explorar? ⚗️'
            ],
            en: [
                'From a scientific point of view, this is fascinating. What specific aspect interests you most? 🔬',
                'Science tells us there are many factors to consider here. Want me to delve deeper into something? 🧪',
                'That\'s a very interesting scientific topic. I love it! What part do you want to explore? ⚗️'
            ],
            fr: [
                'D\'un point de vue scientifique, c\'est fascinant. Quel aspect spécifique vous intéresse le plus? 🔬',
                'La science nous dit qu\'il y a beaucoup de facteurs à considérer ici. Voulez-vous approfondir quelque chose? 🧪',
                'C\'est un sujet scientifique très intéressant. J\'adore! Quelle partie voulez-vous explorer? ⚗️'
            ],
            de: [
                'Aus wissenschaftlicher Sicht ist das faszinierend. Welcher spezifische Aspekt interessiert Sie am meisten? 🔬',
                'Die Wissenschaft sagt uns, dass es hier viele Faktoren zu berücksichtigen gibt. Möchten Sie etwas vertiefen? 🧪',
                'Das ist ein sehr interessantes wissenschaftliches Thema. Ich liebe es! Welchen Teil möchten Sie erkunden? ⚗️'
            ],
            ko: [
                '과학적 관점에서 이것은 매우 흥미롭습니다. 어떤 특정 측면이 가장 궁금하세요? 🔬',
                '과학은 여기에 고려해야 할 많은 요소가 있다고 말합니다. 무언가를 더 깊이 파고들까요? 🧪',
                '그것은 매우 흥미로운 과학 주제입니다. 좋아요! 어떤 부분을 탐구하고 싶으세요? ⚗️'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    getGeneralResponse(message) {
        const responses = {
            es: [
                'Interesante pregunta. ¿Podrías darme más contexto para ayudarte mejor? 💭',
                'Entiendo lo que me preguntas. Déjame darte mi perspectiva. 💡',
                'Esa es una buena pregunta. Hay varios aspectos a considerar. ¿Cuál te interesa más? 🤔'
            ],
            en: [
                'Interesting question. Could you give me more context to help you better? 💭',
                'I understand what you\'re asking. Let me give you my perspective. 💡',
                'That\'s a good question. There are several aspects to consider. Which one interests you most? 🤔'
            ],
            fr: [
                'Question intéressante. Pourriez-vous me donner plus de contexte pour mieux vous aider? 💭',
                'Je comprends ce que vous demandez. Laissez-moi vous donner mon point de vue. 💡',
                'C\'est une bonne question. Il y a plusieurs aspects à considérer. Lequel vous intéresse le plus? 🤔'
            ],
            de: [
                'Interessante Frage. Könnten Sie mir mehr Kontext geben, um Ihnen besser zu helfen? 💭',
                'Ich verstehe, was Sie fragen. Lassen Sie mich Ihnen meine Perspektive geben. 💡',
                'Das ist eine gute Frage. Es gibt mehrere Aspekte zu berücksichtigen. Welcher interessiert Sie am meisten? 🤔'
            ],
            ko: [
                '흥미로운 질문입니다. 더 나은 도움을 위해 더 많은 맥락을 알려주시겠어요? 💭',
                '무엇을 묻는지 이해합니다. 제 관점을 말씀드리겠습니다. 💡',
                '좋은 질문입니다. 고려해야 할 여러 측면이 있습니다. 어떤 것이 가장 궁금하세요? 🤔'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    async getWeatherInfo(message) {
        try {
            // Using wttr.in - Free weather service, no API key needed
            // Extract city from message
            let city = 'Mexico City';
            const cityMatch = message.match(/(?:clima|weather|temperatura|temp).*?(?:en|in|de|of)\s+([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+)/i);
            if (cityMatch) {
                city = cityMatch[1].trim();
            }
            
            const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
            const response = await fetch(url);
            
            if (!response.ok) {
                return `⚠️ No pude obtener el clima para "${city}". Verifica el nombre de la ciudad.`;
            }
            
            const data = await response.json();
            const current = data.current_condition[0];
            const location = data.nearest_area[0];
            
            const temp = current.temp_C;
            const feelsLike = current.FeelsLikeC;
            const desc = current.weatherDesc[0].value;
            const humidity = current.humidity;
            const windSpeed = current.windspeedKmph;
            const cityName = location.areaName[0].value;
            const country = location.country[0].value;
            
            return `🌡️ **Clima en ${cityName}, ${country}**\n\n` +
                   `Temperatura: ${temp}°C (se siente como ${feelsLike}°C)\n` +
                   `Condiciones: ${desc}\n` +
                   `Humedad: ${humidity}%\n` +
                   `Viento: ${windSpeed} km/h\n\n` +
                   `📊 Datos en tiempo real`;
            
        } catch (error) {
            console.error('Weather error:', error);
            return '⚠️ Error al obtener información del clima. Verifica tu conexión a internet.';
        }
    }

    async searchWikipedia(query) {
        try {
            // Wikipedia API - completely free, no API key needed
            const cleanQuery = query.trim();
            const url = `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanQuery)}`;
            
            const response = await fetch(url);
            
            if (!response.ok) {
                // Try English Wikipedia if Spanish fails
                const enUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanQuery)}`;
                const enResponse = await fetch(enUrl);
                
                if (!enResponse.ok) {
                    return `❌ No encontré información sobre "${cleanQuery}" en Wikipedia. Intenta con otro término o verifica la ortografía.`;
                }
                
                const enData = await enResponse.json();
                return `📖 **${enData.title}** (Wikipedia EN)\n\n${enData.extract}\n\n🔗 Más info: ${enData.content_urls.desktop.page}`;
            }
            
            const data = await response.json();
            
            // Check if it's a disambiguation or not found
            if (data.type === 'disambiguation') {
                return `🔀 "${cleanQuery}" tiene múltiples significados en Wikipedia. Por favor, sé más específico.`;
            }
            
            // Return the summary
            let response_text = `📖 **${data.title}**\n\n${data.extract}`;
            
            // Add thumbnail if available
            if (data.thumbnail) {
                response_text += `\n\n🖼️ Imagen disponible en el artículo`;
            }
            
            // Add link to full article
            if (data.content_urls && data.content_urls.desktop) {
                response_text += `\n\n🔗 Leer más: ${data.content_urls.desktop.page}`;
            }
            
            return response_text;
            
        } catch (error) {
            console.error('Wikipedia search error:', error);
            return `⚠️ Error al buscar en Wikipedia. Verifica tu conexión a internet o intenta con otro término.`;
        }
    }

    async getRandomFact() {
        try {
            // uselessfacts.jsph.pl - Free random facts API, no key needed
            const url = 'https://uselessfacts.jsph.pl/random.json?language=en';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🤔 No pude obtener un dato curioso en este momento.';
            }
            
            const data = await response.json();
            return `💡 **Dato Curioso:**\n\n${data.text}`;
            
        } catch (error) {
            return '⚠️ Error al obtener datos curiosos.';
        }
    }

    async getRandomQuote() {
        try {
            // quotable.io - Free quotes API, no key needed
            const url = 'https://api.quotable.io/random';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💭 No pude obtener una frase en este momento.';
            }
            
            const data = await response.json();
            return `💭 **Frase Inspiradora:**\n\n"${data.content}"\n\n— ${data.author}`;
            
        } catch (error) {
            return '⚠️ Error al obtener frases.';
        }
    }

    async getJoke() {
        try {
            // Official Joke API - Free, no key needed
            const url = 'https://official-joke-api.appspot.com/random_joke';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '😄 No pude obtener un chiste en este momento.';
            }
            
            const data = await response.json();
            return `😄 **Chiste:**\n\n${data.setup}\n\n${data.punchline}`;
            
        } catch (error) {
            return '⚠️ Error al obtener chistes.';
        }
    }

    async getDogImage() {
        try {
            // Dog API - Free, no key needed
            const url = 'https://dog.ceo/api/breeds/image/random';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🐕 No pude obtener una imagen de perro en este momento.';
            }
            
            const data = await response.json();
            return `🐕 **Perrito Aleatorio:**\n\n${data.message}\n\n(Copia el link para ver la imagen)`;
            
        } catch (error) {
            return '⚠️ Error al obtener imagen de perro.';
        }
    }

    async getCatImage() {
        try {
            // Cat API - Free, no key needed
            const url = 'https://api.thecatapi.com/v1/images/search';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🐱 No pude obtener una imagen de gato en este momento.';
            }
            
            const data = await response.json();
            return `🐱 **Gatito Aleatorio:**\n\n${data[0].url}\n\n(Copia el link para ver la imagen)`;
            
        } catch (error) {
            return '⚠️ Error al obtener imagen de gato.';
        }
    }

    async getAdvice() {
        try {
            // Advice Slip API - Free, no key needed
            const url = 'https://api.adviceslip.com/advice';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💡 No pude obtener un consejo en este momento.';
            }
            
            const data = await response.json();
            return `💡 **Consejo del Día:**\n\n${data.slip.advice}`;
            
        } catch (error) {
            return '⚠️ Error al obtener consejos.';
        }
    }

    async getNews() {
        try {
            // News API - Using free tier without key (limited)
            // Alternative: Using RSS feeds through RSS2JSON (free, no key)
            const url = 'https://api.rss2json.com/v1/api.json?rss_url=https://feeds.bbci.co.uk/news/world/rss.xml';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '📰 No pude obtener noticias en este momento.';
            }
            
            const data = await response.json();
            const items = data.items.slice(0, 5);
            
            let newsText = '📰 **Últimas Noticias (BBC World):**\n\n';
            items.forEach((item, index) => {
                newsText += `${index + 1}. ${item.title}\n`;
            });
            
            return newsText;
            
        } catch (error) {
            return '⚠️ Error al obtener noticias.';
        }
    }

    async getCryptoPrices() {
        try {
            // CoinGecko API - Free, no key needed
            const url = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano&vs_currencies=usd';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💰 No pude obtener precios de criptomonedas en este momento.';
            }
            
            const data = await response.json();
            
            return `💰 **Precios de Criptomonedas:**\n\n` +
                   `₿ Bitcoin: $${data.bitcoin.usd.toLocaleString()}\n` +
                   `Ξ Ethereum: $${data.ethereum.usd.toLocaleString()}\n` +
                   `₳ Cardano: $${data.cardano.usd.toLocaleString()}\n\n` +
                   `📊 Datos en tiempo real (CoinGecko)`;
            
        } catch (error) {
            return '⚠️ Error al obtener precios de criptomonedas.';
        }
    }

    async getCountryInfo(country) {
        try {
            // REST Countries API - Free, no key needed
            const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(country)}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                return `❌ No encontré información sobre "${country}".`;
            }
            
            const data = await response.json();
            const info = data[0];
            
            const name = info.name.common;
            const capital = info.capital ? info.capital[0] : 'N/A';
            const population = info.population.toLocaleString();
            const region = info.region;
            const languages = Object.values(info.languages || {}).join(', ');
            const currency = Object.values(info.currencies || {})[0];
            
            return `🌍 **${name}**\n\n` +
                   `Capital: ${capital}\n` +
                   `Población: ${population}\n` +
                   `Región: ${region}\n` +
                   `Idiomas: ${languages}\n` +
                   `Moneda: ${currency ? currency.name : 'N/A'} (${currency ? currency.symbol : 'N/A'})\n` +
                   `Bandera: ${info.flag}`;
            
        } catch (error) {
            return `⚠️ Error al obtener información del país.`;
        }
    }
}

const aiSystem = new AISystem();

// ========================================
// UI FUNCTIONS
// ========================================

function translate(lang = STATE.currentLanguage) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });

    // Translate placeholders
    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.placeholder = TRANSLATIONS[lang][key];
        }
    });

    // Translate select options
    const options = document.querySelectorAll('[data-i18n-option]');
    options.forEach(opt => {
        const key = opt.getAttribute('data-i18n-option');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            opt.textContent = TRANSLATIONS[lang][key];
        }
    });

    STATE.currentLanguage = lang;
    saveState();
}

function switchSpecialty(specialty) {
    // Update active specialty tab
    document.querySelectorAll('.specialty-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.specialty === specialty);
    });

    // Update active topics list
    document.querySelectorAll('.topics-list').forEach(list => {
        list.classList.toggle('active', list.dataset.specialty === specialty);
    });

    // Update chat title
    const titleMap = {
        general: 'General Chat',
        science: 'Ciencia',
        math: 'Matemáticas'
    };
    document.getElementById('chatTitle').textContent = titleMap[specialty] || 'General Chat';

    STATE.currentSpecialty = specialty;
    saveState();
}

function addMessage(content, isUser = false) {
    const messagesContainer = document.getElementById('chatMessages');
    const welcomeMessage = messagesContainer.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'ai'}`;
    
    const time = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${isUser ? '👤' : '🍓'}</div>
        <div class="message-content">
            <div class="message-bubble">${content.replace(/\n/g, '<br>')}</div>
            <span class="message-time">${time}</span>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Add to history
    STATE.chatHistory.push({
        content,
        isUser,
        time: new Date().toISOString(),
        specialty: STATE.currentSpecialty
    });

    saveState();
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;

    // Add user message
    addMessage(message, true);
    input.value = '';
    input.style.height = 'auto';

    // Show loading
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.style.display = 'flex';

    try {
        // Generate AI response
        const response = await aiSystem.generateResponse(
            message,
            STATE.currentSpecialty,
            STATE.currentMode
        );

        // Hide loading
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
            addMessage(response, false);
        }, 500);

    } catch (error) {
        loadingOverlay.style.display = 'none';
        addMessage('Lo siento, ocurrió un error al procesar tu mensaje.', false);
    }
}

function clearChat() {
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">🍓</div>
            <h2 data-i18n="welcomeTitle">¡Bienvenido a Stroburry IA!</h2>
            <p data-i18n="welcomeMessage">Tu asistente inteligente con calculadora científica, 100 fórmulas, y conexión a internet.</p>
            <div class="features-grid">
                <div class="feature-card">
                    <i class="fas fa-calculator"></i>
                    <span data-i18n="calcFeature">Calculadora Científica</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-flask"></i>
                    <span data-i18n="formulasFeature">100 Fórmulas</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-globe"></i>
                    <span data-i18n="internetFeature">Internet Mode</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-language"></i>
                    <span data-i18n="multiLang">5 Idiomas</span>
                </div>
            </div>
        </div>
    `;
    STATE.chatHistory = [];
    saveState();
    translate(STATE.currentLanguage);
}

function downloadChat() {
    const chatData = {
        date: new Date().toISOString(),
        specialty: STATE.currentSpecialty,
        language: STATE.currentLanguage,
        messages: STATE.chatHistory
    };

    const dataStr = JSON.stringify(chatData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stroburry-chat-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    STATE.isDarkMode = document.body.classList.contains('dark-mode');
    
    const btn = document.getElementById('darkModeBtn');
    const icon = btn.querySelector('i');
    const text = btn.querySelector('span');
    
    if (STATE.isDarkMode) {
        icon.className = 'fas fa-sun';
        text.textContent = 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Dark Mode';
    }
    
    saveState();
}

function activateAdmin() {
    const code = document.getElementById('adminCode').value;
    
    if (code === STATE.adminCode) {
        STATE.isAdminActive = true;
        document.getElementById('adminPanel').style.display = 'block';
        addMessage('✅ ¡Modo admin activado!', false);
        document.getElementById('adminCode').value = ''; // Clear code input
        saveState();
    } else {
        const input = document.getElementById('adminCode');
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
        addMessage('❌ Código admin incorrecto.', false);
    }
}

function deactivateAdmin() {
    STATE.isAdminActive = false;
    document.getElementById('adminPanel').style.display = 'none';
    addMessage('🔒 Modo admin desactivado.', false);
    saveState();
}

function teachStroburry() {
    const question = document.getElementById('teachQuestion').value.trim();
    const answer = document.getElementById('teachAnswer').value.trim();
    
    if (!question || !answer) {
        alert('Por favor completa ambos campos.');
        return;
    }
    
    STATE.learnedData[question.toLowerCase()] = answer;
    saveState();
    
    addMessage(`📚 He aprendido algo nuevo:\nPregunta: ${question}\nRespuesta: ${answer}`, false);
    
    document.getElementById('teachQuestion').value = '';
    document.getElementById('teachAnswer').value = '';
}

function addBlockedWord() {
    const word = document.getElementById('blockWordInput').value.trim();
    
    if (!word) {
        alert('Ingresa una palabra para bloquear.');
        return;
    }
    
    if (STATE.blockedWords.includes(word.toLowerCase())) {
        alert('Esta palabra ya está bloqueada.');
        return;
    }
    
    STATE.blockedWords.push(word.toLowerCase());
    saveState();
    updateBlockedWordsList();
    
    document.getElementById('blockWordInput').value = '';
    addMessage(`🚫 Palabra bloqueada: "${word}"`, false);
}

function updateBlockedWordsList() {
    const listContainer = document.getElementById('blockedWordsList');
    
    if (STATE.blockedWords.length === 0) {
        listContainer.innerHTML = '<p style="color: var(--text-secondary); font-size: 12px; padding: 8px;">No hay palabras bloqueadas.</p>';
        return;
    }
    
    listContainer.innerHTML = STATE.blockedWords.map((word, index) => `
        <div class="blocked-item">
            <span>${word}</span>
            <button onclick="removeBlockedWord(${index})"><i class="fas fa-times"></i></button>
        </div>
    `).join('');
}

function removeBlockedWord(index) {
    const word = STATE.blockedWords[index];
    STATE.blockedWords.splice(index, 1);
    saveState();
    updateBlockedWordsList();
    addMessage(`✅ Palabra desbloqueada: "${word}"`, false);
}

function viewBlockedWords() {
    if (STATE.blockedWords.length === 0) {
        addMessage('No hay palabras bloqueadas actualmente.', false);
    } else {
        const list = STATE.blockedWords.map(w => `• ${w}`).join('\n');
        addMessage(`🚫 Palabras bloqueadas (${STATE.blockedWords.length}):\n\n${list}`, false);
    }
}

function clearBlockedWords() {
    if (confirm('¿Estás seguro de que quieres eliminar todas las palabras bloqueadas?')) {
        STATE.blockedWords = [];
        saveState();
        updateBlockedWordsList();
        addMessage('✅ Todas las palabras bloqueadas han sido eliminadas.', false);
    }
}

function saveMemory() {
    const memoryData = {
        learnedData: STATE.learnedData,
        blockedWords: STATE.blockedWords,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('stroburry_memory', JSON.stringify(memoryData));
    addMessage('💾 Memoria guardada exitosamente.', false);
}

function clearMemory() {
    if (confirm('¿Estás seguro de que quieres borrar toda la memoria aprendida?')) {
        STATE.learnedData = {};
        saveState();
        addMessage('🗑️ Memoria limpiada.', false);
    }
}

function exportMemory() {
    const memoryData = {
        learnedData: STATE.learnedData,
        blockedWords: STATE.blockedWords,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(memoryData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stroburry-memory-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    addMessage('📤 Memoria exportada exitosamente.', false);
}

function importMemory() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                
                if (data.learnedData) {
                    STATE.learnedData = { ...STATE.learnedData, ...data.learnedData };
                }
                if (data.blockedWords) {
                    STATE.blockedWords = [...new Set([...STATE.blockedWords, ...data.blockedWords])];
                    updateBlockedWordsList();
                }
                
                saveState();
                addMessage('📥 Memoria importada exitosamente.', false);
            } catch (error) {
                addMessage('❌ Error al importar memoria: archivo inválido.', false);
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

function saveState() {
    localStorage.setItem('stroburry_state', JSON.stringify(STATE));
}

function loadState() {
    const savedState = localStorage.getItem('stroburry_state');
    if (savedState) {
        const loaded = JSON.parse(savedState);
        Object.assign(STATE, loaded);
    }

    const savedMemory = localStorage.getItem('stroburry_memory');
    if (savedMemory) {
        const memory = JSON.parse(savedMemory);
        STATE.learnedData = memory.learnedData || {};
        STATE.blockedWords = memory.blockedWords || [];
    }

    // Apply saved state to UI
    document.getElementById('languageSelect').value = STATE.currentLanguage;
    document.getElementById('modeSelect').value = STATE.currentMode;
    
    if (STATE.isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }

    translate(STATE.currentLanguage);
    switchSpecialty(STATE.currentSpecialty);
    
    if (STATE.isAdminActive) {
        document.getElementById('adminPanel').style.display = 'block';
    }
    
    updateBlockedWordsList();
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadState();

    // Specialty tabs
    document.querySelectorAll('.specialty-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchSpecialty(tab.dataset.specialty);
        });
    });

    // Language selector
    document.getElementById('languageSelect').addEventListener('change', (e) => {
        translate(e.target.value);
    });

    // Mode selector
    document.getElementById('modeSelect').addEventListener('change', (e) => {
        STATE.currentMode = e.target.value;
        saveState();
        
        const status = e.target.value === 'internet' ? 
            'Stroburry IA (Modo Internet Activo)' : 
            'Stroburry IA (Offline + Internet Mode)';
        document.getElementById('statusText').textContent = status;
    });

    // Admin activation
    document.getElementById('activateAdmin').addEventListener('click', activateAdmin);
    document.getElementById('deactivateAdmin').addEventListener('click', deactivateAdmin);
    document.getElementById('adminCode').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') activateAdmin();
    });

    // Admin features
    document.getElementById('teachBtn').addEventListener('click', teachStroburry);
    document.getElementById('addBlockBtn').addEventListener('click', addBlockedWord);
    document.getElementById('viewBlockBtn').addEventListener('click', viewBlockedWords);
    document.getElementById('clearBlockBtn').addEventListener('click', clearBlockedWords);
    document.getElementById('saveMemoryBtn').addEventListener('click', saveMemory);
    document.getElementById('clearMemoryBtn').addEventListener('click', clearMemory);
    document.getElementById('exportMemoryBtn').addEventListener('click', exportMemory);
    document.getElementById('importMemoryBtn').addEventListener('click', importMemory);

    // Action buttons
    document.getElementById('darkModeBtn').addEventListener('click', toggleDarkMode);
    document.getElementById('clearChatBtn').addEventListener('click', clearChat);
    document.getElementById('downloadChatBtn').addEventListener('click', downloadChat);

    // Chat input
    const chatInput = document.getElementById('chatInput');
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 150) + 'px';
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Send button
    document.getElementById('sendBtn').addEventListener('click', sendMessage);

    // Menu toggle for mobile
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('active');
    });

    console.log('🍓 Stroburry IA initialized successfully!');
});
