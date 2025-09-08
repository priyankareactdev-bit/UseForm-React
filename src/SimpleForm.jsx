import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

const schema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  UserEmail: Yup.string()
    .email("Please enter a valid email")
    .required("Email is required"),
});

const SimpleForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const submitForm = (formData) => {
    console.log("Form Data submitted successfully", formData);
  };
  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <div>
        <label>Full Name :</label>
        <input type="text" {...register("fullName")} />
        <p style={{ color: "red" }}>{errors.fullName?.message}</p>
      </div>
      <div>
        <label>UserEmail:</label>
        <input type="text" {...register("UserEmail")} />
        <p style={{ color: "red" }}>{errors.UserEmail?.message}</p>
      </div>
      <button type="submit">submit</button>
    </form>
  );
};

export default SimpleForm;
