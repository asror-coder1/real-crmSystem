import styles from "./Table.module.css";

function Table({ headers = [], data = [] }) {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index}>{header}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map(
            (
              { id, firstname, lastname, age, gender, username, role },
              index,
            ) => (
              <tr key={id}>
                <td>{index + 1}</td>
                <td>{firstname}</td>
                <td>{lastname}</td>
                <td>{age}</td>
                <td>{gender}</td>
                <td>{username}</td>
                <td>{role}</td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
