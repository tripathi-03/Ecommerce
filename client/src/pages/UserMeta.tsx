import { useGetUserMetaQuery } from "../../redux/api/userMetaApi";
import { CreateUserMetaForm } from "../components/CreateUserMeta";
import { EditUserMetaForm } from "../components/EditUserMeta";

export const UserMetaForm = () => {
  const { data: userMeta, isLoading } = useGetUserMetaQuery();
  console.log(userMeta, "user meta");

  if (isLoading) return <p>Loading...</p>;
  return (
    <div>
      {userMeta?.length > 0 ? (
        <div>
          <img
            src={`http://localhost:3000/${userMeta[0]?.profilePic}`}
            alt="Profile"
            style={{ width: "150px", height: "150px", borderRadius: "50%" }}
          />
          <div>
            <p>
              <strong>Address:</strong> {userMeta[0]?.addressLine1}
            </p>
            <p>
              <strong>Country:</strong> {userMeta[0]?.country}
            </p>
            <p>
              <strong>State:</strong> {userMeta[0]?.state}
            </p>
            <p>
              <strong>District:</strong> {userMeta[0]?.district}
            </p>
            <p>
              <strong>Pincode:</strong> {userMeta[0]?.pincode}
            </p>
            <p>
              <strong>Mobile Number:</strong> {userMeta[0]?.mobileNumber}
            </p>
          </div>
          <EditUserMetaForm userMeta={userMeta} />
        </div>
      ) : (
        <CreateUserMetaForm />
      )}
    </div>
  );
};
