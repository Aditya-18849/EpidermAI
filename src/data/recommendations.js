// Doctor recommendations and content library
export const recommendations = [
  {
    id: 'acne-care',
    condition: 'Acne',
    title: 'Acne Management Tips',
    tips: [
      'Wash face twice daily with gentle cleanser',
      'Avoid touching or picking at acne lesions',
      'Use non-comedogenic moisturizers',
      'Apply sunscreen (SPF 30+) daily',
      'Consider benzoyl peroxide or salicylic acid products'
    ]
  },
  {
    id: 'eczema-care',
    condition: 'Eczema',
    title: 'Eczema Management',
    tips: [
      'Use fragrance-free, hypoallergenic products',
      'Moisturize immediately after bathing',
      'Take warm (not hot) baths/showers',
      'Avoid harsh soaps and detergents',
      'Consider consulting a dermatologist for prescription treatment'
    ]
  },
  {
    id: 'psoriasis-care',
    condition: 'Psoriasis',
    title: 'Psoriasis Care Guide',
    tips: [
      'Keep skin clean and moisturized',
      'Avoid stress and triggers (cold, dry weather)',
      'Use topical corticosteroids if prescribed',
      'Increase water intake and maintain hydration',
      'Consult dermatologist for advanced treatment options'
    ]
  },
  {
    id: 'general-care',
    condition: 'General',
    title: 'Daily Skin Care Routine',
    tips: [
      'Cleanse: Morning and night with gentle cleanser',
      'Tone: Use alcohol-free toner if needed',
      'Treat: Apply targeted serums or treatments',
      'Moisturize: Apply appropriate moisturizer',
      'Protect: Use SPF 30+ sunscreen daily',
      'Drink water and get 7-9 hours of sleep'
    ]
  },
  {
    id: 'nutrition',
    condition: 'Nutrition',
    title: 'Foods for Healthy Skin',
    tips: [
      'Eat foods rich in antioxidants (berries, leafy greens)',
      'Include omega-3 fatty acids (fish, walnuts, flax)',
      'Consume vitamin C sources (citrus, kiwi, bell peppers)',
      'Stay hydrated with plenty of water',
      'Limit sugar and processed foods',
      'Include zinc-rich foods (nuts, seeds, legumes)'
    ]
  }
]

export function getRecommendationsFor(condition) {
  const match = recommendations.find(r => condition.includes(r.condition))
  return match || recommendations.find(r => r.id === 'general-care')
}

export function getAllRecommendations() {
  return recommendations
}
