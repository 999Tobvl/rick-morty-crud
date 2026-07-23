import CharacterCard from './CharacterCard'

export default function CharacterGrid({ characters, isFavorite, onDetail, onFavoriteToggle }) {
  return (
    <div className="character-grid">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          isFavorite={isFavorite(character.id)}
          onDetail={onDetail}
          onFavoriteToggle={onFavoriteToggle}
        />
      ))}
    </div>
  )
}
