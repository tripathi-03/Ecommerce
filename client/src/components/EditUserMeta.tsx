import toast from "react-hot-toast";
import {
  useGetUserMetaQuery,
  useUpdateUserMetaMutation,
} from "../../redux/api/userMetaApi";
import "../styles/userMeta.css";

export const EditUserMetaForm = () => {
  const { data: userMeta, isLoading } = useGetUserMetaQuery();
  const [updateUserMeta] = useUpdateUserMetaMutation();

  if (isLoading) return <p>Loading...</p>;
  if (!userMeta) return <p>No user meta found</p>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userId = localStorage.getItem("userId");
    if (userId) formData.append("userId", userId);
    formData.set("profilePic", e.target.profilePic.files[0]);

    try {
      await updateUserMeta(formData).unwrap();
      toast.success("Updated Successfully");
      window.location.reload();
    } catch (error) {
      toast.error(error.data.errors[0].message);
    }
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      <label>Profile Picture:</label>
      <input type="file" name="profilePic" accept="image/*" required />

      <label>Address Line 1:</label>
      <input
        name="addressLine1"
        defaultValue={userMeta.addressLine1}
        placeholder="Enter address"
        required
      />

      <label>Country:</label>
      <input
        name="country"
        defaultValue={userMeta.country}
        placeholder="Enter country"
        required
      />

      <label>State:</label>
      <input
        name="state"
        defaultValue={userMeta.state}
        placeholder="Enter state"
        required
      />

      <label>District:</label>
      <input
        name="district"
        defaultValue={userMeta.district}
        placeholder="Enter district"
        required
      />

      <label>Pincode:</label>
      <input
        name="pincode"
        defaultValue={userMeta.pincode}
        placeholder="Enter pincode"
        required
      />

      <label>Mobile Number:</label>
      <input
        name="mobileNumber"
        defaultValue={userMeta.mobileNumber}
        placeholder="Enter mobile number"
        required
      />

      <button type="submit">Update</button>
    </form>
  );
};
