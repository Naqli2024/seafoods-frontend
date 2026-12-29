import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import CEODashboardPage from "./pages/CEODashboardPage";
import ProcurementManagementPage from "./pages/ProcurementManagementPage";
import VendorManagementPage from "./pages/VendorManagementPage";
import ProcessingPlantPage from "./pages/ProcessingPlantPage";
import BatchFlowAndStoresPage from "./pages/BatchFlowAndStoresPage";
import PlantFloorsDepartmentsAndSlipsPage from "./pages/PlantFloorsDepartmentsAndSlipsPage";
import InventoryAndColdStoragePage from "./pages/InventoryAndColdStoragePage";
import PlantZoneMapPage from "./pages/PlantZoneMapPage";
import PurchasePage from "./pages/PurchasePage";
import ReceivingAreaPage from "./pages/ReceivingAreaPage";
import PeelingCleaningAreaPage from "./pages/PeelingCleaningAreaPage";
import PreProcessingAreaPage from "./pages/PreProcessingAreaPage";
import ProcessingAreaGradingPage from "./pages/ProcessingAreaGradingPage";
import FreezingAreaPage from "./pages/FreezingAreaPage";
import PackingAreaPage from "./pages/PackingAreaPage";
import WarehousePage from "./pages/WarehousePage";
import ExportOrdersPage from "./pages/ExportOrdersPage";
import OrderLifecycleAndFundingPage from "./pages/OrderLifecycleAndFundingPage";
import ShippingAndConsignmentManagementPage from "./pages/ShippingAndConsignmentManagementPage";
import LivePAndLPage from "./pages/LivePAndLPage";
import ProductionRunAndOrderPAndLPage from "./pages/ProductionRunAndOrderPAndLPage";
import FinanceAndLCControlPage from "./pages/FinanceAndLCControlPage";
import LabourManagementPage from "./pages/LabourManagementPage";
import ColdStorageManagementPage from "./pages/ColdStorageManagementPage";
import WasteManagementPage from "./pages/WasteManagementPage";
import QualityAssuranceQAQCPage from "./pages/QualityAssuranceQAQCPage";
import ComplianceAndCertificatesPage from "./pages/ComplianceAndCertificatesPage";
import GatePassAndSecurityPage from "./pages/GatePassAndSecurityPage";
import Login from "./pages/Login";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<Layout />}>
        {/* <Route index element={<Navigate to="/dashboard" replace />} /> */}
        <Route path="/dashboard" element={<CEODashboardPage />} />
        <Route path="procurement" element={<ProcurementManagementPage />} />
        <Route path="vendors" element={<VendorManagementPage />} />
        <Route path="processing" element={<ProcessingPlantPage />} />
        <Route path="flow" element={<BatchFlowAndStoresPage />} />
        <Route path="floors" element={<PlantFloorsDepartmentsAndSlipsPage />} />
        <Route path="inventory" element={<InventoryAndColdStoragePage />} />
        <Route path="zmap" element={<PlantZoneMapPage />} />
        <Route path="zpurchase" element={<PurchasePage />} />
        <Route path="zreceiving" element={<ReceivingAreaPage />} />
        <Route path="zpeeling" element={<PeelingCleaningAreaPage />} />
        <Route path="zprep" element={<PreProcessingAreaPage />} />
        <Route path="zprocessing" element={<ProcessingAreaGradingPage />} />
        <Route path="zfreezing" element={<FreezingAreaPage />} />
        <Route path="zpacking" element={<PackingAreaPage />} />
        <Route path="zwarehouse" element={<WarehousePage />} />
        <Route path="orders" element={<ExportOrdersPage />} />
        <Route path="lifecycle" element={<OrderLifecycleAndFundingPage />} />
        <Route
          path="shipping"
          element={<ShippingAndConsignmentManagementPage />}
        />
        <Route path="pnl" element={<LivePAndLPage />} />
        <Route path="prodrun" element={<ProductionRunAndOrderPAndLPage />} />
        <Route path="finance" element={<FinanceAndLCControlPage />} />
        <Route path="labour" element={<LabourManagementPage />} />
        <Route path="coldstorage" element={<ColdStorageManagementPage />} />
        <Route path="waste" element={<WasteManagementPage />} />
        <Route path="qaqc" element={<QualityAssuranceQAQCPage />} />
        <Route path="compliance" element={<ComplianceAndCertificatesPage />} />
        <Route path="gatepass" element={<GatePassAndSecurityPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
