import React, { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);

  const searchMeals = async () => {
    if (!query) return;
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`
    );
    const data = await res.json();
    setMeals(data.meals || []);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <header className="w-full bg-orange-600 text-white py-4 text-center text-2xl font-bold shadow-md">
        🍽️ Recipe Finder
      </header>

      {/* Banner Section */}
      <div
        className="relative w-full h-72 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1500&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
            Find Your Next Favorite Recipe
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl">
            Discover delicious meals by just entering an ingredient!
          </p>
        </div>
      </div>

      {/* Search Section */}
      <div className="w-full max-w-2xl mx-auto mt-10 px-4 flex flex-col sm:flex-row items-center justify-center gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search recipes by ingredient (e.g. chicken, egg...)"
          className="w-full sm:w-3/4 border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
        />
        <button
          onClick={searchMeals}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg text-lg font-semibold transition-all w-full sm:w-auto"
        >
          Search
        </button>
      </div>

      {/* Recipes Grid */}
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-6 pb-12 w-full max-w-7xl mx-auto">
        {meals.length === 0 && (
          <p className="col-span-full text-center text-gray-600 text-lg">
            No meals found. Try another ingredient.
          </p>
        )}
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-36 object-cover"
            />
            <div className="p-3 text-center">
              <h2 className="text-base font-semibold text-gray-800 truncate">
                {meal.strMeal}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="w-full text-center py-4 text-gray-600 text-sm border-t mt-auto bg-white">
        © {new Date().getFullYear()} Recipe Finder | Built with ❤️ using React + Tailwind CSS
      </footer>
    </div>
  );
}
