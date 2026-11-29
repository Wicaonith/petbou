import {
  classementParTableau,
  dernierTour,
  etatClassement,
  matchJoue,
  parEquipeId,
  type Ligne,
  type Tournoi,
} from '../engine'
import { NomEquipe } from './Equipe'
import { accord, dateFr, goalAverage, LIBELLE_FORMATION } from './format'

/**
 * Bilan de fin de concours, une page A4 à imprimer ou à punaiser au club.
 *
 * Le podium d'abord, parce que c'est ce que les gens viennent regarder, puis le
 * classement complet : dans une association tout le monde veut voir sa ligne,
 * pas seulement les trois premiers.
 *
 * Quand le concours comporte plusieurs tableaux, la feuille les sépare : un
 * podium pour le tableau principal, puis un classement par tableau. Une liste
 * unique ferait voisiner le vainqueur du C et le finaliste du A comme s'ils
 * avaient disputé la même chose.
 */
export function Bilan({ tournoi }: { tournoi: Tournoi }) {
  const sections = classementParTableau(tournoi)
  const principale = sections[0]
  const plusieurs = sections.length > 1
  const podium = principale.lignes.slice(0, 3)
  const joues = tournoi.matchs.filter((m) => matchJoue(m) && m.equipeB !== null).length
  const tours = dernierTour(tournoi.matchs)
  const parId = parEquipeId(tournoi.equipes)
  const etat = etatClassement(tournoi)

  const joueursDe = (id: string) => parId.get(id)?.joueurs.map((j) => j.nom) ?? []

  return (
    <div className="bilan">
      <div className="bilan-tete">
        <div className="bilan-titre">{tournoi.nom || 'Concours'}</div>
        <div className="bilan-sous">
          {LIBELLE_FORMATION[tournoi.formation].singulier} · {tournoi.equipes.length} équipes
          {tournoi.nbTerrains !== null && ` · ${tournoi.nbTerrains} terrains`} · parties en{' '}
          {tournoi.config.butScore} points · {dateFr(tournoi.date)}
        </div>
      </div>

      {/* Une feuille punaisée au club ne dit pas quand elle a été imprimée, et
          le podium qu'elle montre a l'air d'un résultat. C'est le seul des
          trois écrans dont le lecteur ne peut pas vérifier lui-même où en est
          le concours : le bandeau est donc au-dessus du podium, pas sous le
          classement.

          « Provisoire » vaut aussi entre deux tours : les scores ont beau être
          tous saisis, il reste des parties à jouer, et c'est au résultat final
          que cette feuille sera comparée. */}
      {etat.quoi !== 'final' && (
        <div className="bilan-provisoire">
          Classement provisoire — le concours n’est pas terminé
          {etat.quoi === 'provisoire' && `, ${etat.restent} partie${accord(etat.restent)} en cours`}
        </div>
      )}

      {podium.length === 3 && plusieurs && (
        <div className="bilan-section">
          {/* « du tableau A » : l'article impose la minuscule au nom commun,
              jamais à la lettre qui désigne le tableau. */}
          Podium du {principale.titre.charAt(0).toLowerCase() + principale.titre.slice(1)}
        </div>
      )}
      {podium.length === 3 && (
        <div className="bilan-podium">
          {[podium[1], podium[0], podium[2]].map((l, i) => {
            const place = i === 1 ? 1 : i === 0 ? 2 : 3
            return (
              <div className={`marche${place === 1 ? ' premier' : ''}`} key={l.equipeId}>
                {/* Écrit en toutes lettres : « 2e » passé en majuscules donnerait « 2E ». */}
                <div className="place">
                  {place === 1 ? 'Vainqueurs' : place === 2 ? 'Deuxième' : 'Troisième'}
                </div>
                <div className="qui">
                  {joueursDe(l.equipeId).map((n) => (
                    <div key={n}>{n}</div>
                  ))}
                </div>
                <div className="bilan-detail">
                  {l.victoires} victoire{accord(l.victoires)} ·{' '}
                  {goalAverage(l.diff)}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {sections.map((section) => (
        <div key={section.titre}>
          <div className="bilan-section">
            {plusieurs ? section.titre : 'Classement complet'}
          </div>
          <TableBilan lignes={section.lignes} />
        </div>
      ))}

      <div className="bilan-pied">
        <span>
          Départage : victoires, puis goal-average (différence de points),
          <br />
          puis points marqués, puis confrontation directe.
        </span>
        <span style={{ textAlign: 'right' }}>
          {joues} partie{accord(joues)} jouée{accord(joues)} · {tours} tour
          {accord(tours)}
          <br />
          Édité le {dateFr(new Date().toISOString().slice(0, 10))}
        </span>
      </div>
    </div>
  )
}

function TableBilan({ lignes }: { lignes: Ligne[] }) {
  return (
    <table className="bilan-table">
      <thead>
        <tr>
          <th>Rang</th>
          <th style={{ textAlign: 'left' }}>Équipe</th>
          <th>J</th>
          <th>V</th>
          <th>Pour</th>
          <th>Contre</th>
          <th>Diff.</th>
        </tr>
      </thead>
      <tbody>
        {lignes.map((l) => (
          <tr key={l.equipeId}>
            <td className={l.rang <= 3 ? 'rang podium' : 'rang'}>{l.rang}</td>
            <td style={{ textAlign: 'left' }}>
              <NomEquipe equipe={l} />
            </td>
            <td>{l.joues}</td>
            <td>
              <strong>{l.victoires}</strong>
            </td>
            <td>{l.pointsPour}</td>
            <td>{l.pointsContre}</td>
            <td>{goalAverage(l.diff)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
