import { artistPath, linksOf, type Artist } from "../data";
import { Arrow } from "./Arrow";
import { Band } from "./Band";

type Props = {
  /** Artists with an optional role (their general role, or their role on a release). */
  people: { artist: Artist; role: string }[];
  /** People without a profile page: name and role, no links. */
  guests?: { name: string; role: string }[];
};

/** One line per artist: name (to the artist page), role if known, external profiles. */
export function ArtistList({ people, guests = [] }: Props) {
  if (people.length === 0 && guests.length === 0) return null;

  return (
    <Band heading="Artists">
      <ul className="people">
        {people.map(({ artist, role }) => (
          <li key={artist.slug} className="person">
            <a className="person__name follow__link" href={artistPath(artist)}>
              {artist.name}
            </a>
            {role && <span className="person__role">{role}</span>}
            <span className="person__links">
              {linksOf(artist).map(({ label, url, handle }) => (
                <a
                  key={url}
                  className="person__link"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${artist.name} on ${label}${handle ? ` (@${handle})` : ""} (opens in a new tab)`}
                >
                  {label}
                  {handle && <span className="person__handle">@{handle}</span>}
                  <Arrow />
                </a>
              ))}
            </span>
          </li>
        ))}
        {guests.map(({ name, role }) => (
          <li key={name} className="person">
            <span className="person__name">{name}</span>
            <span className="person__role">{role}</span>
          </li>
        ))}
      </ul>
    </Band>
  );
}
