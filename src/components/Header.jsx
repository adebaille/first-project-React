
export default function Header(header) {
    
    return (
     <header className={`p-6 shadow-md ${ header.isDarkMode ? "bg-gray-800" : "bg-white" }`}>
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <h1 className={`text-3xl font-bold ${ header.isDarkMode ? "text-white" : "text-gray-800" }`}>
            { header.title }
          </h1>
          <p className={`mt-1 ${ header.isDarkMode ? "text-gray-300" : "text-gray-600" }`}>
            { header.subtitle }
          </p>
        </div>
        <button
          onClick={ () => header.setIsDarkMode(!header.isDarkMode) }
          className="text-2xl"
        >
          { header.isDarkMode ? "☀️" : "🌙" }
        </button>
      </div>
    </header>
    )
}