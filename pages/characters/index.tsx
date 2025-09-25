import style from './characters.module.css'
import {useGetCharacters} from "@/assets/hooks/useGetCharacters";
import {CharacterCart} from "@/components/CharacterCart/CharacterCart";


export type CharactersType = {
  name: string
  id: number
  image: string
}

export default function Characters() {


  const characters = useGetCharacters()

  return (
      <main className={style.characters}>
        {characters && characters.map(character => (
          <CharacterCart key={character.id} character={character}/>
        ))}
      </main>
  );
}
