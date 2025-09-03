import toast from "react-hot-toast";
import { useCreateUserMetaMutation } from "../../redux/api/userMetaApi";
import "../styles/userMeta.css";

export const CreateUserMetaForm = () => {
  const [createUserMeta] = useCreateUserMetaMutation();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userId = localStorage.getItem("userId");
    if (userId) formData.append("userId", userId);
    formData.set("profilePic", e.currentTarget.profilePic.files[0]);

    try {
      await createUserMeta(formData).unwrap();
      toast.success("User Meta Created Successfully");
      window.location.reload();
    } catch (error) {
      toast.error(error.data.errors[0].message);
    }
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      <label htmlFor="profilePic">Profile Picture:</label>
      <input type="file" name="profilePic" accept="image/*" required />

      <input name="addressLine1" placeholder="Address Line 1" required />
      <input name="country" placeholder="Country" required />
      <input name="state" placeholder="State" required />
      <input name="district" placeholder="District" required />
      <input name="pincode" placeholder="Pincode" required />
      <input name="mobileNumber" placeholder="Mobile Number" required />

      <button type="submit">Save</button>
    </form>
  );
};
