# Ticket 2: Flashcard Management

## Goal
Allow users to add flashcards to a deck.

## Requirements
- Create the cards table.
- Add a form with front and back fields.
- Save cards in Supabase.
- Initialize every new card in box 1.
- Validate both fields on the server.

## Acceptance Criteria
- A card can be added to an existing deck.
- Front and back are required.
- Both fields have a maximum length of 200 characters.
- Newly created cards start in box 1.

## Tests
- Valid card is accepted.
- Empty front is rejected with Front is required.
- Empty back is rejected with Back is required.
- A 201-character back is rejected.

## Dependencies
Ticket 1.
