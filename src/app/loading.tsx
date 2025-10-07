export default function Loading() {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <div className="text-center">
        <div className="bg-white rounded-full p-4 shadow-lg mb-4 inline-block">
          <div className="text-3xl animate-pulse">♻️</div>
        </div>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Loading...</p>
      </div>
    </div>
  );
}