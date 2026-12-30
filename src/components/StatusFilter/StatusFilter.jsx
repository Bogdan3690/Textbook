import { Button } from "../Button/Button";
import css from "./StatusFilter.module.css";
import { useDispatch, useSelector } from "react-redux"
import { statusFilters } from "../../redux/constants.js"
import { getStatusFilter } from "../../redux/selectors.js";
import { setStatusFilter } from "../../redux/actions.js";

export const StatusFilter = () => {
  const dispatch = useDispatch()
  
  const filter = useSelector(getStatusFilter)

  const onFilter = (filter) => {
    dispatch(setStatusFilter(filter))
  }
  return (
    <div className={css.wrapper}>
      <Button selected={filter === statusFilters.all} onClick={() => onFilter(StatusFilter.all)}>All</Button>
      <Button selected={filter === statusFilters.active} onClick={() => onFilter(StatusFilter.active)}>Active</Button>
      <Button selected={filter === statusFilters.completed} onClick={() => onFilter(StatusFilter.completed)}>Completed</Button> 
    </div>
  );
};
