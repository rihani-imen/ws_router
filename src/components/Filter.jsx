import { Form, Row, Col } from "react-bootstrap";

function Filter({ setTitleFilter, setRatingFilter }) {
  return (
    <Row className="mb-3">
      <Col md={6}>
        <Form.Control
          type="text"
          placeholder="Filter by title"
          onChange={(e) => setTitleFilter(e.target.value)}
        />
      </Col>

      <Col md={6}>
        <Form.Control
          type="number"
          placeholder="Minimum rating"
          min="0"
          max="5"
          onChange={(e) => setRatingFilter(Number(e.target.value))}
        />
      </Col>
    </Row>
  );
}

export default Filter;
