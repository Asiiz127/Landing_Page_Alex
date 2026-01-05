import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

const JumbotronComponent = () => (
  <div className="bg-light py-5">
    <Container>
      <Row>
        <Col>
          <h1 className="display-4">¡Una Cálida Bienvenida!</h1>
          <p className="lead">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <Button variant="primary" size="lg">
            Vamos a ello!
          </Button>
        </Col>
      </Row>
    </Container>
  </div>
);

export default JumbotronComponent;
