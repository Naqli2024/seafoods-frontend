import { combineReducers, configureStore } from "@reduxjs/toolkit";
import AuthReducer from "../redux/AuthSlice";
import VendorReducer from "../redux/vendor/VendorSlice";
import VendorPurchaseReducer from "../redux/vendor/VendorPurchaseSlice";
import BatchReducer from "../redux/batches/BatchSlice";
import ceoDashboardReducer from "../redux/ceoDashboard";
import ZoneReducer from "../redux/ZoneSlice";

const rootReducer = combineReducers({
  authAdmin: AuthReducer,
  vendor: VendorReducer,
  vendorPurchase: VendorPurchaseReducer,
  batch:BatchReducer,
  ceoDashboard: ceoDashboardReducer,
   zone: ZoneReducer,
});

const store = configureStore({
  reducer: rootReducer,

});

export default store;
