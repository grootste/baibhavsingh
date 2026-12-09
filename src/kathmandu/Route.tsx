import { cn } from '../lib/cn'
import { RouteMapArt } from './art/routeMap'
import { legend, route, stops } from './content'

/**
 * Page 2: route and ride stops (design board 02, visitor version).
 * Each stop links to the matching section of the old page, which follows it.
 */
export function Route() {
  return (
    <section id="route" aria-labelledby="route-title" className="k-route">
      <div className="k-route__inner">
        <header className="k-route__head">
          <div>
            <p className="k-eyebrow">{route.eyebrow}</p>
            <h2 id="route-title">{route.title}</h2>
          </div>
          <p className="k-route__lead">{route.lead}</p>
        </header>

        <div className="k-route__body">
          <figure className="k-map">
            <svg
              viewBox="0 0 620 820"
              role="img"
              aria-label="Map of the ride: Thamel, Chhetrapati, the Bishnumati bridge, Ring Road and Swayambhu hill, with numbered hoardings along the way"
            >
              <RouteMapArt />
            </svg>
            <figcaption>
              <ul className="k-legend">
                {legend.map((item) => (
                  <li key={item.label}>
                    <span className={cn('k-legend__key', item.round && 'is-round')} style={{ background: item.color }} aria-hidden="true" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>

          <ol className="k-stops">
            {stops.map((stop) => (
              <li key={stop.n} className={cn('k-stop', stop.main && 'is-main')}>
                <span className="k-stop__n" style={{ color: stop.color }} aria-hidden="true">
                  {stop.n}
                </span>
                <div className="k-stop__body">
                  <h3>
                    {stop.title} <span>· {stop.place}</span>
                  </h3>
                  <p>{stop.line}</p>
                  <a href={stop.link.href}>
                    {stop.link.label}
                    <span aria-hidden="true"> →</span>
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
