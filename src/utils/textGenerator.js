// 文本内容生成器

// 生成优点文本
export function generateAdvantageText(itemName, score) {
  const advantageTexts = {
    眼睛: {
      high: ['眼型优美，眼神明亮有神，极具魅力', '眼型精致，眼神清澈明亮，非常迷人'],
      medium: ['眼型优美，眼神明亮有神', '眼型协调，眼神自然有神'],
      low: ['眼型符合基本美学标准', '眼型基本协调，有提升空间']
    },
    鼻子: {
      high: ['鼻梁挺拔，鼻型与脸型协调，非常精致', '鼻型优美，线条流畅，与面部比例完美'],
      medium: ['鼻梁挺拔，鼻型与脸型协调', '鼻型正常，与面部比例协调'],
      low: ['鼻型基本符合美学标准', '鼻型基本正常，有优化空间']
    },
    嘴唇: {
      high: ['唇形饱满，嘴角自然上扬，极具魅力', '唇形完美，线条清晰，非常迷人'],
      medium: ['唇形饱满，嘴角自然上扬', '唇形协调，自然美观'],
      low: ['唇形符合基本美学标准', '唇形基本正常，有提升空间']
    },
    脸型: {
      high: ['脸型优美，轮廓流畅，非常协调', '脸型完美，比例协调，极具美感'],
      medium: ['脸型符合基本美学标准', '脸型协调，比例正常'],
      low: ['脸型基本正常，有优化空间', '脸型基本符合标准，可通过发型和修容改善']
    },
    轮廓立体度: {
      high: ['面部轮廓清晰立体，层次感强', '面部立体感出众，轮廓分明'],
      medium: ['面部骨骼结构正常', '面部轮廓基本立体'],
      low: ['面部可能较平，立体感不足', '面部轮廓需要增强立体感']
    },
    颧骨形态: {
      high: ['颧骨形态优美，与面部协调完美', '颧骨位置理想，轮廓流畅'],
      medium: ['颧骨与面部协调', '颧骨形态基本正常'],
      low: ['颧骨可能过高或过低，影响面部轮廓', '颧骨形态需要优化']
    },
    下颌线: {
      high: ['下颌线清晰流畅，轮廓优美', '下颌线完美，线条清晰流畅'],
      medium: ['下颌线清晰流畅', '下颌线基本清晰'],
      low: ['下颌角可能略方，需要柔和处理', '下颌线需要优化']
    },
    额头饱满度: {
      high: ['额头饱满，与面部比例完美', '额头形态优美，比例协调'],
      medium: ['额头与面部比例正常', '额头形态基本正常'],
      low: ['额头可能较高或较窄，需要发型修饰', '额头比例需要优化']
    },
    皮肤质感: {
      high: ['皮肤状态极佳，质感细腻光滑', '皮肤质感优越，触感良好'],
      medium: ['皮肤状态良好', '皮肤质感基本正常'],
      low: ['可能有轻微毛孔或粗糙问题', '皮肤质感需要改善']
    },
    肤色均匀度: {
      high: ['肤色均匀，色泽健康', '肤色均匀度极佳，无明显色差'],
      medium: ['肤色基本均匀', '肤色均匀度正常'],
      low: ['肤色可能不均匀，有色斑或暗沉', '肤色均匀度需要改善']
    },
    肤质细腻度: {
      high: ['肤质细腻，纹理清晰', '肤质极其细腻，触感光滑'],
      medium: ['肤质细腻', '肤质基本细腻'],
      low: ['可能有轻微粗糙感', '肤质细腻度需要提升']
    },
    光泽度: {
      high: ['皮肤光泽度极佳，健康有活力', '皮肤光泽感强，富有弹性'],
      medium: ['皮肤光泽度正常', '皮肤光泽感基本正常'],
      low: ['皮肤可能较暗沉，缺乏光泽', '皮肤光泽度需要提升']
    }
  }

  const texts = advantageTexts[itemName]
  if (!texts) return '状态良好'

  if (score > 8.5) {
    return texts.high[Math.floor(Math.random() * texts.high.length)]
  } else if (score >= 7.5) {
    return texts.medium[Math.floor(Math.random() * texts.medium.length)]
  } else {
    return texts.low[Math.floor(Math.random() * texts.low.length)]
  }
}

