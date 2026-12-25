/** Print the contract PDF file only — not the stacked images or app chrome. */

function isMobileApple(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function printContractPdf(pdfUrl: string) {
  if (isMobileApple()) {
    window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  const iframe = document.createElement('iframe');
  iframe.setAttribute('title', 'Print contract PDF');
  iframe.style.cssText = 'position:fixed;width:0;height:0;border:0;opacity:0;pointer-events:none';
  iframe.src = pdfUrl;

  const cleanup = () => {
    window.setTimeout(() => iframe.remove(), 2000);
  };

  iframe.onload = () => {
    try {
      const win = iframe.contentWindow;
      if (!win) throw new Error('no frame window');
      win.focus();
      win.print();
      cleanup();
    } catch {
      iframe.remove();
      window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    }
  };

  document.body.appendChild(iframe);
}