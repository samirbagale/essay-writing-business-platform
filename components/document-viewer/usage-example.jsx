import { Button } from '@/components/ui/button';
import { getIconByFileType } from '@/utils/helper';
import { FileText } from 'lucide-react';
import { useState } from 'react';
import DocumentViewerModal from './index';

/**
 * Example: How to use DocumentViewerModal in assignment tables
 * This shows integration for both task files and final files
 */

// Example file objects structure
const sampleFiles = [
  {
    id: 1,
    name: 'assignment-requirements.pdf',
    url: 'https://example.com/files/assignment-requirements.pdf',
    size: '2048000', // 2MB in bytes
    type: 'pdf',
    uploadedBy: 'John Smith',
    uploadedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 2,
    name: 'research-paper.docx',
    url: 'https://example.com/files/research-paper.docx',
    size: '1536000', // 1.5MB in bytes
    type: 'docx',
    uploadedBy: 'Jane Doe',
    uploadedAt: '2024-01-16T14:20:00Z',
  },
];

// Example component showing how to render task files with viewer
const TaskFilesCell = ({ files }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [showViewer, setShowViewer] = useState(false);

  const handleFileClick = (file) => {
    setSelectedFile(file);
    setShowViewer(true);
  };

  const handleCloseViewer = () => {
    setShowViewer(false);
    setSelectedFile(null);
  };

  if (!files || files.length === 0) {
    return <div className="text-gray-400 text-sm">No files</div>;
  }

  return (
    <>
      <div className="flex items-center gap-1 flex-wrap">
        {files.map((file, index) => (
          <div
            key={index}
            className="cursor-pointer hover:opacity-80 transition-opacity w-6 h-6 flex items-center justify-center"
            title={`${file.name} (${file.size}) - Click to view`}
            onClick={() => handleFileClick(file)}>
            {getIconByFileType(file)}
          </div>
        ))}
      </div>

      {/* Document Viewer Modal */}
      <DocumentViewerModal
        isOpen={showViewer}
        onClose={handleCloseViewer}
        file={selectedFile}
        title="Task File Viewer"
        showDownload={true}
        showFileInfo={true}
      />
    </>
  );
};

// Example component showing how to render final files with viewer
const FinalFilesCell = ({ files }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [showViewer, setShowViewer] = useState(false);

  const handleFileClick = (file) => {
    setSelectedFile(file);
    setShowViewer(true);
  };

  const handleCloseViewer = () => {
    setShowViewer(false);
    setSelectedFile(null);
  };

  if (!files || files.length === 0) {
    return <div className="text-gray-400 text-sm">Not submitted</div>;
  }

  return (
    <>
      <div className="flex items-center gap-1 flex-wrap">
        {files.map((file, index) => (
          <div
            key={index}
            className="cursor-pointer hover:opacity-80 transition-opacity w-6 h-6 flex items-center justify-center text-green-600"
            title={`${file.name} (${file.size}) - Click to view`}
            onClick={() => handleFileClick(file)}>
            {getIconByFileType(file)}
          </div>
        ))}
      </div>

      {/* Document Viewer Modal */}
      <DocumentViewerModal
        isOpen={showViewer}
        onClose={handleCloseViewer}
        file={selectedFile}
        title="Final File Viewer"
        showDownload={true}
        showFileInfo={true}
      />
    </>
  );
};

// Example of a simple button-based file viewer
const SimpleFileViewer = ({ file, buttonText = 'View Document' }) => {
  const [showViewer, setShowViewer] = useState(false);

  return (
    <>
      <Button
        onClick={() => setShowViewer(true)}
        variant="outline"
        size="sm"
        className="flex items-center gap-2">
        <FileText className="h-4 w-4" />
        {buttonText}
      </Button>

      <DocumentViewerModal
        isOpen={showViewer}
        onClose={() => setShowViewer(false)}
        file={file}
        title="Document Preview"
        showDownload={true}
        showFileInfo={true}
      />
    </>
  );
};

// Example of customizing the viewer with custom download handler
const CustomizedViewer = ({ file }) => {
  const [showViewer, setShowViewer] = useState(false);

  const handleCustomDownload = (file) => {
    // Custom download logic - e.g., track downloads, show confirmation, etc.
    console.log('Custom download triggered for:', file.name);

    // Could integrate with analytics
    // analytics.track('file_downloaded', { file_name: file.name });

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
    <>
      <Button onClick={() => setShowViewer(true)} variant="outline" size="sm">
        <FileText className="h-4 w-4 mr-2" />
        View with Custom Handler
      </Button>

      <DocumentViewerModal
        isOpen={showViewer}
        onClose={() => setShowViewer(false)}
        file={file}
        title="Custom Document Viewer"
        showDownload={true}
        showFileInfo={true}
        onDownload={handleCustomDownload}
        maxWidth="max-w-4xl" // Custom modal width
      />
    </>
  );
};

// Demo component showing all examples
const DocumentViewerExamples = () => {
  return (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Document Viewer Examples</h2>

        <div className="space-y-6">
          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">1. Task Files in Table Cell</h3>
            <TaskFilesCell files={sampleFiles} />
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">2. Final Files in Table Cell</h3>
            <FinalFilesCell files={sampleFiles} />
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">3. Simple Button Viewer</h3>
            <SimpleFileViewer
              file={sampleFiles[0]}
              buttonText="View Assignment Requirements"
            />
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">
              4. Customized Viewer with Custom Download
            </h3>
            <CustomizedViewer file={sampleFiles[1]} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentViewerExamples;
export { CustomizedViewer, FinalFilesCell, SimpleFileViewer, TaskFilesCell };
