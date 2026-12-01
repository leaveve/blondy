import './SelecteurTeinte.css';

function SelecteurTeinte({ teintes, teinteChoisie, onChoisir }) {
  return (
    <div className="selecteur-teinte">
      <p>Teinte : <strong>{teinteChoisie}</strong></p>

      <div className="pastilles">
        {teintes.map(teinte => (
          <button
            key={teinte.nom}
            className={teinte.nom === teinteChoisie ? "pastille active" : "pastille"}
            style={{ backgroundColor: teinte.couleur }}
            onClick={() => onChoisir(teinte.nom)}
            title={teinte.nom}
          ></button>
        ))}
      </div>
    </div>
  );
}

export default SelecteurTeinte;