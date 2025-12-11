import { createBrowserRouter } from "react-router-dom";
// import PdfGenerator from "./pages/PdfGenerator";
import LandingPage from "./pages/LandingPage";
import CertificateGeneratorPage from "./pages/CertificateGeneratorPage";
import CertificateList from "./pages/CertificateList";
import AdminPageLayout from "./layout/AdminPageLayout";
import BrandList from "./pages/BrandList";

const routes = [
  // {
  //   path: "/",
  //   element: <LandingPage />,
  // },
  {
    path: "/admin",
    element: <AdminPageLayout />, // <LandingPage />,
    children: [
      {
        path: "",
        element: <CertificateGeneratorPage />
      },
      {
        path: "list",
        element: <CertificateList />
      },
      {
        path: "brands",
        element: <BrandList />
      }
    ]
  },
];

const router = createBrowserRouter(routes);

export default router;
