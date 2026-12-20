import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { cryptoGiving } from '../data/cryptoGiving';

export default function CryptoGiving() {
  const [copied, setCopied] = useState(false);
  const hasAddress = Boolean(cryptoGiving.address);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(cryptoGiving.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — fall back to showing the address selected
    }
  };

  return (
    <div className="bg-white border border-sand-200 rounded-panel p-6 space-y-4">
      <div>
        <h3 className="font-lora text-lg font-semibold text-ocean-900 mb-1">Give crypto</h3>
        <p className="text-sm text-stone-600 leading-relaxed">
          {hasAddress
            ? `Send ${cryptoGiving.network} to the address below. Please email us after sending so we can confirm and thank you.`
            : 'We are setting up crypto donations. In the meantime, contact us to arrange a transfer.'}
        </p>
      </div>

      {hasAddress ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 bg-sand-50 border border-sand-200 rounded-control px-3.5 py-3">
            <span className="font-mono text-xs text-stone-600 break-all select-all">{cryptoGiving.address}</span>
            <button
              type="button"
              onClick={copyAddress}
              aria-label="Copy wallet address"
              className="shrink-0 w-8 h-8 flex items-center justify-center text-ocean-900 hover:bg-sand-100 rounded-control transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-success-700" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-meta text-stone-600 font-medium">{copied ? 'Address copied!' : `Network: ${cryptoGiving.network}`}</p>
        </div>
      ) : (
        <a
          href="mailto:info@childrenforlife.com?subject=Crypto%20Donation"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ember-700 hover:underline"
        >
          <Mail className="w-4 h-4" /> Contact us about crypto giving
        </a>
      )}
    </div>
  );
}