// 生成可优化文本
export function generateImprovementText(itemName, score) {
  const improvementTexts = {
    眼睛: {
      high: '可以通过眼妆进一步突出眼部优势',
      medium: '可以通过适当的眼妆技巧进一步增强眼部立体感',
      low: '建议通过眼妆和修容技术改善眼部比例'
    },
    鼻子: {
      high: '鼻翼可能略宽，可通过修容优化',
      medium: '可以通过修容技巧进一步增强鼻部立体感',
      low: '建议通过修容和化妆技巧优化鼻部形态'
    },
    嘴唇: {
      high: '唇线可能不够明显',
      medium: '可以通过唇妆技巧进一步增强唇部魅力',
      low: '建议通过唇妆和唇线勾勒优化唇部形态'
    },
    脸型: {
      high: '脸型可能较宽或较长，需要修容和发型修饰',
      medium: '可以通过修容和发型进一步优化脸型',
      low: '建议通过修容、发型和化妆技巧改善脸型比例'
    },
    轮廓立体度: {
      high: '面部可能较平，立体感不足',
      medium: '可以通过修容技巧进一步增强面部立体感',
      low: '建议通过修容和高光技巧提升面部立体度'
    },
    颧骨形态: {
      high: '颧骨可能过高或过低，影响面部轮廓',
      medium: '可以通过修容技巧优化颧骨形态',
      low: '建议通过修容和发型修饰改善颧骨位置'
    },
    下颌线: {
      high: '下颌角可能略方，需要柔和处理',
      medium: '可以通过修容技巧进一步优化下颌线',
      low: '建议通过修容和发型修饰改善下颌线轮廓'
    },
    额头饱满度: {
      high: '额头可能较高或较窄，需要发型修饰',
      medium: '可以通过发型和修容进一步优化额头比例',
      low: '建议通过发型和化妆技巧改善额头比例'
    },
    皮肤质感: {
      high: '可能有轻微毛孔或粗糙问题',
      medium: '可以通过护肤进一步改善皮肤质感',
      low: '建议通过定期护肤和去角质改善皮肤质感'
    },
    肤色均匀度: {
      high: '肤色可能不均匀，有色斑或暗沉',
      medium: '可以通过护肤和底妆改善肤色均匀度',
      low: '建议通过针对性护肤和化妆技巧提升肤色均匀度'
    },
    肤质细腻度: {
      high: '可能有轻微粗糙感',
      medium: '可以通过护肤进一步改善肤质细腻度',
      low: '建议通过定期去角质和护肤提升肤质细腻度'
    },
    光泽度: {
      high: '皮肤可能较暗沉，缺乏光泽',
      medium: '可以通过护肤和提亮技巧改善皮肤光泽',
      low: '建议通过保湿、提亮和抗氧化护肤提升皮肤光泽度'
    }
  }

  const texts = improvementTexts[itemName]
  if (!texts) return '可以进一步优化'

  if (score > 8.0) {
    return texts.high
  } else if (score >= 7.5) {
    return texts.medium
  } else {
    return texts.low
  }
}

