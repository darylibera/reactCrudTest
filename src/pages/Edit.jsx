import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const [edit, setEdit] = useState({
    title: "",
    author: "",
    type: "",
    rating: 0,
    description: "",
  });
  useEffect(() => {
    getData();
  }, []);
  const navigate = useNavigate();
  const { id } = useParams();

  const getData = async () => {
    try {
      let apiResponse = await axios.get(
        `https://reactcrudtestdb.onrender.com/books/${id}`,
      );
      if (apiResponse.status === 200) {
        setEdit(apiResponse.data);
      } else {
        alert("api faile");
      }
    } catch (error) {
      console.log(error);
      alert(error);
    }
  };
  const addEdit = async () => {
    try {
      if (
        edit.title === "" ||
        edit.author === "" ||
        edit.type === "" ||
        edit.rating === "" ||
        edit.description === ""
      ) {
        alert("fill all  fields");
      } else if (
        edit.rating < 0 ||
        edit.rating > 10 ||
        String(edit.rating).length > 2
      ) {
        alert("Enter Rating from 0 to 10");
      } else {
        let apiResponse = await axios.put(
          `https://reactcrudtestdb.onrender.com/books/${id}`,
          edit,
        );
        if (apiResponse.status === 200) {
          alert("added");
          navigate("/");
        } else {
          alert("error");
        }
      }
    } catch (error) {
      console.log(error);
      alert("error");
    }
  };

  return (
    <>
      <div className="w-full min-h-screen flex items-center justify-center font-semibold">
        <article className="bg-black/50 p-3 rounded-xl border">
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="title..."
              className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
              type="text"
              name="title"
              id="title"
              onChange={(e) => setEdit({ ...edit, title: e.target.value })}
              value={edit.title}
            />
            <input
              placeholder="author..."
              className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
              type="text"
              name="author"
              onChange={(e) => setEdit({ ...edit, author: e.target.value })}
              value={edit.author}
            />
            <input
              placeholder="book type..."
              className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
              type="text"
              name="type"
              id="type"
              onChange={(e) => setEdit({ ...edit, type: e.target.value })}
              value={edit.type}
            />
            <input
              placeholder="rating..."
              className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
              type="number"
              name="rating"
              id="rating"
              onChange={(e) => setEdit({ ...edit, rating: e.target.value })}
              value={edit.rating}
            />
          </div>
          <input
            placeholder="description..."
            className="min-w-0 w-full bg-white/40 border my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
            type="text"
            name="description"
            id="description"
            onChange={(e) => setEdit({ ...edit, description: e.target.value })}
            value={edit.description}
          />
          <div className="flex justify-center w-full">
            <button
              className="  max-w-20 flex-1 min-w-0 rounded-lg  px-5 py-3 bg-yellow-600 border border-white/50 cursor-pointer text-white"
              onClick={addEdit}
            >
              Edit
            </button>
          </div>
        </article>
      </div>
    </>
  );
};

export default Edit;
