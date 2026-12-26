import React, { useEffect, useRef, useState } from 'react';
import { FileText, Loader2, Paperclip, Send, X } from 'lucide-react';
import {
  appendPortalMessage,
  BETA_DEAL_ID,
  type BetaClientKey,
  type BetaPortalAttachment,
  type BetaPortalMessage,
  isPortalMessageSeed,
  listPortalMessages,
  useBetaPortalRevision,
} from './betaPortalStore';

const MAX_FILE_BYTES = 4 * 1024 * 1024;

async function fileToAttachment(file: File): Promise<BetaPortalAttachment> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  return { name: file.name, type: file.type || 'application/octet-stream', dataUrl };
}

export function BetaPortalMessages({ clientKey }: { clientKey: BetaClientKey }) {
  useBetaPortalRevision();
  const messages = listPortalMessages(BETA_DEAL_ID, clientKey);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [attachFile, setAttachFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const onPickFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setError('Max 4 MB.');
      return;
    }
    setError('');
    setAttachFile(file);
  };

  const send = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if ((!text.trim() && !attachFile) || sending) return;
    setSending(true);
    setError('');
    try {
      let attachments: BetaPortalAttachment[] | undefined;
      if (attachFile) {
        attachments = [await fileToAttachment(attachFile)];
      }
      const body = text.trim() || (attachFile ? attachFile.name : '');
      appendPortalMessage({
        dealId: BETA_DEAL_ID,
        clientKey,
        direction: 'inbound',
        body,
        metadata: attachments ? { attachments } : undefined,
      });
      setText('');
      setAttachFile(null);
    } catch {
      setError('Could not save.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="beta-portal-messages">
      <div className="beta-portal-messages-thread">
        {messages.map((msg) => (
          <BetaPortalMessageBubble key={msg.id} msg={msg} />
        ))}
        <div ref={endRef} />
      </div>

      <div className="beta-portal-messages-composer">
        {error ? <div className="beta-portal-compose-error">{error}</div> : null}
        {attachFile ? (
          <div className="beta-portal-attach-preview">
            <span className="beta-portal-attach-name">{attachFile.name}</span>
            <button
              type="button"
              className="beta-portal-icon-btn"
              onClick={() => setAttachFile(null)}
              aria-label="Remove"
            >
              <X size={18} />
            </button>
          </div>
        ) : null}
        <input
          ref={fileRef}
          type="file"
          accept="application/pdf,image/*"
          className="beta-sr-only"
          onChange={(e) => {
            onPickFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        <form className="beta-portal-compose-row" onSubmit={send}>
          <button type="button" className="beta-portal-icon-btn" onClick={() => fileRef.current?.click()} aria-label="Attach">
            <Paperclip size={22} />
          </button>
          <textarea
            value={text}
            onChange={(ev) => setText(ev.target.value)}
            placeholder="Message"
            rows={1}
            className="beta-portal-compose-input"
            onKeyDown={(ev) => {
              if (ev.key === 'Enter' && !ev.shiftKey) {
                ev.preventDefault();
                void send();
              }
            }}
          />
          <button type="submit" className="beta-portal-send-btn" disabled={(!text.trim() && !attachFile) || sending} aria-label="Send">
            {sending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
          </button>
        </form>
      </div>
    </div>
  );
}

function formatMsgWhen(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function BetaPortalMessageBubble({ msg }: { msg: BetaPortalMessage }) {
  const isMe = msg.direction === 'inbound';
  const sample = isPortalMessageSeed(msg);

  return (
    <div className={`beta-portal-bubble-row ${isMe ? 'me' : 'tc'}`}>
      <div className={`beta-portal-bubble ${isMe ? 'me' : 'tc'}`}>
        {sample ? <div className="beta-portal-sample-pill">Sample</div> : null}
        {!isMe ? <div className="beta-portal-bubble-label">Your TC</div> : null}
        {msg.body ? <p>{msg.body}</p> : null}
        {msg.metadata?.attachments?.map((att, i) => (
          <AttachmentView key={i} att={att} />
        ))}
        <div className="beta-portal-bubble-time">{formatMsgWhen(msg.sent_at)}</div>
      </div>
    </div>
  );
}

function AttachmentView({ att }: { att: BetaPortalAttachment }) {
  const isImg = att.type.startsWith('image/');
  if (isImg) {
    return (
      <a href={att.dataUrl} target="_blank" rel="noopener noreferrer">
        <img src={att.dataUrl} alt={att.name} className="beta-portal-inline-img" />
      </a>
    );
  }
  return (
    <a href={att.dataUrl} target="_blank" rel="noopener noreferrer" className="beta-portal-pdf-link">
      <FileText size={16} /> {att.name}
    </a>
  );
}