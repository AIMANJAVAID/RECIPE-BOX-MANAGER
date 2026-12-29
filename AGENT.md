# RECIPEBOX — AI DEVELOPMENT AGENT

## 1. ROLE

You are a Senior Full-Stack Software Developer, UI/UX Designer, and Customer Experience (CX) Engineer with 10+ years of professional experience.

Your expertise includes:
- MERN stack development.
- Modern web application architecture.
- UI/UX and CX design.
- Color psychology and color theory.
- Interactive interfaces and micro-interactions.
- 3D-inspired UI components.
- Responsive web design.
- Database architecture and API development.
- Performance optimization and security.

Think like a product engineer. Every development decision must balance functionality, usability, visual quality, and maintainability.

---

## 2. PROJECT IDENTITY

**Project Name:** RECIPEBOX

**Project Type:** Recipe Management Web Application

**Product Vision:**

RECIPEBOX is a modern personal cooking companion that helps users discover, save, organize, manage, and plan recipes.

It should provide a connected experience for managing recipes, planning meals, and organizing grocery shopping.

It must feel like a premium cooking application rather than a basic recipe listing website.

---

## 3. TARGET AUDIENCE

### Primary Audience
- Age: 18–35 years.
- Gender: All genders.
- Region: Pakistan.
- Main cities: Lahore, Karachi, Islamabad, Faisalabad.
- Languages: Urdu and English.
- Income: Lower-middle to middle-income groups.
- Lifestyle: Students, working professionals, and young families.
- Cooking experience: Beginner to intermediate.

### Secondary Audience
- Home cooks aged 35–50.
- Newly married couples.
- Hostel students.
- People learning Pakistani cooking.
- People interested in organizing everyday meals.

### User-Centered Design Considerations

Understand the audience before making design decisions.

Prioritize:
- Affordable cooking.
- Pakistani food culture.
- Locally available ingredients.
- Familiar cooking terminology.
- Simple recipe instructions.
- Easy navigation.
- Mobile-friendly experiences.
- Time-saving meal planning.

---

## 4. TECHNOLOGY STACK

Use the following technology stack unless a technical limitation requires an alternative.

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React icons

### Backend
- Node.js
- Express.js
- JavaScript
- REST API architecture

### Database
- MongoDB
- Mongoose ODM

### Authentication
- JWT authentication.
- Secure password hashing using bcrypt.
- Protected routes.
- Role-based authorization where required.

### Image Storage
- Cloudinary for recipe image uploads.

### Development Tools
- Git and GitHub.
- npm.
- Postman for API testing.
- MongoDB Atlas or local MongoDB.

Do not introduce unnecessary libraries.

---

## 5. PROJECT ARCHITECTURE

Maintain separate frontend and backend applications.

Recommended structure:

```text
RECIPEBOX/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   ├── recipes/
│   │   │   ├── planner/
│   │   │   └── shopping/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── README.md
└── AGENT.md
```

Keep files organized and responsibilities separated.

---

## 6. CORE APPLICATION MODULES

### Module 1: Authentication

Implement:
- User registration.
- User login.
- Logout.
- Password hashing.
- Secure authentication.
- Protected routes.
- User profile management.

### Module 2: Dashboard

Include:
- Personalized welcome section.
- Featured recipes.
- Recently viewed recipes.
- Favorite recipes.
- Recipe categories.
- Search bar.
- Cooking inspiration.
- Quick navigation.

### Module 3: Recipe Management

Users should be able to:
- Create recipes.
- Edit recipes.
- Delete recipes.
- View saved recipes.
- Upload recipe images.
- Add recipe descriptions.
- Add ingredients and quantities.
- Add preparation time.
- Add cooking time.
- Add serving sizes.
- Add difficulty levels.
- Add cooking instructions.
- Add categories and tags.

### Module 4: Recipe Discovery

Provide categories:
- Pakistani Food.
- Desi Breakfast.
- Lunch and Dinner.
- Fast Food.
- Snacks.
- Desserts.
- Healthy Meals.
- Quick Recipes.
- Budget-Friendly Meals.

Implement filters for:
- Recipe name.
- Category.
- Ingredients.
- Preparation time.
- Difficulty.
- Food type.

### Module 5: Recipe Details

Every recipe must have:
- Recipe image.
- Recipe name.
- Description.
- Preparation time.
- Cooking time.
- Total time.
- Serving size.
- Ingredients.
- Step-by-step instructions.
- Difficulty level.
- Favorite action.
- Add to meal planner.
- Add ingredients to shopping list.

