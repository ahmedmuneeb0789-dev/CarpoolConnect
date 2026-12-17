| #  | Test                           | Expected                                | Actual | Pass |
| -- | ------------------------------ | --------------------------------------- | ------ | ---- |
| 1  | Open Search page               | "64 rides found" and ride cards         |        |      |
| 2  | Filter by area (Gulgasht)      | Only Gulgasht rides                     |        |      |
| 3  | Filter by day (Monday)         | Only Monday rides                       |        |      |
| 4  | Filter by time (08:00)         | Only 08:00 rides                        |        |      |
| 5  | Area + day + time together     | Only rides matching all three           |        |      |
| 6  | Filter with no match           | "No ride found" message                 |        |      |
| 7  | Filter with exactly one result | "1 ride found" (singular)               |        |      |
| 8  | Download CSV                   | Filtered rows download                  |        |      |
| 9  | Offer form left empty          | Red error under each field              |        |      |
| 10 | Invalid email (abc)            | "Enter a valid email address"           |        |      |
| 11 | Phone 12345                    | "Use the format 0300-1234567"           |        |      |
| 12 | Past date                      | "The date cannot be in the past"        |        |      |
| 13 | Seats 9                        | "Seats must be between 1 and 4"         |        |      |
| 14 | Valid Offer form               | Green confirmation, form clears         |        |      |
| 15 | Contact form valid             | Green confirmation message              |        |      |
| 16 | Statistics cards               | 3 cards: offers, seats, average fare    |        |      |
| 17 | Popular routes chart           | 6 bars, highest first                   |        |      |
| 18 | 8 km, Rs 30, 3 passengers      | Rs 80 each                              |        |      |
| 19 | Fare calculator with 0 km      | "Enter positive numbers."               |        |      |
| 20 | Navigation links               | Every link opens the right page         |        |      |
| 21 | Phone screen width             | Layout stacks into one column           |        |      |
| 22 | Chrome and Edge                | Site works the same in both             |        |      |
