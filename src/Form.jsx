import { useState } from "react";

function Form() {
  const [summary, setSummary] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const role = e.target.role.value;
    const message = e.target.message.value;

    const autoSummary = `
${name} registered as a ${role}.
Key Request: "${message.substring(0, 60)}..."
This is an AI-style summary helps NGO staff quickly understand the case.
    `;

    setSummary(autoSummary);
    e.target.reset();
  };

  return (
    <div className="card">
      <h2>Patient / Volunteer Registration</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <select name="role" required defaultValue="">
            <option value="" disabled>Select Role</option>
          <option value="Patient">Patient</option>
          <option value="Volunteer">Volunteer</option>
        </select>
        <textarea name="message" placeholder="Describe your need or interest" />
        <button type="submit">Submit</button>
      </form>

      {summary && (
        <div className="summary">
          <h3>AI Auto-Summary</h3>
          <pre>{summary}</pre>
        </div>
      )}
    </div>
  );
}

export default Form;
