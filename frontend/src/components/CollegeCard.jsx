import styled from "styled-components";

const Card = styled.div`
  background: ${(props) => props.theme.cardBg};
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Button = styled.button`
  background: #f39c12;
  color: white;
  border: none;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  cursor: pointer;
  &:hover {
    background: #d35400;
  }
`;

export default function CollegeCard({ college, addFavorite }) {
  return (
    <Card>
      <h3>{college.name}</h3>
      <p>📍 {college.location}</p>
      <p>📚 {college.course}</p>
      <p>💰 ₹{college.fee}</p>
      <Button onClick={() => addFavorite(college)}>⭐ Add to Favorites</Button>
    </Card>
  );
}
