import { useState } from 'react'
import Header from './components/Header'
import MainContent from './components/MainContent'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [pageState, setPageState] = useState('home') // 'home', 'preview', 'analyzing', 'result'
  const [error, setError] = useState('')

  const handleImageUpload = (imageFile) => {
    setUploadedImage(imageFile)
    if (imageFile.analyze) {
      setPageState('analyzing')
      // 3秒后跳转到结果页
      setTimeout(() => {
        setPageState('result')
      }, 3000)
    } else {
      setPageState('preview')
    }
  }

  const handleReset = () => {
    setUploadedImage(null)
    setPageState('home')
  }

  return (
    <div className="app">
      <Header />
      <MainContent 
        pageState={pageState}
        uploadedImage={uploadedImage}
        onImageUpload={handleImageUpload}
        onReset={handleReset}
        error={error}
        setError={setError}
        setPageState={setPageState}
      />
      <Footer />
    </div>
  )
}

export default App