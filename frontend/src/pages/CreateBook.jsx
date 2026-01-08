import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import Backbtn from "../components/Backbtn";
import Spinner from "../components/Spinner";
import { useNavigate } from "react-router-dom";
const CreateBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishYear, setpublishYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  function handleSaveBook() {
    const data = {
      title,
      author,
      publishYear,
    };
    setLoading(true);
    axios
      .post("http://localhost:5555/books", data)
      .then(() => {
        setLoading(false);
        navigate("/");
      })
      .catch((e) => {
        setLoading(false);
        alert("Une erreur est survenue veuillez regarder la console ");
        console.log(e);
      });
  }
  return (
    <div className="p-4">
      <Backbtn />
      <h1 className="Text-3xl my-4">Créer un livre</h1>
      {loading ? <Spinner /> : ""}
      <div className="flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto">
        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500" htmlFor="title">
            Titre
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
          <label className="text-xl mr-4 text-gray-500" htmlFor="title">
            Auteur
          </label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
          <label className="text-xl mr-4 text-gray-500" htmlFor="title">
            Date de publication
          </label>
          <input
            type="number"
            value={publishYear}
            onChange={(e) => setpublishYear(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
          <button className="p-2 bg-sky-300 m-8" onClick={handleSaveBook}>
            Sauvegarder
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateBook;
