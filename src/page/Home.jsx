import React, { useState } from "react";
import axios from "axios";
import "./Home.css";

function Home() {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [response, setResponse] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text || !image) {
      alert("Please provide both text and image.");
      return;
    }

    const formData = new FormData();
    formData.append("text", text);
    formData.append("file", image);

    try {
      const res = await axios.post("http://localhost:8080/api/v1/testing", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const content = res.data?.choices?.[0]?.message?.content || "No response content.";
      setResponse(content);
    } catch (error) {
      console.error("Error calling AI API:", error);
      setResponse("Error: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="container">
      <h2>Ask the AI (Image + Text)</h2>
      <form onSubmit={handleSubmit}>
        <div className="textarea-wrapper">
          <textarea
            placeholder="Enter your question..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
          {imagePreview && (
            <img src={imagePreview} alt="Preview" className="image-preview" />
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          required
        />
        <button type="submit">Send</button>
      </form>

      {response && (
        <div className="response">
          <h3>AI Response:</h3>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}

export default Home;
