import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';

// Modal Component
const QRModal = ({ qrCode, name, onClose }) => {
  if (!qrCode) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent backdrop-blur-sm">
      <div className="relative rounded-lg bg-white p-6 shadow-lg">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-0 top-0 rounded-full bg-gray-200 px-3 py-1 text-gray-800 hover:bg-gray-300"
        >
          ✕
        </button>

        <h2 className="mb-4 text-xl font-bold text-black">
          QR Code for {name}
        </h2>

        <img
          src={qrCode}
          alt={`QR Code for ${name}`}
          className="h-96 w-96 object-contain"
        />
      </div>
    </div>
  );
};

// Row Component
const ValetRow = ({ valet, index, onQrClick }) => (
  <tr className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
    <td className="whitespace-nowrap px-3 py-2 text-sm font-medium text-black">
      {index + 1}
    </td>
    <td className="whitespace-nowrap px-3 py-2 text-sm text-black">
      {valet.name}
    </td>
    <td className="whitespace-nowrap px-3 py-2 text-sm text-black">
      1234567890
    </td>
    <td className="whitespace-nowrap px-3 py-2 text-sm text-black">
      {valet.qrCode ? (
        <button onClick={() => onQrClick(valet.qrCode, valet.name)}>
          <img
            src={valet.qrCode}
            alt={`QR Code for ${valet.name}`}
            className="h-16 w-16 transition-transform duration-200 hover:scale-110"
          />
        </button>
      ) : (
        'No QR Code'
      )}
    </td>
  </tr>
);

export default function ValetsQR() {
  const [valets, setValets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedQr, setSelectedQr] = useState(null);
  const [selectedName, setSelectedName] = useState('');

  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/valleyboy/valleyBoys/qr/online`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        if (res.data && res.data.qrCodes) {
          setValets(res.data.qrCodes);
        } else {
          setError('Failed to fetch data: Invalid response format.');
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(
          'Failed to fetch data. Please check the console for more details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-100">
        <div className="text-xl font-semibold text-black">
          Loading Valet Data...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-red-50">
        <div className="text-xl font-semibold text-red-700">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold text-black">Valet QR Codes</h1>
        <div className="overflow-hidden border-b border-gray-200 shadow ">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-black">
                <tr className="border-2 border-gray-300">
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-white">
                    SN
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-white">
                    Valet Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-white">
                    Valet Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-white">
                    QR Code
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {valets.length > 0 ? (
                  valets.map((valet, index) => (
                    <ValetRow
                      key={valet.valleyBoyId}
                      valet={valet}
                      index={index}
                      onQrClick={(qr, name) => {
                        setSelectedQr(qr);
                        setSelectedName(name);
                      }}
                    />
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-3 py-2 text-center text-sm text-black"
                    >
                      No online valets found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* QR Modal */}
      {selectedQr && (
        <QRModal
          qrCode={selectedQr}
          name={selectedName}
          onClose={() => setSelectedQr(null)}
        />
      )}
    </div>
  );
}
