import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  getConvertedFileSize,
  getExtensionFromFilename,
  getFileExtension,
  isImage,
} from '@/utils/helper';
import dayjs from 'dayjs';
import { Calendar, Download, FileText, Trash, User } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { DocumentViewer } from 'react-documents';

/**
 * Reusable Document Viewer Modal Component
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Controls modal visibility
 * @param {Function} props.onClose - Callback when modal is closed
 * @param {Object} props.file - File object containing file details
 * @param {string} props.file.url - File URL to display
 * @param {string} props.file.name - File name
 * @param {string} props.file.size - File size (optional)
 * @param {string} props.file.uploadedBy - Uploader name (optional)
 * @param {string} props.file.uploadedAt - Upload date (optional)
 * @param {string} props.file.type - File type/extension (optional)
 * @param {string} props.title - Modal title (optional)
 * @param {boolean} props.showDownload - Show download button (default: true)
 * @param {boolean} props.showFileInfo - Show file information section (default: true)
 * @param {Function} props.onDownload - Custom download handler (optional)
 * @param {string} props.maxWidth - Max width of modal (default: 'max-w-6xl')
 */
const DocumentViewerModal = ({
  isOpen,
  onClose,
  file,
  title = 'Document Viewer',
  showDownload = true,
  showFileInfo = true,
  onDownload,
  maxWidth = 'max-w-6xl',
  showDelete = true,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  if (!file) return null;

  // Extract file information using robust helper
  const fileInfo = getExtensionFromFilename(file.name || '');
  const extension = getFileExtension(file);
  const fileName = file.name || fileInfo.file_name || 'Unknown File';

  // Handle download
  const handleDownload = () => {
    if (onDownload) {
      onDownload(file);
    } else {
      // Default download behavior
      const link = document.createElement('a');
      link.href = file.url;
      link.download = fileName;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleDelete = () => {
    console.log('delete');
  };

  // Format file size using existing helper
  const formatFileSize = (size) => {
    if (!size) return '';
    return getConvertedFileSize(size);
  };

  // Render document content based on file type
  const renderDocumentContent = () => {
    if (isImage(extension)) {
      return (
        <div className="flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
          <Image
            src={file.url}
            alt={fileName}
            width={800}
            height={600}
            className="max-w-full max-h-[70vh] object-contain"
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setError('Failed to load image');
              setIsLoading(false);
            }}
          />
        </div>
      );
    }

    return (
      <div className="bg-white rounded-lg overflow-hidden border">
        <DocumentViewer
          style={{
            background: 'white',
            width: '100%',
            height: '75vh',
            minHeight: '500px',
          }}
          googleCheckContentLoaded={false}
          googleMaxChecks={1}
          googleCheckInterval={500}
          viewerUrl="https://docs.google.com/gview?url=%URL%&embedded=true"
          url={file.url}
          viewer="url"
          // onLoad={() => setIsLoading(false)}
          // onError={() => {
          //   setError('Failed to load document');
          //   setIsLoading(false);
          // }}
        />
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`${maxWidth} max-h-[95vh] p-0 overflow-hidden`}>
        {/* Header */}
        <DialogHeader className="px-6 py-4 border-b bg-white">
          <div className="flex items-center justify-start gap-4">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-gray-600" />
              <div>
                <DialogTitle className="text-lg font-semibold">
                  {title}
                </DialogTitle>
                {/* <p className="text-sm text-gray-600 truncate max-w-md">
                  {fileName}
                </p> */}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {extension && (
                <Badge variant="secondary" className="uppercase">
                  {extension}
                </Badge>
              )}
              {showDownload && (
                <Button
                  onClick={handleDownload}
                  size="sm"
                  variant="outline"
                  className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                </Button>
              )}
              {showDelete && (
                <Button
                  onClick={handleDelete}
                  size="sm"
                  variant="outline"
                  className="flex items-center gap-2 mr-4">
                  <Trash className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </DialogHeader>
        {/* Document Content */}
        {/* <div className="flex-1 relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
              <div className="flex flex-col items-center gap-3">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <p className="text-sm text-gray-600">Loading document...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-red-600 mb-2">{error}</p>
                <Button onClick={handleDownload} size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download File
                </Button>
              </div>
            </div>
          )}

          <div className="p-6">{renderDocumentContent()}</div>
        </div> */}
        {renderDocumentContent()}
        {/* File Information Footer */}
        {showFileInfo && (
          <>
            <div className="px-6 py-4 bg-gray-50">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">{fileName}</span>
                    {file.size && (
                      <span className="text-gray-500">
                        ({formatFileSize(file.size)})
                      </span>
                    )}
                  </div>

                  {file.uploadedBy && (
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-600">
                        by {file.uploadedBy}
                      </span>
                    </div>
                  )}

                  {file.uploadedAt && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-600">
                        {dayjs(file.uploadedAt).format(
                          'MMM DD, YYYY [at] h:mm A'
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DocumentViewerModal;
