import { Appcontext } from "../App";
import { useContext, useEffect, useState } from "react";
import axios from "../Home/api/axios";
import { toast } from "react-toastify";

export const Form = () => {
  const {
    title,
    settitle,
    price,
    setprice,
    description,
    setdescription,
    address,
    setaddress,
    bathrooms,
    setbathrooms,
    bedrooms,
    setbedrooms,
    size,
    setsize,
    setSelectedOption,
    isOpen,
    setIsOpen,
    dropdownRef,
  } = useContext(Appcontext);


  const [imageFile, setImageFile] = useState([]);
  const [type,setType]=useState("")
  const [proofImages, setimagesProof] = useState([]);

  const handleFileSelect = (event) => {
    const input = event.target;
    const files = input.files;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      //  to read the content of the file
      const reader = new FileReader();

      // Read the content of the file as a dataURL
      reader.readAsDataURL(file);
      setImageFile(files);
      console.log(files);
    }
  };

  const handleFile = (event) => {
    const input = event.target;
    const files = input.files;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      //  to read the content of the file
      const reader = new FileReader();

      // Read the content of the file as a dataURL
      reader.readAsDataURL(file);
      setimagesProof(files);
      console.log(files);
    }
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const save = async () => {
    const formData = new FormData();
    Array.from(imageFile).forEach((file) => formData.append("images", file));
    Array.from(proofImages).forEach((file) =>
      formData.append("proofImages", file)
    );

    formData.append("title", title);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("location", address);
    formData.append("area", size);
    formData.append("bedrooms", bedrooms);
    formData.append("bathrooms", bathrooms);
    formData.append("propertyType", type);
    formData.append("user_id", sessionStorage.getItem("id"));

    console.log(formData);
    console.log("TOKEN", sessionStorage.getItem("token"));

    try {
      const response = await axios.post("/apartment/sell/save", formData, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Success", { autoClose: 2000 });

      console.log(response.status);
    } catch (error) {
      console.log("ERROR", error);
    }
  };

  return (
    <div className="dashbody capitalize">
      <form onSubmit={(e) => e.preventDefault()}>
        <div className=" grid grid-cols-1 sm:grid-cols-2  gap-5">
          <div className="title ">
            <h4>title</h4>
            <input
              id="type"
              required
              onChange={(e) => {
                settitle(e.target.value);
              }}
              className="p-2 rounded-md"
            />
          </div>
          <div className="price flex flex-col">
            <h4>price</h4>
            <div className="sign">
              <input
                type="number"
                id="price"
                required
                onChange={(e) => {
                  setprice(e.target.value);
                }}
                className="p-2 rounded-md"
              />
            </div>
          </div>
        </div>
        <div className="handle-description">
          <h4>description</h4>
          <textarea
            onChange={(e) => {
              setdescription(e.target.value);
            }}
            style={{ borderRadius: "10px" }}
            id="description"
            required
            className="w-full border border-grey-200 p-2 rounded-md min-h-5"
          ></textarea>
        </div>
        <div className="handle-loc">
          <h4>address</h4>
          <input
            type="text"
            id="location"
            required
            onChange={(e) => {
              setaddress(e.target.value);
            }}
            className="p-2 rounded-md "
          />
        </div>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4" >
          <div className="handle-bed " style={{ paddingRight: "5px" }}>
            <h4>bedrooms</h4>
            <input
              type="number"
              id="bed"
              required
              onChange={(e) => {
                setbedrooms(e.target.value);
              }}
              className="p-1 rounded-md "
            />
          </div>
          <div className="handle-bath " style={{ paddingRight: "5px" }}>
            <h4>bathrooms</h4>
            <input
              type="number"
              id="bath"
              required
              onChange={(e) => {
                setbathrooms(e.target.value);
              }}
              className="p-1 rounded-md "
            />
          </div>
          <div className="handle-size " style={{ paddingRight: "5px" }}>
            <h4>area</h4>
            <input
              type="number"
              onChange={(e) => {
                setsize(e.target.value);
              }}
              id="size"
              required
              className="p-1 rounded-md "
            />
          </div>
        <div className=" ">
          <h4>type</h4>
          <select onChange={(e)=> setType(e.target.value)} className=" w-full p-2 rounded-md">
              <option value="for rent">Rent</option>
              <option value="for sale">Sale</option>
          </select>
        </div>
        </div>
        <div className="flex flex-col gap-2 w-full mt-4">
          <h4>images</h4>
          <div className="" style={{ borderRadius: "6px" }}>
            <label
              required
              for="image-uploader"
              style={{ borderRadius: "6px" }}
              className="flex items-center gap-2 border border-gray-200 p-2 w-full"
            >
              <i className="fa-solid fa-folder-open"></i>
              <span>browse images</span>
            </label>
            <input
              type="file"
              id="image-uploader"
              required
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              style={{ borderRadius: "10px" }}
              className="hidden"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2 w-full mt-4">
          <h4>Personal ID</h4>
          <div className="" style={{ borderRadius: "6px" }}>
            <label
              required
              for="image-uploader"
              style={{ borderRadius: "6px" }}
              className="flex items-center gap-2 border border-gray-200 p-2 w-full"
            >
              <i className="fa-solid fa-folder-open"></i>
              <span>browse image</span>
            </label>
            <input
              type="file"
              id="image-uploader"
              required
              accept="image/*"
              multiple
              onChange={handleFile}
              style={{ borderRadius: "10px" }}
              className="hidden"
            />
          </div>
        </div>

        <div className="mx-auto w-fit bg-homeColor rounded-lg mt-10 mb-10 text-white">
          <button className="add capitalize p-2" onClick={save}>
            add property
          </button>
        </div>
      </form>
    </div>
  );
};
