// Mock image analysis API — replace with real ML backend when ready
export async function analyzeImage(file) {
  // Simple deterministic-ish simulation based on file size
  const size = file && file.size ? file.size : Math.floor(Math.random() * 100000)
  await new Promise((r) => setTimeout(r, 1100))

  const skinTypes = ['Oily', 'Dry', 'Normal', 'Combination', 'Sensitive']
  const diseases = ['None detected', 'Acne', 'Eczema', 'Psoriasis', 'Suspicious lesion']

  const skinType = skinTypes[size % skinTypes.length]
  const diseaseChance = (size % 97) / 100
  const disease = diseaseChance > 0.75 ? diseases[(size % (diseases.length - 1)) + 1] : 'None detected'
  const confidence = Math.min(95, 50 + (size % 50))

  return {
    skinType,
    disease,
    confidence: `${confidence}%`,
    analyzedAt: new Date().toISOString(),
    meta: {
      fileName: file && file.name ? file.name : 'capture.jpg',
      size
    }
  }
}
