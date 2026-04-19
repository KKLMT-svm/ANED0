import React, { useState } from 'react';
import RichTextEditor from './testText';
import axios from 'axios';

const TestText2 = () => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      /*const response = await fetch('/api/save-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      });*/
      console.log("0")

      //const data = new FormData();
      //data.append("content", content)

      const response = await axios.post("http://localhost:8000/api/user/login", {content: content});

      console.log('Response:', response.data);
    } catch (error) {
      console.error('Error saving content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoad = async () => {
    try {
      const response = await fetch('/api/get-content');
      const data = await response.json();
      setContent(data.content);
    } catch (error) {
      console.error('Error loading content:', error);
    }
  };

  return (
    <div className="App">
      <h1>Rich Text Editor with TinyMCE</h1>
      
      <button onClick={handleLoad} disabled={loading}>
        Load Content
      </button>
      <button onClick={handleSave} disabled={loading}>
        {loading ? 'Saving...' : 'Save Content'}
      </button>
      
      <RichTextEditor 
        initialValue={content}
        onContentChange={setContent}
      />
    </div>
  );
};

export default TestText2;