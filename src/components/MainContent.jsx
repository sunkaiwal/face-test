import { useState } from 'react'
import UploadArea from './UploadArea'
import PreviewArea from './PreviewArea'
import ResultPage from './ResultPage'
import AnalyzingPage from './AnalyzingPage'
import './MainContent.css'

function MainContent({ pageState, uploadedImage, onImageUpload, onReset, error, setError, setPageState }) {
  const [localError, setLocalError] = useState('')

  const handleFileSelect = (file) => {
    setLocalError('')
    
    // 验证文件类型
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png']
    if (!validTypes.includes(file.type)) {
      setLocalError('只支持JPG、PNG格式的图片')
      return
    }
    
    // 验证文件大小（5MB = 5 * 1024 * 1024 bytes）
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      setLocalError('文件大小不能超过5MB')
      return
    }
    
    // 简单的照片验证：检查图片尺寸，确保是合理的照片
    const img = new Image()
    
    img.onload = () => {
      try {
        // 检查图片尺寸是否合理（避免上传过小或过大的图片）
        if (img.width < 150 || img.height < 150) {
          setLocalError('图片尺寸过小，请上传清晰的人脸照片（建议至少150x150像素）')
          return
        }
        
        // 检查图片比例是否合理（避免上传非照片的图片）
        const aspectRatio = img.width / img.height
        if (aspectRatio < 0.6 || aspectRatio > 1.8) {
          setLocalError('请上传正常的照片（比例应在0.6-1.8之间，接近正方形或竖向比例）')
          return
        }
        
        // 简单的图像内容检查：检查是否是简单的图片（避免上传纯色或过于简单的图片）
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        canvas.width = Math.min(img.width, 200) // 限制canvas大小，提高性能
        canvas.height = Math.min(img.height, 200)
        
        // 计算缩放比例，保持图片比例
        const scale = Math.min(200 / img.width, 200 / img.height)
        const scaledWidth = img.width * scale
        const scaledHeight = img.height * scale
        
        ctx.drawImage(img, 0, 0, scaledWidth, scaledHeight)
        
        const imageData = ctx.getImageData(0, 0, scaledWidth, scaledHeight)
        const data = imageData.data
        let uniqueColors = new Set()
        
        // 简单检查像素多样性（使用更少的采样点以提高性能）
        for (let i = 0; i < data.length; i += 160) { // 每隔160个像素检查一次
          const colorKey = `${data[i]},${data[i + 1]},${data[i + 2]}`
          uniqueColors.add(colorKey)
        }
        
        // 如果颜色种类太少，可能是纯色图片
        if (uniqueColors.size < 10) {
          setError('请上传包含人脸的照片，而不是纯色或过于简单的图片')
          return
        }
        
        // 将文件转换为Base64用于预览
        const reader = new FileReader()
        reader.onload = (e) => {
          onImageUpload({
            file: file,
            preview: e.target.result
          })
        }
        reader.onerror = () => {
          setLocalError('文件读取失败，请重试')
        }
        reader.readAsDataURL(file)
      } catch (error) {
        console.error('图片验证过程中出错:', error)
        setLocalError('图片验证失败，请重新上传')
      }
    }
    
    img.onerror = () => {
      setLocalError('无法读取图片，请确保上传有效的图片文件')
    }
    
    try {
      img.src = URL.createObjectURL(file)
    } catch (error) {
      console.error('创建图片URL失败:', error)
      setLocalError('图片处理失败，请重新上传')
    }
  }

  const handleReupload = () => {
    setLocalError('')
    setPageState('home')
  }

  if (pageState === 'preview') {
    return (
      <PreviewArea 
        uploadedImage={uploadedImage} 
        onAnalyze={(options) => {
          if (options?.reupload) {
            handleReupload()
          } else {
            onImageUpload({ ...uploadedImage, analyze: true })
          }
        }}
        setError={setLocalError}
        setPageState={setPageState}
      />
    )
  }

  if (pageState === 'analyzing') {
    return (
      <AnalyzingPage />
    )
  }

  if (pageState === 'result' && uploadedImage) {
    try {
      return (
        <ResultPage 
          uploadedImage={uploadedImage}
          onReset={onReset}
        />
      )
    } catch (err) {
      console.error('渲染结果页时出错:', err)
      setPageState('home')
      setError('分析结果加载失败，请重新上传图片')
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

        <UploadArea onFileSelect={handleFileSelect} error={localError} />
      </div>
    </main>
  )
}

export default MainContent