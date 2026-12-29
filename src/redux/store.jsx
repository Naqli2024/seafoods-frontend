import { combineReducers, configureStore } from "@reduxjs/toolkit";
import AuthReducer from "../redux/AuthSlice";
import VendorReducer from "../redux/vendor/VendorSlice";
import VendorPurchaseReducer from "../redux/vendor/VendorPurchaseSlice";
import BatchReducer from "../redux/batches/BatchSlice";

const rootReducer = combineReducers({
  authAdmin: AuthReducer,
  vendor: VendorReducer,
  vendorPurchase: VendorPurchaseReducer,
  batch:BatchReducer,
  
});

const store = configureStore({
  reducer: rootReducer,

});

export default store;