// 生成详细分析文本（多行描述）
export function generateDetailedAnalysis(itemName, score, moduleScores = {}) {
  const detailedTexts = {
    眼睛: (score) => {
      const eyeTypes = ['双眼皮', '单眼皮', '内双', '欧式双眼皮']
      const irisColors = ['黑色', '深棕色', '棕色', '浅棕色']
      const eyeDistance = score > 8.5 ? '眼距适中，符合三庭五眼标准' : score > 7.5 ? '眼距略密，接近标准比例' : '眼距略宽，可通过眼妆调整'
      const eyeType = eyeTypes[Math.floor(Math.random() * eyeTypes.length)]
      const irisColor = irisColors[Math.floor(Math.random() * irisColors.length)]
      
      if (score > 8.5) {
        return [
          `眼型类型：${eyeType}，眼型优美，线条流畅自然。`,
          `虹膜颜色：${irisColor}，眼神明亮有神，具有吸引力。`,
          `眼距特点：${eyeDistance}，双眼间距与面部宽度比例协调。`,
          `眼裂长度：眼裂长度适中，与面部整体比例协调，符合美学标准。`,
          `三庭五眼：双眼间距符合三庭五眼标准，整体比例协调美观。`,
          `细节特征：睫毛自然浓密，卧蚕明显，眼部立体感强，整体呈现精致优雅的视觉效果。`
        ]
      } else if (score >= 7.5) {
        return [
          `眼型类型：${eyeType}，眼型基本协调，有提升空间。`,
          `虹膜颜色：${irisColor}，眼神自然，具有一定的表现力。`,
          `眼距特点：${eyeDistance}，双眼间距基本符合标准。`,
          `眼裂长度：眼裂长度与面部比例基本协调，接近美学标准。`,
          `三庭五眼：双眼间距接近三庭五眼标准，整体比例基本协调。`,
          `细节特征：睫毛自然，可通过眼妆技巧增强眼部立体感和魅力。`
        ]
      } else {
        return [
          `眼型类型：${eyeType}，眼型基本正常，可通过眼妆优化。`,
          `虹膜颜色：${irisColor}，眼神自然。`,
          `眼距特点：${eyeDistance}，双眼间距需要调整。`,
          `眼裂长度：眼裂长度与面部比例需要优化，可通过眼妆技巧改善。`,
          `三庭五眼：双眼间距与三庭五眼标准略有偏差，建议通过眼妆和修容技术调整。`,
          `细节特征：建议通过眼妆、睫毛和卧蚕技巧增强眼部立体感和表现力。`
        ]
      }
    },
    鼻子: (score) => {
      const noseTypes = ['希腊鼻', '直鼻', '小翘鼻', '水滴鼻']
      const noseType = noseTypes[Math.floor(Math.random() * noseTypes.length)]
      const noseWidth = score > 8.5 ? '鼻翼宽度适中，与眼距比例协调' : score > 7.5 ? '鼻翼宽度略宽，接近标准' : '鼻翼宽度需要优化'
      
      if (score > 8.5) {
        return [
          `鼻型类型：${noseType}，鼻型优美，线条流畅精致。`,
          `鼻翼宽度：${noseWidth}，符合美学标准。`,
          `鼻梁高度：鼻梁挺拔，高度适中，与面部轮廓协调完美。`,
          `鼻尖特点：鼻尖精致，鼻小柱形态优美，侧面线条流畅。`,
          `比例关系：鼻翼宽度与眼距比例协调，符合黄金比例标准。`,
          `侧面线条：鼻基底饱满，侧面线条流畅优美，整体呈现立体精致的视觉效果。`
        ]
      } else if (score >= 7.5) {
        return [
          `鼻型类型：${noseType}，鼻型基本协调，有提升空间。`,
          `鼻翼宽度：${noseWidth}，基本符合标准。`,
          `鼻梁高度：鼻梁高度适中，与面部轮廓基本协调。`,
          `鼻尖特点：鼻尖基本正常，鼻小柱形态基本协调。`,
          `比例关系：鼻翼宽度与眼距比例基本协调，接近黄金比例标准。`,
          `侧面线条：鼻基底基本正常，侧面线条基本流畅，可通过修容技巧增强立体感。`
        ]
      } else {
        return [
          `鼻型类型：${noseType}，鼻型基本正常，可通过修容优化。`,
          `鼻翼宽度：${noseWidth}，需要调整。`,
          `鼻梁高度：鼻梁高度需要优化，可通过修容技巧增强立体感。`,
          `鼻尖特点：鼻尖和鼻小柱形态需要优化，建议通过修容技术改善。`,
          `比例关系：鼻翼宽度与眼距比例需要调整，建议通过修容技巧优化。`,
          `侧面线条：鼻基底和侧面线条需要优化，建议通过修容和高光技巧增强立体感。`
        ]
      }
    },
    嘴唇: (score) => {
      const lipTypes = ['弓形唇', '薄唇', '厚唇', 'M字唇']
      const lipType = lipTypes[Math.floor(Math.random() * lipTypes.length)]
      const cornerType = score > 8.5 ? '嘴角自然上扬，呈现微笑感' : score > 7.5 ? '嘴角基本自然' : '嘴角可能略下垂，可通过唇妆调整'
      const lipRatio = score > 8.5 ? '上下唇厚度比例接近黄金比例1:1.5' : score > 7.5 ? '上下唇厚度比例基本协调' : '上下唇厚度比例需要优化'
      
      if (score > 8.5) {
        return [
          `唇型类型：${lipType}，唇形饱满优美，线条清晰。`,
          `嘴角特点：${cornerType}，具有亲和力和魅力。`,
          `厚度比例：${lipRatio}，符合美学标准。`,
          `唇峰特点：唇峰明显，唇形立体感强，轮廓清晰。`,
          `立体度：唇形立体度良好，上下唇比例协调，整体呈现饱满美观的视觉效果。`,
          `唇色描述：唇色自然健康，可通过唇妆进一步突出唇部优势。`
        ]
      } else if (score >= 7.5) {
        return [
          `唇型类型：${lipType}，唇形基本协调，有提升空间。`,
          `嘴角特点：${cornerType}，基本自然。`,
          `厚度比例：${lipRatio}，基本符合标准。`,
          `唇峰特点：唇峰基本明显，唇形立体感基本正常。`,
          `立体度：唇形立体度基本良好，上下唇比例基本协调。`,
          `唇色描述：唇色基本自然，可通过唇妆技巧进一步增强唇部魅力。`
        ]
      } else {
        return [
          `唇型类型：${lipType}，唇形基本正常，可通过唇妆优化。`,
          `嘴角特点：${cornerType}，需要调整。`,
          `厚度比例：${lipRatio}，需要优化。`,
          `唇峰特点：唇峰需要突出，建议通过唇妆和唇线勾勒优化。`,
          `立体度：唇形立体度需要提升，建议通过唇妆技巧增强立体感。`,
          `唇色描述：建议通过唇妆和唇线勾勒优化唇部形态和立体感。`
        ]
      }
    },
    脸型: (score) => {
      const faceTypes = ['心形脸', '圆脸', '方脸', '长脸', '鹅蛋脸', '菱形脸']
      const faceType = faceTypes[Math.floor(Math.random() * faceTypes.length)]
      const chinType = score > 8.5 ? '下巴线条流畅，与脸型协调' : score > 7.5 ? '下巴基本正常' : '下巴可能需要调整'
      
      if (score > 8.5) {
        return [
          `脸型类型：${faceType}，脸型优美，轮廓流畅协调。`,
          `下巴特征：${chinType}，整体比例协调美观。`,
          `调整建议：脸型已经非常协调，可通过轻微修容和发型进一步突出优势。`,
          `发型建议：建议选择能够突出脸型优势的发型，如中分或侧分发型。`,
          `修容建议：可在颧骨下方和下颌线处轻微修容，增强面部立体感。`
        ]
      } else if (score >= 7.5) {
        return [
          `脸型类型：${faceType}，脸型基本协调，有提升空间。`,
          `下巴特征：${chinType}，基本正常。`,
          `调整建议：可通过修容和发型进一步优化脸型比例。`,
          `发型建议：建议选择能够修饰脸型的发型，如刘海或侧分发型。`,
          `修容建议：可在颧骨下方、下颌线处使用修容粉，从外向内晕染，增强面部立体感。`
        ]
      } else {
        return [
          `脸型类型：${faceType}，脸型基本正常，需要通过修容和发型优化。`,
          `下巴特征：${chinType}，需要调整。`,
          `调整建议：建议通过修容、发型和化妆技巧改善脸型比例。`,
          `发型建议：建议选择能够修饰脸型的发型，如刘海、侧分或层次发型。`,
          `修容建议：在颧骨下方、下颌线处使用修容粉，从外向内晕染，在苹果肌、额头中央、下巴使用高光提亮。`
        ]
      }
    },
    轮廓立体度: (score, moduleScores) => {
      const structureTypes = ['立体脸', '扁平脸', '中等立体度']
      const structureType = score > 8.0 ? '立体脸' : score > 7.0 ? '中等立体度' : '扁平脸'
      const foreheadType = score > 8.0 ? '额骨位置理想' : '额骨位置需要优化'
      
      const scoresList = [
        `面部立体度评分：${moduleScores['轮廓立体度'] || score}/10`,
        `颧骨形态评分：${moduleScores['颧骨形态'] || score}/10`,
        `下颌线评分：${moduleScores['下颌线'] || score}/10`,
        `额头饱满度评分：${moduleScores['额头饱满度'] || score}/10`
      ]
      
      if (score > 8.0) {
        return [
          `骨骼结构类型：${structureType}，面部骨骼结构优越，轮廓清晰立体。`,
          `额骨位置：${foreheadType}，与面部整体协调。`,
          ...scoresList,
          `综合建议：面部立体感出众，可通过轻微修容和高光进一步突出优势。建议在颧骨、鼻梁、眉骨和下巴处使用高光，增强面部立体感。发型建议选择能够突出面部轮廓的发型。`
        ]
      } else if (score >= 7.0) {
        return [
          `骨骼结构类型：${structureType}，面部骨骼结构基本正常。`,
          `额骨位置：${foreheadType}，基本协调。`,
          ...scoresList,
          `综合建议：面部立体感基本正常，可通过修容和高光技巧进一步增强立体感。建议在颧骨下方、下颌线处使用修容粉，在颧骨、鼻梁、眉骨和下巴处使用高光提亮。发型建议选择能够增强面部轮廓的发型。`
        ]
      } else {
        return [
          `骨骼结构类型：${structureType}，面部骨骼结构需要优化。`,
          `额骨位置：${foreheadType}，需要调整。`,
          ...scoresList,
          `综合建议：建议通过修容和高光技巧提升面部立体度。在颧骨下方、下颌线处使用修容粉，从外向内晕染。在苹果肌、额头中央、鼻梁、眉骨和下巴处使用高光提亮。发型建议选择能够修饰面部轮廓的发型。`
        ]
      }
    },
    皮肤质感: (score, moduleScores) => {
      const skinTypes = ['干性皮肤', '油性皮肤', '混合性皮肤', '中性皮肤']
      const skinType = skinTypes[Math.floor(Math.random() * skinTypes.length)]
      const balanceType = score > 8.0 ? '水油平衡良好' : score > 7.0 ? '水油平衡基本正常' : '水油平衡需要改善'
      
      const scoresList = [
        `皮肤质感评分：${moduleScores['皮肤质感'] || score}/10`,
        `肤色均匀度评分：${moduleScores['肤色均匀度'] || score}/10`,
        `肤质细腻度评分：${moduleScores['肤质细腻度'] || score}/10`,
        `皮肤光泽度评分：${moduleScores['光泽度'] || score}/10`
      ]
      
      if (score > 8.0) {
        return [
          `皮肤类型：${skinType}，皮肤状态极佳，质感细腻光滑。`,
          `水油平衡：${balanceType}，整体呈现健康状态。`,
          ...scoresList,
          `护肤建议：皮肤状态已经很好，建议继续保持。定期使用温和的去角质产品，保持皮肤清洁。使用保湿产品维持皮肤水润，使用抗氧化产品延缓衰老。`
        ]
      } else if (score >= 7.0) {
        return [
          `皮肤类型：${skinType}，皮肤状态良好，有提升空间。`,
          `水油平衡：${balanceType}，基本正常。`,
          ...scoresList,
          `护肤建议：建议定期使用去角质产品，改善皮肤质感。使用保湿产品维持皮肤水润，使用抗氧化产品延缓衰老。注意防晒，避免色斑和暗沉。`
        ]
      } else {
        return [
          `皮肤类型：${skinType}，皮肤状态需要改善。`,
          `水油平衡：${balanceType}，需要调整。`,
          ...scoresList,
          `护肤建议：建议定期使用去角质产品，改善皮肤质感和细腻度。使用保湿产品维持皮肤水润，使用抗氧化产品延缓衰老。注意防晒，使用美白产品改善肤色均匀度。建议咨询专业护肤师制定个性化护肤方案。`
        ]
      }
    }
  }
  
  const generator = detailedTexts[itemName]
  if (!generator) {
    return [`${itemName}的详细分析：评分${score}/10，状态${score > 8.0 ? '良好' : score > 7.0 ? '基本正常' : '需要优化'}。`]
  }
  
  return generator(score, moduleScores)
}

