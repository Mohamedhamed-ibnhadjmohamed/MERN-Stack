// Français : Composant d'en-tête réutilisable recevant un titre et un sous-titre.
// Derja : El Header hedha composant basit yakhdha titre w sous-titre w yaffichihom.

// Français : Date calculée une fois au chargement du module, au format français.
// Derja : Na7sbou date marra wa7da ki ychargi el module, b format français.
const dateDuJour = new Date().toLocaleDateString('fr-FR', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

function Header({ titre, sousTitre }) {
  return (
    // Un seul élément racine : la balise <header>.
    // Élément wa7ed bark f racine, kima teb9a JSX.
    <header className="header">
      <h1>{titre}</h1>
      <p>{sousTitre}</p>
      {/* Accolades pour injecter la date JavaScript dans le JSX. */}
      {/* Accolades bech n7ottou date elli 7sebnaha b JavaScript fel JSX. */}
      <small className="header-date">Date de la session : {dateDuJour}</small>
    </header>
  );
}

export default Header;
