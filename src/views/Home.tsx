import { DayRoute } from "@/components/DayRoute";
import { ExperienceArt } from "@/components/ExperienceArt";
import { PriceTag } from "@/components/PriceTag";
import { Rail } from "@/components/Rail";
import { RegisterButton } from "@/components/RegisterButton";
import { Reveal } from "@/components/Reveal";
import { Scene } from "@/components/Scene";
import { SilkRibbon } from "@/components/SilkRibbon";
import { RichText, SmartLink } from "@/components/links";
import { getContent } from "@/content";
import type { City } from "@/content/types";
import { site, type Locale } from "@/site";

const route: City[] = ["shanghai", "hangzhou", "chengdu"];

export function Home({ locale }: { locale: Locale }) {
  const { home, days, cities, kinds, ui } = getContent(locale);
  const otherLanguage = locale === "en" ? "zh-CN" : "en";
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/icon-512.png`,
    email: site.email,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />

      <section className="hero">
        <Scene name="hero" />
        <SilkRibbon />
        <div className="hero__text">
          {home.kicker && <p className="hero__kicker">{home.kicker}</p>}
          <h1>
            {home.title.map((line) => (
              <span key={line}>
                <span>{line} </span>
              </span>
            ))}
          </h1>
          <p className="hero__lead">{home.lead}</p>
          <PriceTag price={home.price} />
          <div className="hero__actions">
            <RegisterButton locale={locale} />
            <SmartLink href="/program" locale={locale} className="button button--quiet">
              {home.itineraryLink}
            </SmartLink>
          </div>
        </div>
      </section>

      <section className="wrap intro">
        <Reveal>
          <dl className="intro__facts">
            {home.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="wrap why">
        <h2>{home.why.title}</h2>
        <ul>
          {home.why.items.map((item) => (
            <li key={item.title}>
              <Reveal>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="cities" aria-labelledby="cities-title">
        <h2 id="cities-title" className="visually-hidden">
          {home.citiesTitle}
        </h2>
        {route.map((key) => {
          const city = cities[key];
          return (
            <article key={key} className={`city city--${key}`}>
              <div className="city__panel">
                <Scene name={key} />
                <div className="city__text">
                  <h3>
                    {city.name}{" "}
                    <span lang={otherLanguage} aria-hidden="true">
                      {city.otherName}
                    </span>
                  </h3>
                  <p className="city__nights">{[city.theme, city.nights].filter(Boolean).join(" · ")}</p>
                  <p>{city.summary}</p>
                  {(city.host || city.arrive) && (
                    <ul>
                      {city.arrive && <li>{city.arrive}</li>}
                      {city.host && <li>{city.host}</li>}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="wrap section days" aria-labelledby="days-title">
        <Reveal>
          <div className="section__head">
            <h2 id="days-title">{home.board.title}</h2>
            <p>{home.board.hint}</p>
          </div>
          <DayRoute
            label={home.board.label}
            previous={home.board.previous}
            next={home.board.next}
            days={days.map((day, i) => ({
              city: day.city,
              title: day.title,
              body: day.body,
              heading: home.board.day(i + 1, cities[day.city].name),
              kinds: day.kinds?.map((kind) => kinds[kind]),
            }))}
            cities={route.map((key) => ({ key, name: cities[key].name, nights: cities[key].nights }))}
          />
          <p className="days__note">{home.board.note}</p>
        </Reveal>
      </section>

      <section className="experiences">
        <div className="section__head">
          <h2>{home.experiences.title}</h2>
          <p>{home.experiences.lead}</p>
        </div>
        <Rail label={home.experiences.title} previous={home.experiences.previous} next={home.experiences.next}>
          <ul>
            {home.experiences.items.map((item) => (
              <li key={item.art}>
                <Reveal>
                  <ExperienceArt kind={item.art} alt={item.alt} />
                  <p className="experiences__city">{cities[item.city].name}</p>
                  <h3>{item.name}</h3>
                  <p>{item.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Rail>
      </section>

      <section className="wrap section money">
        <div className="section__head">
          <h2>{home.money.title}</h2>
          <p>{home.money.lead}</p>
        </div>
        <div className="money__cards">
          <div className="money__price">
            <PriceTag price={home.price} />
            <h3>{home.money.included.title}</h3>
            <ul>
              {home.money.included.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{home.money.included.not}</p>
            <SmartLink href="/program#included" locale={locale} className="button button--quiet">
              {home.money.included.more}
            </SmartLink>
          </div>
          <div className="money__awards">
            <h3>{home.money.awards.title}</h3>
            <p>{home.money.awards.body}</p>
            <dl>
              {home.money.awards.items.map((item) => (
                <div key={item.name}>
                  <dt>{item.name}</dt>
                  <dd>{item.amount}</dd>
                </div>
              ))}
            </dl>
            <p>{home.money.awards.note}</p>
            <SmartLink href="/program#scholarship" locale={locale} className="button button--light">
              {home.money.awards.more}
            </SmartLink>
          </div>
        </div>
      </section>

      <section className="campus">
        <div className="section__head">
          <h2>{home.campus.title}</h2>
          <p>{home.campus.lead}</p>
        </div>
        <ul>
          {home.campus.items.map((item) => (
            <li key={item.title}>
              <p>{item.tag}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
        <SmartLink href="/about#hosts" locale={locale} className="button button--quiet">
          {home.campus.more}
        </SmartLink>
      </section>

      <section className="wrap section split">
        <h2>{home.parents.title}</h2>
        <div>
          <dl className="answers">
            {home.parents.items.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>
                  <RichText text={item.body} locale={locale} />
                </dd>
              </div>
            ))}
          </dl>
          <SmartLink href="/safety" locale={locale} className="button button--quiet">
            {home.parents.more}
          </SmartLink>
        </div>
      </section>

      <section className="status">
        <div className="section__head">
          <h2>{home.status.title}</h2>
          <p>{home.status.lead}</p>
        </div>
        <div className="status__groups">
          {home.status.groups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <dl>
                {group.rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>
                      <RichText text={row.value} locale={locale} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className="closing">
        <Reveal>
          <h2>{home.closing.title}</h2>
          <p>{home.closing.body}</p>
          <RegisterButton locale={locale} className="button--light" />
          <p className="closing__more">
            <SmartLink href="/contact" locale={locale}>
              {home.closing.more}
            </SmartLink>
          </p>
          <p className="closing__note">
            {ui.registerNote}
            <br />
            {home.closing.email} <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
