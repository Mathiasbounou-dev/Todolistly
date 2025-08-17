# Dashboard Components

Ce dossier contient tous les composants modulaires et réutilisables pour créer des dashboards dans l'application M-School.

## Architecture

```
dashboard/
├── layout/
│   └── DashboardLayout.tsx          # Layout principal du dashboard
├── sidebar/
│   └── DashboardSidebar.tsx         # Sidebar avec navigation
├── header/
│   └── DashboardHeader.tsx          # Header avec breadcrumbs et actions
├── table/
│   ├── DashboardTable.tsx           # Table générique réutilisable
│   └── DashboardOrdersTable.tsx     # Table spécifique aux commandes
├── filters/
│   └── DashboardFilters.tsx         # Composant de filtres
├── pagination/
│   └── DashboardPagination.tsx      # Composant de pagination
├── examples/
│   └── OrdersDashboard.tsx          # Exemple d'implémentation complète
├── OrdersDashboard.tsx              # Dashboard principal des commandes
└── index.ts                         # Exports centralisés
```

## Composants Principaux

### 1. DashboardLayout

Le composant principal qui englobe toute la structure du dashboard.

```tsx
import { DashboardLayout } from '@/components/dashboard';

<DashboardLayout
  sidebarItems={sidebarItems}
  sidebarFooterItems={footerItems}
  featureCard={<FeatureCard />}
  title="Orders"
  breadcrumbs={breadcrumbs}
  headerActions={actions}
>
  {/* Contenu du dashboard */}
</DashboardLayout>
```

**Props principales :**
- `sidebarItems`: Liste des éléments de navigation
- `title`: Titre de la page
- `breadcrumbs`: Fil d'Ariane
- `headerActions`: Actions du header (boutons)
- `children`: Contenu principal

### 2. DashboardSidebar

Sidebar de navigation avec items hiérarchiques et badges.

```tsx
import { DashboardSidebar } from '@/components/dashboard';

<DashboardSidebar
  items={navigationItems}
  footerItems={footerItems}
  featureCard={<ReferralCard />}
  onItemClick={handleItemClick}
/>
```

**Caractéristiques :**
- Navigation hiérarchique (items/sub-items)
- Support des badges numériques et React nodes
- États actifs et hover
- Responsive (collapsible sur mobile)

### 3. DashboardHeader

Header avec breadcrumbs et actions contextuelles.

```tsx
import { DashboardHeader } from '@/components/dashboard';

<DashboardHeader
  title="Orders"
  subtitle="Manage your orders"
  breadcrumbs={breadcrumbs}
  actions={headerActions}
  showBackButton={true}
/>
```

### 4. DashboardFilters

Système de filtres responsive avec support desktop/mobile.

```tsx
import { DashboardFilters, useFilters } from '@/components/dashboard';

const { filters, search, updateFilter, clearAllFilters, setSearch } = useFilters();

<DashboardFilters
  searchConfig={{
    placeholder: "Search orders",
    value: search,
    onChange: setSearch
  }}
  filters={filterConfigs}
  onClearAll={clearAllFilters}
/>
```

### 5. DashboardTable

Table générique avec tri, sélection et actions.

```tsx
import { DashboardTable, TableRenderers } from '@/components/dashboard';

<DashboardTable
  data={orders}
  columns={columns}
  actions={tableActions}
  selectable
  sortDescriptor={sortDescriptor}
  onSortChange={setSortDescriptor}
  pagination={{
    page: 1,
    total: 10,
    onPageChange: handlePageChange
  }}
/>
```

**Renderers disponibles :**
- `TableRenderers.badge()`: Pour les statuts avec badges
- `TableRenderers.avatar()`: Pour les utilisateurs avec avatar
- `TableRenderers.date()`: Pour les dates formatées
- `TableRenderers.currency()`: Pour les montants
- `TableRenderers.status()`: Pour les statuts simples

## Exemple d'utilisation complète

### OrdersDashboard

