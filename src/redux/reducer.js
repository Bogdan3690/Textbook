import { combineReducers } from "redux";
import { statusFilters } from "./constants";

const tasksInitState = [
    { id: 0, text: "Learn HTML and CSS", completed: true },
    { id: 1, text: "Get good at JavaScript", completed: true },
    { id: 2, text: "Master React", completed: false },
    { id: 3, text: "Discover Redux", completed: false },
    { id: 4, text: "Build amazing apps", completed: false },
  ]

const filtersInitState = {
    status: statusFilters.all,
  }


const tasksReducer = (state = tasksInitState, action) => {
  switch (action.type) {
    case "tasks/addTask":
      return [...state, action.payload]
      
    case "tasks/deleteTask":
      return state.filter((t) => t.id !== action.payload);
      
    case "tasks/toggleCompletedTask":
      return  state.map((t) => {
          if (t.id !== action.payload) {
            return t;
          }
          return {
            ...t,
            completed: !t.completed,
          };
        });

    default:
      return state;
  }
};

 const filtersReducer = (state = filtersInitState, action) => {
  switch (action.type) {
    case "filters/setStatusFilter":
      return {
          ...state,
          status: action.payload,
      };

    default:
      return state;
  }
};

// export const rootReducer = (state = {}, action) => {
//   return {
//     tasks: tasksReducer(state.tasks, action),
//     filters: filtersReducer(state.filters, action),
//   };
// };

export const rootReducer = combineReducers({
  tasks: tasksReducer,
  filters: filtersReducer,
});