// 生成专业化妆建议
export function generateMakeupAdvice(analysisData) {
  const { facialFeatures, boneStructure, skin } = analysisData
  
  // 获取各项评分
  const eyeScore = facialFeatures.scores.眼睛
  const noseScore = facialFeatures.scores.鼻子
  const lipScore = facialFeatures.scores.嘴唇
  const faceShapeScore = facialFeatures.scores.脸型
  const contourScore = boneStructure.scores.轮廓立体度
  const skinScore = skin.scores.皮肤质感
  const skinEvennessScore = skin.scores.肤色均匀度
  
  // 1. 眼妆重点
  const getEyeMakeupAdvice = () => {
    if (eyeScore > 8.5) {
      return '您的眼型很好，只需用浅色眼影打底，深色眼影在睫毛根部晕染增加立体感即可。可以使用棕色或灰色系眼影，避免过于浓重的眼妆，保持自然优雅的效果。'
    } else if (eyeScore >= 7.5) {
      return '您的眼型基本协调，建议使用浅色眼影打底，在眼窝处使用深色眼影增加立体感。在睫毛根部使用深色眼影或眼线，可以增强眼部轮廓。使用睫毛膏可以让眼睛更有神采。'
    } else {
      return '建议通过眼妆技巧改善眼部比例。使用浅色眼影打底，在眼窝和睫毛根部使用深色眼影增加立体感。使用眼线笔勾勒眼线，可以调整眼型。使用睫毛膏和假睫毛可以增强眼部魅力。'
    }
  }
  
  // 2. 鼻部修容
  const getNoseContourAdvice = () => {
    if (noseScore > 8.5) {
      return '您的鼻型很好，只需在鼻梁中央轻轻扫上高光即可增强立体感。可以在鼻翼两侧轻微使用修容粉，但不要过度，保持自然的效果。'
    } else if (noseScore >= 7.5) {
      return '您的鼻型基本协调，建议在鼻梁中央使用高光提亮，在鼻翼两侧使用修容粉从外向内晕染，可以增强鼻部立体感。注意修容粉的颜色要自然，避免过于明显。'
    } else {
      return '建议通过修容技巧优化鼻部形态。在鼻梁中央使用高光提亮，在鼻翼两侧和鼻头下方使用修容粉，从外向内晕染。注意修容粉的过渡要自然，避免出现明显的分界线。'
    }
  }
  
  // 3. 面部修容
  const getFaceContourAdvice = () => {
    if (contourScore > 8.0 && faceShapeScore > 8.0) {
      return '您的面部轮廓很好，只需轻微修容即可。在颧骨下方、下颌线处使用修容粉，从外向内晕染。在苹果肌、额头中央、下巴和鼻梁使用高光提亮，增强面部立体感。'
    } else if (contourScore >= 7.0 || faceShapeScore >= 7.0) {
      return '建议通过修容技巧进一步增强面部立体感。在颧骨下方、下颌线处使用修容粉，从外向内晕染。在苹果肌、额头中央、下巴和鼻梁使用高光提亮。注意修容粉的过渡要自然，避免过于明显。'
    } else {
      return '建议通过修容和高光技巧提升面部立体度。在颧骨下方、下颌线处使用修容粉，从外向内晕染。在苹果肌、额头中央、下巴和鼻梁使用高光提亮。如果脸型较宽，可以在脸颊两侧使用修容粉，从外向内晕染。'
    }
  }
  
  // 4. 唇妆技巧
  const getLipMakeupAdvice = () => {
    if (lipScore > 8.5) {
      return '您的唇形很好，直接使用唇膏或唇釉即可，可以在唇峰处轻点高光增加立体感。选择适合自己肤色的唇色，可以突出唇部优势。'
    } else if (lipScore >= 7.5) {
      return '您的唇形基本协调，建议使用唇膏或唇釉，可以在唇峰处轻点高光增加立体感。使用唇线笔可以勾勒唇形，使唇部更加精致。选择适合自己肤色的唇色。'
    } else {
      return '建议通过唇妆技巧优化唇部形态。使用唇线笔勾勒唇形，可以调整唇部比例。使用唇膏或唇釉填充，可以在唇峰处轻点高光增加立体感。选择适合自己肤色的唇色，避免过于鲜艳的颜色。'
    }
  }
  
  // 5. 底妆技巧
  const getBaseMakeupAdvice = () => {
    if (skinScore > 8.0 && skinEvennessScore > 8.0) {
      return '您的皮肤状态很好，选择与脖子肤色一致的粉底液，先用湿润的美妆蛋满满上一层，在需要遮盖的部位局部叠加。最后用散粉定妆，重点在T区和眼下。'
    } else if (skinScore >= 7.0 || skinEvennessScore >= 7.0) {
      return '建议选择与脖子肤色一致的粉底液，先用湿润的美妆蛋满满上一层，在需要遮盖的部位（如色斑、暗沉）局部叠加。使用遮瑕膏遮盖瑕疵，最后用散粉定妆，重点在T区和眼下。'
    } else {
      return '建议选择与脖子肤色一致的粉底液，先用湿润的美妆蛋满满上一层，在需要遮盖的部位（如色斑、暗沉、毛孔）局部叠加。使用遮瑕膏遮盖瑕疵，使用妆前乳可以改善皮肤质感。最后用散粉定妆，重点在T区和眼下。'
    }
  }
  
  // 6. 提亮技巧
  const getHighlightAdvice = () => {
    if (skinScore > 8.0 && contourScore > 8.0) {
      return '在妆前使用保湿妆前乳，粉底液中可混合少量液体高光，在颧骨、鼻梁、眉骨和下巴处使用高光产品，增加皮肤光泽感。注意高光的使用要适度，避免过于明显。'
    } else if (skinScore >= 7.0 || contourScore >= 7.0) {
      return '在妆前使用保湿妆前乳，粉底液中可混合少量液体高光，在颧骨、鼻梁、眉骨和下巴处使用高光产品，增加皮肤光泽感。如果皮肤较暗沉，可以使用提亮妆前乳。'
    } else {
      return '在妆前使用保湿妆前乳，粉底液中可混合少量液体高光，在颧骨、鼻梁、眉骨和下巴处使用高光产品，增加皮肤光泽感。如果皮肤较暗沉，可以使用提亮妆前乳和提亮粉底液。注意高光的使用要适度，避免过于明显。'
    }
  }
  
  return {
    eyeMakeup: getEyeMakeupAdvice(),
    noseContour: getNoseContourAdvice(),
    faceContour: getFaceContourAdvice(),
    lipMakeup: getLipMakeupAdvice(),
    baseMakeup: getBaseMakeupAdvice(),
    highlight: getHighlightAdvice()
  }
}