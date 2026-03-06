import React, { useEffect, useRef, useState } from 'react';
import "../styles/Feedback.css";

const Feedback = () => {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="feedback-container">
            <h2>Feedback Form</h2>
            {!submitted ? (
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        ref={inputRef}
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <textarea
                        placeholder="Enter your feedback"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows="5"
                        required
                    />
                    <button type="submit">Submit</button>
                </form>
            ) : (
                <h3>Thank you <span className="name-highlight">{name}</span> for your feedback!</h3>
            )}
        </div>
    );
};

export default Feedback;