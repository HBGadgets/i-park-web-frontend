import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import logopng from '@/assets/logo.svg';
import axios from 'axios';

export default function App() {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  const id = '68dbb0127a472bcef8cb0384';
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    const fetchQr = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/valleyboy/valleyBoy/${id}/qr`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        const data = await res.data;

        if (data?.qrCodes?.length > 0) {
          setQrCodeDataUrl(data.qrCodes[0].qrCode);
        } else {
          setQrCodeDataUrl(null);
        }
      } catch (error) {
        console.error('Error fetching QR:', error);
        setQrCodeDataUrl(null);
      } finally {
        setLoading(false);
      }
    };

    fetchQr();
  }, [id]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 font-sans">
      <div className="w-full max-w-md rounded-lg bg-white p-8 text-center shadow-md md:p-10">
        {/* Logo */}
        <div className="mb-8 flex w-full items-center justify-center">
          <img src={logopng} alt="Logo" className="h-32 object-cover" />
        </div>

        {/* Heading */}
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Valley QR Code
        </h1>

        {/* QR Code Display */}
        <div className="mx-auto mb-6 flex h-[250px] w-[250px] items-center justify-center rounded-lg bg-gray-100">
          {loading ? (
            <p className="text-gray-500">Generating QR Code...</p>
          ) : qrCodeDataUrl ? (
            <img
              src={qrCodeDataUrl}
              alt="QR Code for service booking"
              className="h-full w-full object-contain"
            />
          ) : (
            <p className="text-red-500">Failed to load QR Code</p>
          )}
        </div>

        <p className="text-gray-600">Scan this code to book your service.</p>
      </div>
    </div>
  );
}
