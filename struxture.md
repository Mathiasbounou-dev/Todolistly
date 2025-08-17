# Structure et fonctionnalités du Dashboard Todo List

## 1. Sidebar (Navigation)

La sidebar est générée à partir du tableau `navItemsWithDividers` :

| Label           | href                      | Type        | Description                                         |
| --------------- | ------------------------- | ----------- | --------------------------------------------------- |
| Accueil         | `/`                       | Page simple | Vue globale, résumé des tâches et projets           |
| Tableau de bord | `/dashboarduser`          | Page        | Cartes KPIs, tâches récentes, graphiques            |
| Tâches          | `/tasks` et sous-pages    | Sous-menu   | Toutes les tâches, Mes tâches, Terminées, En retard |
| Projets         | `/projects` et sous-pages | Sous-menu   | Projets actifs, Projets archivés                    |
| Équipes         | `/teams`                  | Page        | Liste des membres, rôles, tâches attribuées         |
| Rapports        | `/reports`                | Page        | Graphiques et statistiques                          |
| Paramètres      | `/settings`               | Page        | Configuration du profil et préférences              |
| Support         | `/support`                | Page        | Chat ou formulaire, badge "En ligne"                |

> Les items avec `items` sont des dropdowns, ceux avec `divider: true` sont des séparateurs visuels, et `badge` sert à afficher un statut ou notification.

---

## 2. DashboardLayout

Toutes les pages utilisent `DashboardLayout` pour avoir :

- La **Sidebar**
- Le **Header** : notifications et avatar utilisateur
- La zone principale `<main>` pour le contenu de chaque page

---

## 3. Contenu des pages

### Tableau de bord

- Cartes KPI : Tâches totales, Terminées, En retard, Projets actifs
- Liste des tâches récentes
- Graphiques de productivité et taux de complétion
- Projets en cours avec barre de progression

### Tâches

- Filtrage par statut et priorité
- Édition, suppression et complétion des tâches
- Drag & drop pour organiser les tâches

### Projets

- Liste des projets actifs et archivés
- Indicateur de progression
- Attribution des tâches aux membres

### Équipes

- Liste des membres et rôles
- Statut en ligne / hors ligne
- Gestion des tâches attribuées

### Rapports

- Graphiques et tableaux statistiques
- Taux de complétion des tâches et projets

### Paramètres

- Profil utilisateur
- Notifications
- Thème et préférences

### Support

- Chat ou formulaire de contact
- Badge de statut “En ligne”

---

## 4. Interactivité

- Dropdowns de la sidebar
- Badges dynamiques
- Filtrage et recherche des tâches
- Drag & drop pour tâches et projets

---

## 5. Styling & Responsive

- **Palette de couleurs** : noir, blanc, jaune
- **Typographie** lisible et hiérarchie visuelle claire
- **Responsive** : desktop, tablette, mobile

---

## 6. Architecture des pages Next.js
