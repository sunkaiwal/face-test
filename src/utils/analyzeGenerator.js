// 颜值分析数据生成器

// 生成随机数（保留一位小数）
function randomFloat(min, max) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(1))
}

// 确保分数在7.0-10.5范围内
function clampScore(score) {
  return Math.max(7.0, Math.min(10.5, parseFloat(score.toFixed(1))))
}

// 生成总体评分（7.0-10.0）
export function generateOverallScore() {
  return randomFloat(7.0, 10.0)
}

// 生成子项评分
function generateSubScore(baseScore, isHighScore = false, isLowScore = false) {
  let score = baseScore
  
  // 基础波动（-0.5 到 +0.5）
  score += randomFloat(-0.5, 0.5)
  
  // 个性化波动
  if (isHighScore) {
    score += randomFloat(0.5, 1.5)
  } else if (isLowScore) {
    score -= randomFloat(0.5, 1.0)
  } else {
    score += randomFloat(-0.3, 0.3)
  }
  
  return clampScore(score)
}

// 生成五官分析模块评分
function generateFacialFeaturesScores(overallScore) {
  const scores = {
    眼睛: generateSubScore(overallScore, true, false),
    鼻子: generateSubScore(overallScore, true, false),
    嘴唇: generateSubScore(overallScore, true, false),
    脸型: generateSubScore(overallScore, false, true)
  }
  
  // 确保模块内差异不超过2.5分
  const maxScore = Math.max(...Object.values(scores))
  const minScore = Math.min(...Object.values(scores))
  if (maxScore - minScore > 2.5) {
    // 调整到合理范围
    const avgScore = (scores.眼睛 + scores.鼻子 + scores.嘴唇 + scores.脸型) / 4
    scores.眼睛 = clampScore(avgScore + randomFloat(-0.5, 1.0))
    scores.鼻子 = clampScore(avgScore + randomFloat(-0.5, 1.0))
    scores.嘴唇 = clampScore(avgScore + randomFloat(-0.5, 1.0))
    scores.脸型 = clampScore(avgScore - randomFloat(0, 1.0))
  }
  
  return scores
}

// 生成骨相分析模块评分
function generateBoneStructureScores(overallScore) {
  const scores = {
    轮廓立体度: generateSubScore(overallScore, false, true),
    颧骨形态: generateSubScore(overallScore, false, true),
    下颌线: generateSubScore(overallScore, true, false),
    额头饱满度: generateSubScore(overallScore, false, true)
  }
  
  // 确保模块内差异不超过2.5分
  const maxScore = Math.max(...Object.values(scores))
  const minScore = Math.min(...Object.values(scores))
  if (maxScore - minScore > 2.5) {
    const avgScore = (scores.轮廓立体度 + scores.颧骨形态 + scores.下颌线 + scores.额头饱满度) / 4
    scores.轮廓立体度 = clampScore(avgScore - randomFloat(0, 0.8))
    scores.颧骨形态 = clampScore(avgScore - randomFloat(0, 0.8))
    scores.下颌线 = clampScore(avgScore + randomFloat(0, 1.0))
    scores.额头饱满度 = clampScore(avgScore - randomFloat(0, 0.8))
  }
  
  return scores
}

// 生成皮相分析模块评分
function generateSkinScores(overallScore) {
  const scores = {
    皮肤质感: generateSubScore(overallScore, true, false),
    肤色均匀度: generateSubScore(overallScore, false, true),
    肤质细腻度: generateSubScore(overallScore, true, false),
    光泽度: generateSubScore(overallScore, false, true)
  }
  
  // 确保模块内差异不超过2.5分
  const maxScore = Math.max(...Object.values(scores))
  const minScore = Math.min(...Object.values(scores))
  if (maxScore - minScore > 2.5) {
    const avgScore = (scores.皮肤质感 + scores.肤色均匀度 + scores.肤质细腻度 + scores.光泽度) / 4
    scores.皮肤质感 = clampScore(avgScore + randomFloat(0, 0.8))
    scores.肤色均匀度 = clampScore(avgScore - randomFloat(0, 0.8))
    scores.肤质细腻度 = clampScore(avgScore + randomFloat(0, 0.8))
    scores.光泽度 = clampScore(avgScore - randomFloat(0, 0.5))
  }
  
  return scores
}

// 计算模块平均分
function calculateModuleAverage(scores) {
  const values = Object.values(scores)
  return parseFloat((values.reduce((a, b) => a + b, 0) / values.length).toFixed(2))
}

// 判断颜值类型
export function determineBeautyType(facialAvg, boneAvg, skinAvg) {
  const threshold = 0.3
  
  if (boneAvg >= facialAvg + threshold && boneAvg >= skinAvg + threshold) {
    return {
      type: '骨相美人',
      description: '您的面部骨骼结构优越，轮廓清晰立体，即使随着年龄增长也能保持良好的面部状态。骨相美具有持久耐看的特性。',
      tags: ['骨骼结构优越', '轮廓清晰立体', '抗衰老能力强']
    }
  } else if (skinAvg >= facialAvg + threshold && skinAvg >= boneAvg + threshold) {
    return {
      type: '皮相美人',
      description: '您的皮肤状态优越，光泽感强，肤质细腻通透，整体呈现健康年轻的状态。皮相美具有即时的视觉吸引力。',
      tags: ['皮肤状态优越', '光泽感强', '细腻通透']
    }
  } else if (facialAvg >= boneAvg + threshold && facialAvg >= skinAvg + threshold) {
    return {
      type: '五官美人',
      description: '您的五官精致协调，比例完美，立体感强，整体呈现和谐美观的视觉效果。五官美具有强烈的视觉冲击力。',
      tags: ['五官精致协调', '比例完美', '立体感强']
    }
  } else {
    return {
      type: '综合型美人',
      description: '您的各方面特征均衡发展，整体协调统一，综合素质高。综合型美具有全面稳定的美感。',
      tags: ['整体协调均衡', '各方面均衡发展', '综合素质高']
    }
  }
}

// 生成分析数据
export function generateAnalysisData() {
  // 1. 生成总体评分
  const overallScore = generateOverallScore()
  
  // 2. 生成各模块评分
  const facialFeaturesScores = generateFacialFeaturesScores(overallScore)
  const boneStructureScores = generateBoneStructureScores(overallScore)
  const skinScores = generateSkinScores(overallScore)
  
  // 3. 计算模块平均分
  const facialAvg = calculateModuleAverage(facialFeaturesScores)
  const boneAvg = calculateModuleAverage(boneStructureScores)
  const skinAvg = calculateModuleAverage(skinScores)
  
  // 4. 判断颜值类型
  const beautyType = determineBeautyType(facialAvg, boneAvg, skinAvg)
  
  return {
    overallScore,
    facialFeatures: {
      scores: facialFeaturesScores,
      average: facialAvg
    },
    boneStructure: {
      scores: boneStructureScores,
      average: boneAvg
    },
    skin: {
      scores: skinScores,
      average: skinAvg
    },
    beautyType
  }
}