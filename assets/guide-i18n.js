(function () {
  "use strict";

  const guideTranslations = {
    "pt-BR": {
      guide: {
        pageTitle: "Prumo — Guia do Usuário (Como usar o app)",
        eyebrow: "Guia do usuário · v1.0.0",
        title: "Como funciona o Prumo",
        lead: "Tudo o que você precisa para começar a organizar suas finanças no Android em minutos — do primeiro lançamento ao backup criptografado.",
        chip1: "1. Primeiros passos",
        chip2: "2. Lançamentos",
        chip3: "3. Registros",
        chip4: "4. Contas a pagar",
        chip5: "5. Cofres (Pro)",
        chip6: "6. Cartões (Pro)",
        chip7: "7. Análise & PDF (Pro)",
        chip8: "8. Privacidade & Backup",

        s1Num: "01",
        s1Title: "Primeiros passos e tela Início",
        s1Desc: "Ao abrir o Prumo, você não precisa criar conta nem fazer login. A tela Início reúne o que importa no dia a dia:",
        s1L1: "Seu dinheiro: mostra o saldo consolidado das suas contas em tempo real.",
        s1L2: "Resumo deste mês: acompanha o total que Entrou e Saiu no mês atual.",
        s1L3: "Últimas Movimentações: lista rápida dos lançamentos mais recentes.",
        s1L4: "Privacidade visual: toque no ícone de olho no topo para ocultar ou exibir valores instantaneamente.",
        s1Tip: "Dica: toque na engrenagem no canto superior direito para personalizar seu nome/avatar, idioma (Português, English ou Español) e tema (Sistema, Claro ou Escuro).",

        s2Num: "02",
        s2Title: "Registrando gastos, receitas e transferências",
        s2Desc: "Toque no botão + na tela Início para abrir o Novo Lançamento e registrar tudo em poucos segundos:",
        s2L1: "Escolha o tipo: Gastei (despesa), Recebi (receita) ou Transferi (entre contas, no Pro).",
        s2L2: "Digite o valor no teclado numérico rápido e escolha a categoria com ícone.",
        s2L3: "Abra Campos Opcionais para selecionar a conta/cartão de pagamento, ajustar data/hora, escrever uma observação ou parcelar uma compra no cartão (com ou sem juros).",
        s2Tip: "Dica: você pode personalizar categorias e limites mensais diretamente em Ajustes → Categorias de Gastos e Receitas.",

        s3Num: "03",
        s3Title: "Buscando e filtrando em Registros",
        s3Desc: "A aba Registros guarda todo o seu histórico em ordem cronológica para você encontrar qualquer movimentação com facilidade:",
        s3L1: "Campo de busca no topo para localizar por observação/nota ou nome da categoria.",
        s3L2: "Filtros por tipo (Tudo, Gastos, Recebimentos, Transferências) e por período (Hoje, Semana, Mês, Ano).",

        s4Num: "04",
        s4Title: "Contas a pagar e lembretes",
        s4Desc: "Cadastre boletos, aluguel, internet ou faturas para não perder prazos:",
        s4L1: "O app envia notificações locais no Android na véspera e no dia do vencimento — sem depender de internet.",
        s4L2: "Use as abas Pendentes, Todas e Pagas e toque em Marcar como paga quando quitar a conta.",

        s5Num: "05",
        s5Title: "Cofres de economia (metas)",
        s5Desc: "No Prumo Pro, os Cofres ajudam você a separar dinheiro para objetivos específicos (como Reserva de emergência ou Viagem):",
        s5L1: "Defina um valor de meta e acompanhe a barra de progresso percentual.",
        s5L2: "Use Guardar para somar novos valores ao cofre ou Resgatar quando precisar retirar.",

        s6Num: "06",
        s6Title: "Cartões de crédito sem contagem dupla",
        s6Desc: "No Prumo Pro, o módulo de Cartões usa o modelo cash-basis para não distorcer seu orçamento do mês:",
        s6L1: "Quando você faz uma compra no cartão, ela consome o limite disponível do cartão, mas não entra duas vezes como gasto imediato na conta.",
        s6L2: "A fatura aparece automaticamente em Contas a pagar quando fechada, sendo contabilizada quando paga.",
        s6L3: "O app calcula e destaca o Melhor dia para comprar com base nas datas de fechamento e vencimento dos seus cartões.",
        s6Tip: "Dica: o aviso de fechamento alerta com antecedência para você revisar a fatura antes de virar o mês.",

        s7Num: "07",
        s7Title: "Análise, gráficos e relatórios em PDF",
        s7Desc: "A aba Análise (Pro) transforma seus registros em respostas práticas sobre o seu dinheiro:",
        s7L1: "Resumo: mostra Entrou, Saiu, Sobrou e os Insights do Prumo (maior categoria de gasto, média diária e porcentagem guardada).",
        s7L2: "Gráficos: visualize Métricas Financeiras, Comparativo Entradas x Saídas, Evolução do Saldo, Distribuição de Gastos e Origem das Receitas por Este Mês, Últimos 3 Meses ou Últimos 6 Meses.",
        s7L3: "Exportação: gere relatórios em PDF (com opção de incluir gráficos), além de CSV e texto compartilhável.",

        s8Num: "08",
        s8Title: "Privacidade, segurança e backup",
        s8Desc: "O Prumo é offline-first: seus dados financeiros ficam gravados apenas no banco de dados local do seu celular Android.",
        s8L1: "Segurança no aparelho (Ajustes): ative Bloqueio por PIN, Autenticação Biométrica e Bloquear captura de tela (impede prints/gravações).",
        s8L2: "Backup local e automático: agende cópias diárias/semanais ou salve um arquivo manual onde preferir no dispositivo.",
        s8L3: "Google Drive criptografado (Pro): proteja o backup com uma senha sua antes de salvar direto na sua própria conta Google.",
        s8L4: "Exclusão total: em Zona de Perigo (Avançado), você pode zerar todos os dados locais a qualquer momento."
      }
    },

    "en": {
      guide: {
        pageTitle: "Prumo — User Guide (How to use the app)",
        eyebrow: "User guide · v1.0.0",
        title: "How Prumo works",
        lead: "Everything you need to organize your finances on Android in minutes — from your first expense to encrypted backups.",
        chip1: "1. Getting started",
        chip2: "2. Entries",
        chip3: "3. Records",
        chip4: "4. Bills to pay",
        chip5: "5. Vaults (Pro)",
        chip6: "6. Cards (Pro)",
        chip7: "7. Insights & PDF (Pro)",
        chip8: "8. Privacy & Backup",

        s1Num: "01",
        s1Title: "Getting started & Home screen",
        s1Desc: "When you open Prumo, there is no sign-up or login screen. Home brings together your daily essentials:",
        s1L1: "Your money: displays your consolidated account balance in real time.",
        s1L2: "This month's summary: tracks total Income and Expenses for the current month.",
        s1L3: "Recent activity: quick list of your latest logged entries.",
        s1L4: "Visual privacy: tap the eye icon at the top to hide or reveal amounts anytime.",
        s1Tip: "Tip: tap the gear icon in the top-right corner to customize your profile name/avatar, language (Portuguese, English, Spanish), and theme (System, Light, or Dark).",

        s2Num: "02",
        s2Title: "Logging expenses, income, and transfers",
        s2Desc: "Tap the + button on Home to open New Entry and record any transaction in seconds:",
        s2L1: "Pick the type: Expense, Income, or Transfer (between accounts, in Pro).",
        s2L2: "Type the amount using the fast numeric keypad and select an icon category.",
        s2L3: "Expand Optional Fields to choose the payment account/card, adjust date/time, add a note, or split a card purchase into installments (with or without interest).",
        s2Tip: "Tip: customize categories and monthly category budgets in Settings → Income & Expense Categories.",

        s3Num: "03",
        s3Title: "Searching & filtering in Records",
        s3Desc: "The Records tab keeps your full chronological history so you can find any transaction effortlessly:",
        s3L1: "Top search bar to filter by note or category name.",
        s3L2: "Quick filters by type (All, Expenses, Income, Transfers) and period (Today, Week, Month, Year).",

        s4Num: "04",
        s4Title: "Bills to pay & reminders",
        s4Desc: "Track recurring bills, rent, utilities, or card statements without missing due dates:",
        s4L1: "Prumo sends local Android notifications the day before and on the due date — no internet required.",
        s4L2: "Switch between Pending, All, and Paid tabs and tap Mark as paid once settled.",

        s5Num: "05",
        s5Title: "Savings vaults (goals)",
        s5Desc: "In Prumo Pro, Vaults help you set money aside for dedicated goals such as an Emergency Fund or Travel:",
        s5L1: "Set a target amount and track your percentage progress bar.",
        s5L2: "Use Deposit to add funds toward your goal or Withdraw whenever you need them.",

        s6Num: "06",
        s6Title: "Credit cards without double counting",
        s6Desc: "In Prumo Pro, Credit Cards follow a cash-basis model so your monthly spending never gets counted twice:",
        s6L1: "Card purchases deduct from your card's available limit without inflating immediate cash expenses.",
        s6L2: "The statement appears automatically in Bills to pay when due and is accounted for when paid.",
        s6L3: "Prumo automatically highlights the Best day to buy based on each card's closing and due dates.",
        s6Tip: "Tip: closing-date alerts remind you to review your statement before the billing cycle ends.",

        s7Num: "07",
        s7Title: "Analysis, charts & PDF reports",
        s7Desc: "The Analysis tab (Pro) turns your entries into clear financial insights:",
        s7L1: "Summary: shows Income, Expenses, Leftover, and Prumo Insights (top spending category, daily average, and savings rate).",
        s7L2: "Charts: explore Financial Metrics, Income vs Expenses, Balance Trend, Expense Breakdown, and Income Sources across This Month, Last 3 Months, or Last 6 Months.",
        s7L3: "Export: generate PDF reports (optionally including charts), plus CSV and shareable text.",

        s8Num: "08",
        s8Title: "Privacy, security & backup",
        s8Desc: "Prumo is offline-first: your financial records live strictly in your Android device's local database.",
        s8L1: "On-device security (Settings): enable PIN Lock, Biometric Authentication, and Block Screenshots.",
        s8L2: "Local & scheduled backup: schedule daily/weekly backups or export a file to any folder you choose.",
        s8L3: "Encrypted Google Drive (Pro): protect your backup with your own password before saving straight to your Google account.",
        s8L4: "Full wipe: in Danger Zone (Advanced), you can erase all local data at any time."
      }
    },

    "es": {
      guide: {
        pageTitle: "Prumo — Guía de uso (Cómo usar la app)",
        eyebrow: "Guía de uso · v1.0.0",
        title: "Cómo funciona Prumo",
        lead: "Todo lo que necesitas para empezar a organizar tus finanzas en Android en minutos — desde tu primer registro hasta el respaldo cifrado.",
        chip1: "1. Primeros pasos",
        chip2: "2. Registros nuevos",
        chip3: "3. Historial",
        chip4: "4. Cuentas por pagar",
        chip5: "5. Bóvedas (Pro)",
        chip6: "6. Tarjetas (Pro)",
        chip7: "7. Análisis y PDF (Pro)",
        chip8: "8. Privacidad y respaldo",

        s1Num: "01",
        s1Title: "Primeros pasos y pantalla Inicio",
        s1Desc: "Al abrir Prumo, no necesitas crear cuenta ni iniciar sesión. La pantalla Inicio reúne lo esencial:",
        s1L1: "Tu dinero: muestra el saldo consolidado de tus cuentas en tiempo real.",
        s1L2: "Resumen de este mes: muestra cuánto Ingresó y cuánto Salió en el mes actual.",
        s1L3: "Últimos movimientos: lista rápida de tus registros más recientes.",
        s1L4: "Privacidad visual: toca el ícono del ojo arriba para ocultar o mostrar montos al instante.",
        s1Tip: "Consejo: toca el engranaje arriba a la derecha para ajustar tu nombre/avatar, idioma (Portugués, Inglés o Español) y tema (Sistema, Claro u Oscuro).",

        s2Num: "02",
        s2Title: "Registrar gastos, ingresos y transferencias",
        s2Desc: "Toca el botón + en Inicio para abrir Nuevo registro y anotar cualquier movimiento en segundos:",
        s2L1: "Elige el tipo: Gasté, Recibí o Transferí (entre cuentas, en Pro).",
        s2L2: "Ingresa el monto con el teclado numérico rápido y elige una categoría con ícono.",
        s2L3: "Despliega Campos Opcionales para elegir cuenta o tarjeta, cambiar fecha/hora, añadir nota o dividir una compra en cuotas (con o sin interés).",
        s2Tip: "Consejo: personaliza categorías y límites mensuales en Ajustes → Categorías de Gastos e Ingresos.",

        s3Num: "03",
        s3Title: "Buscar y filtrar en Registros",
        s3Desc: "La pestaña Registros guarda tu historial completo en orden cronológico para ubicar cualquier dato fácilmente:",
        s3L1: "Buscador superior para encontrar movimientos por nota o categoría.",
        s3L2: "Filtros rápidos por tipo (Todo, Gastos, Ingresos, Transferencias) y período (Hoy, Semana, Mes, Año).",

        s4Num: "04",
        s4Title: "Cuentas por pagar y recordatorios",
        s4Desc: "Anota recibos, alquiler, servicios o resúmenes para no olvidar vencimientos:",
        s4L1: "La app envía notificaciones locales en Android la víspera y el día del vencimiento — sin necesitar internet.",
        s4L2: "Alterna entre Pendientes, Todas y Pagadas y toca Marcar como pagada al liquidar.",

        s5Num: "05",
        s5Title: "Bóvedas de ahorro (metas)",
        s5Desc: "En Prumo Pro, las Bóvedas te ayudan a apartar dinero para objetivos concretos como Fondo de emergencia o Viajes:",
        s5L1: "Define un monto objetivo y sigue el progreso porcentual.",
        s5L2: "Usa Guardar para sumar fondos o Retirar cuando los necesites.",

        s6Num: "06",
        s6Title: "Tarjetas de crédito sin doble conteo",
        s6Desc: "En Prumo Pro, Tarjetas usa un modelo cash-basis para no duplicar gastos en tu presupuesto:",
        s6L1: "Las compras con tarjeta consumen el límite disponible sin duplicarse como gasto inmediato en efectivo.",
        s6L2: "El estado de cuenta aparece automáticamente en Cuentas por pagar al cerrarse y se contabiliza al pagarlo.",
        s6L3: "Prumo resalta automáticamente el Mejor día para comprar según las fechas de cierre y vencimiento.",
        s6Tip: "Consejo: el aviso de cierre te alerta antes del corte para revisar tu factura a tiempo.",

        s7Num: "07",
        s7Title: "Análisis, gráficos e informes PDF",
        s7Desc: "La pestaña Análisis (Pro) convierte tus datos en respuestas claras:",
        s7L1: "Resumen: muestra Ingresó, Salió, Quedó e Insights de Prumo (mayor categoría de gasto, promedio diario y ahorro).",
        s7L2: "Gráficos: consulta Métricas Financieras, Comparativa Ingresos vs Gastos, Evolución del Saldo y Distribución por Este Mes, Últimos 3 Meses o Últimos 6 Meses.",
        s7L3: "Exportación: genera informes en PDF (con gráficos opcionales), además de CSV y texto compartible.",

        s8Num: "08",
        s8Title: "Privacidad, seguridad y respaldo",
        s8Desc: "Prumo es offline-first: tus registros viven únicamente en la base de datos local de tu Android.",
        s8L1: "Seguridad en el teléfono (Ajustes): activa Bloqueo por PIN, Biometría y Bloquear captura de pantalla.",
        s8L2: "Respaldo local y automático: programa copias diarias/semanales o exporta un archivo a la carpeta que prefieras.",
        s8L3: "Google Drive cifrado (Pro): protege el archivo con tu propia contraseña antes de guardarlo en tu cuenta de Google.",
        s8L4: "Borrado completo: en Zona de Peligro (Avanzado) puedes reiniciar todos los datos locales cuando quieras."
      }
    }
  };

  window.PRUMO_I18N = window.PRUMO_I18N || {};
  Object.keys(guideTranslations).forEach(function (lang) {
    window.PRUMO_I18N[lang] = Object.assign(
      {},
      window.PRUMO_I18N[lang] || {},
      guideTranslations[lang]
    );
  });
})();
