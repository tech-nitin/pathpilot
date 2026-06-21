"use client";

import { useEffect, useState } from "react";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {

  const [show, setShow] = useState(false);

  useEffect(() => {

    function handleScroll() {

      setShow(window.scrollY > 500);

    }

    window.addEventListener("scroll", handleScroll);

    return () => {

      window.removeEventListener("scroll", handleScroll);

    };

  }, []);

  if (!show) return null;

  return (

    <button

      onClick={() =>

        window.scrollTo({

          top: 0,

          behavior: "smooth",

        })
      }

      className="
      fixed

      bottom-8

      right-8

      z-50

      rounded-full

      bg-violet-600

      p-4

      shadow-lg

      transition

      hover:scale-110
      "
    >

      <ArrowUp />

    </button>

  );
}