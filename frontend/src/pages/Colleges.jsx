import { useEffect, useState, useCallback } from "react";
import API from "../api";
import CollegeCard from "../components/CollegeCard";
import Filters from "../components/Filters";
import LoadingSpinner from "../components/LoadingSpinner";
import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
`;

export default function Colleges() {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: "",
    course: "",
    minFee: "",
    maxFee: "",
    search: "",
    sort: "",
  });

  const fetchColleges = useCallback(async () => {
    setLoading(true);
    const res = await API.get("/colleges", { params: filters });
    setColleges(res.data);
    setLoading(false);
  }, [filters]);

  async function addFavorite(college) {
    await API.post("/favorites", college);
    alert("Added to favorites!");
  }

  useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2>All Colleges</h2>
      <Filters filters={filters} setFilters={setFilters} />
      {colleges.length === 0 ? (
        <p>No colleges found.</p>
      ) : (
        <Grid>
          {colleges.map((c) => (
            <CollegeCard key={c._id} college={c} addFavorite={addFavorite} />
          ))}
        </Grid>
      )}
    </div>
  );
}
