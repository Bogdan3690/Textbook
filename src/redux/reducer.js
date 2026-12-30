import { statusFilters } from "./constants";

const taskInitState = {
  tasks: [
    { id: 0, text: "Learn HTML and CSS", completed: true },
    { id: 1, text: "Get good at JavaScript", completed: true },
    { id: 2, text: "Master React", completed: false },
    { id: 3, text: "Discover Redux", completed: false },
    { id: 4, text: "Build amazing apps", completed: false },
  ]
};

const filtersInitState = {
  filters: {
    status: statusFilters.all,
  },
};


const taskReducer = (state = taskInitState, action) => {
  switch (action.type) {
    case "tasks/addTask":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case "tasks/deleteTask":
      return {
        ...state,
        tasks: [...state.tasks.filter((t) => t.id !== action.payload)],
      };

    case "tasks/toggleCompletedTask":
      return {
        ...state,
        tasks: state.tasks.map((t) => {
          if (t.id !== action.payload) {
            return t;
          }
          return {
            ...t,
            completed: !t.completed,
          };
        }),
      };

    default:
      break;
  }
  return state;
};


const filtersReducer = (state = taskInitState, action) => {
  switch (action.type) {

    case "tasks/setStatusFilter":
      return {
        ...state,
        filters: {
          ...state.filters,
          status: action.payload,
        },
      };

    default:
      break;
  }
  return state;
};

// export const rootReducer = (state = {}, action) => {
//     return {
//         tasks: tasksReducer(state.tasks, action),
//         filters: filtersReducer(state.filters, action),
//     }
// }

export const rootReducer = combineReducers({
    
        tasks: tasksReducer(state.tasks, action),
        filters: filtersReducer(state.filters, action),
})