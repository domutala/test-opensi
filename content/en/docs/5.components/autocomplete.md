---
title: Autocomplete
description: Composant principal orchestrant l'input et l'affichage des résultats.
navigation:
    icon: i-lucide-app-window
---

Le composant `Autocomplete` est le conteneur principal. Il utilise le composable [`core`](/docs/core) pour piloter l'affichage des suggestions et de l'historique.

## Utilisation
```vue [vue]
<script setup lang="ts">
import Autocomplete from "~/components/autocomplete/index.vue"

const { uid } = useAutocomplete()

function onSelect(item) {
  console.log('Sélectionné:', item)
}
</script>

<template>
  <Autocomplete 
    :uid="uid"
    :on-select="onSelect"
  />
</template>
```

## Props

| Prop | Type | Défaut | Description |
| :--- | :--- | :--- | :--- |
| `uid` | `string` | `required` | Identifiant unique reliant le composant à son état dans le `core`. |
| `alwaysOpen` | `boolean` | `false` | Force l'affichage de la liste des résultats (idéal pour les modales). |
| `autofocus` | `boolean` | `false` | Active le focus automatique sur le champ de saisie au montage. |
| `readonly` | `boolean` | `false` | Empêche la saisie manuelle. Utile pour utiliser l'input comme un simple bouton d'ouverture. |
| `hideSeparator` | `boolean` | `false` | Masque la bordure de séparation entre l'input et la liste. |
| `notClickOutside` | `boolean` | `false` | Désactive la fermeture automatique lors d'un clic en dehors du composant. |
| `ui` | `Object` | `{}` | Permet de surcharger les classes Tailwind pour les slots `base`, `content` et l'enfant `input`. |
| `onSelect` | `Function` | `undefined` | Callback exécuté lorsqu'un élément est sélectionné (clic ou touche Entrée). |

## Affichage Conditionnel
Il gère intelligemment l'affichage de la "Dropdown". Par défaut, la liste est masquée et ne s'affiche que lorsque le `searchTerm` est actif ou que l'input a le focus. En mode `alwaysOpen`, la liste devient une partie intégrante de l'interface.

## Slotting Avancé
Le système de slots permet de personnaliser chaque zone du composant sans briser la logique interne.

### Structure de l'Input
* `#input` : Remplace intégralement le composant `Input`.
* `#input-before` : Contenu inséré avant le texte (ex: icône spécifique).
* `#input-after` : Contenu inséré après le texte (ex: raccourcis clavier).

### Structure du Contenu (Dropdown)
* `#top` / `#bottom` : Zones situées tout en haut ou tout en bas du wrapper principal.
* `#content-top` / `#content-bottom` : Zones situées au début ou à la fin de la liste de résultats.
* `#dropdown` : Permet de remplacer l'affichage de la liste par une structure sur mesure.

## Responsive Design
Grâce à sa structure flexible, il s'intègre parfaitement dans des composants de haut niveau.

### Exemple : Mode "Command Palette"
```vue [vue]
<script setup lang="ts">
import Autocomplete from "~/components/autocomplete/index.vue"

const { uid } = useAutocomplete()
const isOpen = ref(false)

function onSelect(item) {
  isOpen.value = false
}
</script>

<template>
  <u-modal v-model:open="isOpen">
    <template #content>
      <Autocomplete 
        :uid="uid"
        :on-select="onSelect"
        :ui="{ content: 'm-0 bg-transparent' }"
        autofocus
        not-click-outside
        always-open
      />
    </template>
  </u-modal>
</template>
```
