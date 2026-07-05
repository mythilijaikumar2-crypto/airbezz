/**
 * Graceful utility to copy text to clipboard.
 * Falls back to legacy text area selection if navigator.clipboard is blocked or unavailable.
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.warn('Navigator clipboard write failed, trying fallback:', err);
    }
  }

  // Fallback DOM copy method
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    
    // Prevent scrolling or showing up in viewport
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    console.error('Fallback clipboard copy failed:', err);
    return false;
  }
};
export default copyToClipboard;
