const NotFound = () => {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="text-center">
        <h1 className="mb-4 text-7xl font-bold">404</h1>
        <p className="mb-4 text-xl text-gray-600">Oops! Page not found</p>
        <a href="/" className="text-blue-500 underline hover:text-blue-700">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
