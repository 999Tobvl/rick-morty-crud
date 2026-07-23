const SPECIES_LABELS = {
  human: 'Humano',
  alien: 'Alienígena',
  humanoid: 'Humanoide',
  animal: 'Animal',
  robot: 'Robot',
  cronenberg: 'Cronenberg',
  disease: 'Enfermedad',
  'mythological creature': 'Criatura mitológica',
  unknown: 'Desconocida',
}

const GENDER_LABELS = {
  male: 'Masculino',
  female: 'Femenino',
  genderless: 'Sin género',
  unknown: 'Desconocido',
}

function translate(value, labels) {
  if (typeof value !== 'string') {
    return value
  }

  return labels[value.toLowerCase()] || value
}

export function translateSpecies(species) {
  return translate(species, SPECIES_LABELS)
}

export function translateGender(gender) {
  return translate(gender, GENDER_LABELS)
}
