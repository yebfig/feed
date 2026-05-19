class QuotesApi {
  constructor(baseUrl = 'https://philosophersapi.com', limit = 10) {
    this.baseUrl = baseUrl
    this.limit = limit

    this.allQuotes = null
    this.searchCache = new Map()
  }

  fetchJson = async (url) => {
    const r = await fetch(url)
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    return await r.json()
  }

  getAllQuotes = async () => {
    if (this.allQuotes) return this.allQuotes
    const url = `${this.baseUrl}/api/quotes`
    const data = await this.fetchJson(url)
    this.allQuotes = Array.isArray(data) ? data : []
    return this.allQuotes
  }

  searchQuotes = async (keyword) => {
    const key = String(keyword || '').trim().toLowerCase()
    if (!key) return await this.getAllQuotes()
    if (this.searchCache.has(key)) return this.searchCache.get(key)
    const url = `${this.baseUrl}/api/quotes/search?keyword=${encodeURIComponent(key)}`
    const data = await this.fetchJson(url)
    const list = Array.isArray(data) ? data : []
    this.searchCache.set(key, list)
    return list
  }

  getPosts = async (page = 1, query = '') => {
    const list = await this.searchQuotes(query)
    const start = (page - 1) * this.limit
    return list.slice(start, start + this.limit)
  }
}

