import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadAwards, selectAward, deselectAward } from './actions/awardsActions';
import { RootState } from './store';

export interface Award {
  name: string;
  text: string;
  img: string;
  cost: number;
}

const App: React.FC = () => {
  const awards = useSelector((state: RootState) => state.awards);
  const selected = useSelector((state: RootState) => state.selected);
  const points = useSelector((state: RootState) => state.points);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadAwards() as any);
  }, [dispatch]);

  const handleCheck = (award: Award) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    if (isChecked) {
      if (points >= award.cost) {
        dispatch(selectAward(award));
      } else {
        e.target.checked = false;
      }
    } else {
      dispatch(deselectAward(award));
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
        {awards.map((award: Award) => (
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
          .filter((award: Award) => selected.includes(award.name))
          .map((award: Award) => (
            <div className="item" key={award.name}>
              <img src={award.img} alt={award.text} />
            </div>
          ))}
      </fieldset>
    </>
  );
};

export default App;