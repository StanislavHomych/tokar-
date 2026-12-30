import { useEffect, useRef, useState } from 'react'
import { MotionConfig, animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { address, direct, faq, goals, map, nick, now, pairs, profile, salonPhone, services, steps, works } from './data.js'

const ext = { target: '_blank', rel: 'noreferrer' }
const pop = { type: 'spring', stiffness: 170, damping: 17 }

const Star = ({ className }) => (
  <svg className={`star ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12C8 11 11 8 12 0z" /></svg>
)

function Badge() {
  return (
    <a className="badge" href={direct} {...ext} aria-label="Написати в Instagram">
      <svg viewBox="0 0 170 170" aria-hidden="true">
        <circle cx="85" cy="85" r="82" />
        <g className="spin">
          <path id="ring" d="M85 85m-61 0a61 61 0 1 1 122 0a61 61 0 1 1-122 0" fill="none" />
          <text><textPath href="#ring" textLength="376">КОНСУЛЬТАЦІЯ БЕЗКОШТОВНА ✦ ДІРЕКТ ✦</textPath></text>
        </g>
        <path className="heart" d="M85 106C62 91 60 79 65 72c5-7 15-6 20 3 5-9 15-10 20-3 5 7 3 19-20 34z" />
      </svg>
    </a>
  )
}

const fan = [
  { img: 'caramel', x: '-50%', rotate: -8, y: 34, tone: 'red' },
  { img: 'blond', x: '50%', rotate: 8, y: 34, tone: 'dark' },
  { img: 'contrast', x: '0%', rotate: 0, y: 0, tone: 'white' },
]

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const lift = useTransform(scrollYProgress, [0, 1], [0, -70])
  return (
    <header className="sheet hero" id="top" ref={ref}>
      <div className="blob" />
      <div className="top"><strong>Ірина Токар</strong>
        <nav><a href="#works">Роботи</a><a href="#change">До і після</a><a href="#services">Техніки</a><a href="#faq">Питання</a></nav>
        <a className="btn red small" href="#message">Записатися</a>
      </div>
      <Star className="s1" /><Star className="s2" /><Star className="s3" />
      <h1>Нарощення волосся</h1>
      <p className="lead">Майстер Ірина Токар, Hair House Celebrity, Рівне</p>
      <div className="cta"><a className="btn red" href="#message">Безкоштовна консультація</a><a className="btn" href="#works">Дивитися роботи</a></div>
      <motion.div className="fan" style={{ y: lift }}>
        {fan.map((c, i) => (
          <motion.div key={c.img} className={`card ${c.tone}`} initial={{ x: '0%', y: 320, rotate: 0 }} animate={{ x: c.x, y: c.y, rotate: c.rotate }}
            whileHover={{ y: c.y - 22, rotate: c.rotate / 2, zIndex: 3 }} transition={{ ...pop, delay: 0.1 * i }}>
            <img src={`${c.img}.jpg`} alt="" />
          </motion.div>
        ))}
        <span className="tag t1">Відтінок під ваш колір</span><span className="tag t2">Непомітні капсули</span>
        <Badge />
      </motion.div>
    </header>
  )
}

function Ribbon() {
  const words = 'ДОВЖИНА ✦ ГУСТОТА ✦ БЛИСК ✦ ІТАЛІЙСЬКА ТЕХНІКА ✦ НАНО-НАРОЩЕННЯ ✦ '
  return <div className="band" aria-hidden="true"><div className="ribbon"><div><span>{words.repeat(3)}</span><span>{words.repeat(3)}</span></div></div></div>
}

function Works() {
  const row = useRef(null)
  const go = d => row.current.scrollBy({ left: d * row.current.firstChild.offsetWidth, behavior: 'smooth' })
  return (
    <section className="works" id="works">
      <div className="wrap head"><h2>Оберіть свій відтінок</h2>
        <div className="arrows"><button aria-label="Попередні роботи" onClick={() => go(-1)}>←</button><button aria-label="Наступні роботи" onClick={() => go(1)}>→</button></div>
      </div>
      <div className="row" ref={row} tabIndex={0} aria-label="Роботи Ірини">
        {works.map((w, i) => (
          <motion.figure key={w.img} className={`card ${['white', 'red', 'dark', 'yellow'][i % 4]}`}
            initial={{ rotate: 0, y: 50 }} whileInView={{ rotate: i % 2 ? 2.5 : -2.5, y: 0 }} viewport={{ once: true, amount: 0.2 }} whileHover={{ rotate: 0, y: -10 }} transition={pop}>
            <img src={`${w.img}.jpg`} alt={`Нарощене волосся: ${w.title}`} loading="lazy" /><figcaption>{w.title}</figcaption>
          </motion.figure>
        ))}
        <a className="more" href={profile} {...ext}>Більше робіт в Instagram<b>@{nick}</b></a>
      </div>
    </section>
  )
}

function Compare({ id }) {
  const still = useReducedMotion()
  const cut = useMotionValue(50)
  const [val, setVal] = useState(50)
  const box = useRef(null)
  const touched = useRef(false)
  const clip = useTransform(cut, v => `inset(0 ${100 - v}% 0 0)`)
  const left = useTransform(cut, v => `${v}%`)
  useEffect(() => {
    if (still) return
    let a
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || touched.current) return
      a = animate(cut, [50, 82, 22, 50], { duration: 2.4, ease: 'easeInOut' })
      io.disconnect()
    }, { threshold: 0.5 })
    io.observe(box.current)
    return () => { io.disconnect(); a?.stop() }
  }, [id, still])
  return (
    <div className="compare" ref={box}>
      <img src={`${id}.jpg`} alt="Після нарощення" />
      <motion.img src={`${id}-before.jpg`} alt="До нарощення" style={{ clipPath: clip }} />
      <motion.div className="cut" style={{ left }}><span>↔</span></motion.div>
      <span className="tag before">До</span><span className="tag after">Після</span>
      <input type="range" min="0" max="100" value={val} aria-label="Порівняти до і після" onChange={e => { touched.current = true; cut.stop(); cut.set(+e.target.value); setVal(+e.target.value) }} />
    </div>
  )
}

function Change() {
  const [at, setAt] = useState(0)
  const p = pairs[at]
  return (
    <section className="change" id="change">
      <div className="wrap two">
        <div>
          <h2>До і після</h2>
          <div className="chips">{pairs.map((x, i) => <button key={x.id} aria-pressed={i === at} onClick={() => setAt(i)}>{x.tab}</button>)}</div>
          <h3>{p.title}</h3><p>{p.text}</p>
          <p className="hint">Потягніть повзунок на фото, щоб порівняти.</p>
        </div>
        <div className="card dark tilt"><Compare key={p.id} id={p.id} /></div>
      </div>
    </section>
  )
}

function Chips({ title, list, value, set }) {
  return (
    <fieldset><legend>{title}</legend>
      <div className="chips">{list.map(([label, v]) => <button type="button" key={v} aria-pressed={value === v} onClick={() => set(v)}>{label}</button>)}</div>
    </fieldset>
  )
}

function Message() {
  const [goal, setGoal] = useState(goals[2][1])
  const [hair, setHair] = useState(now[2][1])
  const [copied, setCopied] = useState(false)
  const text = `Привіт, Ірино! Хочу нарощення, щоб додати ${goal}. Зараз у мене ${hair}. Запишіть мене, будь ласка, на безкоштовну консультацію. Фото надсилаю нижче.`
  useEffect(() => setCopied(false), [text])
  const copy = () => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {})
  return (
    <section className="message" id="message">
      <div className="wrap two">
        <div>
          <h2>Запишіться за хвилину</h2>
          <Chips title="Що хочете додати" list={goals} value={goal} set={setGoal} />
          <Chips title="Що маєте зараз" list={now} value={hair} set={setHair} />
        </div>
        <div className="chat">
          <div className="who"><img src="avatar.jpg" alt="" /><span><b>Ірина</b>@{nick}</span></div>
          <motion.p key={text} className="bubble" initial={{ scale: 0.96 }} animate={{ scale: 1 }} transition={pop}>{text}</motion.p>
          <a className="btn red" href={direct} {...ext} onClick={copy}>Скопіювати й відкрити дірект</a>
          <p className="note" aria-live="polite">{copied ? 'Скопійовано. Вставте текст у дірект.' : 'Текст скопіюється, у діректі його треба вставити.'}</p>
        </div>
      </div>
    </section>
  )
}

function Float() {
  const [off, setOff] = useState(true)
  useEffect(() => {
    const on = new Set()
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? on.add(e.target) : on.delete(e.target)); setOff(on.size > 0) })
    document.querySelectorAll('.hero, .message, footer').forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])
  return <a className={`btn red float${off ? ' off' : ''}`} href="#message">Безкоштовна консультація</a>
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Ribbon />
      <main>
        <Works />
        <Change />

        <section className="wrap services" id="services">
          <h2>Техніки нарощення</h2>
          <div className="three">
            {services.map((s, i) => (
              <motion.article key={s.title} className={s.tone} initial={{ y: 60, rotate: i - 1 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.2 }} whileHover={{ y: -8, rotate: -1 }} transition={{ ...pop, delay: i * 0.08 }}>
                <Star className="" /><h3>{s.title}</h3><p>{s.text}</p>
              </motion.article>
            ))}
          </div>
          <div className="shade"><img src="strands.jpg" alt="Пасма натурального волосся різних відтінків" loading="lazy" />
            <div><h3>Відтінок вирішує все</h3><p>Дивимося не лише на «світле» чи «темне», а й на перехід кольору, структуру та щільність. Тому пасма Ірина підбирає окремо для кожної.</p></div>
          </div>
        </section>

        <section className="about">
          <div className="wrap two">
            <div className="duo">
              <div className="card white a"><img src="iryna.jpg" alt="Ірина Токар із сертифікатом у салоні" loading="lazy" /></div>
              <div className="card dark b"><img src="brushing.jpg" alt="Майстриня розчісує довге темне волосся" loading="lazy" /></div>
            </div>
            <div>
              <h2>Привіт, я Ірина</h2>
              <p>Я майстер з нарощення волосся в Hair House Celebrity. Навчалася нарощенню на мікро- та нанокапсулах і сторінку відкрила лише тоді, коли була впевнена в кожному своєму русі.</p>
              <p>Люблю, коли результат виглядає як ваше власне волосся, тільки значно довше.</p>
              <a className="btn" href={profile} {...ext}>@{nick}</a>
            </div>
          </div>
        </section>

        <section className="wrap visit">
          <h2>Як усе проходить</h2>
          <ol>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </section>

        <Message />

        <section className="wrap faq" id="faq">
          <h2>Часті питання</h2>
          <div>{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <h2>Хочете таке волосся?</h2>
          <a className="btn yellow" href={direct} {...ext}>Написати Ірині</a>
          <div className="info">
            <p><b>Hair House Celebrity</b><br /><a href={map} {...ext}>{address}</a></p>
            <p><b>Салон</b><br /><a href={`tel:+38${salonPhone.replaceAll(' ', '')}`}>{salonPhone}</a></p>
            <p><b>Instagram</b><br /><a href={profile} {...ext}>@{nick}</a></p>
          </div>
        </div>
      </footer>
      <Float />
    </MotionConfig>
  )
}
