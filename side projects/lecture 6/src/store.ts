import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import awardsReducer from './reducers/awardsReducer';

const store = createStore(awardsReducer, applyMiddleware(thunk));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;