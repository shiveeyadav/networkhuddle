import Link from 'next/link';
import Seo from '../components/Seo';
import EventCard from '../components/EventCard';
import { useSite } from '../components/SiteContext';
import { FREE_VISITS, REGIONS } from '../lib/constants';
import { withSession } from '../lib/ssr';
import { query } from '../lib/db';
import { EVENT_SELECT } from '../lib/events';
import { presentEvent } from '../lib/format';

const nf = new Intl.NumberFormat('en-GB');

// A number only appears on the homepage once it is big enough to impress.
const STAT_MINIMUMS = { members: 50, joinedWeek: 5, meetingsMonth: 5 };

function Icon({ name, size = 28 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
  switch (name) {
    case 'online':
      return (
        <svg {...common}>
          <rect x="2" y="4" width="20" height="13" rx="2" />
          <path d="M8 21h8M12 17v4" />
          <circle cx="9" cy="10" r="2" />
          <circle cx="15" cy="10" r="2" />
        </svg>
      );
    case 'face2face':
      return (
        <svg {...common}>
          <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <path d="M6 2v2M10 2v2M14 2v2" />
        </svg>
      );
    case 'speed':
      return (
        <svg {...common}>
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
        </svg>
      );
    case 'community':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
          <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case 'directory':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case 'handshake':
    default:
      return (
        <svg {...common}>
          <path d="M11 17l2 2a1 1 0 0 0 3-3" />
          <path d="m14 14 2.5 2.5a1 1 0 0 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
        </svg>
      );
  }
}

const FORMAT_CARDS = [
  {
    format: 'online',
    title: 'Online',
    cta: 'I want to network online',
    text: 'Video meetings every weekday, open to all or themed: B2B, women in business, neuro-inclusive, money matters and more. Join from anywhere in the UK.',
  },
  {
    format: 'face2face',
    title: 'Face to face',
    cta: 'I want to meet people in person',
    text: 'Breakfast, brunch and evening meetings in venues near you, run by friendly regional hosts. Same format, plus coffee and a handshake.',
  },
  {
    format: 'speed',
    title: 'Speed networking',
    cta: 'I want fast connections',
    text: 'Short, timed one-to-one rounds online. Meet a dozen business owners in under an hour, then book proper follow-ups with the ones that fit.',
  },
];

export default function Home({ events, stats, deleted }) {
  const { viewer } = useSite();
  const preview = events.slice(0, 3);
  const joinHref = viewer ? '/events' : '/signup';
  const statItems = [
    { value: stats.members, min: STAT_MINIMUMS.members, label: 'Businesses registered' },
    { value: stats.joinedWeek, min: STAT_MINIMUMS.joinedWeek, label: 'Joined in the last week' },
    { value: stats.meetingsMonth, min: STAT_MINIMUMS.meetingsMonth, label: 'Meetings this month' },
    { value: REGIONS.length, min: 0, label: 'UK regions covered' },
  ].filter((item) => item.value >= item.min);

  return (
    <>
      <Seo
        title="UK business networking, online and face to face"
        description="Meet UK business owners every week at friendly online, speed and face-to-face networking meetings. Swap referrals, book 1-1s and visit up to three meetings free."
        path="/"
      />

      {deleted ? (
        <div className="container" style={{ paddingTop: 16 }}>
          <p className="alert alert-success">Your account and personal data have been deleted. Sorry to see you go.</p>
        </div>
      ) : null}

      <section className="hx-hero">
        <div className="container hx-hero-inner">
          <div>
            <span className="hx-free">★ Your first {FREE_VISITS} meetings are FREE</span>
            <h1>
              Grow your business with people who <span className="hl">actually refer you.</span>
            </h1>
            <p className="lead">
              NetworkHuddle is the UK&rsquo;s friendly, joined-up business network. Meet online, face to face or at
              speed &mdash; any meeting, any region, any day of the week.
            </p>
            <div className="btn-row">
              <Link href={joinHref} className="btn btn-lg">
                {viewer ? 'Find a meeting' : 'Book a free visit'}
              </Link>
              <Link href="/events" className="btn btn-lg btn-ghost-light">
                See all meetings
              </Link>
            </div>
            <div className="hx-trust">
              <span>No card needed</span>
              <span>Not tied to one group</span>
              <span>Cancel any time</span>
            </div>
          </div>

          <div className="hx-panel">
            <div className="hx-panel-title">
              <span>Coming up next</span>
              <span className="hx-live">Booking now</span>
            </div>
            {preview.length ? (
              preview.map((e) => (
                <Link key={e.id} href={`/events/${e.slug}`} className="hx-mini">
                  <span className={`hx-mini-date ${e.format}`}>
                    <small>{e.monthShort}</small>
                    {e.dayNum}
                  </span>
                  <span>
                    <span className="hx-mini-title">{e.title}</span>
                    <br />
                    <span className="hx-mini-meta">
                      {e.formatLabel} &middot; {e.weekdayShort} {e.timeLabel}
                    </span>
                  </span>
                </Link>
              ))
            ) : (
              <p style={{ color: '#d5e2fb' }}>New meetings are being scheduled. Check back soon.</p>
            )}
            <Link href="/events" className="hx-panel-foot">
              Browse every meeting &rarr;
            </Link>
          </div>
        </div>
      </section>

      {statItems.length >= 2 ? (
        <section className="hx-stats" aria-label="NetworkHuddle in numbers">
          <div className="container hx-stats-inner" style={{ gridTemplateColumns: `repeat(${statItems.length}, 1fr)` }}>
            {statItems.map((item) => (
              <div key={item.label}>
                <span className="hx-stat-num">{nf.format(item.value)}</span>
                <span className="hx-stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container">
          <div className="hx-head">
            <p className="eyebrow">Three ways to meet</p>
            <h2>What type of networking are you looking for?</h2>
            <p className="lead">Mix and match. Members can go to any meeting, in any format, anywhere in the UK.</p>
          </div>
          <div className="hx-formats">
            {FORMAT_CARDS.map((f) => (
              <Link key={f.format} href={`/events?format=${f.format}`} className={`hx-format ${f.format}`}>
                <span className="hx-format-icon">
                  <Icon name={f.format} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="hx-format-cta">{f.cta} &rarr;</span>
              </Link>
            ))}
          </div>
          <div className="hx-all">
            <Link href="/events" className="btn btn-blue btn-lg">
              Show me all meetings
            </Link>
          </div>
        </div>
      </section>

      <section className="section hx-rundown">
        <div className="container hx-split">
          <div>
            <p className="eyebrow" style={{ color: 'var(--mustard)' }}>
              What happens at a huddle
            </p>
            <p className="hx-split-big">
              Half social.
              <br />
              <span>Half business.</span>
            </p>
            <p className="lead">
              Nobody likes a hard sell. Our meetings are built so people get to know you first &mdash; and the
              referrals follow.
            </p>
          </div>
          <div className="hx-timeline">
            <div className="hx-tl">
              <span className="hx-tl-num">1</span>
              <div>
                <h3>Quick-fire introductions</h3>
                <p>Everyone gets a short slot to say who they are, what they do and who they would love to meet.</p>
              </div>
            </div>
            <div className="hx-tl">
              <span className="hx-tl-num">2</span>
              <div>
                <h3>Member spotlight</h3>
                <p>One member shares a story, a lesson or some expert advice. Useful, never a sales pitch.</p>
              </div>
            </div>
            <div className="hx-tl">
              <span className="hx-tl-num">3</span>
              <div>
                <h3>Breakouts and 1-1s</h3>
                <p>Small-group chats in the room, then request a proper 1-1 straight from anyone&rsquo;s profile.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Coming up</p>
              <h2>Upcoming meetings</h2>
            </div>
            <Link href="/events">See all meetings &rarr;</Link>
          </div>
          {events.length ? (
            <div className="grid grid-2">
              {events.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          ) : (
            <p className="empty">New meetings are being scheduled. Check back soon.</p>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="hx-head">
            <p className="eyebrow">Membership</p>
            <h2>Everything you need to grow your business</h2>
          </div>
          <div className="hx-pillars">
            <div className="hx-pillar">
              <span className="hx-pillar-icon">
                <Icon name="calendar" size={24} />
              </span>
              <h3>Networking meetings</h3>
              <p>Meetings most days of the week, online and face to face. Go to as many as you like.</p>
            </div>
            <div className="hx-pillar">
              <span className="hx-pillar-icon">
                <Icon name="community" size={24} />
              </span>
              <h3>A real community</h3>
              <p>Friendly, supportive business owners who know you, like you and pass you work.</p>
            </div>
            <div className="hx-pillar">
              <span className="hx-pillar-icon">
                <Icon name="directory" size={24} />
              </span>
              <h3>Member directory</h3>
              <p>Your own public profile, so new contacts and Google can find your business.</p>
            </div>
            <div className="hx-pillar">
              <span className="hx-pillar-icon">
                <Icon name="handshake" size={24} />
              </span>
              <h3>1-1 meetings</h3>
              <p>Request a 1-1 with any member in a click. That&rsquo;s where trust grows and referrals start.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="hx-cta">
            <div>
              <h2>Ready for your first huddle?</h2>
              <p>Sign up in a minute and book a free visit. Membership can wait until you&rsquo;re sure.</p>
            </div>
            <Link href={joinHref} className="btn btn-light btn-lg">
              {viewer ? 'Browse meetings' : 'Create a free account'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const getServerSideProps = withSession(async (ctx) => {
  const [{ rows }, statsRes] = await Promise.all([
    query(`${EVENT_SELECT} WHERE e.status = 'scheduled' AND e.starts_at > now() ORDER BY e.starts_at ASC LIMIT 6`),
    query(
      `SELECT
         (SELECT count(*) FROM users WHERE NOT is_suspended)::int AS members,
         (SELECT count(*) FROM users WHERE NOT is_suspended AND created_at > now() - interval '7 days')::int AS joined_week,
         (SELECT count(*) FROM events WHERE status = 'scheduled'
            AND starts_at >= date_trunc('month', now() AT TIME ZONE 'Europe/London') AT TIME ZONE 'Europe/London'
            AND starts_at < (date_trunc('month', now() AT TIME ZONE 'Europe/London') + interval '1 month') AT TIME ZONE 'Europe/London'
         )::int AS meetings_month`
    ),
  ]);
  const s = statsRes.rows[0];
  return {
    props: {
      events: rows.map(presentEvent),
      stats: { members: s.members, joinedWeek: s.joined_week, meetingsMonth: s.meetings_month },
      deleted: ctx.query.deleted === '1',
    },
  };
});
