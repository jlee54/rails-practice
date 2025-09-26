'use client'

import { useState } from "react";
import { useCreatePostMutation } from "../../../lib/features/posts/postsApiSlice";

export function NewPost() {

  const [createPostMutation, { isLoading, isError, error }] = useCreatePostMutation();
  
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createPostMutation({ title, body }).unwrap();
      setTitle('');
      setBody('');
    } catch (err) {}
  };

  return (
    <>
      {isLoading && <div>Loading...</div>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label>Body</label>
          <input
            type="text"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      {isError && error && (
        <div>
          <h2>Errors:</h2>
          <ul>
            {error.data?.errors?.map((errMsg, index) => (
              <li key={index}>{errMsg}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
