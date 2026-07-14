const initialState = [
    { id: 1, text: "Buy groceries", completed: false },
    { id: 2, text: "Walk the dog", completed: false }
];

function todoReducer(state = initialState, action){
    switch (action.type) {
        case "addTodo":
            return [...state, action.payload];
        case "removeTodo":
            return state.filter((todo) => todo.id !== action.payload);
        case "toggleTodo":
            return state.map((todo) => {
                if (todo.id === action.payload) {
                    return { ...todo, completed: !todo.completed }
                } else {
                    return todo
                }
            })
        default:
            return state;
    }
}

export default todoReducer;