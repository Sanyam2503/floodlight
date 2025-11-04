
import React from 'react';
import { GroundingSource } from '../types';

interface SourceLinkProps {
  source: GroundingSource;
}

const SourceLink: React.FC<SourceLinkProps> = ({ source }) => {
  const linkData = source.web || source.maps;
  if (!linkData || !linkData.uri) return null;

  return (
    <a
      href={linkData.uri}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-gray-700 hover:bg-gray-600 p-3 rounded-lg transition-colors duration-200"
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-blue-300 truncate">{linkData.title || 'Untitled Source'}</p>
          <p className="text-xs text-gray-400 truncate">{linkData.uri}</p>
        </div>
      </div>
    </a>
  );
};

export default SourceLink;
