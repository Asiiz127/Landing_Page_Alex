import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const CardsComponent = () => (
  <Container className="py-5" style={{ border: "2px solid " }}>
    <Row>
      {[1, 2, 3, 4].map((i) => (
        <Col xs={12} md={3} key={i} className="mb-4">
          <Card style={{ border: "2px solid" }}>
            <Card.Img
              variant="top"
              src="https://picsum.photos/500/500?random=1"
            />
            <Card.Body>
              <Card.Title>Lorem ipsum dolor</Card.Title>
              <Card.Text>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Card.Text>
              <Button variant="primary">Ver más</Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </Container>
);

export default CardsComponent;
