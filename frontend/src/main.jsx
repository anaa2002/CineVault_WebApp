import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { SavedListProvider } from "./context/SavedListContext.jsx";

import "./styles/global.css";
import "./styles/home.css";
import "./styles/heroBanner.css";
import "./styles/movieRow.css";
import "./styles/movieCard.css";
import "./styles/navbar.css";
import "./styles/search.css";
import "./styles/myList.css";
import "./styles/movieDetailsModal.css";
import "./styles/auth.css";
import "./styles/profile.css";
import "./styles/footer.css";
import "./styles/notFound.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SavedListProvider>
          <App />
        </SavedListProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
