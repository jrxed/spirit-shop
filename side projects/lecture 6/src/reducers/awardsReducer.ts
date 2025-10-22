import { Award } from '../App';

interface AwardsState {
  awards: Award[];
  selected: string[];
  points: number;
}

const initialState: AwardsState = {
  awards: [],
  selected: [],
  points: 2000,
};

const awardsReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'LOAD_AWARDS':
      return { ...state, awards: action.payload };
    case 'SELECT_AWARD':
      return {
        ...state,
        selected: [...state.selected, action.payload.name],
        points: state.points - action.payload.cost,
      };
    case 'DESELECT_AWARD':
      return {
        ...state,
        selected: state.selected.filter((name) => name !== action.payload.name),
        points: state.points + action.payload.cost,
      };
    default:
      return state;
  }
};

export default awardsReducer;