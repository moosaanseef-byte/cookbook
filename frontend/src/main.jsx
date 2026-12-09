import React from "react";
import ReactDom from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient();

// import {AuthProvider} from "./context/AuthContext";

ReactDom.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <AuthProvider>
    <QueryClientProvider client={queryClient}>  
    <App/>
    </QueryClientProvider>  
  </AuthProvider>
  </BrowserRouter>
);