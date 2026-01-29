import {useState} from 'react'

export default function CountryCard(country) {
    const [isLiked, setIsLiked] = useState(false)

  return (
    <>
    <div className={`block rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 ${country.isDarkMode ? "bg-gray-700" : "bg-white" }`}>
      <img
        src={country.flag}
        alt={`Drapeau de ${ country.name}`}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h2 className={`text-xl font-semibold mb-4 ${country.isDarkMode ? "text-white" : "text-gray-800" }`}>{country.name}</h2>
        <p className={`mb-2 ${country.isDarkMode ? "text-gray-300" : "text-gray-600" }`}>
          <span className={`font-semibold ${country.isDarkMode ? "text-white" : "text-gray-800"}`}>Population:</span> {country.population}
        </p>
        <p className={`mb-4 ${country.isDarkMode ? "text-gray-300" : "text-gray-600" }`}>
          <span className={`font-semibold ${country.isDarkMode ? "text-white" : "text-gray-800" }`}>Région:</span> {country.region}
        </p>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className={`mt-3 px-4 py-2 rounded-lg text-white transition-colors ${isLiked ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"}`}>
          {isLiked ? "Aimé ✓" : "J'aime"}
        </button>
      </div>
    </div>
    </>
  )
}