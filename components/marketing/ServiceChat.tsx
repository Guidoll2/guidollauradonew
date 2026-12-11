'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowUp, ArrowUpRight, RotateCcw } from 'lucide-react';
import { chatCopy, chatHistoryLimit, chatMessageLimit, type ChatMessage } from '@/lib/service-chat';
import { sitePath } from '@/lib/site';
import type { Language } from '@/lib/types';
import { AssistantOrb } from './AssistantOrb';

type TranscriptMessage = ChatMessage & { guide?: boolean };

async function readReply(response: Response, receive: (chunk: { text?: string; mode?: string; interrupted?: boolean }) => void) {
  if (!response.ok || !response.body) throw new Error('Reply unavailable');

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) throw new Error('Reply ended early');

      buffer += value;
      const events = buffer.split('\n\n');
      buffer = events.pop() || '';

      for (const event of events) {
        if (!event.startsWith('data: ')) continue;
        const payload = event.slice(6);
        if (payload === '[DONE]') return;
        receive(JSON.parse(payload));
      }
    }
  } finally {
    await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}

export function ServiceChat({ locale, privacyLabel, contactLabel }: {
  locale: Language;
  privacyLabel: string;
  contactLabel: string;
}) {
  const copy = chatCopy[locale];
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const followReply = useRef(true);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    const element = transcript.current;
    if (element && followReply.current) element.scrollTop = element.scrollHeight;
  }, [messages, pending, failed]);

  async function reply(conversation: TranscriptMessage[]) {
    if (request.current) return;

    const controller = new AbortController();
    request.current = controller;
    setMessages(conversation);
    setPending(true);
    setFailed(false);
    followReply.current = true;
    let answer = '';
    let guide = false;

    try {
      const history = conversation.slice(-chatHistoryLimit).map(({ role, content }) => ({
        role, content: content.slice(0, chatMessageLimit),
      }));
      const response = await fetch('/api/openai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history, language: locale }),
        signal: controller.signal,
      });

      await readReply(response, (chunk) => {
        if (controller.signal.aborted) return;
        if (chunk.interrupted) throw new Error('Reply interrupted');
        if (typeof chunk.text !== 'string') return;
        answer += chunk.text;
        guide ||= chunk.mode === 'guide';
        setMessages([...conversation, { role: 'assistant', content: answer, guide }]);
      });

      if (!answer.trim()) throw new Error('Empty reply');
    } catch {
      if (!controller.signal.aborted) {
        setMessages(conversation);
        setFailed(true);
      }
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPending(false);
      }
    }
  }

  function send(text: string) {
    const content = text.trim();
    if (!content || request.current) return;
    setInput('');
    const conversation = messages.at(-1)?.role === 'user' ? messages.slice(0, -1) : messages;
    void reply([...conversation, { role: 'user', content }]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(input);
  }

  function handleComposerKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(input);
    }
  }

  function reset() {
    request.current?.abort();
    request.current = null;
    setMessages([]);
    setInput('');
    setFailed(false);
    setPending(false);
    inputRef.current?.focus({ preventScroll: true });
  }

  const hasMessages = messages.length > 0;
  const waitingForText = pending && messages.at(-1)?.role === 'user';

  return (
    <section className="assistant-window" id="assistant" aria-labelledby="assistant-title">
      <header className="assistant-toolbar">
        <div className="assistant-title">
          <AssistantOrb compact />
          <h2 id="assistant-title">{copy.title}</h2>
        </div>
        {hasMessages && (
          <button type="button" className="assistant-reset" onClick={reset} title={copy.reset} aria-label={copy.reset}>
            <RotateCcw size={17} aria-hidden="true" />
          </button>
        )}
      </header>
      <div className="assistant-interior">
        {hasMessages ? (
          <div className="assistant-transcript" ref={transcript} role="log" aria-label={copy.title}
            onScroll={(event) => {
              const element = event.currentTarget;
              followReply.current = element.scrollHeight - element.scrollTop - element.clientHeight < 50;
            }}>
            {messages.map((message, index) => (
              <div className={`assistant-message assistant-${message.role}`} key={index}>
                <span className="sr-only">{message.role === 'user' ? copy.user : copy.title}</span>
                {message.guide && <span className="assistant-guide">{copy.guide}</span>}
                <p>{message.content}</p>
              </div>
            ))}
            {waitingForText && <p className="assistant-thinking" role="status">{copy.thinking}</p>}
            {failed && (
              <div className="assistant-error" role="status">
                <p>{copy.error}</p>
                <button type="button" onClick={() => void reply(messages)}>{copy.retry}</button>
              </div>
            )}
          </div>
        ) : <p className="assistant-intro">{copy.intro}</p>}

        <form className="assistant-composer" onSubmit={submit}>
          <label htmlFor="assistant-input" className="sr-only">{copy.placeholder}</label>
          <textarea id="assistant-input" ref={inputRef} rows={2} value={input} maxLength={chatMessageLimit}
            placeholder={copy.placeholder} onChange={(event) => setInput(event.target.value)} onKeyDown={handleComposerKey} />
          <button type="submit" className="assistant-send" aria-label={copy.send} title={copy.send} disabled={pending || !input.trim()}>
            <ArrowUp size={21} strokeWidth={2.25} aria-hidden="true" />
          </button>
        </form>

        {!hasMessages && (
          <ul className="assistant-suggestions">
            {copy.suggestions.map((suggestion) => (
              <li key={suggestion}><button type="button" onClick={() => send(suggestion)}>
                {suggestion}<ArrowUpRight size={13} aria-hidden="true" />
              </button></li>
            ))}
          </ul>
        )}
        <div className="assistant-footnote">
          <a href={sitePath(locale, 'privacy')} title={privacyLabel}>{copy.privacy}</a>
          <a href="#contact" onClick={() => document.querySelector<HTMLDetailsElement>('#contact')?.setAttribute('open', '')}>{contactLabel}<ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