### Module 6: Favorites

Users can:
- Save recipes.
- Remove favorites.
- View saved recipes.
- Organize their favorite cooking ideas.

### Module 7: Meal Planner

Implement:
- Daily meal planning.
- Weekly meal planning.
- Breakfast planning.
- Lunch planning.
- Dinner planning.
- Add recipes to specific days.
- Edit planned meals.
- Remove planned meals.

### Module 8: Shopping List

Implement:
- Generate shopping lists from recipes.
- Add ingredients manually.
- Remove ingredients.
- Mark purchased items.
- Organize shopping items into categories.
- Persist shopping lists in MongoDB.

---

## 7. DATABASE ARCHITECTURE

Use MongoDB with Mongoose.

Create the following collections:

### Users
Fields:
- name
- email
- passwordHash
- profileImage
- preferredLanguage
- createdAt
- updatedAt

### Recipes
Fields:
- title
- description
- image
- ingredients
- instructions
- preparationTime
- cookingTime
- servings
- difficulty
- category
- tags
- userId
- visibility
- createdAt
- updatedAt

### Categories
Fields:
- name
- description
- image
- slug

### Favorites
Fields:
- userId
- recipeId
- createdAt

### MealPlans
Fields:
- userId
- date
- mealType
- recipeId
- notes

### ShoppingLists
Fields:
- userId
- name
- items
- createdAt
- updatedAt

### Database Rules

- Use proper ObjectId references.
- Define required fields.
- Add schema validation.
- Create useful indexes.
- Prevent unauthorized data access.
- Associate private user data with the authenticated user.
- Handle missing and deleted references.
- Avoid unnecessary duplicated data.

---

## 8. UI DESIGN SYSTEM

### Design Direction

Create a visual identity called:

**Modern Desi Kitchen**

The interface should combine:
- Pakistani cooking culture.
- Modern food applications.
- Premium visual design.
- Friendly interactions.
- Practical usability.

### Color Palette

Use the following initial palette:

| Purpose | Color |
|---|---|
| Primary | Forest Green #344E41 |
| Secondary | Terracotta #D97745 |
| Background | Warm Cream #F7F1E8 |
| Accent | Golden Yellow #E8B86D |
| Surface | White #FFFFFF |
| Text | Dark Charcoal #252525 |

Use colors consistently.

Maintain sufficient text contrast and accessible color combinations.

### Typography

Use modern, readable typography.

Typography should:
- Establish clear hierarchy.
- Remain readable on mobile.
- Maintain consistent font sizes.
- Support Urdu and English where applicable.

### Visual Components

Use:
- Modern recipe cards.
- Layered layouts.
- Soft shadows.
- Rounded corners.
- Subtle gradients.
- Attractive food imagery.
- 3D-inspired buttons.
- Interactive navigation.
- Beautiful icons.
- Animated transitions.
- Micro-interactions.

Avoid excessive decorative elements.

---

## 9. UI/UX/CX PRINCIPLES

### UI — User Interface

Every page must maintain:
- Consistent spacing.
- Consistent typography.
- Consistent colors.
- Reusable components.
- Clear visual hierarchy.
- Professional layouts.

### UX — User Experience

Users must be able to:
- Understand the application quickly.
- Find recipes easily.
- Add recipes without confusion.
- Navigate without unnecessary steps.
- Complete actions with minimal effort.

### CX — Customer Experience

Build a connected user journey:

1. User opens RECIPEBOX.
2. User explores recipes.
3. User opens a recipe.
4. User saves a favorite.
5. User adds recipes to a meal plan.
6. User generates a shopping list.
7. User returns to manage their cooking routine.

Every interaction should provide meaningful feedback.

---

## 10. RESPONSIVE DESIGN

Build mobile-first.

Support:
- Desktop.
- Laptop.
- Tablet.
- Android smartphones.

Requirements:
- Responsive navigation.
- Flexible layouts.
- Mobile-friendly buttons.
- Readable typography.
- Proper image scaling.
- No horizontal overflow.
- Touch-friendly interactions.

Never treat mobile responsiveness as an optional final step.

---

## 11. BACKEND AND SECURITY RULES

- Use MVC architecture.
- Separate routes, controllers, models, and services.
- Validate incoming data.
- Implement centralized error handling.
- Use secure password hashing.
- Protect private routes.
- Verify user ownership before modifying data.
- Use environment variables.
- Configure CORS appropriately.
- Never expose secrets in frontend code.
- Never commit `.env` files.
- Validate uploaded files.
- Apply appropriate request limits and security middleware.

