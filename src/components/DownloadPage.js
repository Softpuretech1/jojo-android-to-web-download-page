import React from 'react';
import jojoLogo from '../assets/jojo-logo.svg';
import './DownloadPage.css';

const DownloadPage = () => {
  const handleDownload = () => {
    // APK download link
    const apkUrl = 'https://pub-af8cdcfda42f4f2b87962a0de7934fc4.r2.dev/user-app.apk';
    
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = apkUrl;
    link.setAttribute('download', 'jojo-app.apk');
    
    // Append to the document
    document.body.appendChild(link);
    
    // Trigger the download
    link.click();
    
    // Clean up
    document.body.removeChild(link);
  };

  return (
    <div className="download-container">
      <div className="download-card">
        <div className="logo-container">
          <img src={jojoLogo} alt="JoJo App Logo" className="app-logo" />
        </div>
        
        <div className="content">
          <h1>JoJo App</h1>
          <p>अपने मोबाइल पर JoJo ऐप डाउनलोड करें और अभी इस्तेमाल करना शुरू करें!</p>
          
          <button className="download-button" onClick={handleDownload}>
            <span className="download-icon">⬇️</span>
            ऐप डाउनलोड करें
          </button>
          
          <div className="instructions">
            <h3>डाउनलोड निर्देश:</h3>
            <ol>
              <li>ऊपर दिए गए बटन पर क्लिक करें</li>
              <li>अपने फोन पर APK फाइल को सेव करें</li>
              <li>APK फाइल पर क्लिक करके इंस्टॉल करें</li>
              <li>अनजान स्रोत से इंस्टॉल करने की अनुमति दें</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadPage;