import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { useState } from "react";
import { lightTheme, darkTheme } from "./theme";
import styled, { createGlobalStyle } from "styled-components";

import Home from "./pages/Home";
import Colleges from "./pages/Colleges";
import Reviews from "./pages/Reviews";
import Favorites from "./pages/Favorites";
import Logout from "./pages/Logout";
import NavBar from "./components/NavBar";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Arial', sans-serif;
    background: ${(props) => props.theme.background};
    color: ${(props) => props.theme.text};
    transition: all 0.3s ease;
  }
`;

const Container = styled.div`
  padding: 1rem 2rem;
`;

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <ThemeProvider theme={dark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Router>
        <NavBar dark={dark} setDark={setDark} />
        <Container>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}
