# Ticket 1: App Setup and Deck Management

## Goal
Create the Next.js application and allow users to create and view decks.

## Requirements
- Set up Next.js App Router with TypeScript and Tailwind CSS.
- Configure Supabase server-side access.
- Create the decks table.
- Build the home page.
- Add a form to create a deck.
- Display saved decks.
- Validate deck names (required, maximum 80 characters).

## Acceptance Criteria
- Application starts with npm run dev.
- A valid deck can be saved in Supabase.
- Newly created decks appear on the home page.
- Empty deck names are rejected.
- Deck names over 80 characters are rejected.

## Tests
- Valid deck name is accepted.
- Empty deck name is rejected.
- Deck name over 80 characters is rejected.

## Dependencies
None.

## Deployment
This ticket should be deployable independently.
