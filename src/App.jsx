import { Route, Routes } from "react-router-dom";
import Public from "./pages/public/Public";
import Auth from "./pages/auth/auth";
import Home from "./home/Home";
import NotFound from "./pages/NotFound/NotFound";
import SuperAdmin from "./pages/SuperAdmin/SuperAdmin";
import Admins from "./pages/SuperAdmin/Admins/Admins";
import Students from "./pages/SuperAdmin/Students/Students";
import All from "./pages/SuperAdmin/All/All";
import Teachers from "./pages/SuperAdmin/Teachers/Teachers";
import Adminstrator from "./pages/SuperAdmin/Adminstrator/Administrator";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Public />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/super-admin" element={<SuperAdmin />}>
          <Route index element={<All />} />
          <Route path="admins" element={<Admins />} />
          <Route path="students" element={<Students />} />
        </Route>

        <Route path="/super-admin" element={<SuperAdmin />}>
          <Route index element={<All />} />
          <Route path="admins" element={<Admins />} />
          <Route path="students" element={<Students />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="administrators" element={<Adminstrator />} />
        </Route>

        <Route path="/home" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
