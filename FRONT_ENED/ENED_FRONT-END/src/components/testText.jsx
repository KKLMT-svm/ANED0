import { Editor } from '@tinymce/tinymce-react';
import { useRef, useState, useEffect } from 'react';

const RichTextEditor = ({ initialValue, onContentChange, onImageUpload }) => {
  const editorRef = useRef(null);
  const [internalContent, setInternalContent] = useState(initialValue || '');
  const isInternalChange = useRef(false);

  // Atualizar apenas quando o valor externo mudar significativamente
  useEffect(() => {
    if (!isInternalChange.current && editorRef.current) {
      const currentContent = editorRef.current.getContent();
      if (currentContent !== initialValue && initialValue !== undefined) {
        editorRef.current.setContent(initialValue || '');
        setInternalContent(initialValue || '');
      }
    }
    isInternalChange.current = false;
  }, [initialValue]);

  const handleEditorChange = (content, editor) => {
    isInternalChange.current = true;
    setInternalContent(content);
    if (onContentChange) {
      onContentChange(content);
    }
  };

  const handleImageUpload = (blobInfo, progress) => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('file', blobInfo.blob(), blobInfo.filename());

      fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
        .then(response => response.json())
        .then(result => {
          resolve(result.location);
        })
        .catch(error => {
          reject('Image upload failed: ' + error.message);
        });
    });
  };

  return (
    <Editor
      apiKey="o9c67f0xjsqagfi7if2l4a8th30baf4a5nz7pv5pxi4hoeii"
      onInit={(evt, editor) => {
        editorRef.current = editor;
        
        // Forçar direção LTR
        const body = editor.getBody();
        body.style.direction = 'ltr';
        body.style.textAlign = 'left';
        body.setAttribute('dir', 'ltr');
      }}
      value={internalContent}
      init={{
        height: 500,
        menubar: true,
        directionality: 'ltr',
        plugins: [
          'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
          'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
          'insertdatetime', 'media', 'table', 'help', 'wordcount'
        ],
        toolbar: 'undo redo | blocks | ' +
          'bold italic backcolor | alignleft aligncenter ' +
          'alignright alignjustify | bullist numlist outdent indent | ' +
          'removeformat | image media link | help',
        content_style: `
          body {
            direction: ltr;
            text-align: left;
            font-family: Helvetica, Arial, sans-serif;
            font-size: 14px;
          }
        `,
        images_upload_handler: handleImageUpload,
        automatic_uploads: true,
      }}
      onEditorChange={handleEditorChange}
    />
  );
};

export default RichTextEditor;