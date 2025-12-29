import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counterSlice";
import postsReducer from "./features/postsSlice";

const store = configureStore({
  reducer: {
    counter: counterReducer,
    posts: postsReducer,
  },
});

export default store;
