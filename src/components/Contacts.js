import React, { useState } from 'react';

function Contact() {
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowAlert(true);
    e.target.reset();
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <section id="contact" className="py-5 animate__animated animate__fadeIn">
      <div className="container">
        <h2 className="mb-4">Contact</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="3" required></textarea>
          </div>
          <button type="submit" className="btn btn-success">Send</button>
        </form>
        {showAlert && (
          <div className="alert alert-success mt-3 animate__animated animate__fadeInDown">
            Thank you for contacting me!
          </div>
        )}
      </div>
    </section>
  );
}

export default Contact;