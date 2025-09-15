import React, { useEffect } from "react";
import "../components/css/file.css";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addStream, editStream } from "./redux/slice/crudSlice";
import { useNavigate } from "react-router-dom";
const StreamForm = (props) => {
  //console.log(props);
    const navigate = useNavigate();
    const form = useForm();
    const { register, handleSubmit, formState,reset } = form;
    const { errors } = formState;
    const dispatch = useDispatch();
     useEffect(()=>{{
   if(props.data){ 
    reset({...props.data})
  }
 }},[props.data])
    let submitHandler=(data)=>{
        console.log("Form Submitted : ", data);
         let formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    //if (data.image && data.image[0]) formData.append("image", data.image[0]);
        props.type == "add" ? dispatch(addStream(formData)) : dispatch(editStream({id: props.id, data : formData}))
          alert("Success")
          navigate('/dashboard')

    }
  return (
    <div className="container">
      <h1>{props.type} Stream</h1>
      <form className="form-cls" action="" onSubmit={handleSubmit(submitHandler)}>
        <input
          className="form-input"
          type="text"
          placeholder="Name"
          id="name"
          {...register("name", {
            required: {
              value: true,
              message: "* Name is required",
            },
          })}
        />
        <p>{errors.name?.message}</p>
        <input
          className="form-input"
          type="text"
          placeholder="Description"
          id="description"
          {...register("description", {
            required: {
              value: true,
              message: "* Description is required",
            },
          })}
        />
        <p>{errors.description?.message}</p>
        <input  type="file" {...register("image")} />
        <button className="submit-btn" type="submit">Submit</button>
      </form>
    </div>
  );
};

export default StreamForm;
