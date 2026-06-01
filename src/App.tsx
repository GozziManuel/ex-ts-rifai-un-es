import { useState } from "react";

import "./App.css";

function App() {
  type Chef = {
    userId: number;
    birthDate: string;
  };
  function isChef(dati: unknown): dati is Chef {
    if (
      dati &&
      typeof dati === "object" &&
      "userId" in dati &&
      typeof dati.userId === "number"
    ) {
      return true;
    } else {
      return false;
    }
  }
  //
  async function getChefBirthday(id: number): Promise<Chef | null> {
    try {
      let chef = await fetch(`https://dummyjson.com/recipes/${id}`);
      const result: unknown = await chef.json();

      if (isChef(result)) {
        const userId = result.userId;
        let chefBirthday = await fetch(`https://dummyjson.com/users/${userId}`);
        const resultBirthday: unknown = await chefBirthday.json();
        return resultBirthday as Chef;
      }
      throw new Error("error");
    } catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
      return null;
    }
  }

  (async () => {
    try {
      const chef = await getChefBirthday(32);
      console.log("Data di nascita dello chef:", chef?.birthDate);
    } catch (error) {
      console.error(error);
    } finally {
      console.log("data ricavata!");
    }
  })();

  return <></>;
}

export default App;
