class QuotesApi {
  constructor(baseUrl = 'https://philosophersapi.com', limit = 10) {
    this.baseUrl = baseUrl
    this.limit = limit

    this._allQuotes = null
    this._searchCache = new Map()
  }

  _fetchJson = async (url) => {
    const r = await fetch(url)
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    return await r.json()
  }

  _getAllQuotes = async () => {
    if (this._allQuotes) return this._allQuotes
    const url = `${this.baseUrl}/api/quotes`
    const data = await this._fetchJson(url)
    this._allQuotes = Array.isArray(data) ? data : []
    return this._allQuotes
  }

  _searchQuotes = async (keyword) => {
    const key = String(keyword || '').trim().toLowerCase()
    if (!key) return await this._getAllQuotes()
    if (this._searchCache.has(key)) return this._searchCache.get(key)
    const url = `${this.baseUrl}/api/quotes/search?keyword=${encodeURIComponent(key)}`
    const data = await this._fetchJson(url)
    const list = Array.isArray(data) ? data : []
    this._searchCache.set(key, list)
    return list
  }

  getPosts = async (page = 1, query = '') => {
    const list = await this._searchQuotes(query)
    const start = (page - 1) * this.limit
    return list.slice(start, start + this.limit)
  }
}

class FakePostsApi {
  constructor(limit = 10) {
    this.limit = limit
  }

  getPosts = async (page = 1, query = '') => {
    await new Promise((res) => setTimeout(res, 200))
    const all = []
    for (let i = 1; i <= 57; i += 1) {
      all.push({
        id: i,
        title: `Post ${i}${query ? ` (q=${query})` : ''}`,
        body: `Body of post ${i}.`,
      })
    }
    const filtered = query
      ? all.filter((p) => (p.title + ' ' + p.body).toLowerCase().includes(String(query).toLowerCase()))
      : all
    const start = (page - 1) * this.limit
    return filtered.slice(start, start + this.limit)
  }
}
