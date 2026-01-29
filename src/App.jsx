import CountryCard from './components/CountryCard';
import Header from './components/Header';
import { useState } from 'react';


export default function App() { 
  
  const [isDarkMode, setIsDarkMode] = useState(false);

const countries = [
      {
      name : "France",
      flag: "https://flagcdn.com/w320/fr.png",
      population: "67 390 000",
      region: "Europe"
      },
      {
      name: "Japon",
      flag: "https://flagcdn.com/w320/jp.png",
      population: "125 800 000",
      region: "Asie"
      },
      {
      name: "Brésil",
        flag: "https://flagcdn.com/w320/br.png",
        population: "214 000 000",
        region: "Amériques"
      }
];

  return (
    <>
    <div className={`min-h-screen ${isDarkMode ? "bg-gray-900" : "bg-gray-100" }`}>
      <Header
        title="Country Explorer"
        subtitle="Découvrez les pays du monde"
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />
      <main className="container mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map((country) => (
            <CountryCard
              key={ country.name }
              name={ country.name }
              flag={ country.flag }
              population={ country.population }
              region={ country.region }
              isDarkMode={ isDarkMode }
            />
          ))}
        </div>
      </main>
    </div>
    </>
  )
}