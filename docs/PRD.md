# StudySprint — Product Requirements Document

## 1. Problem and Users

Students often use paper flashcards or repeatedly review the same study material without a structured revision schedule. StudySprint is a simple flashcard application that helps students organize learning materials into decks and remember information through spaced repetition using the Leitner system.

## 2. Goals

- Allow users to create flashcard decks.
- Allow users to add question-and-answer cards.
- Allow users to study cards in a selected deck.
- Use the Leitner system to prioritize cards that need more revision.
- Store decks and cards in Supabase PostgreSQL.
- Provide a responsive interface for desktop and mobile.

## 3. User Stories

1. As a student, I can create a deck so that I can organize a subject.
2. As a student, I can view my available decks.
3. As a student, I can add a question and answer to a deck.
4. As a student, I can study cards from a selected deck.
5. As a student, I can reveal the answer after reading a question.
6. As a student, I can mark an answer correct or incorrect.
7. As a student, I can review difficult cards more frequently.

## 4. Functional Requirements

### Deck Management
- Users can create a deck.
- Deck names must contain 1–80 characters.
- The home page displays available decks.
- Deck editing and deletion are excluded from the MVP.

### Flashcard Management
- Users can add cards to an existing deck.
- Each card contains a front (question) and back (answer).
- Front and back are required.
- Front and back must not exceed 200 characters.
- New cards start in Leitner box 1.

### Study Mode
- Users can select a deck and start studying.
- Display the question before revealing the answer.
- Users can reveal the answer.
- Users can mark a card as correct or incorrect.
- Cards in lower-numbered boxes are presented first.

## 5. Leitner System Rules

There are five boxes: 1, 2, 3, 4 and 5.

- Correct answer: Move the card up one box.
- A card in box 5 remains in box 5 when answered correctly.
- Incorrect answer: Move the card back to box 1.
- New cards always start in box 1.
- Study cards in ascending box order: box 1 first, then 2, 3, 4 and 5.
- Within the same box, use the oldest created card first.

## 6. Acceptance Criteria

| ID | Requirement | Expected Result |
|---|---|---|
| AC-01 | Create a deck with a valid name | Deck is saved and displayed |
| AC-02 | Create a deck with an empty name | Validation error is displayed |
| AC-03 | Create a deck with a name over 80 characters | Validation error is displayed |
| AC-04 | Add a card with valid front and back | Card is saved in box 1 |
| AC-05 | Save a card with an empty front | Error: Front is required |
| AC-06 | Save a card with an empty back | Error: Back is required |
| AC-07 | Save a card with a 201-character back | Validation error is displayed |
| AC-08 | Answer a box 2 card correctly | Card moves to box 3 |
| AC-09 | Answer a box 5 card correctly | Card remains in box 5 |
| AC-10 | Answer a box 4 card incorrectly | Card moves to box 1 |
| AC-11 | Study cards in boxes 3, 1 and 2 | Box 1 card appears first |
| AC-12 | Reveal an answer | Answer becomes visible |

## 7. Data Model

### Table: decks

| Column | Type | Rules |
|---|---|---|
| id | UUID | Primary key, generated automatically |
| name | TEXT | Required, 1–80 characters |
| created_at | TIMESTAMPTZ | Defaults to current time |

### Table: cards

| Column | Type | Rules |
|---|---|---|
| id | UUID | Primary key, generated automatically |
| deck_id | UUID | Foreign key referencing decks.id |
| front | TEXT | Required, 1–200 characters |
| back | TEXT | Required, 1–200 characters |
| box | INTEGER | Default 1, range 1–5 |
| created_at | TIMESTAMPTZ | Defaults to current time |

## 8. Non-Functional Requirements

- Responsive interface for desktop and mobile.
- Server-side validation for all submitted data.
- Supabase Row Level Security enabled.
- Supabase secret key must only be used in server-side code.
- Automated tests using Vitest.
- Deployment through Vercel.
- Environment variables must never be committed to Git.

## 9. Out of Scope

- User login and authentication.
- Sharing decks between users.
- Editing or deleting decks.
- Editing or deleting flashcards.
- Images, rich text and file imports.
- Statistics, charts and streaks.
- Reminders and notifications.
- AI features or paid APIs.

## 10. Technology Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Vitest
- Git and GitHub
- Vercel

## 11. Definition of Done

- Users can create and view decks.
- Users can add flashcards.
- Users can study cards and reveal answers.
- Correct and incorrect answers update Leitner boxes correctly.
- Lower-numbered boxes appear first.
- At least six automated tests pass.
- Code is committed to GitHub.
- Application is deployed and working on Vercel.
