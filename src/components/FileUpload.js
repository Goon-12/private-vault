"use client";

import { useRef } from "react";
import { CloudArrowUpIcon } from "@heroicons/react/24/outline";
import { apiFetch } from "../lib/api";

export default function FileUpload({ onUpload }) {

  const fileInput = useRef();

  async function uploadFile(file) {
    const form = new FormData();
    form.append("file", file);

    const res = await apiFetch("/files/", {
      method: "POST",
      body: form
    });

    if (res.ok && onUpload) {
      onUpload();
    }
  }

  function handleChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    uploadFile(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;
    uploadFile(file);
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e)=>e.preventDefault()}
      className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-white hover:border-black transition cursor-pointer"
      onClick={()=>fileInput.current.click()}
    >

      <CloudArrowUpIcon className="w-10 h-10 mx-auto text-gray-600"/>

      <p className="mt-3 text-gray-700 font-medium">
        Drag & drop files here
      </p>

      <p className="text-sm text-gray-500">
        or click to upload
      </p>

      <input
        ref={fileInput}
        type="file"
        onChange={handleChange}
        className="hidden"
      />

    </div>
  );
}