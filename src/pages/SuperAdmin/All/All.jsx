import { AllTableHeaders } from "../../../../data/SuperAdmin";
import { useGetUserQuery } from "../../../app/services/userApi";
import FirstLoader from "../../../ui/FirstLoader/FirstLoader";
import Table from "../../../ui/Table/Table";
import styles from "./All.module.css";
import ShowError from "../../../ui/ShowError/ShowError";

function All() {
  const { data: users, isLoading, isError } = useGetUserQuery();

  if (isLoading) return <FirstLoader />;
  if (isError) return <ShowError>Something went wrong!</ShowError>;
  return (
    <div className={styles.container}>
      <h1>All users</h1>

      <Table headers={AllTableHeaders} data={users} />
    </div>
  );
}

export default All;
