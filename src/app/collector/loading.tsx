export default function CollectorLoading() {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header skeleton */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gray-200 rounded-full p-2 w-10 h-10 animate-pulse"></div>
              <div>
                <div className="h-5 bg-gray-200 rounded animate-pulse mb-1 w-32"></div>
                <div className="h-3 bg-gray-100 rounded animate-pulse w-24"></div>
              </div>
            </div>
            <div className="h-8 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Map skeleton */}
      <div className="flex-1 relative bg-gray-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading collector dashboard...</p>
          </div>
        </div>
        
        {/* Legend skeleton */}
        <div className="absolute top-4 right-4">
          <div className="bg-white rounded-lg shadow-lg p-3 w-32 h-24 animate-pulse"></div>
        </div>
        
        {/* Stats skeleton */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white rounded-lg shadow-lg p-3 w-48 h-16 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}