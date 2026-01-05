import React from "react";
import NavbarComponent from "../components/NavbarComponent";
import JumbotronComponent from "../components/JumbotronComponent";
import CardsComponent from "../components/CardsComponent";
import FooterComponent from "../components/FooterComponent";

const Home = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <NavbarComponent />
      <main className="flex-grow-1">
        <JumbotronComponent />
        <CardsComponent />
      </main>
      <FooterComponent />
    </div>
  );
};
export default Home;
