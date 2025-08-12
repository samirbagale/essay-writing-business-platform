# DocumentViewerModal Component

A reusable, feature-rich document viewer modal component built with shadcn Dialog and react-documents. This component allows you to display various document types (PDF, DOCX, images, etc.) in a modal overlay with preview, download, and file information features.

## Features

- 📄 **Multi-format Support**: Displays PDFs, Word documents, PowerPoint, images, and more
- 🖼️ **Image Optimization**: Uses Next.js Image component for optimized image display
- 📱 **Responsive Design**: Adapts to different screen sizes with proper modal sizing
- 💾 **Download Integration**: Built-in download functionality with custom handler support
- 📊 **File Information**: Shows file details, upload information, and metadata
- 🎨 **Customizable**: Flexible styling and behavior customization
- ♿ **Accessible**: Built with accessibility best practices using Radix UI

## Installation

The component uses the following dependencies that should already be installed in your project:

```bash
# Core dependencies (already installed)
npm install react-documents dayjs lucide-react

# shadcn components (should already be available)
npx shadcn-ui@latest add dialog button badge separator
```

## Basic Usage

```jsx
import { useState } from 'react';
import DocumentViewerModal from '@/components/document-viewer';

function MyComponent() {
  const [showViewer, setShowViewer] = useState(false);

  const file = {
    url: 'https://example.com/document.pdf',
    name: 'important-document.pdf',
    size: '2048000', // File size in bytes
    type: 'pdf',
    uploadedBy: 'John Doe',
    uploadedAt: '2024-01-15T10:30:00Z',
  };

  return (
    <>
      <button onClick={() => setShowViewer(true)}>View Document</button>

      <DocumentViewerModal
        isOpen={showViewer}
        onClose={() => setShowViewer(false)}
        file={file}
        title="Document Preview"
      />
    </>
  );
}
```

## Props API

| Prop           | Type       | Default             | Description                                     |
| -------------- | ---------- | ------------------- | ----------------------------------------------- |
| `isOpen`       | `boolean`  | -                   | **Required.** Controls modal visibility         |
| `onClose`      | `function` | -                   | **Required.** Callback when modal is closed     |
| `file`         | `object`   | -                   | **Required.** File object with document details |
| `title`        | `string`   | `"Document Viewer"` | Modal title displayed in header                 |
| `showDownload` | `boolean`  | `true`              | Show/hide download button                       |
| `showFileInfo` | `boolean`  | `true`              | Show/hide file information footer               |
| `onDownload`   | `function` | `undefined`         | Custom download handler function                |
| `maxWidth`     | `string`   | `"max-w-6xl"`       | Maximum width CSS class for modal               |

### File Object Structure

```javascript
{
  url: string,           // Required: URL to the document
  name: string,          // Required: File name
  size: string|number,   // Optional: File size in bytes
  type: string,          // Optional: File extension/type
  uploadedBy: string,    // Optional: Uploader name
  uploadedAt: string,    // Optional: Upload timestamp (ISO format)
}
```

## Usage Examples

### 1. Assignment Table Integration

Replace existing file display logic in assignment tables:

```jsx
import DocumentViewerModal from '@/components/document-viewer';
import { getIconByFileType } from '@/utils/helper';

const TaskFilesCell = ({ files }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [showViewer, setShowViewer] = useState(false);

  const handleFileClick = (file) => {
    setSelectedFile(file);
    setShowViewer(true);
  };

  return (
    <>
      <div className="flex items-center gap-1 flex-wrap">
        {files.map((file, index) => (
          <div
            key={index}
            className="cursor-pointer hover:opacity-80 transition-opacity w-6 h-6"
            title={`${file.name} - Click to view`}
            onClick={() => handleFileClick(file)}>
            {getIconByFileType(file)}
          </div>
        ))}
      </div>

      <DocumentViewerModal
        isOpen={showViewer}
        onClose={() => {
          setShowViewer(false);
          setSelectedFile(null);
        }}
        file={selectedFile}
        title="Task File Viewer"
      />
    </>
  );
};
```

### 2. Custom Download Handler

