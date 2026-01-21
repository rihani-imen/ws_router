import { useState } from "react";
import { Button, Form, Row, Col } from "react-bootstrap";

function AddMovie({ addMovie }) {
  const [movie, setMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0
  });

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    addMovie({ ...movie, rating: Number(movie.rating) });
    setMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  return (
    <Form className="border p-3 rounded">
      <Row>
        <Col>
          <Form.Control name="title" placeholder="Title" value={movie.title} onChange={handleChange} />
        </Col>
        <Col>
          <Form.Control name="description" placeholder="Description" value={movie.description} onChange={handleChange} />
        </Col>
        <Col>
          <Form.Control name="posterURL" placeholder="Poster URL" value={movie.posterURL} onChange={handleChange} />
        </Col>
        <Col>
          <Form.Control name="rating" type="number" min="0" max="5" value={movie.rating} onChange={handleChange} />
        </Col>
        <Col>
          <Button onClick={handleSubmit}>Add</Button>
        </Col>
      </Row>
    </Form>
  );
}

export default AddMovie;
