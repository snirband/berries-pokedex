import type { Berry } from '../../utils/types/pokedex.type'
import './Card.css'

function Card({
  titleCase,
  RASPBERRY_ICON,
  berry,
}: {
  titleCase: (s: string) => string
  RASPBERRY_ICON: string
  berry: Berry
}) {
  return (
    <div key={berry.id} className="card">
      <div className="card-info">
        <img src={RASPBERRY_ICON} alt="berry" className="icon" />
        <div>
          <div className="card-title">{titleCase(berry.name)}</div>
          <div className="card-sub">Firmness: {titleCase(berry.firmness?.name ?? 'n/a')}</div>
        </div>
      </div>
      <div className="card-flavors">
        {berry.flavors
          .filter((flavor) => flavor.potency > 0)
          .map((flavor) => (
            <span key={flavor.flavor.name} className="flavor">
              {titleCase(flavor.flavor.name)} {flavor.potency}
            </span>
          ))}
      </div>
    </div>
  )
}

export default Card
