import type { Language } from '@/lib/types';

export type ChatMessage = { role: 'user' | 'assistant'; content: string };
export const chatHistoryLimit = 13;
export const chatMessageLimit = 1500;

export const chatCopy = {
  es: {
    title: 'Asistente de servicios',
    intro: 'Consulta sobre webs, reservas, tiendas o precios.',
    placeholder: 'Escribe tu pregunta…',
    send: 'Enviar mensaje',
    reset: 'Nueva conversación',
    thinking: 'Preparando una respuesta…',
    error: 'No pude responder. Vuelve a intentarlo o escríbele directamente a Guido.',
    retry: 'Reintentar',
    guide: 'Respuesta de la guía de servicios',
    privacy: 'Evita compartir información confidencial.',
    user: 'Tú',
    suggestions: ['¿Qué puedes desarrollar?', '¿Cómo funciona el mantenimiento mensual?', '¿Qué precio tiene una landing page?'],
  },
  en: {
    title: 'Services assistant',
    intro: 'Ask about websites, booking, shops or pricing.',
    placeholder: 'Type your question…',
    send: 'Send message',
    reset: 'New conversation',
    thinking: 'Preparing a reply…',
    error: 'I couldn’t reply. Try again or reach out to Guido directly.',
    retry: 'Try again',
    guide: 'Answer from the service guide',
    privacy: 'Please leave out confidential information.',
    user: 'You',
    suggestions: ['What can you build?', 'How does monthly maintenance work?', 'How much does a landing page cost?'],
  },
  ca: {
    title: 'Assistent de serveis',
    intro: 'Pregunta per webs, reserves, botigues o preus.',
    placeholder: 'Escriu la teva pregunta…',
    send: 'Envia el missatge',
    reset: 'Nova conversa',
    thinking: 'Estic preparant una resposta…',
    error: 'No he pogut respondre. Torna-ho a provar o escriu directament a en Guido.',
    retry: 'Torna-ho a provar',
    guide: 'Resposta de la guia de serveis',
    privacy: 'Evita compartir informació confidencial.',
    user: 'Tu',
    suggestions: ['Què pots desenvolupar?', 'Com funciona el manteniment mensual?', 'Quin preu té una landing page?'],
  },
} satisfies Record<Language, Record<string, string | string[]>>;
