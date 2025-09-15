import React, { useEffect } from "react";
import StreamForm from "./StreamForm";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchStream } from "./redux/slice/crudSlice";

const StreamEdit = () => {
  const { id } = useParams();
 // console.log("id in useParams", id);
  const dispatch = useDispatch();
  useEffect(() => {
    if (id) dispatch(fetchStream());
  }, [id]);
  //useSelector((state)=>console.log(state.posts))
  const { streams, isLoading } = useSelector((state) => state.posts);
  //console.log(streams);
  const stream = streams.find((stream) => stream.id == id);
  //console.log("stream", stream);
  return (
    <>
      <StreamForm type="edit" id = {id} data={stream}></StreamForm>
    </>
  );
};

export default StreamEdit;
