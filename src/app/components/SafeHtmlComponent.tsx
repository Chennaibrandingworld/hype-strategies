import React from "react";
import DOMPurify from "dompurify";
 
interface SafeHtmlComponentProps {
  htmlContent: string;
  className?: string;
}
 
const SafeHtmlComponent: React.FC<SafeHtmlComponentProps> = ({
  htmlContent,
  className,
}) => {
  const sanitizedHtml = DOMPurify.sanitize(htmlContent);
 
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
};
 
export default SafeHtmlComponent;