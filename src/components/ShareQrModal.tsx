import { useState } from 'react';
import { Check, Copy, QrCode, Share2, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface ShareQrModalProps {
  onClose: () => void;
}

export function ShareQrModal({ onClose }: ShareQrModalProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';
  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1');
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: 'The Mute Swan — Staff Drinks Quiz',
        text: 'Test your knowledge on Beers & Ales, Spirits, and Wines!',
        url: shareUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Share App QR Code"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card" data-testid="share-qr-modal">
        <div className="top-bar" style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <QrCode size={20} color="#EFC063" />
            <h2 className="modal-title" style={{ fontSize: '1.25rem', margin: 0 }}>
              Share with Staff
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={onClose}
            aria-label="Close Share Modal"
          >
            <X size={16} />
          </button>
        </div>

        <p
          className="modal-subtitle"
          style={{ textAlign: 'center', marginBottom: 18 }}
        >
          Point any phone camera at this QR code to open{' '}
          <strong>The Mute Swan Drinks Quiz</strong> instantly.
        </p>

        <div
          style={{
            background: '#ffffff',
            padding: 18,
            borderRadius: 18,
            width: 'fit-content',
            margin: '0 auto 16px',
            boxShadow: '0 8px 28px rgba(0, 0, 0, 0.35)',
          }}
        >
          <QRCodeSVG
            value={shareUrl || 'https://stafylastef-cpu.github.io/mute-swan-drinks-quiz/'}
            size={216}
            level="M"
            bgColor="#ffffff"
            fgColor="#13100E"
          />
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 10,
            padding: '9px 12px',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            textAlign: 'center',
            wordBreak: 'break-all',
            marginBottom: 14,
          }}
        >
          {shareUrl}
        </div>

        {isLocalhost && (
          <p
            style={{
              margin: '0 0 14px',
              fontSize: '0.78rem',
              color: 'var(--gold)',
              textAlign: 'center',
              lineHeight: 1.4,
            }}
          >
            Running locally — once deployed online, this QR code automatically
            updates to your live public URL for staff phones.
          </p>
        )}

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={handleCopy}
            data-testid="copy-share-link-btn"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            <span>{copied ? 'Link Copied!' : 'Copy App Link'}</span>
          </button>

          {canNativeShare && (
            <button
              type="button"
              className="btn"
              onClick={handleNativeShare}
            >
              <Share2 size={16} />
              <span>Share via Phone...</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
