// SimpleForm.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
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

  // Handle text input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setMessage('Please select a valid image file (JPEG, PNG, GIF, WEBP)');
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setMessage('File size must be less than 5MB');
        return;
      }

      // Update form data with file
      setFormData(prev => ({
        ...prev,
        profilePic: file
      }));

      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
      
      // Clear any previous error messages
      setMessage('');
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Create FormData object for file upload
      const data = new FormData();
      data.append('username', formData.username);
      data.append('email', formData.email);
      data.append('password', formData.password);
      
      // Append file if selected
      if (formData.profilePic) {
        data.append('profilePic', formData.profilePic);
      }

      // Make POST request with FormData
      /*const response = await axios.post(
        'http://localhost:8000/api/user/createNewUser', // Your actual server endpoint
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data' // Important for file upload
          }
        }
      );*/





      const response = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });





      console.log('Response:', response.data);
      setMessage('Form submitted successfully!');
      
      // Clear form
      setFormData({
        username: '',
        email: '',
        password: '',
        profilePic: null
      });
      setPreviewUrl(null);

    } catch (error) {
      console.error('Error:', error);
      setMessage(error.response?.data?.message || 'Error submitting form');
    } finally {
      setLoading(false);
    }
  };

  // Remove selected file
  const handleRemoveFile = () => {
    setFormData(prev => ({
      ...prev,
      profilePic: null
    }));
    setPreviewUrl(null);
    // Reset file input
    document.getElementById('profilePic').value = '';
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Simple Axios Form with File Upload</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Username Field */}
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

        {/* Email Field */}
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

        {/* Age Field */}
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

        {/* File Upload Field */}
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

        {/* Image Preview */}
        {previewUrl && (
          <div style={{ 
            marginBottom: '15px', 
            textAlign: 'center',
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}>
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

        {/* Submit Button */}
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

      {/* Message Display */}
      {message && (
        <div style={{ 
          marginTop: '20px', 
          padding: '10px', 
          backgroundColor: message.includes('success') ? '#d4edda' : '#f8d7da',
          color: message.includes('success') ? '#155724' : '#721c24',
          borderRadius: '4px',
          border: `1px solid ${message.includes('success') ? '#c3e6cb' : '#f5c6cb'}`
        }}>
          {message}
        </div>
      )}
    </div>
  );
};

export default SimpleForm;