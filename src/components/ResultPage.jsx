import { useEffect, useState } from 'react'
import { generateAnalysisData } from '../utils/analyzeGenerator'
import { generateAdvantageText, generateImprovementText, generateMakeupAdvice, generateDetailedAnalysis } from '../utils/textGenerator'
import './ResultPage.css'

// 卡片组件 - 用于三个分析模块
function AnalysisCard({ title, icon, scores, generateAdvantage, generateImprovement }) {
  return (
    <div className="analysis-card">
      {/* 标题区 */}
      <div className="card-header">
        <div className="card-icon">{icon}</div>
        <h3 className="card-title">{title}</h3>
      </div>
      
      {/* 评分项区块 */}
      <div className="score-items">
        {Object.entries(scores).map(([itemName, score]) => (
          <div key={itemName} className="score-item">
            <div className="item-name">{itemName}</div>
            <div className="item-score-container">
              <span className="item-score">{Math.min(score, 10)}</span>
              <div className="score-progress">
                <div 
                  className="progress-bar" 
                  style={{ width: `${(score / 10) * 100}%` }}
                ></div>
              </div>
            </div>
            
            {/* 优点和可优化 */}
            <div className="item-description">
              <div className="advantage">
                <span className="advantage-label">优点：</span>
                <span className="advantage-text">{generateAdvantage(itemName, score)}</span>
              </div>
              <div className="improvement">
                <span className="improvement-label">可优化：</span>
                <span className="improvement-text">{generateImprovement(itemName, score)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ResultPage({ uploadedImage, onReset }) {
  const [analysisData, setAnalysisData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    try {
      // 生成分析数据
      const data = generateAnalysisData()
      if (!data) {
        throw new Error('分析数据生成失败')
      }
      setAnalysisData(data)
    } catch (err) {
      console.error('生成分析数据时出错:', err)
      setError(err.message)
    }
  }, [])

  if (error) {
    return (
      <div className="loading-container">
        <div className="loading-text">分析过程中出现错误，请重试</div>
        <button className="retry-btn" onClick={onReset}>
          重新分析
        </button>
      </div>
    )
  }

  if (!analysisData) {
    return (
      <div className="loading-container">
        <div className="loading-text">正在分析中，请稍候...</div>
        <div className="loading-spinner"></div>
      </div>
    )
  }

  const { overallScore, facialFeatures, boneStructure, skin, beautyType } = analysisData
  const makeupAdvice = generateMakeupAdvice(analysisData)

  // 获取模块图标
  const getModuleIcon = (title) => {
    if (title === '五官分析') return '👁️'
    if (title === '骨相分析') return '🦴'
    if (title === '皮相分析') return '⭐'
    return ''
  }

  return (
    <main className="result-page">
      <div className="result-content">
        {/* 总体评分区域 */}
        <section className="overall-score-section">
          <h2 className="section-title">颜值分析报告</h2>
          <div className="score-display">
            <div className="score-number">{overallScore}</div>
            <div className="score-bar-container">
              <div className="score-bar">
                <div 
                  className="score-bar-fill" 
                  style={{ width: `${(overallScore / 10) * 100}%` }}
                ></div>
                <div 
                  className="score-marker" 
                  style={{ left: `${(overallScore / 10) * 100}%` }}
                >
                  <span className="marker-value">{overallScore}</span>
                </div>
              </div>
              <div className="score-scale">
                <span>0</span>
                <span>10</span>
              </div>
            </div>
          </div>
        </section>

        {/* 三大分析模块 - 网格布局 */}
        <section className="analysis-cards">
          <div className="cards-container">
            {/* 顶部左侧卡片 - 五官分析 */}
            <div className="card-wrapper">
              <AnalysisCard
                title="五官分析"
                icon={getModuleIcon('五官分析')}
                scores={facialFeatures.scores}
                generateAdvantage={generateAdvantageText}
                generateImprovement={generateImprovementText}
              />
            </div>
            
            {/* 顶部右侧卡片 - 骨相分析 */}
            <div className="card-wrapper">
              <AnalysisCard
                title="骨相分析"
                icon={getModuleIcon('骨相分析')}
                scores={boneStructure.scores}
                generateAdvantage={generateAdvantageText}
                generateImprovement={generateImprovementText}
              />
            </div>
          </div>
          
          {/* 底部居中卡片 - 皮相分析 */}
          <div className="card-wrapper wide-card">
            <AnalysisCard
              title="皮相分析"
              icon={getModuleIcon('皮相分析')}
              scores={skin.scores}
              generateAdvantage={generateAdvantageText}
              generateImprovement={generateImprovementText}
            />
          </div>
        </section>

        {/* 详细分析部分 */}
        <section className="detailed-analysis-section">
          <h2 className="section-title">详细分析</h2>

          {/* 五官详细分析 */}
          <div className="detailed-analysis-module">
            <h3 className="detailed-module-title">五官详细分析</h3>

            <DetailedAnalysisItem
              title="眼部详细分析"
              itemName="眼睛"
              score={facialFeatures.scores.眼睛}
            />

            <DetailedAnalysisItem
              title="鼻部详细分析"
              itemName="鼻子"
              score={facialFeatures.scores.鼻子}
            />

            <DetailedAnalysisItem
              title="唇部详细分析"
              itemName="嘴唇"
              score={facialFeatures.scores.嘴唇}
            />

            <DetailedAnalysisItem
              title="脸型详细分析"
              itemName="脸型"
              score={facialFeatures.scores.脸型}
            />
          </div>
        </section>

        {/* 专业化妆建议 */}
        <section className="makeup-advice-section">
          <h2 className="section-title">专业化妆建议 💄</h2>
          
          <div className="makeup-advice-content">
            <div className="makeup-advice-item">
              <h3 className="makeup-advice-title">眼妆重点 👀</h3>
              <p className="makeup-advice-text">{makeupAdvice.eyeMakeup}</p>
            </div>
            
            <div className="makeup-advice-item">
              <h3 className="makeup-advice-title">鼻部修容 👃</h3>
              <p className="makeup-advice-text">{makeupAdvice.noseContour}</p>
            </div>
            
            <div className="makeup-advice-item">
              <h3 className="makeup-advice-title">面部修容 👧</h3>
              <p className="makeup-advice-text">{makeupAdvice.faceContour}</p>
            </div>
            
            <div className="makeup-advice-item">
              <h3 className="makeup-advice-title">唇妆技巧 👄</h3>
              <p className="makeup-advice-text">{makeupAdvice.lipMakeup}</p>
            </div>
            
            <div className="makeup-advice-item">
              <h3 className="makeup-advice-title">底妆技巧 ✏️</h3>
              <p className="makeup-advice-text">{makeupAdvice.baseMakeup}</p>
            </div>
            
            <div className="makeup-advice-item">
              <h3 className="makeup-advice-title">提亮技巧 ✨</h3>
              <p className="makeup-advice-text">{makeupAdvice.highlight}</p>
            </div>
          </div>
          
          <div className="makeup-advice-footer">
            <p className="makeup-advice-note">
              <strong>记住</strong>，化妆的目的是增强您的优点，而不是完全改变您的面貌，找到最适合自己的妆容风格最重要！
            </p>
          </div>
        </section>

        {/* 颜值类型 */}
        <section className="beauty-type-section">
          <h2 className="section-title">您的颜值类型</h2>
          <div className="beauty-type-content">
            <div className="beauty-type-badge">{beautyType.type}</div>
            <p className="beauty-type-description">{beautyType.description}</p>
            <div className="beauty-type-tags">
              {beautyType.tags.map((tag, index) => (
                <span key={index} className="beauty-tag">{tag}</span>
              ))}
            </div>
          </div>
        </section>

        {/* 底部操作按钮 */}
        <section className="action-buttons">
          <button className="action-btn reset-btn" onClick={onReset}>
            重新分析
          </button>
        </section>
      </div>
    </main>
  )
}

// 详细分析项子组件
function DetailedAnalysisItem({ title, itemName, score, moduleScores = {} }) {
  const details = generateDetailedAnalysis(itemName, score, moduleScores)

  // 获取各部位图标
  const getItemIcon = (itemName) => {
    const iconMap = {
      '眼睛': '👀',
      '鼻子': '👃',
      '嘴唇': '👄',
      '脸型': '👤'
    }
    return iconMap[itemName] || ''
  }

  return (
    <div className="detailed-analysis-item">
      <h4 className="detailed-item-title">
        <span className="item-icon">{getItemIcon(itemName)}</span>
        <span>{title}</span>
      </h4>
      <div className="detailed-content">
        {details.map((line, index) => (
          <p key={index} className="detailed-line">{line}</p>
        ))}
      </div>
    </div>
  )
}

export default ResultPage