# Mobility KM Articles

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full KM article database with 170+ articles across 12 categories
- Smart instant search bar: article number, name, VOC keywords, Hindi keywords, English keywords
- Category browsing view listing all 12 categories
- Article list view filtered by category
- Instant search results as user types (client-side filter)
- Mobile-first responsive layout for call centre advisors

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend (Motoko)
- Article type: `{ id: Text; number: Text; name: Text; category: Text; subcategory: ?Text; vocKeywords: [Text]; hindiKeywords: [Text]; englishKeywords: [Text] }`
- Stable storage of 170+ articles seeded at init
- `searchArticles(query: Text) : async [Article]` – case-insensitive match across number, name, voc/hindi/english keywords
- `getCategories() : async [Text]` – distinct categories
- `getArticlesByCategory(category: Text) : async [Article]`
- `getAllArticles() : async [Article]`

### Frontend
- Single page app, mobile-first
- Header with app title "Mobility KM Articles"
- Prominent sticky search bar at top
- Instant client-side filtering as user types
- Category grid for browsing (12 categories)
- Article cards: number badge, name, category tag
- Hindi keyword support in search
- Two views: Search Results / Category Browse
