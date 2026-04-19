// SimpleForm.jsx
import React, { useState } from 'react';
import { useAuth } from "../context/AuthContext.jsx";

const SimpleForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    profilePic: null
  });

  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { register, error } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const validTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp'
    ];

    if (!validTypes.includes(file.type)) {
      setMessage('Please select a valid image file (JPEG, PNG, GIF, WEBP)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('File size must be less than 5MB');
      return;
    }

    setFormData(prev => ({
      ...prev,
      profilePic: file
    }));

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result);
    };

    reader.readAsDataURL(file);
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const data = new FormData();

      data.append('username', formData.username);
      data.append('email', formData.email);
      data.append('password', formData.password);

      if (formData.profilePic) {
        data.append('profilePic', formData.profilePic);
      }

      const response = await register(data);

      if (response.success) {
        console.log("Response:", response.data);

        setMessage("Form submitted successfully!");

        setFormData({
          username: '',
          email: '',
          password: '',
          profilePic: null
        });

        setPreviewUrl(null);
      } else {
        setMessage(response.error || "Registration failed");
      }

    } catch (error) {
      console.error("Error:", error);
      setMessage(error.response?.data?.message || "Error submitting form");
    }

    setLoading(false);
  };

  const handleRemoveFile = () => {
    setFormData(prev => ({
      ...prev,
      profilePic: null
    }));

    setPreviewUrl(null);
    document.getElementById('profilePic').value = '';
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Simple Axios Form with File Upload</h2>

      <form onSubmit={handleSubmit}>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Username:
          </label>

          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Email:
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Senha:
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            Profile Picture:
          </label>

          <input
            id="profilePic"
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            onChange={handleFileChange}
            style={{ width: '100%', padding: '8px' }}
          />

          <small style={{ color: '#666', display: 'block', marginTop: '5px' }}>
            Max size: 5MB. Allowed: JPEG, PNG, GIF, WEBP
          </small>
        </div>

        {previewUrl && (
          <div
            style={{
              marginBottom: '15px',
              textAlign: 'center',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            <img
              src={previewUrl}
              alt="Preview"
              style={{
                maxWidth: '150px',
                maxHeight: '150px',
                borderRadius: '50%',
                objectFit: 'cover',
                marginBottom: '10px'
              }}
            />

            <button
              type="button"
              onClick={handleRemoveFile}
              style={{
                display: 'block',
                margin: '0 auto',
                padding: '5px 10px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Remove Image
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '10px 20px',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            width: '100%'
          }}
        >
          {loading ? 'Submitting...' : 'Submit'}
        </button>

      </form>

      {message && (
        <div
          style={{
            marginTop: '20px',
            padding: '10px',
            backgroundColor: message.includes('success') ? '#d4edda' : '#f8d7da',
            color: message.includes('success') ? '#155724' : '#721c24',
            borderRadius: '4px',
            border: `1px solid ${message.includes('success') ? '#c3e6cb' : '#f5c6cb'}`
          }}
        >
          {message}
        </div>
      )}

    </div>
  );
};

export default SimpleForm;
