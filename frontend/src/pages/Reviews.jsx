import { useEffect, useState } from "react";
import API from "../api";
import styled from "styled-components";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  max-width: 400px;
`;

const Input = styled.input`
  padding: 0.4rem;
`;

const TextArea = styled.textarea`
  padding: 0.4rem;
`;

const Button = styled.button`
  background: #f39c12;
  border: none;
  padding: 0.6rem;
  color: white;
  cursor: pointer;
  border-radius: 6px;
`;

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ college: "", rating: "", comment: "" });

  async function fetchReviews() {
    const res = await API.get("/reviews");
    setReviews(res.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await API.post("/reviews", form);
    setForm({ college: "", rating: "", comment: "" });
    fetchReviews();
  }

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div>
      <h2>Reviews</h2>
      <Form onSubmit={handleSubmit}>
        <Input
          placeholder="College Name"
          value={form.college}
          onChange={(e) => setForm({ ...form, college: e.target.value })}
        />
        <Input
          placeholder="Rating (1-5)"
          type="number"
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: e.target.value })}
        />
        <TextArea
          placeholder="Your comment"
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
        />
        <Button type="submit">Submit Review</Button>
      </Form>

      <div style={{ marginTop: "2rem" }}>
        {reviews.map((r) => (
          <div
            key={r._id}
            style={{
              background: "#eee",
              margin: "0.5rem 0",
              padding: "0.6rem",
              borderRadius: "6px",
            }}
          >
            <strong>{r.college}</strong> ⭐ {r.rating}
            <p>{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
