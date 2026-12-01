import './SelecteurQuantite.css';

function SelecteurQuantite({ quantite, max, onChange }) {
  return (
    <div className="selecteur-quantite">
      <button onClick={() => onChange(quantite - 1)} disabled={quantite <= 1}>
        -
      </button>
      <span>{quantite}</span>
      <button onClick={() => onChange(quantite + 1)} disabled={quantite >= max}>
        +
      </button>
    </div>
  );
}

export default SelecteurQuantite;