// Common battery brands and their models
export const batteryBrands = {
  'Duracell': ['AA', 'AAA', 'C', 'D', '9V', 'AA Procell', 'AA Ultra', 'AAA Ultra', 'Coppertop AA', 'Coppertop AAA'],
  'Energizer': ['AA', 'AAA', 'C', 'D', '9V', 'AA Max', 'AAA Max', 'Advanced Lithium 9V', 'Rechargeable AA', 'Rechargeable AAA'],
  'Rayovac': ['AA', 'AAA', 'C', 'D', '9V', 'AA Alkaline', 'AAA Alkaline', 'Heavy Duty 9V'],
  'Panasonic': ['AA', 'AAA', 'C', 'D', '9V', 'Eneloop AA', 'Eneloop AAA', 'Eneloop Pro AA', 'Alkaline AA'],
  'Sony': ['AA', 'AAA', 'Rechargeable AA', 'Rechargeable AAA', '9V'],
  'Samsung': ['18650', '21700', 'Rechargeable AA', 'Rechargeable AAA'],
  'LG': ['18650', '21700', 'Rechargeable AA', 'Rechargeable AAA'],
  'Energizer MAX': ['AA', 'AAA', 'C', 'D', '9V'],
  'Varta': ['AA', 'AAA', 'Rechargeable AA', 'Rechargeable AAA'],
  'GP': ['AA', 'AAA', 'Rechargeable AA', 'Rechargeable AAA'],
  'Amazon Basics': ['AA', 'AAA', '9V', 'Alkaline AA', 'Alkaline AAA'],
  'IKEA': ['AA', 'AAA', 'Rechargeable AA', 'Rechargeable AAA'],
  'Ebl': ['18650', 'AA', 'AAA', 'Rechargeable AA'],
  'Anker': ['18650', '21700', 'Rechargeable AA', 'Rechargeable AAA'],
  'Other': []
} as const

export const brandNames = Object.keys(batteryBrands) as string[]

export function getModelsForBrand(brand: string): string[] {
  if (brand === 'Other' || !batteryBrands[brand as keyof typeof batteryBrands]) {
    return []
  }
  return batteryBrands[brand as keyof typeof batteryBrands] as string[]
}

