import CountUp from '../components/CountUp';
import { ArrowLink, Badge, ChipList, ExtLink, PageHeader, Section } from '../components/ui';
import { hackathons, pages, presentations, rankings } from '../data/content';
import './Achievements.css';

function RankTile({ item, lead }) {
  const sub = item.context || item.metric;
  return (
    <li className={`ach-rank${lead ? ' ach-rank--lead' : ''}`}>
      <p className="ach-rank__ordinal tabular">
        {item.prefix && <span className="ach-rank__prefix">{item.prefix}</span>}
        <CountUp value={item.rank} duration={1100} />
        {item.suffix && <span className="ach-rank__suffix">{item.suffix}</span>}
      </p>
      <div className="ach-rank__body">
        <div className="ach-rank__head">
          <h3 className="ach-rank__name">
            {item.href ? <ExtLink href={item.href}>{item.name}</ExtLink> : item.name}
          </h3>
          <Badge kind={item.badgeKind}>{item.event}</Badge>
        </div>
        <p className="ach-rank__note">{item.note}</p>
      </div>
      {sub && <p className="ach-rank__context tabular">{sub}</p>}
    </li>
  );
}

function MediaStrip({ items, columns = 2 }) {
  if (!items?.length) return null;
  return (
    <div className={`ach-media ach-media--${columns}`}>
      {items.map((m) => {
        const href = `${import.meta.env.BASE_URL}${m.src}`;
        return (
          <figure key={m.src} className="ach-media__item">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="ach-media__thumb"
              aria-label={`Open full size: ${m.caption}`}
            >
              <img src={href} alt={m.alt} loading="lazy" />
            </a>
            <figcaption className="ach-media__cap">
              <span className="eyebrow">{m.caption}</span>
              <a href={href} target="_blank" rel="noopener noreferrer" className="ach-media__open">
                Open
              </a>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

function HackathonPanel({ item }) {
  return (
    <article className="card ach-hack">
      <div className="ach-hack__top">
        <Badge kind="award">{item.award}</Badge>
        <span className="eyebrow tabular">{item.date}</span>
      </div>
      <p className="eyebrow ach-hack__meta">{item.event}</p>
      <h3 className="ach-hack__title">{item.title}</h3>
      <p className="ach-hack__summary">{item.summary}</p>
      <MediaStrip items={item.media} columns={2} />
      <ChipList items={item.tags} />
      <div className="ach-hack__link">
        {item.link && <ArrowLink to={item.link.href}>{item.link.label}</ArrowLink>}
        {item.code && <ArrowLink to={item.code.href}>{item.code.label}</ArrowLink>}
      </div>
    </article>
  );
}

function PresentationPanel({ item }) {
  return (
    <article className="card card--rule-left ach-pres">
      <div className="ach-hack__top">
        <Badge kind={item.badgeKind}>{item.badge}</Badge>
        <span className="eyebrow tabular">{item.date}</span>
      </div>
      <p className="eyebrow ach-hack__meta">{item.event}</p>
      <h3 className="ach-hack__title">{item.title}</h3>
      <p className="ach-hack__summary">{item.summary}</p>
      <MediaStrip items={item.media} columns={3} />
      <div className="ach-hack__link">
        {item.link && <ArrowLink to={item.link.href}>{item.link.label}</ArrowLink>}
        {item.secondary && <ArrowLink to={item.secondary.to}>{item.secondary.label}</ArrowLink>}
      </div>
    </article>
  );
}

export default function Achievements() {
  return (
    <>
      <PageHeader {...pages.achievements} />
      <div className="container">
        <Section num="01" label="Rankings" title="Challenge & competition rankings" id="rankings">
          <ol className="ach-ranks">
            {rankings.map((r, i) => (
              <RankTile key={r.name} item={r} lead={i === 0} />
            ))}
          </ol>
        </Section>

        <Section num="02" label="Hackathons" title="Hackathons & competitions" id="hackathons">
          <div className="ach-hacks">
            {hackathons.map((h) => (
              <HackathonPanel key={h.id} item={h} />
            ))}
          </div>
        </Section>

        <Section num="03" label="Presentations" title="Research presentations" id="presentations">
          <div className="ach-presentations">
            {presentations.map((p) => (
              <PresentationPanel key={p.id} item={p} />
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
