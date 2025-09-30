import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  background: ${(props) => props.theme.navBg};
  color: ${(props) => props.theme.navText};
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-weight: bold;
  font-size: 1.2rem;
`;

const NavItems = styled.div`
  a {
    color: ${(props) => props.theme.navText};
    margin-left: 1rem;
    text-decoration: none;
    &:hover {
      color: #f39c12;
    }
  }
`;

const Button = styled.button`
  margin-left: 1rem;
  background: #f39c12;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 5px;
  cursor: pointer;
  color: #fff;
`;

export default function NavBar({ dark, setDark }) {
  return (
    <Nav>
      <Logo>🎓 CollegeDash</Logo>
      <NavItems>
        <Link to="/">Home</Link>
        <Link to="/colleges">Colleges</Link>
        <Link to="/reviews">Reviews</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/logout">Logout</Link>
        <Button onClick={() => setDark(!dark)}>
          {dark ? "☀️ Light" : "🌙 Dark"}
        </Button>
      </NavItems>
    </Nav>
  );
}
