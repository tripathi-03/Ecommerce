import { useGetUserByIdQuery } from "../../redux/api/userApi";
import { UserMetaForm } from "./UserMeta";
function Profile() {
  const styles = {
    profileContainer: {
      display: "flex",
      flexDirection: "column" as const,
      gap: "10px",
      margin: "100px",
    },
    profileDetails: {
      fontSize: "18px",
      lineHeight: "1.5",
    },
  };

  const userId = localStorage.getItem("userId"); // Get userId directly from local storage
  const { data, error, isLoading } = useGetUserByIdQuery(userId ?? "");
  console.log(data);
  return (
    <div className="container">
      <h1>My Profile</h1>
      <aside>
        <div style={styles.profileContainer}>
          <div style={styles.profileDetails}>
            <h2>Name: {data?.data?.name}</h2>
            <h3>Email: {data?.data?.email}</h3>
          </div>
        </div>
      </aside>
      <UserMetaForm />
    </div>
  );
}

export default Profile;
