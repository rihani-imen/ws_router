import { Card, Col } from "react-bootstrap";

function MovieCard({ movie }) {
  return (
    <Col md={4} className="mb-4">
      <Card className="h-100 shadow">
        <Card.Img variant="top" src={movie.posterURL} height="350" />
        <Card.Body>
          <Card.Title>{movie.title}</Card.Title>
          <Card.Text>{movie.description}</Card.Text>
          <Card.Text>⭐ {movie.rating}</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default MovieCard;
