import axios from "axios";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

export default function Register() {
  let navigate = useNavigate();
  let validationSchema = Yup.object().shape({
    username: Yup.string()
      .min(6, "Username must be at least 6 characters")
      .max(20, "Username must be at most 20 characters")
      .required("Username is required"),
    email: Yup.string()
      .matches(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        "Invalid Match email"
      )
      .email("Invalid email")
      .required("Email is required"),
    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, "Invalid phone number")
      .min(10, "Phone must be at least 10 characters")
      .max(11, "Phone must be at most 11 characters")
      .required("Phone is required"),
  });
  async function handleRegister(values) {
    console.log(values);
    try {
      let response = await axios.post(
        "https://jsonplaceholder.typicode.com/users",
        values
      );
      console.log(response);
      if (response.status == 201) {
        console.log(response.data);
        navigate("/");
      }
    } catch (error) {
      console.log(error.message);
    }
  }
  let formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      phone: "",
    },
    onSubmit: handleRegister,
    validationSchema: validationSchema,
  });
  return (
    <>
      <form className="text-start row" onSubmit={formik.handleSubmit}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            UserName
          </label>
          <input
            type="text"
            name="username"
            id="username"
            className="form-control"
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.username && formik.touched.username && (
            <p className="text-danger">{formik.errors.username}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="form-control"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.email && formik.touched.email && (
            <p className="text-danger">{formik.errors.email}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            id="phone"
            className="form-control"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.phone && formik.touched.phone && (
            <p className="text-danger">{formik.errors.phone}</p>
          )}
        </div>
        <button type="submit" className="btn btn-primary">
          Register
        </button>
      </form>
    </>
  );
}
