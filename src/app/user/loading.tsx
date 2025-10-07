export default function UserLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-lg mx-auto px-4 py-6">
          <div className="h-8 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="h-4 bg-gray-100 rounded animate-pulse"></div>
        </div>
      </div>
      
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Contact form skeleton */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="h-6 bg-gray-200 rounded animate-pulse mb-4"></div>
          <div className="space-y-4">
            <div className="h-12 bg-gray-100 rounded-xl animate-pulse"></div>
            <div className="h-12 bg-gray-100 rounded-xl animate-pulse"></div>
            <div className="h-12 bg-gray-100 rounded-xl animate-pulse"></div>
          </div>
        </div>
        
        {/* Categories skeleton */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="h-6 bg-gray-200 rounded animate-pulse mb-4"></div>
          <div className="grid grid-cols-2 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}