/* Section « Vous ne trouvez pas ? Quelqu'un vous répond » (bloc bleu)
   variant "visual" : Home (photo à gauche) · variant "contact" : Liste (carte contact à droite) */
import { Clock, Mail, Phone } from 'lucide-react'
import { Button } from './ui'

export default function CallbackSection({ variant }: { variant: 'visual' | 'contact' }) {
  const text =
    variant === 'visual'
      ? 'Séminaire, convention, assemblée générale, lancement, dîner : huit typologies, de 10 à 258 personnes, dans des lieux que vos invités n’ont jamais vus.'
      : 'Dites-nous en une phrase ce que vous cherchez : l’assistant interroge les mêmes disponibilités que cette page. Si la réponse demande un arbitrage, un interlocuteur vous rappelle, réponse sous 2 heures ouvrées.'

  const copy = (
    <div className="relative flex flex-1 flex-col gap-8 text-fg-inverted">
      <div className="flex flex-col gap-4">
        <h2 className="h2">Vous ne trouvez pas ?<br />Quelqu’un vous répond</h2>
        <p className="t-lg">{text}</p>
      </div>
      <div className="flex gap-3">
        <Button arrow>Être rappelé</Button>
        <Button variant="on-dark">Nous contacter</Button>
      </div>
    </div>
  )

  return (
    // Home : fond gris clair autour du bloc (Figma 301:11688)
    <section className={variant === 'visual' ? 'bg-surface py-20' : 'py-20'}>
      <div className="container-us relative flex items-center gap-20 overflow-hidden rounded-[32px] bg-brand p-20">
        {variant === 'visual' ? (
          <>
            <img src="/images/deco/rappel-ligne.svg" alt="" className="absolute left-[103px] top-[-154px] h-[172px] w-[240px] -scale-y-100" />
            <img src="/images/deco/rappel-symbole.svg" alt="" className="absolute left-[175px] top-[34px] size-24 rotate-180 -scale-y-100" />
            <img src="/images/deco/rappel-ligne.svg" alt="" className="absolute left-[103px] top-[350px] h-[172px] w-[240px]" />
            <div className="relative flex-1 self-stretch">
              <img src="/images/photos/accueil-comptoir.jpg" alt="" className="absolute inset-0 size-full rounded-2xl object-cover" />
            </div>
            {copy}
          </>
        ) : (
          <>
            <img src="/images/deco/contact-s2.svg" alt="" className="pointer-events-none absolute left-[694px] top-0 h-[425px] w-[506px]" />
            {copy}
            <div className="relative flex w-[480px] shrink-0 items-center gap-5 rounded-3xl bg-default p-5">
              <img src="/images/people/malik.png" alt="" className="size-[143px] rounded-2xl object-cover" />
              <div className="flex flex-col gap-4">
                <div>
                  <p className="h3 text-fg-brand">Malik Bouzid</p>
                  <p className="t-sm text-fg-secondary">Event Maker</p>
                </div>
                <div className="flex flex-col gap-1.5 t-sm text-fg">
                  <span className="flex items-center gap-2"><Phone size={16} className="text-fg-secondary" />+33 1 58 78 20 12</span>
                  <span className="flex items-center gap-2"><Mail size={16} className="text-fg-secondary" />m.bouzid@urbanstation.fr</span>
                  <span className="flex items-center gap-2"><Clock size={16} className="text-fg-secondary" />Réponse sous 2 h ouvrées</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
