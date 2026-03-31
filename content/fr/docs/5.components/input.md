---
title: Input
description: L'atome de saisie gérant l'interaction textuelle et le retour visuel immédiat.
navigation:
    icon: i-lucide-text-cursor-input
---

Le composant `Input` est le point d'entrée de l'utilisateur. Bien qu'il soit utilisé par défaut à l'intérieur du wrapper [`Autocomplete`](/docs/autocomplete), il peut être utilisé de manière isolée pour créer des points d'entrée de recherche personnalisés.

## Événements (Emits)

| Événement | Type | Description |
| :--- | :--- | :--- |
| `inputClick` | `PointerEvent` | Déclenché lors d'un clic sur la zone de saisie. Utile pour synchroniser l'ouverture d'une modale parente. |

## Caractéristiques Clés

### 1. Gestion du "Masking"
Lors de la navigation au clavier, l'input affiche une valeur temporaire. Dès que l'input reprend le focus, il restaure le terme de recherche original via le mécanisme de `maskSearchTerm`.

### 2. Auto-dimensionnement
Utilise un `UTextarea` configuré en `autoresize`. Cela permet de conserver une esthétique de barre de recherche tout en acceptant des saisies longues.

### 3. Séparateur Dynamique
Le composant inclut une zone de séparation (`.separator`) qui s'active automatiquement dès que la liste de résultats est ouverte (`open: true`), créant une liaison visuelle nette avec le contenu.

## Exemple : Déclencheur de recherche (Trigger)

L'événement `@input-click` est particulièrement utile lorsque l'input est en `readonly` et sert de bouton pour ouvrir une interface plus large.

```vue [vue]
<script setup lang="ts">
import AutocompleteInput from "~/components/Input.vue"

const isModalOpen = ref(false)
const { uid, results } = useAutocomplete({ uid: "global-search" })

function handleTrigger(event: PointerEvent) {
  isModalOpen.value = true
  // Logique additionnelle (ex: analytics)
}
</script>

<template>
  <AutocompleteInput 
    :uid
    readonly
    placeholder="Rechercher..."
    @input-click="handleTrigger"
  />

  {{ results }}
</template>