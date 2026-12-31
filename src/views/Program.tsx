import { Blocks } from "@/components/Blocks";
import { ExperienceArt } from "@/components/ExperienceArt";
import { RegisterButton } from "@/components/RegisterButton";
import { Reveal } from "@/components/Reveal";
import { Scene } from "@/components/Scene";
import { SmartLink } from "@/components/links";
import { getContent } from "@/content";
import type { City } from "@/content/types";
import type { Locale } from "@/site";

const route: City[] = ["shanghai", "hangzhou", "chengdu"];

export function Program({ locale }: { locale: Locale }) {
  const { program, days, cities, kinds, ui } = getContent(locale);
  const numbered = days.map((day, i) => ({ ...day, n: i + 1 }));

  return (
    <>
      <div className="page-head">
        <h1>{program.title}</h1>
        <p className="page-head__lead">{program.lead}</p>
        <nav className="jump" aria-label={program.jump.label}>
          <ul>
            {program.jump.links.map((link) => (
              <li key={link.href}>
                <SmartLink href={link.href} locale={locale}>
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <p className="notice">{program.draft}</p>
      </div>
      <div className="itineraries" id="itinerary">
        {route.map((key) => {
          const city = cities[key];
          return (
            <section key={key} className="itinerary" aria-labelledby={key}>
              <header className={`itinerary__head itinerary__head--${key}`}>
                <Scene name={key} />
                <div>
                  <h2 id={key}>{city.name}</h2>
                  <p>{[city.nights, city.arrive].filter(Boolean).join(" · ")}</p>
                  {city.host && <p>{city.host}</p>}
                </div>
              </header>
              <ol>
                {numbered
                  .filter((day) => day.city === key)
                  .map((day) => (
                    <li key={day.n} value={day.n}>
                      <Reveal>
                        <span className={`stone ${day.n % 2 ? "stone--black" : "stone--white"}`} aria-hidden="true">
                          {day.n}
                        </span>
                        <div>
                          <h3>
                            <span className="visually-hidden">{program.dayLabel(day.n)}: </span>
                            {day.title}
                          </h3>
                          {day.kinds && (
                            <ul className="kinds">
                              {day.kinds.map((kind) => (
                                <li key={kind}>{kinds[kind]}</li>
                              ))}
                            </ul>
                          )}
                          <dl>
                            {day.plan.map((part) => (
                              <div key={part.time}>
                                <dt>{part.time}</dt>
                                <dd>{part.what}</dd>
                              </div>
                            ))}
                          </dl>
                          {day.art && <ExperienceArt kind={day.art} alt="" />}
                        </div>
                      </Reveal>
                    </li>
                  ))}
              </ol>
            </section>
          );
        })}
      </div>
      <div className="wrap itinerary-notes">
        {[program.pace, program.cost, program.included, program.scholarship].map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{section.title}</h2>
            <div className="prose">
              <Blocks blocks={section.blocks} locale={locale} />
              {section.id === "cost" && (
                <>
                  <RegisterButton locale={locale} />
                  <p className="fine-print">{ui.registerNote}</p>
                </>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
