import { useEffect, useState } from 'react';

function QRCodeDisplay({ data, size = 200 }) {
  const [qrCodeUrl, setQrCodeUrl] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!data) return;

    const generateQRCode = async () => {
      try {
        const QRCode = (await import('qrcode')).default;
        const url = await QRCode.toDataURL(data, {
          width: size,
          margin: 2,
          color: {
            dark: '#1f2523',
            light: '#fffdf8',
          },
        });
        setQrCodeUrl(url);
        setError(null);
      } catch (err) {
        console.error('QR code generation failed:', err);
        setError('Could not generate QR code');
      } finally {
        setLoading(false);
      }
    };

    generateQRCode();
  }, [data, size]);

  if (loading) {
    return (
      <div className="flex h-56 w-56 items-center justify-center rounded-md border border-ink/10 bg-ivory text-sm text-muted">
        Generating QR
      </div>
    );
  }

  if (error) {
    return <div className="rounded-md border border-rose-dark/20 bg-rose/10 p-4 text-sm text-rose-dark">{error}</div>;
  }

  return (
    <div className="rounded-md border border-ink/10 bg-white p-3 shadow-subtle">
      <img src={qrCodeUrl} alt="QR code for sharing this letter" className="h-auto w-full rounded-sm" />
    </div>
  );
}

export default QRCodeDisplay;
