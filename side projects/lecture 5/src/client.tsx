import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

interface Award {
  name: string;
  text: string;
  img: string;
  cost: number;
}

const App: React.FC = () => {
  const [awards, setAwards] = useState<Award[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [points, setPoints] = useState(2000);

  useEffect(() => {
    fetch('/awards.json')
      .then((response) => response.json())
      .then(setAwards);
  }, []);

  const handleCheck = (award: Award) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    if (isChecked) {
      if (points >= award.cost) {
        setPoints(points - award.cost);
        setSelected([...selected, award.name]);
      } else {
        e.target.checked = false;
      }
    } else {
      setPoints(points + award.cost);
      setSelected(selected.filter((name) => name !== award.name));
    }
  };

  return (
    <>
      <h1>Выбор призов</h1>
      <p>Поздравляем! Вы победили в капитал-шоу "Море чудес" и набрали <span id="start-points">2000</span> очков!</p>
      <p>Эти очки можно потратить, чтобы получить следующие призы:</p>
      <p>Доступные очки: <span id="current-points">{points}</span></p>

      <fieldset id="award-list">
        <legend>Доступные награды</legend>
        {awards.map((award) => (
          <div className="check-item" key={award.name}>
            <input
              type="checkbox"
              id={award.name}
              name={award.name}
              checked={selected.includes(award.name)}
              onChange={handleCheck(award)}
            />
            <label htmlFor={award.name}>{`${award.text} : ${award.cost} баллов`}</label>
          </div>
        ))}
      </fieldset>

      <fieldset id="chosen-list">
        <legend>Выбрано</legend>
        {awards
          .filter((award) => selected.includes(award.name))
          .map((award) => (
            <div className="item" key={award.name}>
              <img src={award.img} alt={award.text} />
            </div>
          ))}
      </fieldset>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<App />);