```tsx
import { useState } from "react";
import { 
  DashboardLayout,
  DashboardFilters,
  DashboardOrdersTable,
  DashboardPagination,
  useFilters,
  useDashboardLayout 
} from '@/components/dashboard';

export const OrdersDashboard = () => {
  // État des filtres
  const { filters, search, updateFilter, clearAllFilters, setSearch } = useFilters({
    initialFilters: { status: 'paid', category: 'all' }
  });

  // État du layout
  const { sidebarCollapsed, isMobile, toggleSidebar } = useDashboardLayout();

  // Configuration...
  const sidebarItems = [...];
  const breadcrumbs = [...];
  const headerActions = [...];

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      title="Orders"
      breadcrumbs={breadcrumbs}
      headerActions={headerActions}
      isMobile={isMobile}
      sidebarCollapsed={sidebarCollapsed}
      onToggleSidebar={toggleSidebar}
    >
      <DashboardFilters
        searchConfig={{ value: search, onChange: setSearch }}
        filters={filterConfigs}
        onClearAll={clearAllFilters}
      />
      
      <DashboardOrdersTable
        orders={orders}
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
      />
      
      <DashboardPagination
        page={1}
        total={10}
        onPageChange={handlePageChange}
      />
    </DashboardLayout>
  );
};
```

## Hooks utilitaires

### useFilters

Hook pour gérer l'état des filtres :

```tsx
const {
  filters,           // État actuel des filtres
  search,           // Valeur de recherche
  updateFilter,     // Mettre à jour un filtre
  clearFilter,      // Supprimer un filtre
  clearAllFilters,  // Supprimer tous les filtres
  setSearch,        // Mettre à jour la recherche
  getActiveFiltersCount, // Compter les filtres actifs
  buildQueryParams  // Construire les paramètres URL
} = useFilters({
  initialFilters: { status: 'all' },
  initialSearch: ''
});
```

### useDashboardLayout

Hook pour gérer l'état du layout :

```tsx
const {
  sidebarCollapsed,   // État du sidebar
  setSidebarCollapsed, // Contrôler le sidebar
  isMobile,          // Détection mobile
  toggleSidebar      // Basculer le sidebar
} = useDashboardLayout();
```

### useBreadcrumbs

Hook pour gérer les breadcrumbs dynamiquement :

```tsx
const {
  breadcrumbs,        // Liste des breadcrumbs
  addBreadcrumb,      // Ajouter un breadcrumb
  setBreadcrumbList,  // Définir la liste complète
  clearBreadcrumbs    // Vider les breadcrumbs
} = useBreadcrumbs();
```

## Personnalisation

### Thèmes et styles

Tous les composants utilisent les classes Tailwind existantes et respectent le design system de l'application.

### Configuration des couleurs

Pour les badges et statuts, utilisez la configuration des couleurs :

```tsx
const statusConfig = {
  paid: { color: "success", icon: Check },
  pending: { color: "warning", icon: Clock },
  cancelled: { color: "error", icon: X }
};
```

### Responsive Design

Tous les composants sont responsive :
- Desktop : Layout avec sidebar fixe
- Mobile : Sidebar collapsible avec overlay
- Filtres adaptés (desktop = horizontal, mobile = modal)

## Intégration avec d'autres features

Ces composants sont conçus pour être facilement intégrables dans toutes les futures features :

1. **Import simple** : `import { DashboardLayout } from '@/components/dashboard'`
2. **Configuration par props** : Pas de logique métier interne
3. **Types TypeScript** : Interfaces claires et documentées
4. **Hooks réutilisables** : État et logique externalisés

## Exemples de nouvelles features

### Dashboard Utilisateurs

```tsx
const UsersDashboard = () => {
  const columns = [
    { id: 'name', label: 'Name', key: 'name', render: TableRenderers.avatar() },
    { id: 'role', label: 'Role', key: 'role', render: TableRenderers.badge(roleConfig) },
    { id: 'lastLogin', label: 'Last Login', key: 'lastLogin', render: TableRenderers.date() }
  ];

  return (
    <DashboardLayout title="Users" /* ... */>
      <DashboardTable data={users} columns={columns} /* ... */ />
    </DashboardLayout>
  );
};
```

### Dashboard Analytics

```tsx
const AnalyticsDashboard = () => {
  return (
    <DashboardLayout title="Analytics" /* ... */>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total Users" value="1,234" />
        <MetricCard title="Revenue" value="€12,345" />
        {/* ... */}
      </div>
      <DashboardTable data={analyticsData} columns={analyticsColumns} />
    </DashboardLayout>
  );
};
```

Cette architecture modulaire permet de créer rapidement de nouveaux dashboards tout en maintenant la cohérence et la réutilisabilité du code.