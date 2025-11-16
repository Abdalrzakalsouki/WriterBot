"use client";
import { ChangeEvent, FormEvent, useState } from "react";

import Image from "next/image";
import { NextResponse } from "next/server";

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState<string | null>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value.trim());
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ input }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        console.error("API error:", errorData);
        throw new Error("Network response was not ok");
      }
      const data = await res.json();
      setResponse(data.response);
    } catch (error) {
      console.error("Error fetching response:", error);
      setResponse("An error occurred while fetching the response.");
    }
  };

  return (
    <main className="flex flex-col items-center justify-between gap-4 py-24">
      <h1 className="text-xl"> Welcome into the magical chatbot</h1>
      <Image src="/robot.png" alt="chatbot" width={200} height={200} />
      <form onSubmit={handleSubmit}>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="your input..."
            onChange={(e) => handleInputChange(e)}
            name="input"
          />
          <button disabled={!input} type="submit">
            Send
          </button>
        </div>
      </form>
      {response && (
        <div className="flex flex-col gap-10 py-10">
          <h2>Response:</h2>
          <article>
            <p>{response}</p>
          </article>
        </div>
      )}
    </main>
  );
}
