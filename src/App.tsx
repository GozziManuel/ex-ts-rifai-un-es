import { memo, useEffect, useMemo, useState } from "react";

import "./App.css";
const PoliticianCard = memo(
  (props: {
    name: string;
    image: string;
    position: string;
    biography: string;
  }) => {
    return (
      <div className="overCard">
        <div className="card">
          <h1>{props.name}</h1>
          <img
            src={props.image}
            alt={props.name}
            onError={({ currentTarget }) => {
              currentTarget.src = "/undefined.png";
            }}
            className="cardImg"
          />
          <h2>{props.position}</h2>
          <h5>{props.biography}</h5>
        </div>
      </div>
    );
  },
);
function App() {
  //
  // Esercizio 1
  //   type Chef = {
  //     userId: number;
  //     birthDate: string;
  //   };
  //   function isChef(dati: unknown): dati is Chef {
  //     if (
  //       dati &&
  //       typeof dati === "object" &&
  //       "userId" in dati &&
  //       typeof dati.userId === "number"
  //     ) {
  //       return true;
  //     } else {
  //       return false;
  //     }
  //   }
  //   //
  //   async function getChefBirthday(id: number): Promise<Chef | null> {
  //     try {
  //       const chef = await fetch(`https://dummyjson.com/recipes/${id}`);
  //       const result: unknown = await chef.json();

  //       if (isChef(result)) {
  //         const userId = result.userId;
  //         const chefBirthday = await fetch(
  //           `https://dummyjson.com/users/${userId}`,
  //         );
  //         const resultBirthday: unknown = await chefBirthday.json();
  //         return resultBirthday as Chef;
  //       }
  //       throw new Error("userID not valid");
  //     } catch (error) {
  //       if (error instanceof Error) {
  //         console.error(error);
  //       }
  //       return null;
  //     }
  //   }

  //   (async () => {
  //     try {
  //       const chef = await getChefBirthday(2);
  //       console.log("Data di nascita dello chef:", chef?.birthDate);
  //     } catch (error) {
  //       console.error(error);
  //     } finally {
  //       console.log("data ricavata!");
  //     }
  //   })();
  //

  //
  // Bonus
  type Politicians = {
    biography: string;
    country: string;
    dob: string;
    readonly id: number;
    image: string;
    name: string;
    party: string;
    position: string;
    years_in_office: string;
  };
  function isPolitics(dati: unknown): dati is Politicians {
    if (
      dati &&
      typeof dati === "object" &&
      "biography" in dati &&
      typeof dati.biography === "string" &&
      "country" in dati &&
      typeof dati.country === "string" &&
      "dob" in dati &&
      typeof dati.dob === "string" &&
      "image" in dati &&
      typeof dati.image === "string" &&
      "name" in dati &&
      typeof dati.name === "string" &&
      "party" in dati &&
      typeof dati.party === "string" &&
      "position" in dati &&
      typeof dati.position === "string" &&
      "years_in_office" in dati &&
      typeof dati.years_in_office === "string" &&
      "id" in dati &&
      typeof dati.id === "number"
    ) {
      return true;
    } else {
      return false;
    }
  }
  // STATES
  const [politicians, setPoliticians] = useState<Politicians[]>([]);
  const [inputTrace, setInputTrace] = useState({
    name: "",
    bio: "",
  });
  const [position, setPosition] = useState("");
  // GETTING DATA

  async function fetchApi(): Promise<Politicians[] | null> {
    try {
      const arrayPoliticians = await fetch(`http://localhost:3333/politicians`);
      const resultPoliticians: unknown = await arrayPoliticians.json();
      if (
        Array.isArray(resultPoliticians) &&
        resultPoliticians.every(isPolitics)
      ) {
        return resultPoliticians;
      }
      return null;
    } catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
      return null;
    }
  }

  useEffect(() => {
    const viewingResult = async () => {
      const resultApi = await fetchApi();
      if (resultApi) {
        setPoliticians(resultApi);
      }
    };
    viewingResult();
  }, []);

  // // TRACE INPUTS

  const handleTranceInput = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const { name, value } = e.target;
    setInputTrace({ ...inputTrace, [name]: value });
  };

  const handleSelectInput = (
    e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) => {
    const userValue = e.target.value;
    setPosition(userValue);
  };
  // // FILTERING

  const filterArray = useMemo(() => {
    return politicians.filter((p) => {
      const FormatBio = p.biography.toLowerCase().trim();
      const FormatInputBio = inputTrace.bio.toLowerCase().trim();

      const bioFilter = FormatBio.includes(FormatInputBio);

      const FormatName = p.name.toLowerCase().trim();
      const FormatInput = inputTrace.name.toLowerCase().trim();

      const nameFilter = FormatName.includes(FormatInput);

      if (position === "") {
        return bioFilter && nameFilter;
      }
      const selectFilter = p.position === position;

      return nameFilter && bioFilter && selectFilter;
    });
  }, [politicians, inputTrace, position]);

  // // GETTING POSITION
  const positionTrue: string[] = [];
  const positionFalse: string[] = [];
  politicians.map((el) => {
    {
      if (positionTrue.includes(el.position)) {
        positionFalse.push(el.position);
      } else {
        positionTrue.push(el.position);
      }
    }
  });

  return (
    <div className="Container">
      <h1>Politicians</h1>
      <div className="inputContainer">
        <p>Search By name:</p>
        <input
          type="text"
          name="name"
          id=""
          value={inputTrace.name}
          onChange={handleTranceInput}
        />
        <p>Search inside Bio:</p>
        <input
          type="text"
          name="bio"
          id=""
          value={inputTrace.bio}
          onChange={handleTranceInput}
        />
        //{" "}
        <select
          name="position"
          id=""
          value={position}
          onChange={handleSelectInput}
        >
          <option value="">Scegli una posizione</option>;
          {positionTrue.map((o, i) => {
            return <option key={i}>{o}</option>;
          })}
        </select>
      </div>
      <div className="cardContaniner">
        {filterArray.map((p, i) => {
          return <PoliticianCard key={i} {...p} />;
        })}
      </div>
    </div>
  );
}

export default App;
