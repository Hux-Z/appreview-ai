export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to AppReview AI-Insight
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Intelligent App Review Analysis Platform
        </p>
        <div className="space-y-4">
          <a
            href="/apps"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Manage Apps
          </a>
        </div>
      </div>
    </div>
  )
}