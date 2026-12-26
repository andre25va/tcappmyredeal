/** Print contract: desktop prints the PDF file; iPhone prints loaded page images via window.print(). */

function isMobileApple(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function waitForImage(img: HTMLImageElement): Promise<void> {
  img.loading = 'eager';
  if (img.complete && img.naturalWidth > 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const finish = () => {
      img.removeEventListener('load', finish);
      img.removeEventListener('error', finish);
      resolve();
    };
    img.addEventListener('load', finish);
    img.addEventListener('error', finish);
    if (img.src) {
      const current = img.src;
      img.src = '';
      img.src = current;
    }
  });
}

/** Ensure every stacked page image for the current contract is loaded before print. */
export async function preloadContractPageImages(): Promise<void> {
  const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('.beta-contract-page-img'));
  await Promise.all(imgs.map(waitForImage));
}

export async function printContractPdf(pdfUrl: string) {
  if (isMobileApple()) {
    await preloadContractPageImages();
    window.print();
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