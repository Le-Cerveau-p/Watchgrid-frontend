Design a complete modern movie discovery and recommendation web application called "MovieRec".

The application is a personalized movie recommendation platform. It uses a hybrid recommendation system combining content/similarity recommendations and collaborative recommendations based on movies users have watched and liked.

Create a polished, production-quality responsive web application UI. The design should feel like a modern streaming/discovery platform, but it must NOT simply copy Netflix, IMDb, Letterboxd, or any existing service.

Use a dark cinematic visual theme with a sophisticated purple accent color. Use large movie artwork, subtle gradients, strong typography, rounded cards, clean spacing, and high-quality visual hierarchy.

The application should support desktop, tablet, and mobile responsive layouts.

==================================================
1. GLOBAL DESIGN SYSTEM
==================================================

Create a reusable design system containing:

- Dark background
- Purple primary accent
- Light text
- Muted secondary text
- Cards with subtle elevation
- Rounded corners
- Buttons
- Search inputs
- Tags/chips
- Movie cards
- Horizontal movie carousels
- Modal dialogs
- Dropdowns
- Tabs
- Pagination
- Toast notifications
- Loading skeletons
- Empty states
- Error states
- Confirmation dialogs

Use a cinematic but clean appearance.

Do not make the interface overly cluttered.

Prioritize accessibility, readable contrast, keyboard-friendly controls, and clear interaction states.

==================================================
2. MAIN NAVIGATION
==================================================

Create a responsive navigation bar.

Desktop navigation:

- Logo: MovieRec
- Home
- Discover
- Search
- Recommend a Movie
- My Movies
- User profile/avatar
- Notifications
- Theme/settings option if appropriate

Mobile:

- Compact logo
- Search button
- Profile button
- Hamburger/bottom navigation

Navigation should remain visually consistent throughout the application.

==================================================
3. LANDING / HOME PAGE
==================================================

Create the personalized home page for a logged-in user.

Hero section:

- Large cinematic background image
- Featured movie
- Movie title
- Release year
- Rating
- Genres
- Short plot
- "View Movie" button
- "Mark as Watched" button

Below the hero, create personalized recommendation sections.

SECTION 1:

"Because You Liked..."

Display a horizontally scrollable row of movie cards based on movies the user has marked as watched/liked.

Each card should contain:

- Poster
- Movie title
- Release year
- Rating
- Optional recommendation reason

Include:

- Horizontal scrolling
- Left/right navigation buttons
- "See All" option

SECTION 2:

"Others Also Liked"

This section contains collaborative recommendations generated from the user's watched movies.

Display horizontally scrollable movie cards.

Include:

- Left/right navigation
- "See All"

SECTION 3:

"Recommended For You"

A hybrid recommendation section combining content and collaborative recommendations.

SECTION 4:

"Trending / Popular Movies"

SECTION 5:

"Recently Added"

The exact number of sections should be visually balanced and not overwhelming.

==================================================
4. MOVIE CARD
==================================================

Create a reusable Movie Card component.

Card should contain:

- Movie poster
- Title
- Release year
- Rating
- Genre tags when appropriate

On hover:

- Slight elevation/scale
- Show additional information
- Quick "Watched" button
- Quick "View Details" action

Clicking a card opens the movie details page.

Create different card sizes for:

- Desktop
- Tablet
- Mobile

==================================================
5. REGISTRATION FLOW
==================================================

Create a multi-step registration experience.

STEP 1:

Create account:

- Name
- Email
- Password
- Confirm password

STEP 2:

"Tell us what you like"

Explain that selecting movies helps personalize recommendations.

Allow the user to search for movies and select movies they have previously watched and liked.

Display a searchable movie grid.

Each movie card should allow:

- Select
- Deselect

Selected movies should have a clear purple outline/check indicator.

Provide:

- Search
- Genre filters
- Selected movie counter

Example:

"Select at least 5 movies you enjoyed."

Button:

"Continue"

STEP 3:

Optional preference selection:

- Favorite genres
- Preferred languages
- Optional directors
- Optional actors

STEP 4:

Completion screen:

"You're all set!"

Explain that MovieRec will use the selected movies to personalize recommendations.

Button:

"Start Discovering"

==================================================
6. LOGIN PAGE
==================================================

Create a clean login page.

Fields:

- Email
- Password

Actions:

- Login
- Forgot password
- Create account

Include optional social authentication placeholder if appropriate.

