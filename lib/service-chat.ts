import type { Language } from '@/lib/types';

export type ChatMessage = { role: 'user' | 'assistant'; content: string };
export const chatHistoryLimit = 13;
export const chatMessageLimit = 1500;

export const chatCopy = {
  es: {
    title: 'Asistente de servicios',
    intro: 'Cuéntame qué tarea quieres simplificar.',
    placeholder: 'Pregunta sobre IA, automatización o tu proyecto…',
    send: 'Enviar mensaje',
    reset: 'Nueva conversación',
    thinking: 'Preparando una respuesta…',
    error: 'No pude responder. Vuelve a intentarlo o escríbele directamente a Guido.',
    retry: 'Reintentar',
    guide: 'Respuesta de la guía de servicios',
    privacy: 'Evita compartir información confidencial.',
    user: 'Tú',
    suggestions: ['¿Qué puedo automatizar?', '¿Cómo funciona la consultoría mensual?', '¿Cuánto puede costar?'],
  },
  en: {
    title: 'Services assistant',
    intro: 'Tell me what you’d like to make easier.',
    placeholder: 'Ask about AI, automation or your project…',
    send: 'Send message',
    reset: 'New conversation',
    thinking: 'Preparing a reply…',
    error: 'I couldn’t reply. Try again or reach out to Guido directly.',
    retry: 'Try again',
    guide: 'Answer from the service guide',
    privacy: 'Please leave out confidential information.',
    user: 'You',
    suggestions: ['What can I automate?', 'How does monthly consulting work?', 'What might it cost?'],
  },
  ca: {
    title: 'Assistent de serveis',
    intro: 'Explica’m quina tasca vols simplificar.',
    placeholder: 'Pregunta sobre IA, automatització o el teu projecte…',
    send: 'Envia el missatge',
    reset: 'Nova conversa',
    thinking: 'Estic preparant una resposta…',
    error: 'No he pogut respondre. Torna-ho a provar o escriu directament a en Guido.',
    retry: 'Torna-ho a provar',
    guide: 'Resposta de la guia de serveis',
    privacy: 'Evita compartir informació confidencial.',
    user: 'Tu',
    suggestions: ['Què puc automatitzar?', 'Com funciona la consultoria mensual?', 'Quant pot costar?'],
  },
} satisfies Record<Language, Record<string, string | string[]>>;
