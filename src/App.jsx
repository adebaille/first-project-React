import CountryCard from './components/CountryCard'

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

export default function App() {
  return (
    <>
    <div className="flex flex-row items-center gap-6 p-4">
      {countries.map((country) =>(
      <CountryCard
          key={country.name}
          name={country.name}
          flag={country.flag}
          population={country.population}
          region={country.region}
        />))}
    </div>
    </>
  )
}