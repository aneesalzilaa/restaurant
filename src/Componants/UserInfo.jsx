import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

// تعريف قواعد التحقق
const schema = Yup.object().shape({
  name: Yup.string().required("Full Name is required"),
  phone: Yup.string()
    .required("Phone Number is required")
    .matches(/^[0-9]{8,15}$/, "Invalid phone number"),
  email: Yup.string().email("Invalid email").required("Email is required"),
});

const UserInfoModal = ({ onConfirm }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    onConfirm(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{ display: "flex", flexDirection: "column", gap: "12px" }}
    >
      <label>
        Full Name *
        <input
          type="text"
          {...register("name")}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: `1px solid ${errors.name ? "red" : "#ccc"}`,
          }}
          placeholder="Full Name"
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
      </label>

      <label>
        Mobile Number *
        <div style={{ display: "flex", gap: "5px" }}>
          <span
            style={{
              background: "#f0f0f0",
              padding: "10px",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
            }}
          >
            🇰🇼 +965
          </span>
          <input
            type="text"
            {...register("phone")}
            placeholder="Phone Number"
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "6px",
              border: `1px solid ${errors.phone ? "red" : "#ccc"}`,
            }}
          />
        </div>
        {errors.phone && <p style={{ color: "red" }}>{errors.phone.message}</p>}
      </label>

      <label>
        Email *
        <input
          type="email"
          {...register("email")}
          placeholder="Email"
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: `1px solid ${errors.email ? "red" : "#ccc"}`,
          }}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
      </label>

      <button
        type="submit"
        style={{
          marginTop: "10px",
          padding: "12px 20px",
          backgroundColor: "#ff6b35",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Log me in / OTP
      </button>

      <p style={{ fontSize: "12px", color: "#555" }}>
        By using this app, you agree to our{" "}
        <span style={{ color: "#ff6b35" }}>Cookie Policy</span>,{" "}
        <span style={{ color: "#ff6b35" }}>Terms & Conditions</span> and{" "}
        <span style={{ color: "#ff6b35" }}>Privacy Policy</span>.
      </p>
    </form>
  );
};

export default UserInfoModal;
