const api = new QuotesApi()
// const api = new FakePostsApi()

const renderer = new HTMLRenderer()
// const renderer = new ConsoleRenderer()

const app = new App(api, renderer)
app.run()
