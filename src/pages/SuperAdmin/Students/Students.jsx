import Table from "../../../ui/Table/Table";
import { AllTableHeaders } from "../../../../data/SuperAdmin";
import { useGetByRoleQuery } from "../../../app/services/userApi";
import ShowError from "../../../ui/ShowError/ShowError";
import FirstLoader from "../../../ui/FirstLoader/FirstLoader";

function Students() {
  const { data: students, isError, isLoading } = useGetByRoleQuery("STUDENT");

  if (isLoading) return <FirstLoader />;
  if (isError) return <ShowError>Something went wrong!</ShowError>;

  return (
    <div>
      <h1>STUDENTS</h1>
      <Table headers={AllTableHeaders} data={students} />
    </div>
  );
}

export default Students;
