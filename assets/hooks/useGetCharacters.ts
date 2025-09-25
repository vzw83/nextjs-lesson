import {useEffect, useState} from "react";
import axios from "axios";
import {CharactersType} from "@/pages/characters";
import {Nullable} from "@/assets/types";

export const useGetCharacters = () => {
  const [characters, setCharacters] = useState<Nullable<CharactersType[]>>(null);

  useEffect(() => {
    axios("https://rickandmortyapi.com/api/character").then((res) => {
      const data = res.data.results;
      setCharacters(data)
    })
  }, [])
  return characters
}