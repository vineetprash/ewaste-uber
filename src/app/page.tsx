'use client';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">E-Waste Collection</h1>
      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button
          onClick={() => router.push('/user')}
          className="bg-emerald-500 text-white py-4 px-8 rounded-lg text-lg font-semibold hover:bg-emerald-600 active:scale-95 transition"
        >
          User Portal
        </button>
        <button
          onClick={() => router.push('/collector')}
          className="bg-blue-500 text-white py-4 px-8 rounded-lg text-lg font-semibold hover:bg-blue-600 active:scale-95 transition"
        >
          Collector Portal
        </button>
      </div>
    </div>
  );
}