import AdminPanel from "../../layout/Dashboard/Dashboard";
import { superAdminMenu } from "../../../data/SuperAdmin";

function SuperAdmin() {
  // const state = useSelector((state) => state.auth);

  return <AdminPanel menuData={superAdminMenu} />;
}

export default SuperAdmin;
