import { Toaster } from "@/components/ui/sonner";
import AppRoutes from "./routes/AppRoutes";
import { Provider } from "react-redux";
import { store } from "./store/store";

function App() {
  return (
    <Provider store={store}>
      <AppRoutes />
      <Toaster theme="light" position="top-right" />
    </Provider>
  );
}

export default App;
