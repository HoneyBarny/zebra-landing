import type { SearchPage } from '../search-pages';
import { searchPages } from '../search-pages';
import { localeRoutes } from './shared';

export type SearchLocale = 'de-de' | 'es-es' | 'fr-fr';

const sourceBySlug = Object.fromEntries(searchPages.map((page) => [page.slug, page])) as Record<string, SearchPage>;

export const localizedSearchPageSlugs = [
  'pots-tracker',
  'doctor-report',
  'orthostatic-vitals-test',
  'appointment-prep-checklist',
  'symptom-tracker-for-invisible-illness',
] as const;

type LocalizedSearchPageSlug = (typeof localizedSearchPageSlugs)[number];

const commonTracks = {
  'de-de': [
    'Tägliche Schübe, Symptome, Auslöser und Notizen',
    'Medikamente, Salz, Wasser und Fragen für den Termin',
    'Orthostatische Werte mit Liegen, Stehen und Erholung',
    'PDF-Bericht für Arzttermine mit Premium',
  ],
  'es-es': [
    'Brotes diarios, síntomas, desencadenantes y notas',
    'Medicación, sal, agua y preguntas para la cita',
    'Constantes ortostáticas en posición horizontal, de pie y en recuperación',
    'Informe PDF para citas con Premium',
  ],
  'fr-fr': [
    'Poussées quotidiennes, symptômes, déclencheurs et notes',
    'Médicaments, sel, eau et questions pour le rendez-vous',
    'Constantes orthostatiques en position allongée, debout et en récupération',
    'Rapport PDF pour rendez-vous avec Premium',
  ],
} satisfies Record<SearchLocale, string[]>;

const commonNotFor = {
  'de-de': [
    'Diagnose, Behandlung, Notfallhilfe oder Medikamentenempfehlungen.',
    'Fitnessziele, Streaks oder ein allgemeines Wellness-Dashboard.',
    'Android-Unterstützung heute.',
  ],
  'es-es': [
    'Diagnóstico, tratamiento, urgencias o recomendaciones de medicación.',
    'Objetivos fitness, rachas o un panel de bienestar genérico.',
    'Soporte para Android hoy.',
  ],
  'fr-fr': [
    'Diagnostic, traitement, urgence ou recommandations de médicaments.',
    'Objectifs fitness, series ou tableau de bord bien-être généraliste.',
    'Support Android aujourd’hui.',
  ],
} satisfies Record<SearchLocale, string[]>;

const commonReferences = {
  'de-de': 'Zebra ordnet selbst eingegebene Verlaufdaten für Arztgespräche. Die App diagnostiziert, behandelt und interpretiert Symptome nicht.',
  'es-es': 'Zebra organiza historial introducido por la persona para conversaciones médicas. La app no diagnostica, trata ni interpreta síntomas.',
  'fr-fr': 'Zebra organise l’historique saisi par la personne pour les rendez-vous médicaux. L’app ne diagnostique pas, ne traite pas et n’interprète pas les symptômes.',
} satisfies Record<SearchLocale, string>;

function localizedPageUrl(locale: SearchLocale, slug: string) {
  return `${localeRoutes[locale === 'de-de' ? 'deDe' : locale === 'es-es' ? 'esEs' : 'frFr']}${slug}/`;
}

const fallbackRelatedLabels: Record<SearchLocale, { doctorReport: string; orthostatic: string }> = {
  'de-de': { doctorReport: 'Symptombericht für den Arzt', orthostatic: 'Schellong-Test dokumentieren' },
  'es-es': { doctorReport: 'Informe para el médico', orthostatic: 'Constantes ortostáticas' },
  'fr-fr': { doctorReport: 'Rapport pour le médecin', orthostatic: 'Constantes orthostatiques' },
};

function withSource(slug: LocalizedSearchPageSlug, locale: SearchLocale, page: Omit<SearchPage, 'slug' | 'kind' | 'lastReviewed' | 'related'> & { related?: SearchPage['related'] }): SearchPage {
  const source = sourceBySlug[slug];

  return {
    ...source,
    ...page,
    slug,
    related: page.related ?? [
      { label: page.eyebrow, href: localizedPageUrl(locale, slug) },
      { label: 'POTS', href: `${localeRoutes[locale === 'de-de' ? 'deDe' : locale === 'es-es' ? 'esEs' : 'frFr']}knowledge/pots/` },
      { label: fallbackRelatedLabels[locale].doctorReport, href: localizedPageUrl(locale, 'doctor-report') },
      { label: fallbackRelatedLabels[locale].orthostatic, href: localizedPageUrl(locale, 'orthostatic-vitals-test') },
    ],
  };
}

