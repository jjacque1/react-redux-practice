import { createStore } from "react-redux";
import todoReducer from "../features/todos/todosReducer";

const store = createStore(todoReducer);

export default store;


