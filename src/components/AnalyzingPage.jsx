import './AnalyzingPage.css'

function AnalyzingPage() {
  return (
    <main className="main-content">
      <div className="content-card analyzing-card">
        <div className="analyzing-content">
          <div className="analyzing-icon">
            <div className="ai-icon">
              <div className="spinner-ring">
                <div className="spinner-ring-inner"></div>
              </div>
            </div>
          </div>
          <h2 className="analyzing-title">AI正在分析</h2>
          <p className="analyzing-subtitle">正在为您生成专业的颜值分析报告，请稍候...</p>
          <div className="loading-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </div>
    </main>
  )
}

export default AnalyzingPage