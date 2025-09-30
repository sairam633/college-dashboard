import { Link } from "react-router-dom";
import styled from "styled-components";

const Wrapper = styled.div`
  text-align: center;
  margin-top: 4rem;
`;

const Button = styled(Link)`
  background: #f39c12;
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  &:hover {
    background: #d35400;
  }
`;

export default function Home() {
  return (
    <Wrapper>
      <h1>Welcome to College Dashboard 🎓</h1>
      <p>Find, filter, and review top colleges with ease.</p>
      <Button to="/colleges">Get Started</Button>
    </Wrapper>
  );
}
