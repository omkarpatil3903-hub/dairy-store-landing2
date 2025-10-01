import { useReducer, useEffect } from "react";
import { reducer, initialState } from "./reducer";
import { actionType } from "./actions";
import axios from "axios";
import { StoreContext } from "./context";

export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch({ type: actionType.SET_LOADING, payload: true });
        const response = await axios.get("http://localhost:5001/api/content");
        dispatch({
          type: actionType.SET_INITIAL_DATA,
          payload: response.data,
        });
        console.log("response data ", response.data);
        dispatch({ type: actionType.SET_LOADING, payload: false });
      } catch (err) {
        dispatch({ type: actionType.SET_LOADING, payload: false });
        console.error("Error Fetching Data: ", err);
        dispatch({
          type: actionType.SET_ERROR,
          payload: "Failed to Load Data from Server",
        });
      }
    };
    fetchData();
  }, [dispatch]);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};
