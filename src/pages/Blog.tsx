import { Helmet } from 'react-helmet-async'

export default function Blog() {
  return (
    <main className="bg-blush min-h-[70vh] flex items-center">
      <Helmet><title>Blog | Anchor &amp; Gold Events Co. | Minneapolis, Minnesota</title></Helmet>
      <section className="w-full py-24 px-6 text-center">
        <h1 className="font-cinzel text-xs tracking-cinzel uppercase text-plum mb-2">Blog</h1>
        <span className="block mx-auto mt-2 mb-8 w-10 border-t border-rose-gold" aria-hidden="true" />
        <p className="font-allura text-5xl text-rose-gold mb-6">Coming Soon</p>
        <p className="font-jost text-[16px] text-plum/60 max-w-sm mx-auto leading-relaxed">
          I'm working on sharing insights, inspiration, and behind-the-scenes looks at the events I love to bring to life. Check back soon.
        </p>
      </section>
    </main>
  )
}
