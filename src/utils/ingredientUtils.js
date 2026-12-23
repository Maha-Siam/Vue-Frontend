
const ingredientAliases = {
  'طماطم': 'بندورة',
  'طماطيم': 'بندورة',
  'بطاطس': 'بطاطا',
  'بيضه': 'بيض',
  'بيضات': 'بيض',
  'بصلات': 'بصل',
  'زيت زيتون': 'زيت',
  'زيت نباتي': 'زيت',
  'فلفله': 'فلفل'
}

export const pantryStaples = [
  'ملح',
  'زيت',
  'فلفل اسود',
  'كمون',
  'كركم',
  'قرفه',
  'بابريكا',
  'بهارات',
  'زعتر'
]

export function normalizeIngredient(value) {
  if (!value) return ''

  let normalized = value
    .toString()
    .trim()
    .toLowerCase()

  normalized = normalized
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A0-9a-z\s]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return ingredientAliases[normalized] || normalized
}

export function isPantryStaple(ingredient) {
  const normalized = normalizeIngredient(ingredient)

  return pantryStaples.some(
    item => normalizeIngredient(item) === normalized
  )
}

export function normalizeIngredients(ingredients = []) {
  return [
    ...new Set(
      ingredients
        .map(item => normalizeIngredient(
          typeof item === 'string' ? item : item.name
        ))
        .filter(Boolean)
    )
  ]
}
