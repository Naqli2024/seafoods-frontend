import { BrowserRouter } from "react-router-dom";
import App from "./App";
import ReactDOM from "react-dom/client";
import "./assets/styles/global.css";
import { Provider } from "react-redux";
import store from "./redux/store";
import { toast, ToastContainer } from "react-toastify";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Provider store={store}>
      <App />
    </Provider>
    <ToastContainer autoClose={2000} />
  </BrowserRouter>,
);
