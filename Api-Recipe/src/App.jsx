import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [recipes, setRecipes] = useState([]);

  async function getData() {
    let response = await axios.get("https://dummyjson.com/recipes");

    setRecipes(response.data.recipes);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      {recipes.map((item) => (
        <div key={item.id}>
          <img src={item.image} width="200" />
          <h2>{item.name}</h2>
          <p>{item.cuisine}</p>
        </div>
      ))}
    </div>
  );
}

export default App;