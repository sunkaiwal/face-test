import './PreviewArea.css'

function PreviewArea({ uploadedImage, onAnalyze, setError, setPageState }) {
  const handleAnalyze = () => {
    if (onAnalyze) {
      onAnalyze({ analyze: true })
    }
  }
  
  const handleReupload = () => {
    if (onAnalyze) {
      onAnalyze({ reupload: true })
    }
    if (setError) {
      setError('')
    }
    if (setPageState) {
      setPageState('home')
    }
  }

  return (
    <main className="main-content">
      <div className="content-card">
        <div className="welcome-section">
          <h2 className="welcome-title">欢迎使用高级颜值测试系统</h2>
          <p className="welcome-description">
            上传您的照片，我们将为您提供全面的面部分析，包括五官评分、骨相分析、皮相评价以及个性化的化妆建议。
          </p>
        </div>

        <div className="preview-section">
          <div className="preview-image-container">
            <img 
              src={uploadedImage?.preview} 
              alt="上传的照片" 
              className="preview-image"
            />
          </div>
          
          <div className="action-buttons">
            <button className="analyze-button" onClick={handleAnalyze}>
              开始专业颜值分析
            </button>
            <button className="reupload-button" onClick={handleReupload}>
              重新上传
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default PreviewArea