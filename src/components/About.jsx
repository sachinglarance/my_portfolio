import { useEffect, useState } from 'react'
import { codeTokens, certifications } from '../data'
import { useInView, useTilt } from '../hooks'
import ProfilePhoto from './ProfilePhoto'
import CertModal from './CertModal'

const totalChars = codeTokens.reduce((n, [t]) => n + t.length, 0)

function TypedCode() {
  const [ref, visible] = useInView(0.3)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!visible) return
    const id = setInterval(() => setCount((c) => (c >= totalChars ? (clearInterval(id), c) : c + 2)), 18)
    return () => clearInterval(id)
  }, [visible])

  let left = count
  return (
    <pre className="mono code" ref={ref}>
      {codeTokens.map(([text, cls], i) => {
        if (left <= 0) return null
        const part = text.slice(0, left)
        left -= text.length
        return <span key={i} className={cls}>{part}</span>
      })}
      <span className="caret">▋</span>
    </pre>
  )
}

export default function About() {
  const tilt = useTilt(10)
  const [cert, setCert] = useState(null)
  return (
    <section className="section" id="about">
      <div className="section-head reveal">
        <span className="eyebrow mono">01 · about_me.dart</span>
        <h2>Turning ideas into <span className="grad">smooth 60fps</span> experiences</h2>
      </div>
      <div className="about-grid">
        <div className="photo-wrap reveal">
          <div className="photo-card" ref={tilt}>
            <div className="photo-ring" />
            <ProfilePhoto className="photo" />
          </div>
          <div className="photo-chip pc-1">📱 Mobile Dev</div>
          <div className="photo-chip pc-2"><b>3+</b> yrs building apps</div>
          <div className="photo-chip pc-3">📍 Chennai, IN</div>
        </div>
        <div className="about-text reveal">
          <p>
            I'm a <b>Flutter-focused Mobile Developer with 3+ years of experience</b> building and releasing production apps
            for Android &amp; iOS. I've shipped <b>3 apps live on both the Play Store and App Store</b> across health-tech,
            automotive and NGO field operations, owning features from requirements to store release. I build with
            Clean Architecture / MVVM, write native Android modules in <b>Kotlin</b> through Platform Channels and handle
            iOS project setup in Xcode.
          </p>
          <p>
            I care about <b>performance and stability</b>. I profile UI rendering and data flows with Flutter DevTools,
            track down hidden app errors with Sentry (<b>reducing errors by ~90%</b>), add unit &amp; widget tests to catch
            regressions early, and automate releases with <b>Fastlane &amp; Jenkins</b> through Play Console, App Store Connect &amp; TestFlight.
          </p>
          <div className="about-cards">
            <div className="mini-card"><span>🎓</span><div><b>B.E. (ECE)</b><small>Sri Shanmugha College of Engineering and Technology · 2023 · CGPA 8.49</small></div></div>
            <div className="mini-card"><span>🏆</span><div><b>Leadership</b><small>Sports &amp; cultural team President · Won the overall inter-college championship</small></div></div>
            <div className="mini-card"><span>📜</span><div><b>Certifications · {certifications.issuer} ({certifications.year})</b><div className="cert-chips">{certifications.courses.map((c) => <button type="button" key={c.name} className={c.featured ? 'featured' : undefined} onClick={() => setCert(c)} title={`View ${c.name} certificate`}>{c.featured && <span aria-hidden="true">✦ </span>}{c.name}</button>)}</div></div></div>
            <div className="mini-card"><span>🗣️</span><div><b>Languages</b><small>English · Tamil</small></div></div>
          </div>
        </div>
      </div>
      <div className="editor reveal">
        <div className="editor-top">
          <i style={{ background: '#ff5f57' }} /><i style={{ background: '#febc2e' }} /><i style={{ background: '#28c840' }} />
          <span className="mono">lib/developer.dart</span>
        </div>
        <TypedCode />
      </div>
      <CertModal cert={cert} onClose={() => setCert(null)} />
    </section>
  )
}
