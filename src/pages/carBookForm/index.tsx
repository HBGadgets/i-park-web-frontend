import { useState, useEffect } from 'react';
import logopng from '@/assets/logo.svg';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import axios from 'axios';

export default function App() {
  const [valleyid, setvalleyid] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    carNumber: ''
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) {
      setvalleyid(id);
    } else {
      setvalleyid('USER123');
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/parking/add`,
        {
          valleyBoyId: valleyid,
          userName: formData.username,
          userNumber: formData.phone,
          vehicleNumber: formData.carNumber
        }
      );

      const data = res.data;

      if (data) {
        alert('Booking Successful!');
      } else {
        alert('Booking failed. Please try again.');
        console.log('Booking failed:', data);
      }
    } catch (err) {
      console.error('Error booking parking:', err);
      alert('Something went wrong.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 font-sans">
      <div className="w-full max-w-4xl rounded-lg bg-white p-8 shadow-md md:p-10">
        {/* Logo */}
        <div className="mb-8 flex w-full items-center justify-center">
          <img src={logopng} alt="Logo" className="h-32 object-cover" />
        </div>

        {/* Welcome Text */}
        <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">
          Book Your Valley Boy Service
        </h1>

        {/* Main Content */}
        <main className="grid items-start gap-8 md:grid-cols-2">
          {/* Left Column*/}
          <div className="h-full rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-gray-800">
              Valley Boy
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                <span className="font-semibold text-gray-900">Name: </span>
              </p>

              <p>
                <span className="font-semibold text-gray-900">
                  Phone Number:
                </span>
              </p>
            </div>
          </div>

          {/* Right Column*/}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="username"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  UserName
                </label>
                <Input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-gray-900"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Phone Number
                </label>
                <Input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="123-456-7890"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-gray-900"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="carNumber"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Car Number
                </label>
                <Input
                  type="text"
                  id="carNumber"
                  name="carNumber"
                  value={formData.carNumber}
                  onChange={handleChange}
                  placeholder="ABC-123"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-gray-900"
                  required
                />
              </div>
              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full transform rounded-lg bg-black px-4 py-3 font-bold text-white transition-transform hover:scale-105 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                >
                  Submit Booking
                </Button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
