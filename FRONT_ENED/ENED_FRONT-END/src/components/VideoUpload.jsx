import React, { useState } from 'react';
import axios from 'axios';

const VideoUpload = () => {
  const [video, setVideo] = useState(null);

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith('video/')) {
      setVideo(file);
      setMessage('');
    } else {
      setMessage('Please select a valid video file');
      setVideo(null);
    }
  };

  const handleUpload = async () => {
    if (!video) {
      setMessage('Please select a video first');
      return;
    }

    const chunkSize = 5 * 1024 * 1024;
    const totalChunks = Math.ceil(video.size / chunkSize);
    const newName = video.name.replaceAll(" ", "-")+"--"+Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000

    setUploading(true);
    setProgress(0);

    try {
      for (let i = 0; i < totalChunks; i++) {
        const start = i * chunkSize;
        const end = start + chunkSize;
        const chunk = video.slice(start, end);


        const formData = new FormData();
        formData.append("file", chunk);
        formData.append("fileName", newName);
        formData.append("chunkIndex", i);
        formData.append("totalChunks", totalChunks);
        console.log(newName)

        await axios.post(
          "http://localhost:8000/api/posts/postVideo",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            onUploadProgress: (p) => {
              const perc = Math.round(
                ((i + p.loaded / chunk.size) / totalChunks) * 100
              );
              setProgress(perc);
            }
          }
        );
      }

      const finalFormData = new FormData();

      finalFormData.append("fileName", newName)

      await axios.post("http://localhost:8000/api/posts/finishpostingvideo", {
        "fileName": newName,
        "chunksNumber": totalChunks
      })

      setMessage("Video uploaded successfully!");
      setVideo(null);
      setProgress(0);

    } catch (error) {
      console.error(error);
      setMessage("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>Upload Video</h2>

      <input
        type="file"
        accept="video/*"
        onChange={handleFileChange}
        disabled={uploading}
        style={{ marginBottom: "10px" }}
      />

      {video && (
        <div style={{ marginBottom: "10px" }}>
          <p>Selected: {video.name}</p>
          <video
            src={URL.createObjectURL(video)}
            controls
            width="100%"
            style={{ marginBottom: "10px" }}
          />
        </div>
      )}

      {uploading && (
        <div
          style={{
            width: "100%",
            backgroundColor: "#f0f0f0",
            borderRadius: "5px",
            marginBottom: "10px"
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              backgroundColor: "#4caf50",
              padding: "5px",
              borderRadius: "5px",
              textAlign: "center",
              color: "white"
            }}
          >
            {progress}%
          </div>
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={!video || uploading}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: !video || uploading ? "not-allowed" : "pointer"
        }}
      >
        {uploading ? "Uploading..." : "Upload Video"}
      </button>

      {message && (
        <p
          style={{
            marginTop: "10px",
            color: message.includes("success") ? "green" : "red"
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default VideoUpload;