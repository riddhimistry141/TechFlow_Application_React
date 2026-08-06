//import { useState } from 'react'
//import Button from "./components/common/Button";
//import { useState } from "react";
//import Input from "./components/common/Input";
//import './index.css'
import AppRoutes from "./routes/AppRoutes";
import { LoadingProvider } from "./context/LoadingContext";
import GlobalLoader from "./components/common/GlobalLoader";

// Root application component.
// This wraps the app in a global loading provider and renders the route tree.
function App() {
  return (
    <LoadingProvider>
      <GlobalLoader />
      <AppRoutes />
    </LoadingProvider>
  );
}

export default App;