==================================================
7. SEARCH
==================================================

The user should be able to search the entire movie catalogue.

Create a powerful search interface.

Search by:

- Movie title
- Genre
- Director
- Writer
- Cast/actor

The search interface should support autocomplete suggestions.

Example:

User searches:

"Inception"

Show:

- Movie result
- Related suggestions
- Search filters

Filters:

- Genre
- Release year
- Rating
- Director
- Actor
- Language

Search results should use a responsive movie grid.

Include:

- Result count
- Sort options
- Filters
- Pagination/infinite scrolling

==================================================
8. DISCOVER PAGE
==================================================

Create a dedicated discovery page.

Sections:

- Trending
- Popular
- Highly rated
- Recently released
- By genre
- By director
- By actor
- Personalized recommendations

Allow users to filter and sort movies.

==================================================
9. MOVIE DETAILS PAGE
==================================================

Create a detailed movie page.

Hero section:

- Large backdrop
- Movie poster
- Movie title
- Release year
- Runtime
- Rating
- Genres
- Overview/plot
- Director
- Main cast
- Buttons

Primary actions:

"Mark as Watched"

"Remove from Watched"

"Add to My List"

"Recommend Similar Movies"

Movie information should include:

- Plot/overview
- Genres
- Director
- Writer
- Cast
- Release date
- Runtime
- Rating
- Production information where available
- External movie links

Provide external links to places where the user can learn more about or watch/find the movie, without implying that MovieRec hosts the movie itself.

==================================================
10. WATCHED INTERACTION
==================================================

When the user clicks:

"Mark as Watched"

show a confirmation modal.

Example:

"Have you watched Inception?"

After confirming, ask:

"Did you like this movie?"

Options:

- 👍 Loved it
- 🙂 Liked it
- 😐 It was okay
- 👎 Didn't like it

Then ask:

"Would you like us to recommend movies similar to this one?"

Options:

"Yes, recommend similar movies"

"No, not now"

If the user selects yes, update their personalized recommendations.

Show a success toast:

"Inception added to your watched movies."

==================================================
11. MOVIE RECOMMENDATIONS ON MOVIE PAGE
==================================================

Below the movie information, create several horizontal recommendation rows.

Example:

"Movies Similar to Inception"

"People Who Liked Inception Also Liked..."

"More Movies You Might Like"

"More from Christopher Nolan"

"More Sci-Fi Movies"

These sections should use horizontally scrollable movie cards.

Each section should have:

- Horizontal scroll
- Left/right buttons
- See All

==================================================
12. RECOMMENDATION EXPLANATIONS
==================================================

Where appropriate, show subtle explanations for recommendations.

Examples:

"Because you liked Interstellar"

"Similar to Inception"

"Popular with users who liked The Dark Knight"

"Because you like Christopher Nolan"

Do not expose technical ML terminology such as FAISS, embeddings, KNN, or cosine similarity to normal users.

==================================================
13. SEE ALL RECOMMENDATIONS PAGE
==================================================

When the user clicks "See All" from a recommendation row, open a dedicated page.

Example:

"Movies Similar to Inception"

Display:

- Large responsive grid
- Filters
- Sort
- Search within results

Allow users to click any movie.

==================================================
14. MY MOVIES PAGE
==================================================

Create a personal movie library.

Tabs:

- Watched
- My List
- Liked
- Disliked

Display movie grids.

Allow users to:

- Remove movies
- Change rating/like status
- Open movie details

Show useful empty states.

Example:

"You haven't watched any movies yet."

Button:

"Discover Movies"

==================================================
15. MOVIE REQUEST PAGE
==================================================

Create a page where users can suggest movies that aren't currently available.

Title:

"Can't find a movie?"

Form:

- Movie title
- Release year
- Optional IMDb/TMDB link
- Optional director
- Optional reason for requesting it

Button:

"Submit Movie Request"

Show confirmation after submission.

Example:

"Thanks! Your request has been sent to the MovieRec team."

Also show the user's submitted requests and their statuses:

- Pending
- Under Review
- Added
- Rejected

==================================================
16. USER PROFILE
==================================================

Create a user profile page.

Show:

- Profile picture
- Name
- Email
- Favorite genres
- Number of watched movies
- Number of liked movies

Sections:

- Watched Movies
- My List
- Preferences
- Recommendation Settings

Allow users to modify their preferences.

