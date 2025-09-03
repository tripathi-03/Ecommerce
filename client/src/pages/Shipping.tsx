import { FaPlus, FaTrash, FaEdit } from "react-icons/fa";
import { BiArrowBack } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import {
  useDeleteShippingAddressMutation,
  useGetShippingAddressesQuery,
} from "../../redux/api/shippingAPi";
import toast from "react-hot-toast";

function Shipping() {
  const navigate = useNavigate();
  const {
    data: shippingAddresses,
    error,
    isLoading,
    refetch: refetchAllAddress,
  } = useGetShippingAddressesQuery("");

  const [deleteShippingAddress] = useDeleteShippingAddressMutation();

  const handleDelete = async (shippingId) => {
    try {
      await deleteShippingAddress(shippingId);
      toast.success("Address Deleted Successfuly");
      refetchAllAddress();
    } catch (error) {
      toast.error(error.message);
    }
  };
  const handleProceedToCheckout = (shippingId) => {
    navigate(`/pay/${shippingId}`, { replace: true }); // Pass shippingId in the URL
  };
  console.log(shippingAddresses);
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching shipping addresses</p>;

  return (
    <>
      <div className="shipping">
        <button className="back-btn" onClick={() => navigate("/cart")}>
          <BiArrowBack />
        </button>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "30px",
          alignItems: "center",
        }}
      >
        <button
          style={{
            background: "black",
            borderRadius: "100%",
            width: "40px",
            height: "40px",
            color: "white",
            cursor: "pointer",
          }}
          onClick={() => navigate("/createShipping")}
        >
          <FaPlus />
        </button>
        <h1>Select Shipping Address</h1>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "40px",
          }}
        >
          {shippingAddresses.length > 0 &&
            shippingAddresses.map((address) => (
              <div
                style={{
                  backgroundColor: "bisque",
                  cursor: "pointer",
                  padding: "20px",
                }}
                key={address.shippingId}
                className="shipping-card"
              >
                <p>
                  <strong>Address Line1: {address.addressLine1}</strong>
                </p>
                <p>Address Line2: {address.addressLine2}</p>
                <p>Country: {address.country}</p>
                <p>City: {address.city}</p>
                <p>State: {address.state}</p>
                <p>Pin Code: {address.pincode}</p>
                <p>
                  Mobile: {address.mobileNumber1}, {address.mobileNumber2}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                  className="actions"
                >
                  <button
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "100%",
                      background: "green",
                      cursor: "pointer",
                    }}
                    onClick={() => navigate(`/shipping/${address.shippingId}`)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "100%",
                      background: "red",
                      cursor: "pointer",
                    }}
                    onClick={() =>
                      address?.shippingId && handleDelete(address.shippingId)
                    } // Moved onClick here
                  >
                    <FaTrash />
                  </button>
                </div>

                <button
                  style={{
                    width: "120px",
                    height: "40px",
                    borderRadius: "2%",
                    background: "blue",
                    color: "white",
                    cursor: "pointer",
                    marginLeft: "90px",
                    marginTop: "40px",
                  }}
                  onClick={() => handleProceedToCheckout(address.shippingId)}
                >
                  Select & Proceed to Pay
                </button>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}

export default Shipping;
