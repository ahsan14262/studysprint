# Ticket 3: Leitner Study Logic

## Goal
Implement the five-box Leitner spaced repetition system.

## Requirements
- Correct answers move cards up one box.
- Box 5 cards remain in box 5 when correct.
- Incorrect answers reset cards to box 1.
- Present lower-numbered boxes first.
- Within each box, show oldest cards first.

## Acceptance Criteria
- Box 2 moves to box 3 after a correct answer.
- Box 5 remains box 5 after a correct answer.
- Box 4 resets to box 1 after an incorrect answer.
- Box 1 cards appear before box 2 and box 3 cards.

## Tests
- Correct answer advances a card.
- Box 5 cannot advance further.
- Incorrect answer resets a card.
- Cards are sorted by box and creation date.

## Dependencies
Ticket 2.

## Implementation
- Implemented getNextBox() for correct and incorrect answers.
- Implemented sortCardsForStudy() to prioritize lower boxes and older cards.
- Verified all five Leitner tests pass.
