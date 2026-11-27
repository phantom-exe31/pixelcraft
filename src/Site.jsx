import { useState } from 'react'

export default function Site({ c }) {
  const [f, setF] = useState({ name: '', message: '' })
  const [err, setErr] = useState({})
  const wa = (text) => `https://wa.me/${c.info.whatsapp}?text=${encodeURIComponent(text)}`

  function submit(e) {
    e.preventDefault()
    const x = {}
    if (f.name.trim().length < 2) x.name = 'Please enter your name.'
    if (f.message.trim().length < 10) x.message = 'Message should be at least 10 characters.'
    setErr(x)
    if (Object.keys(x).length) return
    window.open(wa(`Hi, I'm ${f.name}. ${f.message}`), '_blank', 'noopener')
  }

  return (
    <>
      <div className="demo">Demo website for a fictional business · built by <a href="https://phantom-exe31.github.io/phantom-portfolio/">Phantom.exe</a> · <a href="../">all demos</a></div>
      <header className="bar">
        <strong className="brand">{c.name}</strong>
        <nav aria-label="Main">
          <a href="#services">{c.servicesTitle.split(' ')[0]}</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <p className="eyebrow">{c.tagline}</p>
          <h1>{c.hero.title}</h1>
          <p className="sub">{c.hero.sub}</p>
          <a className="btn" href={wa(c.info.prompt)} target="_blank" rel="noopener">{c.hero.cta}</a>
        </section>

        <section id="services" className="wrap">
          <h2>{c.servicesTitle}</h2>
          <div className="grid">
            {c.items.map((i) => (
              <article key={i.name} className="card">
                <div className="row"><h3>{i.name}</h3><span className="price">{i.price}</span></div>
                <p>{i.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="wrap">
          <h2>About us</h2>
          {c.about.map((p) => <p key={p} className="lead">{p}</p>)}
        </section>

        <section id="contact" className="wrap">
          <h2>Contact</h2>
          <div className="two">
            <form onSubmit={submit} noValidate>
              <label>Your name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" />{err.name && <em role="alert">{err.name}</em>}</label>
              <label>Message<textarea rows="4" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />{err.message && <em role="alert">{err.message}</em>}</label>
              <button className="btn">Send via WhatsApp</button>
            </form>
            <div className="info">
              <h3>Opening hours</h3>
              <ul>{c.info.hours.map((h) => <li key={h}>{h}</li>)}</ul>
              <h3>Find us</h3>
              <p>{c.info.address}</p>
            </div>
          </div>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} {c.name} (fictional demo)</footer>
    </>
  )
}
