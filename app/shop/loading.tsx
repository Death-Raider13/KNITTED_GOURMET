const Loading = () => {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-semibold text-center mb-6">Loading Products...</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Skeleton Product Cards */}
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} className="card card-compact bg-base-100 shadow-xl">
            <figure className="animate-pulse bg-gray-300 h-48 w-full"></figure>
            <div className="card-body">
              <div className="animate-pulse bg-gray-300 h-6 w-3/4 mb-2"></div>
              <div className="animate-pulse bg-gray-300 h-4 w-1/2 mb-4"></div>
              <div className="card-actions justify-end">
                <div className="animate-pulse bg-gray-300 h-8 w-24"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Loading
