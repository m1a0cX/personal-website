const MY_NAMES = [
  "Chenxuan Miao",
  "Miao Chenxuan",
  "Miao, Chenxuan"
]

export function highlightAuthor(authors: string): string {
  let result = authors

  for (const name of MY_NAMES) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(`\\b${escaped}\\b`, 'g')

    result = result.replace(
      regex,
      `<span class="font-semibold text-accent">${name}</span>`
    )
  }

  return result
}