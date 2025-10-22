import { useMemo } from 'react';
import './ListView.css';

interface ListViewProps {
  htmlContent: string;
  topicName: string;
}

export default function ListView({ htmlContent, topicName }: ListViewProps) {
  // Process HTML content to ensure proper styling
  const processedContent = useMemo(() => {
    // The HTML already contains the necessary class names and structure
    // We just need to render it safely
    return htmlContent;
  }, [htmlContent]);

  return (
    <div className="list-view-container">
      <h2 className="list-view-title">{topicName}</h2>
      <div
        className="list-view-content"
        dangerouslySetInnerHTML={{ __html: processedContent }}
      />
    </div>
  );
}

