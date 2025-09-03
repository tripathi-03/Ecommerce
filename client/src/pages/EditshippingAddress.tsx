import { ChangeEvent, useEffect, useState } from "react";
import { BiArrowBack } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import {
  useGetShippingAddressByIdQuery,
  useUpdateShippingAddressMutation,
} from "../../redux/api/shippingAPi";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

function EditShipping() {
  const [shippingInfo, setShippingInfo] = useState({
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
    mobileNumber1: "",
    mobileNumber2: "",
  });
  const navigate = useNavigate();
  const { id } = useParams();
  console.log(useParams());
  const { data: shippingAddress, isLoading } =
    useGetShippingAddressByIdQuery(id);

  useEffect(() => {
    if (!isLoading && shippingAddress) {
      setShippingInfo({
        addressLine1: shippingAddress.addressLine1 || "",
        addressLine2: shippingAddress.addressLine2 || "",
        city: shippingAddress.city || "",
        country: shippingAddress.country || "",
        state: shippingAddress.state || "",
        pinCode: shippingAddress.pincode || "",
        mobileNumber1: shippingAddress.mobileNumber1 || "",
        mobileNumber2: shippingAddress.mobileNumber2 || "",
      });
    }
  }, [isLoading, shippingAddress]);

  console.log(shippingAddress);
  const changeHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setShippingInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const isFormValid = () => {
    return (
      shippingInfo.addressLine1 &&
      shippingInfo.addressLine2 &&
      shippingInfo.city &&
      shippingInfo.state &&
      shippingInfo.country &&
      shippingInfo.pinCode &&
      shippingInfo.mobileNumber1 &&
      shippingInfo.mobileNumber2
    );
  };

  const [updateShippingAddress] = useUpdateShippingAddressMutation();

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) {
      toast.error("Please fill all fields before proceeding!");
      return;
    }

    try {
      await updateShippingAddress({
        id: id,
        data: {
          addressLine1: shippingInfo.addressLine1,
          addressLine2: shippingInfo.addressLine2,
          city: shippingInfo.city,
          state: shippingInfo.state,
          country: shippingInfo.country,
          pincode: shippingInfo.pinCode,
          mobileNumber1: shippingInfo.mobileNumber1,
          mobileNumber2: shippingInfo.mobileNumber2,
        },
      });
      navigate("/shipping");
      window.location.reload();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="shipping">
      <button className="back-btn" onClick={() => navigate("/shipping")}>
        <BiArrowBack />
      </button>
      <form onSubmit={handleUpdate}>
        <h1>Shipping Address</h1>
        <input
          required
          type="text"
          placeholder="Address Line1"
          name="addressLine1"
          value={shippingInfo.addressLine1}
          onChange={changeHandler}
        ></input>
        <input
          required
          type="text"
          placeholder="Address Line2"
          name="addressLine2"
          value={shippingInfo.addressLine2}
          onChange={changeHandler}
        ></input>
        <input
          required
          type="text"
          placeholder="City"
          name="city"
          value={shippingInfo.city}
          onChange={changeHandler}
        ></input>
        <input
          required
          type="text"
          placeholder="State"
          name="state"
          value={shippingInfo.state}
          onChange={changeHandler}
        ></input>
        <input
          required
          type="text"
          placeholder="Country"
          name="country"
          value={shippingInfo.country}
          onChange={changeHandler}
        ></input>

        <input
          required
          type="number"
          placeholder="Pin Code"
          name="pinCode"
          value={shippingInfo.pinCode}
          onChange={changeHandler}
        ></input>

        <input
          required
          type="text"
          placeholder="Mobile No. 1"
          name="mobileNumber1"
          value={shippingInfo.mobileNumber1}
          onChange={changeHandler}
        ></input>

        <input
          required
          type="text"
          placeholder="Mobile No. 2"
          name="mobileNumber2"
          value={shippingInfo.mobileNumber2}
          onChange={changeHandler}
        ></input>
        <button type="submit">Edit Shipping Address</button>
      </form>
    </div>
  );
}

export default EditShipping;
