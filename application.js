class App {
  constructor(api, renderer) {
    this.api = api
    this.renderer = renderer

    this.page = 1
    this.query = ''
    this.loading = false
    this.hasMore = true
  }

  run = async () => {
    this.renderer.onLoadMore(this.loadNextPage)
    this.renderer.onSearch(this.onSearch)
    this.renderer.observeSentinel(this.loadNextPage)

    await this.reload()
  }

  onSearch = async (value) => {
    this.query = value
    await this.reload()
  }

  reload = async () => {
    this.page = 1
    this.hasMore = true
    this.renderer.clearPosts()
    await this.loadNextPage()
  }

  loadNextPage = async () => {
    if (this.loading || !this.hasMore) return
    this.loading = true
    this.renderer.setLoading(true)
    this.renderer.setStatus('Loading…')

    try {
      const posts = await this.api.getPosts(this.page, this.query)
      this.renderer.addPosts(posts)
      this.page += 1
      this.hasMore = posts.length === this.api.limit
      this.renderer.setStatus(this.hasMore ? '' : 'No more posts.')
    } catch (e) {
      this.renderer.setStatus(e?.message || 'Error', true)
    } finally {
      this.loading = false
      this.renderer.setLoading(false)
    }
  }
}
