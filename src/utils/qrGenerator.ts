import QRCode from 'qrcode';

export async function generateDigitalSignatureQr(nama: string, nip: string, tanggal: string): Promise<string> {
  const verificationText = `DOKUMEN DITANDATANGANI SECARA DIGITAL\nKementerian Sosial Republik Indonesia\nPusdiklatbangprof Sekolah Rakyat\n\nNama: ${nama || 'Wali Asuh'}\nNIP: ${nip || '-'}\nTanggal: ${tanggal || '-'}\nStatus: VALID & TERVERIFIKASI SISTEM`;

  try {
    const dataUrl = await QRCode.toDataURL(verificationText, {
      width: 300,
      margin: 1,
      color: {
        dark: '#1e3a8a', // Deep navy blue
        light: '#ffffff'
      },
      errorCorrectionLevel: 'M'
    });
    return dataUrl;
  } catch (err) {
    console.error('Error generating QR code:', err);
    return '';
  }
}
