import axios from "axios";
import { useFormik } from "formik";
import { useContext } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";

export default function Login() {
  let { userLogin, setUserLogin, token, setToken } = useContext(UserContext);
  let navigate = useNavigate();
  async function handleLogin(values) {
    console.log(values);
    // toast.success(values.username);

    try {
      let response = await axios.post(
        "https://dummyjson.com/auth/login",
        values
      );
      if (response.status == 200) {
        // console.log(response.data);
        toast.success("login successfully", {
          duration: 1500,
          position: "bottom-center",
        });
      }
      setUserLogin(response.data.accessToken);
      token = response.data.accessToken;
      localStorage.setItem("token", response.data.accessToken);

      setToken(token);
      console.log(userLogin);
      console.log(token);
      navigate("/");
    } catch (error) {
      toast.error(error.message, {
        duration: 1500,
        position: "bottom-center",
      });
    }
  }
  let formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    onSubmit: handleLogin,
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
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label  ">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Login
        </button>
      </form>
    </>
  );
}
