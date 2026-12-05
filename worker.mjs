export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const host = (request.headers.get('host') || url.hostname).split(':')[0].toLowerCase()

    if (host === 'www.arcticdrives.wiki') {
      return Response.redirect(`https://arcticdrives.wiki${url.pathname}${url.search}`, 301)
    }

    if (url.protocol === 'http:') {
      return Response.redirect(`https://arcticdrives.wiki${url.pathname}${url.search}`, 301)
    }

    return env.ASSETS.fetch(request)
  },
}
