Development Journal

Phase 1: Character Creation

For Phase 1, I created three constants for the character's name, home world, and base class. I used `const` because these values should not change after the character is created. I also created two variables using `let` for current health and experience points because those values will change throughout the game.

If I tried to change the character's name later in the code, JavaScript would give me an error because the name was declared using `const`. A constant cannot be reassigned after it has been given a value.

-------------------------------------------------------

Phase 2: Power Calculations

In Phase 2, I created a `powerLevel` variable and calculated it using the required formula. I then used compound assignment operators to simulate the character finding a health potion.

The `+=` operator made the code shorter and easier to read. Instead of writing something like `currentHealth = currentHealth + 20`, I could write `currentHealth += 20`. Both statements perform the same operation, but the compound assignment version is more concise.

--------------------------------------------------------

Phase 3: Training Montage

The purpose of the loop in this scenario is to repeat the same action multiple times without having to write the same code over and over. Each time the loop runs, the hero gains 20 experience points and a message is printed showing the current training day and XP.

If I needed to simulate 100 days of training instead of 5, I would only need to change the loop condition from `day <= 5` to `day <= 100`. The loop would automatically repeat the training process for all 100 days.