export const localizedSearchPages: Record<SearchLocale, Record<LocalizedSearchPageSlug, SearchPage>> = {
  'de-de': {
    'pots-tracker': withSource('pots-tracker', 'de-de', {
      title: 'POTS-Tagebuch und POTS-Symptomtracker | Zebra',
      description: 'Dokumentieren Sie POTS-Symptome, Schübe, Salz, Wasser, Medikamente, orthostatische Werte und Terminnotizen in einer iPhone-App.',
      eyebrow: 'POTS-Tagebuch',
      h1: 'POTS-Tagebuch für Symptome, Schübe und Arzttermine.',
      directAnswer: 'Zebra ist ein iPhone-POTS-Tagebuch und Symptomtracker, der Symptome, Schübe, Salz, Wasser, Medikamente, orthostatische Werte und Notizen für Arzttermine an einem Ort hält.',
      summary: ['Ein POTS-Verlauf ist schwer zu erklären, wenn Symptome, Werte, Medikamente und Notizen über mehrere Apps oder Zettel verteilt sind.', 'Mit Zebra erfassen Sie Symptome und Kontext, prüfen den Verlauf später und bereiten daraus einen Symptombericht für den Arzttermin vor.'],
      whyTitle: 'Warum ein POTS-Tagebuch mehr braucht als eine leere Notiz',
      why: ['Aufrechte Symptome können mit Stehen, Hitze, Krankheit, Medikamenten, Salz, Wasser, Schlaf oder einem Schub zusammenhängen.', 'Eine feste Struktur reduziert Erinnerungsarbeit, wenn Brain Fog den letzten Monat schwer rekonstruierbar macht.', 'Der Verlauf wird nützlicher, wenn Symptome, orthostatische Beobachtungen und Terminfragen zusammenbleiben.'],
      tracksTitle: 'Was Zebra für POTS dokumentieren hilft',
      tracks: ['Tägliche Schübe, Symptome, Auslöser und Notizen', 'Medikamente, Salz, Wasser und Fragen für den Termin', 'Orthostatische Werte mit Liegen, Stehen und Erholung', 'Verlauf, Muster und PDF-Bericht für Arzttermine mit Premium'],
      bestFor: ['Menschen mit POTS oder Dysautonomie, die ihren Verlauf ruhiger für Termine vorbereiten wollen.', 'Menschen, denen Notizen, Tabellen und Erinnern an Schubtagen zu viel werden.'],
      notFor: commonNotFor['de-de'],
      trust: 'Zebra ordnet selbst eingegebene Verlaufsdaten für Arztgespräche. Die App diagnostiziert POTS nicht, behandelt nicht und interpretiert Symptome nicht medizinisch.',
      cta: 'Zebra für POTS herunterladen',
      related: [
        { label: 'Schellong-Test dokumentieren', href: '/de-de/orthostatic-vitals-test/' },
        { label: 'Symptombericht für den Arzt', href: '/de-de/doctor-report/' },
        { label: 'POTS-Heimtest-Notizen', href: '/de-de/blog/pots-home-test-notes-heart-rate-blood-pressure/' },
        { label: 'Blood Pooling erfassen', href: '/de-de/blog/blood-pooling-leg-discoloration-symptom-tracker/' },
        { label: 'Hitzeintoleranz bei POTS', href: '/de-de/blog/heat-intolerance-symptom-tracker-what-to-log/' },
      ],
      faqs: [
        { question: 'Kann Zebra als POTS-Tagebuch bei Arztterminen helfen?', answer: 'Ja. Zebra hält Schübe, Symptome, Medikamente, Salz, Wasser, orthostatische Werte und Terminnotizen zusammen, damit Sie den Verlauf vor einem Arzttermin leichter prüfen können.' },
        { question: 'Diagnostiziert Zebra POTS?', answer: 'Nein. Zebra hilft beim Dokumentieren und Ordnen Ihrer eigenen Geschichte. Diagnose, Einordnung und Behandlung gehören zu qualifizierter medizinischer Versorgung.' },
      ],
    }),
    'doctor-report': withSource('doctor-report', 'de-de', {
      title: 'Symptombericht für den Arzt aus eigenem Verlauf | Zebra',
      description: 'Erstellen Sie aus Ihren eigenen Schüben, Symptomen, Medikamenten, orthostatischen Werten und Notizen einen PDF-Symptombericht für den Arzt.',
      eyebrow: 'Symptombericht für den Arzt',
      h1: 'Ein Symptombericht für den Arzt aus Ihrem eigenen Verlauf.',
      directAnswer: 'Zebra erstellt aus selbst eingegebenen Schüben, Symptomen, Medikamenten, Salz, Wasser, orthostatischen Werten, Auslösern und Notizen einen PDF-Symptombericht, den Sie vor einem Arzttermin prüfen können.',
      summary: ['Der Bericht ist für den Moment gedacht, in dem Erinnerung dünn wird, der Termin kurz ist und verstreute Notizen nicht schnell genug helfen.', 'Er organisiert Ihren eigenen Verlauf. Er ist kein ärztlicher Befund, keine Diagnose und keine medizinische Interpretation.'],
      whyTitle: 'Warum ein eigener Symptombericht für den Arzt hilft',
      why: ['Ein datierter Verlauf ist leichter zu prüfen als verstreute Notizen, Screenshots und Tabellen.', 'Symptome, Medikamente, orthostatischer Kontext, Schübe und Fragen bleiben in einer Zusammenfassung verbunden.', 'Sie können vor dem Termin sehen, was sich verändert hat, statt es im Gespräch aus dem Gedächtnis rekonstruieren zu müssen.'],
      tracksTitle: 'Was Zebra in den Symptombericht aufnehmen kann',
      tracks: ['Schübe, Symptome, Stärke, Notizen und Alltagsauswirkung', 'Medikamente, Salz, Wasser, Auslöser und Terminfragen', 'Orthostatische Werte und relevante Beobachtungen, wenn Sie sie erfasst haben', 'Einen PDF-Bericht aus Ihrem eigenen Verlauf mit Premium'],
      bestFor: ['Menschen, die vor einem Facharzttermin einen 30-Tage-Überblick brauchen.', 'Menschen, denen Details unter Termindruck, Schmerzen, Schwindel oder Brain Fog entfallen.'],
      notFor: commonNotFor['de-de'],
      trust: 'Der Bericht fasst Ihre selbst eingegebenen Informationen zusammen. Zebra schreibt keinen ärztlichen Befund und ersetzt keine medizinische Dokumentation, Diagnose oder Beratung.',
      cta: 'Ersten Symptombericht vorbereiten',
      related: [
        { label: 'POTS-Tagebuch', href: '/de-de/pots-tracker/' },
        { label: 'Schellong-Test dokumentieren', href: '/de-de/orthostatic-vitals-test/' },
        { label: 'Arzttermin vorbereiten', href: '/de-de/appointment-prep-checklist/' },
        { label: 'Was ist ein arztbereiter Symptombericht?', href: '/de-de/blog/what-is-a-doctor-ready-symptom-report/' },
        { label: 'Symptom-Checkliste für den Arzttermin', href: '/de-de/blog/doctor-appointment-symptom-checklist/' },
      ],
      faqs: [
        { question: 'Kann ich einen PDF-Symptombericht exportieren?', answer: 'Ja. Der PDF-Export ist in Premium enthalten; die kostenlose Version enthält Kerntracking, alle Ihre Einträge, den CSV-Export und die Auswertung der letzten 30 Tage.' },
        { question: 'Ist der Bericht ein medizinischer Befund?', answer: 'Nein. Er ist eine geordnete Zusammenfassung Ihrer selbst eingegebenen Daten, kein Bericht eines Arztes und keine Diagnose.' },
      ],
    }),
    'orthostatic-vitals-test': withSource('orthostatic-vitals-test', 'de-de', {
      title: 'Schellong-Test und orthostatische Werte dokumentieren | Zebra',
      description: 'Dokumentieren Sie Liegen-, Stehen- und Erholungswerte mit Symptomen, Schüben, Salz, Wasser und Medikamenten. Zebra diagnostiziert nicht.',
      eyebrow: 'Schellong-Test-Notizen',
      h1: 'Schellong-Test-Notizen und orthostatische Werte sicher dokumentieren.',
      directAnswer: 'Zebra führt keinen medizinischen Schellong-Test durch. Die App hilft, selbst gemessene Liegen-, Stehen- und Erholungswerte mit Symptomen, Medikamenten, Salz, Wasser und Notizen in Ihrem Verlauf zu speichern.',
      summary: ['Wer nach Schellong-Test oder orthostatischem Test sucht, braucht oft eine klare Möglichkeit, Messzeitpunkt, Position und Symptome zusammenzuhalten.', 'Zebra organisiert diese Beobachtungen für spätere Durchsicht und Arzttermine, ohne Ergebnisse zu bewerten oder POTS zu diagnostizieren.'],
      whyTitle: 'Warum ein orthostatischer Test Kontext braucht',
      why: ['Liegen, Stehen, Herzfrequenz, Blutdruck, Hydration, Salz, Medikamente, Hitze und Krankheit können wichtiger Kontext für das Gespräch sein.', 'Ein gemeinsamer Verlauf reduziert Screenshots, getrennte Notizen und spätere Rekonstruktion.', 'Sicherheit bleibt wichtiger als vollständiges Tracking: Stoppen, Hinsetzen oder Hinlegen gehört in die Notiz, wenn ein Ablauf abgebrochen wurde.'],
      tracksTitle: 'Was der Zebra-Ablauf zusammenhält',
      tracks: ['Liegen-, Stehen- und Erholungswerte, wenn Sie diese sicher erfassen', 'Symptome im selben Moment, zum Beispiel Schwindel, Herzklopfen, Schwäche oder Brain Fog', 'Medikamente, Salz, Wasser, Hitze, Krankheit und anderer Tageskontext', 'Verlauf und PDF-Bericht für die spätere Besprechung mit Ihrem Behandlungsteam'],
      bestFor: ['Menschen, die orthostatische Beobachtungen vor Kardiologie- oder Facharztterminen ordnen wollen.', 'Menschen, die einen Schellong-Test oder Stehtest nicht bewerten, sondern ihre eigenen Messnotizen sauber sammeln möchten.'],
      notFor: commonNotFor['de-de'],
      trust: 'Zebra dokumentiert selbst eingegebene Beobachtungen. Die App bestätigt keinen positiven Schellong-Test, diagnostiziert keine orthostatische Intoleranz oder POTS und ersetzt keine medizinische Bewertung.',
      cta: 'Orthostatische Werte dokumentieren',
      related: [
        { label: 'POTS-Tagebuch', href: '/de-de/pots-tracker/' },
        { label: 'Symptombericht für den Arzt', href: '/de-de/doctor-report/' },
        { label: 'POTS-Heimtest-Notizen', href: '/de-de/blog/pots-home-test-notes-heart-rate-blood-pressure/' },
        { label: 'Was hilft ein orthostatischer Test zu erfassen?', href: '/de-de/blog/what-does-an-orthostatic-test-help-you-record/' },
        { label: 'Orthostatische Intoleranz verstehen', href: '/de-de/blog/what-is-orthostatic-intolerance/' },
      ],
      faqs: [
        { question: 'Führt Zebra einen medizinischen Schellong-Test durch?', answer: 'Nein. Zebra bietet einen geführten Dokumentationsablauf für Ihre eigenen Messwerte und Symptome. Die medizinische Bedeutung entscheidet ein qualifizierter Behandler.' },
        { question: 'Kann Zebra sagen, ob ein orthostatischer Test positiv ist?', answer: 'Nein. Zebra speichert Beobachtungen und Verlauf, interpretiert aber keine Ergebnisse und diagnostiziert keine Erkrankung.' },
        { question: 'Was ist, wenn ich mich während des Tests unwohl fühle?', answer: 'Sie können den Test jederzeit beenden. Die App bittet Sie, ihn zu beenden, wenn Ihnen schwindelig oder unwohl wird oder es sich nicht sicher anfühlt. Bereits eingetragene Beobachtungen lassen sich trotzdem speichern.' },
      ],
    }),
    'appointment-prep-checklist': withSource('appointment-prep-checklist', 'de-de', {
      title: 'Checkliste für chronische Krankheit vor dem Arzttermin | Zebra',
      description: 'Was Sie 7 Tage vor einem Termin tracken können: Schübe, Symptome, Medikamente, Salz, Wasser, orthostatische Werte und Fragen.',
      eyebrow: 'Termin-Checkliste',
      h1: 'Was Sie 7 Tage vor einem Termin mit chronischer Krankheit tracken können.',
      directAnswer: 'Tracken Sie vor einem Termin die Details, die später schwer aus dem Gedächtnis zu holen sind: Schübe, Topsymptome, Medikamente, Salz, Wasser, orthostatische Werte, Alltagsauswirkung und Fragen.',
      summary: ['Die Woche vor einem Termin ist oft der Moment, in dem die Erinnerungsarbeit beginnt.', 'Diese Checkliste hilft praktisch, ohne eine Diagnose-Checkliste zu werden.'],
      whyTitle: 'Warum 7 Tage fokussiertes Tracking helfen können',
      why: ['Ein kurzer aktueller Verlauf ist realistischer als ein perfekter Monat.', 'Verbundenes Tracking macht den Bericht leichter prüfbar.'],
      tracksTitle: 'Die wichtigsten Details vor dem Termin',
      tracks: commonTracks['de-de'],
      bestFor: ['Facharzt-, Kardiologie-, Hausarzt- und Kontrolltermine.', 'Menschen mit Brain Fog, Schmerz, Schwindel oder Fatigue.'],
      notFor: commonNotFor['de-de'],
      trust: commonReferences['de-de'],
      cta: '7-Tage-Checkliste in Zebra starten',
      faqs: [
        { question: 'Kann ich die Checkliste ohne Diagnose nutzen?', answer: 'Ja. Sie ordnet, was passiert ist, ohne Ursachen zu behaupten.' },
      ],
    }),
    'symptom-tracker-for-invisible-illness': withSource('symptom-tracker-for-invisible-illness', 'de-de', {
      title: 'Symptomtracker für unsichtbare Krankheit | Zebra',
      description: 'Zebra ist ein iPhone-Symptomtracker für unsichtbare Krankheit, Brain Fog, Schübe, orthostatische Werte und Arztberichte.',
      eyebrow: 'Unsichtbare Krankheit',
      h1: 'Ein Symptomtracker für unsichtbare Krankheit, der sich nicht wie Hausaufgaben anfühlt.',
      directAnswer: 'Zebra ist ein iPhone-Symptomtracker für unsichtbare Krankheit, gebaut für niedrigere Energie, Brain Fog, Schübe, orthostatische Werte und arztbereite Berichte.',
      summary: ['Unsichtbare Krankheit macht den Nachweis oft schwer, weil beim Termin nicht sichtbar ist, was im Monat passiert ist.', 'Zebra hilft, die eigene Geschichte ruhiger festzuhalten.'],
      whyTitle: 'Warum Tracking für unsichtbare Krankheit anders sein muss',
      why: ['Symptome sind beim Termin oft nicht sichtbar.', 'Brain Fog erschwert Erinnerung genau im falschen Moment.', 'Ein guter Tracker spart Taps, Entscheidungen und Energie.'],
      tracksTitle: 'Was Zebra zusammenhält',
      tracks: commonTracks['de-de'],
      bestFor: ['Menschen mit POTS, EDS/hEDS, Fibromyalgie, Dysautonomie, Long COVID oder ME/CFS.', 'Menschen, die weniger Erinnerungsarbeit vor Terminen wollen.'],
      notFor: commonNotFor['de-de'],
      trust: commonReferences['de-de'],
      cta: 'Zebra herunterladen',
      faqs: [
        { question: 'Ist Zebra für Brain Fog gebaut?', answer: 'Ja. Kurze Check-ins und Berichte reduzieren die Arbeit, alles aus dem Gedächtnis neu aufzubauen.' },
      ],
    }),
  },
  'es-es': {
    'pots-tracker': withSource('pots-tracker', 'es-es', {
      title: 'Tracker de POTS para brotes y citas médicas | Zebra',
      description: 'Registra síntomas de POTS, brotes, constantes ortostáticas, sal, agua, medicación y notas de cita en una app de iPhone.',
      eyebrow: 'Tracker de POTS',
      h1: 'Registro de POTS para brotes, constantes y citas médicas.',
      directAnswer: 'Zebra es una app de iPhone para registrar POTS, con síntomas, brotes, sal, agua, medicación, constantes ortostáticas y notas para citas en un solo lugar.',
      summary: ['El historial de POTS es difícil de explicar cuando síntomas, constantes y notas están dispersos.', 'Zebra conecta el registro diario con el informe que revisas antes de la cita.'],
      whyTitle: 'Por qué POTS necesita más que una nota vacía',
      why: ['Los síntomas al estar de pie pueden relacionarse con calor, enfermedad, medicación, sal y agua.', 'La estructura reduce trabajo de memoria cuando hay niebla mental.'],
      tracksTitle: 'Qué ayuda a registrar Zebra para POTS',
      tracks: commonTracks['es-es'],
      bestFor: ['Personas con POTS o disautonomía que necesitan un historial más claro para citas.', 'Personas a quienes Notas u hojas de cálculo se les hacen demasiado en días de brote.'],
      notFor: commonNotFor['es-es'],
      trust: commonReferences['es-es'],
      cta: 'Descargar Zebra para POTS',
      faqs: [{ question: '¿Zebra diagnostica POTS?', answer: 'No. Zebra organiza tu historial y no sustituye una evaluación médica.' }],
    }),
    'doctor-report': withSource('doctor-report', 'es-es', {
      title: 'Informe de síntomas para el médico | Zebra',
      description: 'Crea un informe PDF para citas a partir de brotes, síntomas, medicación, sal, agua, constantes ortostáticas y notas.',
      eyebrow: 'Informe médico',
      h1: 'Un informe de síntomas para el médico desde el historial que ya registraste.',
      directAnswer: 'Zebra convierte brotes, síntomas, medicación, sal, agua, constantes ortostáticas, desencadenantes y notas en un informe PDF para citas médicas.',
      summary: ['El informe está pensado para cuando la memoria falla y la cita es corta.', 'Ayuda a revisar el historial sin prometer diagnóstico ni resultado.'],
      whyTitle: 'Por qué ayuda un informe para el médico',
      why: ['Un resumen fechado es más fácil de revisar que notas dispersas.', 'Síntomas, medicación y contexto ortostático quedan juntos.'],
      tracksTitle: 'Qué puede incluir Zebra en el informe',
      tracks: commonTracks['es-es'],
      bestFor: ['Personas que necesitan un resumen de 30 días antes de una cita.', 'Personas que olvidan detalles bajo presión.'],
      notFor: commonNotFor['es-es'],
      trust: commonReferences['es-es'],
      cta: 'Preparar tu primer informe',
      faqs: [{ question: '¿Puedo exportar un PDF?', answer: 'Sí. El PDF está incluido en Premium; la versión gratuita incluye registro principal, todas tus entradas, exportación CSV y el análisis de los últimos 30 días.' }],
    }),
    'orthostatic-vitals-test': withSource('orthostatic-vitals-test', 'es-es', {
      title: 'Registro de constantes ortostáticas | Zebra',
      description: 'Guarda constantes tumbada, de pie y de recuperación junto a síntomas, brotes, sal, agua y medicación.',
      eyebrow: 'Constantes ortostáticas',
      h1: 'Registra constantes ortostáticas junto al resto del día.',
      directAnswer: 'Zebra ayuda a registrar constantes ortostáticas en un flujo guiado tumbada, de pie y recuperación, junto a síntomas, medicación, sal, agua y notas.',
      summary: ['Los números sin contexto son fáciles de perder.', 'Zebra mantiene observaciones y síntomas en el mismo historial.'],
      whyTitle: 'Por qué las constantes necesitan contexto',
      why: ['Estar de pie, hidratación, sal, medicación, calor y enfermedad pueden ser contexto para comentar con un profesional.', 'Un solo historial reduce capturas y notas separadas.'],
      tracksTitle: 'Qué conserva el flujo ortostático',
      tracks: commonTracks['es-es'],
      bestFor: ['Personas que quieren ordenar observaciones ortostáticas antes de cardiología o especialista.'],
      notFor: commonNotFor['es-es'],
      trust: commonReferences['es-es'],
      cta: 'Registrar constantes ortostáticas',
      faqs: [{ question: '¿Zebra realiza una prueba médica?', answer: 'No. Zebra ofrece un flujo de registro; el significado lo decide un profesional sanitario.' }, { question: '¿Y si me encuentro mal durante la prueba?', answer: 'Puedes detener la prueba en cualquier momento. La app te pide que la detengas si te mareas, te encuentras mal o no te sientes a salvo. Las observaciones que ya hayas anotado se pueden guardar igualmente.' }],
    }),
    'appointment-prep-checklist': withSource('appointment-prep-checklist', 'es-es', {
      title: 'Checklist para cita médica con enfermedad crónica | Zebra',
      description: 'Qué registrar 7 días antes de una cita: brotes, síntomas, medicación, sal, agua, constantes ortostáticas y preguntas.',
      eyebrow: 'Checklist de cita',
      h1: 'Qué registrar 7 días antes de una cita por enfermedad crónica.',
      directAnswer: 'Antes de una cita, registra lo que es más difícil reconstruir: brotes, síntomas principales, cambios de medicación, sal, agua, constantes ortostáticas, impacto diario y preguntas.',
      summary: ['La semana antes de una cita suele ser cuando empieza el trabajo de memoria.', 'Esta checklist ayuda sin convertirse en una lista diagnóstica.'],
      whyTitle: 'Por qué 7 días de registro enfocado pueden ayudar',
      why: ['Un historial reciente es más realista que reconstruir un mes perfecto.', 'Registrar contexto conectado facilita revisar el informe.'],
      tracksTitle: 'Los detalles principales antes de la cita',
      tracks: commonTracks['es-es'],
      bestFor: ['Citas con especialista, cardiología, atención primaria y seguimiento.', 'Personas con niebla mental, dolor, mareo o fatiga.'],
      notFor: commonNotFor['es-es'],
      trust: commonReferences['es-es'],
      cta: 'Empezar la checklist en Zebra',
      faqs: [{ question: '¿Puedo usarla sin diagnóstico?', answer: 'Sí. Organiza lo que pasó sin afirmar la causa.' }],
    }),
    'symptom-tracker-for-invisible-illness': withSource('symptom-tracker-for-invisible-illness', 'es-es', {
      title: 'Tracker de síntomas para enfermedad invisible | Zebra',
      description: 'Zebra es una app de iPhone para enfermedad invisible, niebla mental, brotes, constantes ortostáticas e informes médicos.',
      eyebrow: 'Enfermedad invisible',
      h1: 'Un tracker de síntomas para enfermedad invisible que no se siente como tarea.',
      directAnswer: 'Zebra es una app de iPhone para registrar enfermedad invisible, creada para baja energía, niebla mental, brotes, constantes ortostáticas e informes para el médico.',
      summary: ['La enfermedad invisible hace difícil demostrar lo que pasó entre citas.', 'Zebra ayuda a guardar tu historia con menos carga.'],
      whyTitle: 'Por qué el registro debe sentirse diferente',
      why: ['Los síntomas pueden no verse durante la cita.', 'La niebla mental hace menos fiable la memoria.', 'Un buen tracker ahorra toques, decisiones y energía.'],
      tracksTitle: 'Qué mantiene junto Zebra',
      tracks: commonTracks['es-es'],
      bestFor: ['Personas con POTS, EDS/hEDS, fibromialgia, disautonomía, Long COVID o ME/CFS.', 'Personas que quieren menos trabajo de memoria antes de citas.'],
      notFor: commonNotFor['es-es'],
      trust: commonReferences['es-es'],
      cta: 'Descargar Zebra',
      faqs: [{ question: '¿Zebra está creada para la niebla mental?', answer: 'Sí. Los check-ins cortos y los informes reducen la necesidad de reconstruir todo de memoria.' }],
    }),
  },
  'fr-fr': {
    'pots-tracker': withSource('pots-tracker', 'fr-fr', {
      title: 'Suivi POTS pour poussées et rendez-vous | Zebra',
      description: 'Suivez symptômes POTS, poussées, constantes orthostatiques, sel, eau, médicaments et notes de rendez-vous dans une app iPhone.',
      eyebrow: 'Suivi POTS',
      h1: 'Suivi POTS pour poussées, constantes et rendez-vous médicaux.',
      directAnswer: 'Zebra est une app iPhone de suivi POTS qui garde symptômes, poussées, sel, eau, médicaments, constantes orthostatiques et notes de rendez-vous au même endroit.',
      summary: ['L’historique POTS est difficile à expliquer quand symptômes, constantes et notes sont dispersés.', 'Zebra relie le suivi quotidien au rapport à relire avant le rendez-vous.'],
      whyTitle: 'Pourquoi le suivi POTS demande plus qu’une note vide',
      why: ['Les symptômes debout peuvent être liés à la chaleur, à la maladie, aux médicaments, au sel et à l’eau.', 'La structure réduit le travail de mémoire avec le brouillard mental.'],
      tracksTitle: 'Ce que Zebra aide à suivre pour le POTS',
      tracks: commonTracks['fr-fr'],
      bestFor: ['Personnes avec POTS ou dysautonomie qui veulent un historique plus clair pour les rendez-vous.', 'Personnes pour qui notes et tableurs deviennent trop lourds pendant les poussées.'],
      notFor: commonNotFor['fr-fr'],
      trust: commonReferences['fr-fr'],
      cta: 'Télécharger Zebra pour POTS',
      faqs: [{ question: 'Zebra diagnostique-t-il le POTS ?', answer: 'Non. Zebra organise votre historique et ne remplace pas une évaluation médicale.' }],
    }),
    'doctor-report': withSource('doctor-report', 'fr-fr', {
      title: 'Rapport de symptômes pour médecin | Zebra',
      description: 'Créez un rapport PDF pour rendez-vous à partir des poussées, symptômes, médicaments, sel, eau, constantes orthostatiques et notes.',
      eyebrow: 'Rapport médecin',
      h1: 'Un rapport de symptômes pour médecin depuis l’historique déjà suivi.',
      directAnswer: 'Zebra transforme poussées, symptômes, médicaments, sel, eau, constantes orthostatiques, déclencheurs et notes en rapport PDF pour rendez-vous médicaux.',
      summary: ['Le rapport est conçu pour le moment où la mémoire devient fragile et le rendez-vous est court.', 'Il aide à relire l’historique sans promettre diagnostic ni résultat.'],
      whyTitle: 'Pourquoi un rapport pour médecin aide',
      why: ['Un résumé daté est plus facile à relire que des notes dispersées.', 'Symptômes, médicaments et contexte orthostatique restent ensemble.'],
      tracksTitle: 'Ce que Zebra peut inclure dans le rapport',
      tracks: commonTracks['fr-fr'],
      bestFor: ['Personnes qui veulent un résumé de 30 jours avant un rendez-vous.', 'Personnes qui oublient les détails sous pression.'],
      notFor: commonNotFor['fr-fr'],
      trust: commonReferences['fr-fr'],
      cta: 'Préparer votre premier rapport',
      faqs: [{ question: 'Puis-je exporter un PDF ?', answer: 'Oui. L’export PDF est inclus avec Premium ; la version gratuite inclut le suivi principal, toutes vos entrées, l’export CSV et l’analyse des 30 derniers jours.' }],
    }),
    'orthostatic-vitals-test': withSource('orthostatic-vitals-test', 'fr-fr', {
      title: 'Suivi des constantes orthostatiques | Zebra',
      description: 'Gardez vos constantes en position allongée, debout et en récupération, avec les symptômes, poussées, sel, eau et médicaments.',
      eyebrow: 'Constantes orthostatiques',
      h1: 'Suivre les constantes orthostatiques avec le reste de la journée.',
      directAnswer: 'Zebra aide a suivre les constantes orthostatiques dans un parcours guidé (allongé, debout, récupération), puis les garde avec symptômes, médicaments, sel, eau et notes.',
      summary: ['Les chiffres seuls perdent vite leur contexte.', 'Zebra garde observations et symptômes dans le même historique.'],
      whyTitle: 'Pourquoi les constantes ont besoin de contexte',
      why: ['Position debout, hydratation, sel, médicaments, chaleur et maladie peuvent être du contexte à discuter.', 'Un seul historique réduit les captures et les notes séparées.'],
      tracksTitle: 'Ce que le parcours orthostatique conserve',
      tracks: commonTracks['fr-fr'],
      bestFor: ['Personnes qui veulent organiser des observations orthostatiques avant cardiologie ou spécialiste.'],
      notFor: commonNotFor['fr-fr'],
      trust: commonReferences['fr-fr'],
      cta: 'Suivre les constantes orthostatiques',
      faqs: [{ question: 'Zebra effectue-t-il un test médical ?', answer: 'Non. Zebra propose un parcours de suivi ; l’interprétation appartient à un professionnel de santé.' }, { question: 'Et si je me sens mal pendant le test ?', answer: 'Vous pouvez arrêter le test à tout moment. L’application vous demande de l’arrêter si vous vous sentez faible, mal ou pas en sécurité. Les observations déjà saisies peuvent tout de même être enregistrées.' }],
    }),
    'appointment-prep-checklist': withSource('appointment-prep-checklist', 'fr-fr', {
      title: 'Checklist rendez-vous maladie chronique | Zebra',
      description: 'Que suivre 7 jours avant un rendez-vous : poussées, symptômes, médicaments, sel, eau, constantes orthostatiques et questions.',
      eyebrow: 'Checklist rendez-vous',
      h1: 'Que suivre 7 jours avant un rendez-vous avec une maladie chronique.',
      directAnswer: 'Avant un rendez-vous, suivez ce qui est le plus difficile à reconstruire : poussées, symptômes principaux, changements de médicaments, sel, eau, constantes orthostatiques, impact quotidien et questions.',
      summary: ['La semaine avant le rendez-vous est souvent le moment où le travail de mémoire commence.', 'Cette checklist aide sans devenir une checklist diagnostique.'],
      whyTitle: 'Pourquoi 7 jours de suivi ciblé peuvent aider',
      why: ['Un historique récent est plus réaliste qu’un mois parfait.', 'Un suivi relié rend le rapport plus facile à relire.'],
      tracksTitle: 'Les détails principaux avant le rendez-vous',
      tracks: commonTracks['fr-fr'],
      bestFor: ['Rendez-vous spécialiste, cardiologie, médecin traitant et suivi.', 'Personnes avec brouillard mental, douleur, vertiges ou fatigue.'],
      notFor: commonNotFor['fr-fr'],
      trust: commonReferences['fr-fr'],
      cta: 'Démarrer la checklist dans Zebra',
      faqs: [{ question: 'Puis-je l’utiliser sans diagnostic ?', answer: 'Oui. Elle organise ce qui s’est passé sans affirmer la cause.' }],
    }),
    'symptom-tracker-for-invisible-illness': withSource('symptom-tracker-for-invisible-illness', 'fr-fr', {
      title: 'Suivi des symptômes pour maladie invisible | Zebra',
      description: 'Zebra est une app iPhone pour maladie invisible, brouillard mental, poussées, constantes orthostatiques et rapports médicaux.',
      eyebrow: 'Maladie invisible',
      h1: 'Un suivi des symptômes pour maladie invisible qui ne ressemble pas à des devoirs.',
      directAnswer: 'Zebra est une app iPhone de suivi pour maladie invisible, conçue pour les jours de faible énergie, brouillard mental, poussées, constantes orthostatiques et rapports pour médecin.',
      summary: ['La maladie invisible rend difficile de montrer ce qui s’est passé entre les rendez-vous.', 'Zebra aide à garder votre histoire avec moins de charge.'],
      whyTitle: 'Pourquoi le suivi doit être différent',
      why: ['Les symptômes peuvent ne pas être visibles pendant le rendez-vous.', 'Le brouillard mental rend la mémoire moins fiable.', 'Un bon tracker économise taps, décisions et énergie.'],
      tracksTitle: 'Ce que Zebra garde ensemble',
      tracks: commonTracks['fr-fr'],
      bestFor: ['Personnes avec POTS, SED/hEDS, fibromyalgie, dysautonomie, Long COVID ou ME/CFS.', 'Personnes qui veulent moins de travail de mémoire avant les rendez-vous.'],
      notFor: commonNotFor['fr-fr'],
      trust: commonReferences['fr-fr'],
      cta: 'Télécharger Zebra',
      faqs: [{ question: 'Zebra est-il conçu pour le brouillard mental ?', answer: 'Oui. Les check-ins courts et les rapports réduisent le besoin de tout reconstruire de mémoire.' }],
    }),
  },
};

export function getLocalizedSearchPage(locale: string, slug: string) {
  return localizedSearchPages[locale as SearchLocale]?.[slug as LocalizedSearchPageSlug];
}

export function localizedSearchPageUrl(locale: SearchLocale, slug: LocalizedSearchPageSlug) {
  return localizedPageUrl(locale, slug);
}

export function alternatesForSearchPage(slug: string) {
  if (!localizedSearchPageSlugs.includes(slug as LocalizedSearchPageSlug)) {
    return [];
  }

  const localizedSlug = slug as LocalizedSearchPageSlug;

  return [
    { hreflang: 'x-default', href: `/${slug}/` },
    { hreflang: 'en', href: `/${slug}/` },
    { hreflang: 'de-DE', href: localizedSearchPageUrl('de-de', localizedSlug) },
    { hreflang: 'es-ES', href: localizedSearchPageUrl('es-es', localizedSlug) },
    { hreflang: 'fr-FR', href: localizedSearchPageUrl('fr-fr', localizedSlug) },
  ];
}
