// @flow
import * as React from 'react';
import Image from "next/image";
import {CharactersType} from "@/pages/characters";
import styles from "./cart.module.css";

type Props = {
  character: CharactersType
};
export const CharacterCart = ({character}: Props) => {
  return (
    <div className={styles.cart}>
      <div>{character.name}</div>
      <Image src={character.image}
             alt={character.name}
             width={200}
             height={200}
      />
    </div>
  );
};