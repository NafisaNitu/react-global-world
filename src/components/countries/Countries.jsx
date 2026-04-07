import React, { use, useState } from "react";
import Country from "../country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);

  const [visitedFlags, setVisitedFlags] = useState([]);

  const handleVisitedCountries = (country) => {
    console.log('Visited Countries Clicked', country);
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  }

  const handleVisitedFlags = (flag) => {
    console.log("Need to add a flag", flag);
    const newVisitedFlags = [...visitedFlags, flag];
    setVisitedFlags(newVisitedFlags);
  }


  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  // console.log(countries)
  return (
    <div>
      <h2>In the Countries: {countries.length}</h2>
      <h4>Total Visited Countries: {visitedCountries.length} </h4>
      <h4>Total Flag: {visitedFlags.length}</h4>
      <ol>
        {
          visitedCountries.map(country => <li>{country.name.common}</li>)
        }
      </ol>
      <div className="image-flag-container">
      {
        visitedFlags.map((flag, index) => <img key={index} src={flag} alt="" />)
      }
      </div>
      <div className="countries">

        {
          countries.map(country =>  <Country
                key={country.cca3.cca3}
                country={country} 
                handleVisitedCountries={handleVisitedCountries}
                handleVisitedFlags={handleVisitedFlags}>
                </Country>
          )
        }

      </div>
    </div>
  );
};

export default Countries;
