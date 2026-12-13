import type { CSSProperties } from 'react'
import { hero, linkIcons, places, profile } from '@/lib/portfolio'
import Icon from './Icon'
import { worldMap } from '@/lib/world-map'

type Point = readonly [number, number]

// A gentle curve from a to b, bowed to the left of the direction of travel.
function arc([ax, ay]: Point, [bx, by]: Point) {
  const dx = bx - ax, dy = by - ay
  const length = Math.hypot(dx, dy)
  const cx = (ax + bx) / 2 + (dy / length) * length * 0.3
  const cy = (ay + by) / 2 - (dx / length) * length * 0.3
  return `M${ax} ${ay}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx} ${by}`
}

function at([x, y]: Point): CSSProperties {
  return { left: `${(x / worldMap.width) * 100}%`, top: `${(y / worldMap.height) * 100}%` }
}

export default function Hero() {
  const home = worldMap.places.marrakech
  const away = places.filter((place) => !place.home)

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-map" role="img" aria-label="World map with Morocco highlighted, and lines from Marrakech to Friedrichshafen in Germany and to Saudi Arabia, where I have worked">
        <img src={worldMap.src} alt="" width={worldMap.width} height={worldMap.height} />
        <svg viewBox={`0 0 ${worldMap.width} ${worldMap.height}`} aria-hidden="true">
          {away.map((place) => <path key={place.id} className="map-arc" d={arc(home, worldMap.places[place.id])} />)}
          {away.map((place) => {
            const [x, y] = worldMap.places[place.id]
            return <circle key={place.id} className="map-dot" cx={x} cy={y} r="4" />
          })}
          <circle className="map-dot is-home" cx={home[0]} cy={home[1]} r="5" />
        </svg>
        {places.map((place) => (
          <p key={place.id} className={`map-label is-${place.side}${place.home ? ' is-home' : ''}`} style={at(worldMap.places[place.id])} aria-hidden="true">
            <strong>{place.name}</strong>
            {place.detail && <span>{place.detail}</span>}
          </p>
        ))}
      </div>
      <div className="hero-fade" aria-hidden="true" />

      <div className="hero-copy">
        <h1 id="hero-title">Nouh Taha<br />Chebchoub</h1>
        <p>{hero.introduction}</p>
        <div className="hero-actions">
          <a className="button" href="#contact">Write to me</a>
          <a className="with-icon" href={profile.github} target="_blank" rel="noopener noreferrer"><Icon src={linkIcons.github} />GitHub</a>
          <a className="with-icon" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon src={linkIcons.linkedin} />LinkedIn</a>
        </div>
      </div>

      <div className="hero-portrait">
        <img src="/assets/portrait/portrait.jpeg" alt="Nouh Taha Chebchoub in profile, wearing round glasses, lit from one side against a black background" width={1438} height={1723} fetchPriority="high" />
      </div>
    </section>
  )
}
