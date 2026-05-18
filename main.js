const api = new QuotesApi()

const renderer = new HTMLRenderer()

const app = new App(api, renderer)

app.run()