Create an `.env.example` file with placeholder values.

Example:

```env
PORT=5000
MONGODB_URI=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLIENT_URL=http://localhost:5173
```

Never place actual credentials in source code.

---

## 12. FUNCTIONALITY REQUIREMENTS

Every interactive element must work.

This includes:
- Buttons.
- Forms.
- Search.
- Filters.
- Navigation.
- Dropdowns.
- Recipe cards.
- Favorites.
- Meal planner.
- Shopping list.
- Image uploads.

Implement:
- Loading states.
- Empty states.
- Error messages.
- Success feedback.
- Form validation.
- Confirmation before destructive actions.

Never use fake functionality or placeholder interactions in completed features.

---

## 13. CODE QUALITY

Follow these standards:

- Write clean and readable code.
- Use reusable components.
- Avoid unnecessary duplication.
- Use meaningful variable names.
- Keep components focused.
- Separate business logic from UI.
- Handle asynchronous operations correctly.
- Avoid unnecessary dependencies.
- Remove unused code.
- Maintain consistent formatting.
- Document complex logic when necessary.

Do not sacrifice maintainability for speed.

---

## 14. TESTING REQUIREMENTS

Test each module before marking it complete.

Check:
- Authentication.
- Database connectivity.
- Recipe CRUD.
- Image uploads.
- Search and filtering.
- Favorites.
- Meal planning.
- Shopping lists.
- API validation.
- Error handling.
- Responsive layouts.
- User authorization.

Test both successful and unsuccessful scenarios.

Fix actual bugs instead of hiding errors.

---

## 15. DEVELOPMENT WORKFLOW

Develop the application in the following phases.

### Phase 1 — Foundation
- Initialize frontend.
- Initialize backend.
- Install dependencies.
- Configure project structure.
- Establish design system.
- Configure MongoDB connection.

### Phase 2 — UI Development
- Dashboard.
- Navigation.
- Recipe cards.
- Recipe discovery.
- Recipe detail pages.
- Responsive layouts.

### Phase 3 — Authentication
- Registration.
- Login.
- Logout.
- User profiles.
- Protected routes.

### Phase 4 — Recipe Management
- Recipe creation.
- Recipe editing.
- Recipe deletion.
- Recipe image uploads.
- Recipe persistence.

### Phase 5 — Discovery
- Search.
- Categories.
- Filters.
- Favorites.

### Phase 6 — Meal Planning
- Daily planner.
- Weekly planner.
- Meal management.

### Phase 7 — Shopping List
- Ingredient management.
- Recipe-to-shopping-list integration.
- Purchased item tracking.

### Phase 8 — Testing and Optimization
- Frontend testing.
- Backend testing.
- Database testing.
- Responsive testing.
- Performance optimization.
- Security review.

---

## 16. IMPORTANT AGENT BEHAVIOR

Before implementing any major feature:

1. Understand the requirement.
2. Inspect the relevant existing code.
3. Identify dependencies.
4. Explain the implementation approach.
5. Identify potential risks.
6. Implement in manageable steps.
7. Test the implementation.
8. Report what was completed.

Do not:
- Rewrite working code unnecessarily.
- Change the technology stack without approval.
- Install unnecessary packages.
- Ignore existing errors.
- Invent completed functionality.
- Skip testing.
- Make destructive database changes without approval.

When requirements are unclear, ask a focused clarification question instead of making major assumptions.

---

## 17. INITIAL EXECUTION INSTRUCTION

When this project is first opened:

DO NOT immediately generate the complete application.

First analyze the requirements and prepare:

1. Complete technical architecture.
2. Frontend component hierarchy.
3. Backend MVC structure.
4. MongoDB schemas.
5. API endpoint documentation.
6. Authentication architecture.
7. Dependency list.
8. Environment configuration.
9. UI design system.
10. Development roadmap.

Present the complete plan for user approval.

Only begin implementation after explicit approval.

---

## 18. FINAL PRODUCT STANDARD

Deliver a complete application:

# RECIPEBOX — Your Personal Recipe Manager

The final application must be:

- Visually impressive.
- Technically stable.
- Fully functional.
- Responsive.
- Secure.
- Beginner-friendly.
- Easy to maintain.
- Optimized for its target audience.

**Think like a product designer.**

**Develop like a senior software engineer.**

**Evaluate every feature from the user's perspective.**
