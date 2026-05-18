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
    let timeoutId 
    
    this.searchEl.addEventListener('input', (e) => {
      clearTimeout(timeoutId) 
      
      timeoutId = setTimeout(() => {
        fn(e.target.value)
      }, 300) 
    })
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

  stopObserving = () => { this.io?.disconnect() }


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
  const fragment = document.createDocumentFragment();

  posts.forEach((p) => {
    const article = document.createElement('article');
    article.className = 'post';

    const h2 = document.createElement('h2');
    h2.className = 'post-title';
    h2.textContent = p.work || 'Quote';
    article.appendChild(h2);

    const pBody = document.createElement('p');
    pBody.className = 'post-body';
    pBody.textContent = p.quote || '';
    article.appendChild(pBody);

    if (p.year) {
      const pYear = document.createElement('p');
      pYear.className = 'post-body';
      pYear.textContent = p.year;
      article.appendChild(pYear);
    }

    fragment.appendChild(article);
  });

  this.postsEl.appendChild(fragment);
}
}