```jsx
const CustomViewer = ({ file }) => {
  const [showViewer, setShowViewer] = useState(false);

  const handleDownload = (file) => {
    // Custom analytics tracking
    analytics.track('document_downloaded', {
      file_name: file.name,
      file_type: file.type,
      user_id: currentUser.id,
    });

    // Show download confirmation
    toast({
      title: 'Download Started',
      description: `Downloading ${file.name}...`,
    });

    // Default download behavior
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DocumentViewerModal
      isOpen={showViewer}
      onClose={() => setShowViewer(false)}
      file={file}
      onDownload={handleDownload}
      title="Document Preview"
    />
  );
};
```

### 3. Minimal Configuration

```jsx
// Minimal setup - just preview without download/file info
<DocumentViewerModal
  isOpen={isOpen}
  onClose={onClose}
  file={file}
  showDownload={false}
  showFileInfo={false}
  maxWidth="max-w-4xl"
/>
```

## Supported File Types

### Images

- JPG, JPEG, PNG, GIF (displayed using Next.js Image component)
- Optimized loading and error handling

### Documents

- PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX
- Rendered using Google Docs Viewer via react-documents
- Fallback download option if preview fails

## File Icon Fix

**Important**: This component includes a fix for the `getIconByFileType` function usage throughout the project. The function now properly handles:

- MIME types (e.g., `'application/pdf'` → `'pdf'`)
- Simple extensions (e.g., `'pdf'`, `'docx'`)
- File objects with different property structures
- Automatic fallback extraction from filenames

**Usage**: Always pass the entire file object to `getIconByFileType(file)` instead of `getIconByFileType(file.type)` or `getIconByFileType(file.mimeType)`.

```jsx
// ✅ Correct - passes entire file object
{
  getIconByFileType(file);
}

// ❌ Incorrect - may show default PCV icon
{
  getIconByFileType(file.type);
}
{
  getIconByFileType(file.mimeType);
}
```

## Styling and Customization

The component uses Tailwind CSS classes and can be customized:

```jsx
// Custom modal size
<DocumentViewerModal maxWidth="max-w-4xl" />

// The component respects your theme configuration
// Colors, fonts, and spacing automatically match your design system
```

## Error Handling

The component includes robust error handling:

- **Loading States**: Shows spinner while document loads
- **Error States**: Displays error message with fallback download option
- **Network Issues**: Graceful degradation when document can't be previewed
- **Invalid Files**: Fallback to download-only mode

## Accessibility Features

- ✅ Keyboard navigation support
- ✅ Screen reader compatible
- ✅ Focus management
- ✅ ARIA labels and descriptions
- ✅ Escape key to close modal

## Integration with Existing Code

To integrate with your existing assignment tables, simply replace the current file rendering logic:

**Before:**

```jsx
// Old approach
const renderTaskFiles = (files) => {
  return (
    <div className="flex items-center gap-1">
      {files.map((file, index) => (
        <div key={index} onClick={() => downloadFile(file)}>
          {getIconByFileType(file.type)}
        </div>
      ))}
    </div>
  );
};
```

**After:**

```jsx
// New approach with viewer
import { TaskFilesCell } from '@/components/document-viewer/usage-example';

const renderTaskFiles = (files) => {
  return <TaskFilesCell files={files} />;
};
```

## Performance Considerations

- Documents are loaded on-demand when modal opens
- Images are optimized through Next.js Image component
- Google Docs Viewer provides efficient document rendering
- Modal content is not rendered until opened (conditional rendering)

## Browser Support

- ✅ Chrome, Firefox, Safari, Edge (latest versions)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ⚠️ Internet Explorer not supported (uses modern React features)

## Troubleshooting

### Document Won't Load

- Ensure the file URL is publicly accessible
- Check CORS settings if loading from external domains
- Verify the file format is supported by Google Docs Viewer

### Styling Issues

- Make sure Tailwind CSS is properly configured
- Verify shadcn components are installed correctly
- Check for CSS conflicts with existing styles

### Download Not Working

- Ensure file URLs allow direct access
- Check browser security settings
- Verify custom download handler implementation