==================================================
17. SETTINGS
==================================================

Create settings pages for:

- Account
- Password
- Email
- Preferences
- Notification settings
- Privacy
- Recommendation preferences

Include account deletion.

==================================================
18. ADMIN DASHBOARD
==================================================

Create a completely separate admin interface.

The admin dashboard should feel professional and data-oriented while maintaining the MovieRec visual identity.

Dashboard overview cards:

- Total Users
- Active Users
- Total Movies
- Movie Requests
- Recommendations Generated
- Watched Movies
- User Ratings
- System Usage

Create charts for:

- User registrations over time
- Daily active users
- Movie searches
- Most searched movies
- Most watched movies
- Most liked movies
- Recommendation interactions
- Movie request trends

==================================================
19. ADMIN USER MANAGEMENT
==================================================

Create a user management page.

Table columns:

- User
- Email
- Registration date
- Watched movies
- Activity
- Status
- Actions

Actions:

- View user
- Disable account
- Enable account
- Delete account
- View activity

Include:

- Search
- Filters
- Pagination

==================================================
20. ADMIN MOVIE MANAGEMENT
==================================================

Create movie management.

Admin can:

- View movies
- Search movies
- Add movie
- Edit movie
- Remove movie
- View movie statistics

Movie table:

- Poster
- Title
- Release year
- Rating
- Status
- Date added
- Actions

==================================================
21. ADMIN MOVIE REQUESTS
==================================================

Create a movie request management page.

Columns:

- Requested movie
- User
- Date
- Status
- Actions

Statuses:

- Pending
- Reviewing
- Approved
- Added
- Rejected

Admin can open a request and review details.

==================================================
22. ADMIN SYSTEM / ML USAGE
==================================================

Create an administration page for recommendation-system usage.

Show:

- Recommendation requests
- Most requested movies
- Content recommendation usage
- Collaborative recommendation usage
- Hybrid recommendation usage
- Average recommendation response time
- Search activity
- API usage
- Errors

Use charts and tables.

Do not expose model implementation details to ordinary users.

==================================================
23. ADMIN ACTIVITY LOG
==================================================

Create an activity/audit log.

Examples:

- User registered
- Movie added
- Movie removed
- Movie request approved
- User account disabled
- Admin login
- Movie metadata updated

Include:

- Timestamp
- User/admin
- Action
- Target
- Status

==================================================
24. RESPONSIVE DESIGN
==================================================

Design all pages for:

Desktop:
1440px and 1920px

Tablet:
768px–1024px

Mobile:
375px–430px

Movie carousels should remain horizontally scrollable on mobile.

Navigation should transform appropriately.

Admin tables should become responsive cards or horizontally scrollable tables on mobile.

==================================================
25. IMPORTANT UX REQUIREMENTS
==================================================

Use loading skeletons while movie recommendations are loading.

Create empty states.

Create error states.

Create confirmation dialogs for destructive actions.

Use toast notifications for successful actions.

Use hover states and focus states.

Use smooth but restrained animations.

Do not overload the homepage.

Make movie posters and artwork the primary visual element.

Use consistent spacing and typography.

Use reusable components throughout the design.

==================================================
26. PROTOTYPE INTERACTIONS
==================================================

Create clickable prototype flows for:

1. Register → Select Movies → Complete Registration → Home

2. Login → Home

3. Home → Search → Search Results → Movie Details

4. Home → Recommendation Row → See All

5. Movie Details → Mark Watched → Like/Dislike → Similar Recommendation

6. Movie Details → Add to My List

7. Movie Details → External Movie Link

8. Movie Details → Similar Movies → Another Movie

9. Movie Not Found → Recommend Movie → Submit Request

10. Profile → Watched Movies → Movie Details

11. Admin Login → Dashboard → Users

12. Admin Dashboard → Movies

13. Admin Dashboard → Movie Requests

14. Admin Dashboard → System Usage

==================================================
27. DESIGN OUTPUT
==================================================

Generate a complete connected Figma design system and prototype.

Create reusable components and variants.

Create desktop and mobile versions.

Use realistic movie data and realistic poster/backdrop placeholders instead of generic empty boxes.

The final result should look like a real production-ready movie recommendation platform that could be implemented with React on the frontend and FastAPI on the backend.

Prioritize usability and information architecture over decorative elements.

The overall experience should communicate:

"Tell us what you like, and we'll help you discover what to watch next."