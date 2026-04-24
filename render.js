class HTMLRenderer {
  constructor() {
    this.postsEl = document.querySelector('#posts')
    this.statusEl = document.querySelector('#status')
    this.searchEl = document.querySelector('#search')
    this.loadMoreBtnEl = document.querySelector('#load-more')
    this.sentinelEl = document.querySelector('#sentinel')

    this.io = null
  }

  onLoadMore = (fn) => {
    this.loadMoreBtnEl.addEventListener('click', fn)
  }

  onSearch = (fn) => {
    this.searchEl.addEventListener('input', (e) => fn(e.target.value))
  }

  observeSentinel = (fn) => {
    this.io?.disconnect()
    this.io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) fn()
      },
      { root: null, rootMargin: '600px 0px', threshold: 0 }
    )
    this.io.observe(this.sentinelEl)
  }

  setStatus = (text = '', isError = false) => {
    this.statusEl.textContent = text
    this.statusEl.classList.toggle('error', Boolean(isError))
  }

  setLoading = (isLoading) => {
    this.loadMoreBtnEl.disabled = Boolean(isLoading)
    this.loadMoreBtnEl.textContent = isLoading ? 'Loading…' : 'Load more'
  }

  clearPosts = () => {
    this.postsEl.innerHTML = ''
  }

  addPosts = (posts) => {
    const html = posts
      .map(
        (p) => `
        <article class="post">
          <h2 class="post-title">${escapeHtml(p.work || 'Quote')}</h2>
          <p class="post-body">${escapeHtml(p.quote || '')}</p>
          ${p.year ? `<p class="post-body">${escapeHtml(p.year)}</p>` : ``}
        </article>
      `
      )
      .join('')
    this.postsEl.insertAdjacentHTML('beforeend', html)
  }
}

class ConsoleRenderer {
  constructor() {
    window.loadMore = () => this.onLoadMore?.()
  }

  onLoadMore = (fn) => {
    this.onLoadMore = fn
  }

  setStatus = (text = '', isError = false) => {
    console.log(isError ? 'status(error):' : 'status:', text)
  }

  setLoading = (isLoading) => {
    console.log('loading:', Boolean(isLoading))
  }

  clearPosts = () => {
    console.clear()
  }

  addPosts = (posts) => {
    console.log('posts:', posts)
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}
