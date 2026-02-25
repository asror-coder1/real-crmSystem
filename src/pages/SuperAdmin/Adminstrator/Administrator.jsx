import Table from "../../../ui/Table/Table";
import { AllTableHeaders } from "../../../../data/SuperAdmin";
import { useGetByRoleQuery } from "../../../app/services/userApi";
import FirstLoader from "../../../ui/FirstLoader/FirstLoader";
import ShowError from "../../../ui/ShowError/ShowError";

function Administrator() {
  const { data: students, isError, isLoading } = useGetByRoleQuery("ADMINISTRATOR");

  if (isLoading) return <FirstLoader />;
  if (isError) return <ShowError>Something went wrong!</ShowError>;

  return (
    <div>
      <h1>ADMINISTRATOR</h1>
      <Table headers={AllTableHeaders} data={students} />
    </div>
  );
}

export default Administrator;
