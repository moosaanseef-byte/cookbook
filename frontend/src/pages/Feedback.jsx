import { useState } from "react";
import { submitWebsiteFeedback } from "../services/feedbackService";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "General",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    setFormData(previous => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const result = await submitWebsiteFeedback(formData);
      setSuccess(result.message);
      setFormData({
        name: "",
        email: "",
        category: "General",
        message: ""
      });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        "Unable to submit feedback. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="feedback-page">
      <h1>Share Your Feedback</h1>
      <p>Tell us what you think about CookBook or suggest an improvement.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="feedback-name">Name</label>
        <input
          id="feedback-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          maxLength={80}
          autoComplete="name"
          required
        />

        <label htmlFor="feedback-email">Email (optional)</label>
        <input
          id="feedback-email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          maxLength={254}
          autoComplete="email"
        />

        <label htmlFor="feedback-category">Feedback type</label>
        <select
          id="feedback-category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option>General</option>
          <option>Suggestion</option>
          <option>Bug report</option>
        </select>

        <label htmlFor="feedback-message">Your feedback</label>
        <textarea
          id="feedback-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          minLength={10}
          maxLength={2000}
          rows={6}
          required
        />

        {error && <p className="form-error" role="alert">{error}</p>}
        {success && <p className="form-success" role="status">{success}</p>}

        <button className="btn-primary" type="submit" disabled={submitting}>
          {submitting ? "Sending..." : "Send Feedback"}
        </button>
      </form>
    </section>
  );
}

export default Feedback;
