type Vector = number[]

const shortest = 25
const longest = 400
const window = 3
const spread = 1

const mean = (xs: number[]): number => xs.reduce((sum, x) => sum + x, 0) / xs.length

const deviationOf = (xs: number[]): number => {
  const m = mean(xs)
  return Math.sqrt(mean(xs.map((x) => (x - m) ** 2)))
}

const cosine = (a: Vector, b: Vector): number => {
  let dot = 0
  let na = 0
  let nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    na += a[i] * a[i]
    nb += b[i] * b[i]
  }
  return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0
}

const centroid = (vectors: Vector[]): Vector => {
  const center = new Array<number>(vectors[0].length).fill(0)
  for (const v of vectors) for (let i = 0; i < center.length; i++) center[i] += v[i] / vectors.length
  return center
}

const words = (text: string): string[] =>
  text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[a-zñ]+/g) ?? []

const divide = (text: string): string[] =>
  text
    .split(/(?<=[.!?])\s+|\n(?=[-*#>|])|\n\s*\n/)
    .map((part) => part.trim().replace(/\n/g, ' '))
    .filter((part) => part.length >= shortest && part.length <= longest)

const vectorize = (sentences: string[]): Vector[] => {
  const vocabulary = [...new Set(sentences.flatMap(words))]
  return sentences.map((sentence) => {
    const vector = new Array<number>(vocabulary.length).fill(0)
    for (const word of words(sentence)) vector[vocabulary.indexOf(word)]++
    return vector
  })
}

const segment = (vectors: Vector[]): number[] => {
  const gaps: [number, number][] = []
  for (let i = 1; i < vectors.length; i++) {
    const before = centroid(vectors.slice(Math.max(0, i - window), i))
    const after = centroid(vectors.slice(i, i + window))
    gaps.push([cosine(before, after), i])
  }
  const values = gaps.map(([x]) => x)
  const threshold = mean(values) - spread * deviationOf(values)
  const valley = (j: number): boolean =>
    (j === 0 || gaps[j][0] <= gaps[j - 1][0]) && (j === gaps.length - 1 || gaps[j][0] <= gaps[j + 1][0])
  const cuts = gaps.filter(([x], j) => x < threshold && valley(j)).map(([, i]) => i)
  let chunk = 0
  return vectors.map((_, i) => (cuts.includes(i) ? ++chunk : chunk))
}

export const engine = { divide, vectorize, segment }
