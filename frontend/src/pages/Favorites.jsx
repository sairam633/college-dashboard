import { useEffect, useState } from "react";
import API from "../api";
import CollegeCard from "../components/CollegeCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchFavorites() {
    const res = await API.get("/favorites");
    setFavorites(res.data);
    setLoading(false);
  }

  async function removeFavorite(id) {
    await API.delete(`/favorites/${id}`);
    fetchFavorites();
  }

  useEffect(() => {
    fetchFavorites();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2>Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        favorites.map((f) => (
          <div key={f._id} style={{ marginBottom: "1rem" }}>
            <CollegeCard college={f} addFavorite={() => {}} />
            <button
              style={{ marginTop: "0.5rem" }}
              onClick={() => removeFavorite(f._id)}
            >
              ❌ Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}
