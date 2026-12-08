import { useEffect, useState } from "react";
import * as React from "react";
import axios from "axios";
import { MdDeleteOutline } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";

function Home() {
  const [data, setData] = useState([]);

  const [search, setSearch] = useState("");

  const [newData, setNewData] = useState({
    title: "",
    author: "",
    type: "",
    rating: 0,
    description: "",
  });
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let apiResponse = await axios.get(
        "https://reactcrudtestdb.onrender.com/books",
      );
      if (apiResponse.status === 200) {
        setData(apiResponse.data);
      } else {
        alert("api faile");
      }
    } catch (error) {
      console.log(error);
      alert(error);
    }
  };

  const onAddClick = async () => {
    try {
      if (
        newData.title === "" ||
        newData.author === "" ||
        newData.type === "" ||
        newData.rating === "" ||
        newData.description === ""
      ) {
        alert("fill all  fields");
      } else if (
        newData.rating < 0 ||
        newData.rating > 10 ||
        String(newData.rating).length > 2
      ) {
        alert("Enter Rating from 0 to 10");
      } else {
        let apiResponse = await axios.post(
          "https://reactcrudtestdb.onrender.com/books/",
          newData,
        );
        if (apiResponse.status === 201) {
          alert("added successfully");
          setNewData({
    title: "",
    author: "",
    type: "",
    rating: 0,
    description: "",
  })
          getData();
        } else {
          alert("couldent add");
        }
      }
    } catch (error) {
      console.log(error);
      alert("error");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://reactcrudtestdb.onrender.com/books/${id}`,
      );
      if (apiResponse.status === 200) {
        getData();
      } else {
        alert("error");
      }
    } catch (error) {
      console.log(error);
      alert("error");
    }
  };

  return (
    <>
      <div className="font-semibold text-white bg-black w-full min-h-screen">
        <header className="w-full uppercase tracking-widest p-3 bg-linear-to-r from-violet-600 to-purple-950 border-b border-b-purple-400/80 text-center shadow-[0_0_10px_black]">
          <h3 className="font-bold text-xl">Book library managemant</h3>
        </header>
        <main className="py-3 px-5 bg-linear-to-br from-purple-800 to-indigo-400">
          <div className="flex flex-col text-lg ">
            <h1>Books</h1>
            <div className="flex justify-between items-end">
              <div className="flex flex-col ">
                <label htmlFor="search" className="text-sm mt-4">
                  Search Books by title or author :
                </label>
                <input
                  placeholder="search..."
                  className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
                  type="search"
                  name="search"
                  id="search"
                  onChange={(e) => setSearch(e.target.value)}
                  value={search}
                />
              </div>
            </div>
            <div className="flex justify-center items-center p-3">
              <article className="bg-black/50 p-3 rounded-xl border">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="title..."
                    className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
                    type="text"
                    name="title"
                    id="title"
                    onChange={(e) =>
                      setNewData({ ...newData, title: e.target.value })
                    }
                    value={newData.title}
                  />{" "}
                  <input
                    placeholder="author..."
                    className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
                    type="text"
                    name="author"
                    id="author"
                    onChange={(e) =>
                      setNewData({ ...newData, author: e.target.value })
                    }
                    value={newData.author}
                  />{" "}
                  <input
                    placeholder="book type..."
                    className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
                    type="text"
                    name="type"
                    id="type"
                    onChange={(e) =>
                      setNewData({ ...newData, type: e.target.value })
                    }
                    value={newData.type}
                  />{" "}
                  <input
                    placeholder="rating..."
                    className="min-w-0 bg-white/40 border max-w-90 my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
                    type="number"
                    name="rating"
                    id="rating"
                    min={0}
                    max={10}
                    onChange={(e) =>
                      setNewData({ ...newData, rating: e.target.value })
                    }
                    value={newData.rating}
                  />
                </div>
                <input
                  placeholder="description..."
                  className="min-w-0 w-full bg-white/40 border my-2 flex-1 px-5 py-2 rounded-xl placeholder:text-purple-950/50"
                  type="text"
                  name="description"
                  id="description"
                  onChange={(e) =>
                    setNewData({ ...newData, description: e.target.value })
                  }
                  value={newData.description}
                />
                <div className="flex justify-center w-full">
                  <button
                    className="  max-w-20 flex-1 min-w-0 rounded-lg  px-5 py-3 bg-indigo-600 border border-white/50 cursor-pointer"
                    onClick={onAddClick}
                  >
                    Add
                  </button>
                </div>
              </article>
            </div>
            <section className="py-3 px-7 bg-black/30 rounded-xl ">
              <h3 className="text-xl mb-6">Book Collections</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 text-center gap-3">
                {data
                  ?.filter(
                    (each) =>
                      each.author
                        ?.toLowerCase()
                        .trim()
                        .includes(search.trim().toLowerCase()) ||
                      each.title
                        ?.toLowerCase()
                        .includes(search.trim().toLowerCase()),
                  )
                  .map((each) => (
                    <article
                      key={each.id}
                      className="flex flex-col justify-between bg-white/60  p-5 border border-purple-800/60 rounded-2xl shadow-md "
                    >
                      <div className="flex flex-col gap-1">
                        <p className="uppercase font-extrabold text-[1.3rem] text-purple-950 tracking-wide break-all">
                          {each.title}
                        </p>
                        <p className="uppercase text-[0.9rem] font-bold text-indigo-900 tracking-wider break-all">
                          {each.author}
                        </p>
                        <div className="flex justify-center items-center gap-2 pt-1.5 pb-2">
                          <span className="uppercase text-[0.7rem] font-bold px-2.5 py-0.5 rounded-full max-w-40 bg-purple-950 text-white break-all truncate">
                            type : {each.type}
                          </span>
                          <span className="uppercase text-[0.7rem] font-bold px-2.5 py-0.5 min-inline-fit rounded-full bg-indigo-950 text-white">
                            rating : {each.rating}/10
                          </span>
                        </div>
                        
                      </div>
                      <p className="text-sm font-medium text-slate-800 break-all  px-2 bg-white rounded-xl border border-violet-600/50 max-h-20 overflow-y-auto [&::-webkit-scrollbar]:hidden">
                          {each.description}
                        </p>
                      <div className="flex justify-center items-center gap-4 mt-1 pt-3">
                        <Button
                          component={Link}
                          to={`/${each.id}/edit`}
                          onClick={() => {}}
                          className="rounded-lg bg-indigo-700"
                          sx={{
                            bgcolor: "#4338ca",
                            color: "white",
                            minWidth: 0,
                            py: 1.1,
                            px: 2.5,
                            borderRadius: 2,
                            fontWeight: "inherit",
                          }}
                        >
                          <MdEdit size={20} />
                        </Button>
                        <button
                          className="min-w-0 rounded-lg px-5 py-2.5 bg-red-600  text-white shadow-sm cursor-pointer"
                          onClick={() => onDeleteClick(each.id)}
                        >
                          <MdDeleteOutline size={20} />
                        </button>
                      </div>
                    </article>
                  ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

export default Home;
