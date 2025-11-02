import { Award } from '../App';

export const loadAwards = () => async (dispatch: any) => {
  const response = await fetch('/awards.json');
  const awards = await response.json();
  dispatch({ type: 'LOAD_AWARDS', payload: awards });
};

export const selectAward = (award: Award) => ({
  type: 'SELECT_AWARD',
  payload: award,
});

export const deselectAward = (award: Award) => ({
  type: 'DESELECT_AWARD',
  payload: award,
});