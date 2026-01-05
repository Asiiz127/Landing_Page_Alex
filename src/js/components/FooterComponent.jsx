import React from "react";
import { Container } from "react-bootstrap";

const FooterComponent = () => (
  <footer
    className="bg-secondary text-white py-4 mt-auto"
    style={{ border: "2px solid gray" }}
  >
    <Container className="text-center">
      <p>&copy; 2026 Mi Landing. Todos los derechos reservados.</p>
    </Container>
  </footer>
);

export default FooterComponent;
