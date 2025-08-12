import { ErrorMessage } from '@hookform/error-message';
import { useEffect, useState } from 'react';
import IconUpload from '../../icons/icon-upload';
import logo from '../../icons/logo.svg';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

const UploadButton = ({ errors, label, register, initialData, setFile }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Create preview URL when a file is selected
  useEffect(() => {
    if (
      selectedFiles.length > 0 &&
      selectedFiles[0].type.startsWith('image/')
    ) {
      const url = URL.createObjectURL(selectedFiles[0]);
      setPreviewUrl(url);

      // Clean up function
      return () => URL.revokeObjectURL(url);
    }
  }, [selectedFiles]);

  return (
    <>
      <div>
        {label === 'Upload' ? <div className="mb-2">Logo</div> : ''}
        <div className="flex gap-2 items-center">
          <Label
            htmlFor="upload-button"
            className="flex gap-4 rounded-lg text-gray-600 cursor-pointer font-semibold text-sm items-center">
            <Input
              {...register('image')}
              className="hidden"
              type="file"
              id="upload-button"
              onChange={(e) => {
                if (e.target.files) {
                  const files = Array.from(e.target.files);

                  setFile(files[0]); // Set the first file to the state
                  // Limit to maximum 10 files
                  if (files.length > 10) {
                    toast({
                      title: 'Too many files',
                      description: 'Maximum 10 files can be uploaded at once.',
                    });
                    // Clear the input to allow re-selecting files
                    e.target.value = '';
                    return;
                  }
                  setSelectedFiles(files);
                }
              }}
            />

            {/* Show preview if available, otherwise show BotIcon */}
            {previewUrl ? (
              <div className="rounded-full overflow-hidden w-[60px] h-[60px]">
                <img
                  src={previewUrl}
                  alt="Selected logo"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : initialData?.icon ? (
              <div className="rounded-full overflow-hidden">
                <img
                  src={
                    initialData?.icon ??
                    `https://ucarecdn.com/${initialData?.icon}/`
                  }
                  alt="bot"
                  className="w-[48px] h-[48px] object-cover"
                />
              </div>
            ) : label !== 'Upload' ? (
              <div className="rounded-full cursor-pointer shadow-md w-[60px] h-[60px] flex items-center justify-center bg-primary">
                {<IconUpload />}
              </div>
            ) : (
              <img src={logo.src} className="object-cover" />
            )}
            <span className="border rounded-sm p-2 font-semibold text-gray-500">
              {label}
            </span>
          </Label>
        </div>
      </div>

      <ErrorMessage
        errors={errors}
        name="image"
        render={({ message }) => (
          <p className="text-red-400 mt-2">
            {message === 'Required' ? '' : message}
          </p>
        )}
      />
    </>
  );
};

export default UploadButton;
