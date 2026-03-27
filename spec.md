# Alfaiz Affiliate

## Current State
New project, no existing code.

## Requested Changes (Diff)

### Add
- Full affiliate marketing website inspired by Amazon, Flipkart, Myntra, Pinterest
- Myntra-style color scheme: hot pink (#FF3F6C), white, light gray, with accent reds
- Hero banner with deals highlight
- Product cards with: image, title, original price, discounted price, discount %, store badge (Amazon/Flipkart/Myntra/Pinterest), star rating, affiliate link button
- Category navigation: Fashion, Electronics, Beauty, Home, Trending
- "Deal of the Day" section with countdown timer
- "Trending Now" Pinterest-style grid section
- Featured Stores section (Amazon, Flipkart, Myntra, Pinterest)
- Search bar
- Favorites (heart icon) toggle on product cards
- Admin panel at /admin: add/edit/delete products and affiliate links
- Mobile responsive design
- Newsletter subscription section

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Backend: Products (id, title, image, originalPrice, discountedPrice, store, category, affiliateLink, rating, isFeatured), favorites stored in-memory
2. Admin CRUD for products
3. Frontend: Myntra-inspired pink/white theme, product grid, filters, deal countdown, Pinterest grid, store badges, admin panel
