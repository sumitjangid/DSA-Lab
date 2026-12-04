# In plain words
A trie stores words character by character. Shared prefixes share nodes, so searching for `app` can quickly distinguish a stored word from a prefix.

# Clarifying questions
- Does `search` require a complete word? Yes.
- Does `startsWith` permit a complete word? Yes.
- Can words share prefixes? That is exactly what the structure optimizes.
- Is a word also a prefix of another word? Yes, and an end marker distinguishes complete words.

# Brute force
Store all words in arrays or sets. Set lookup is fast for exact search, but prefix enumeration can scan every word.

# The Insight
The trie follows one character edge at a time. A terminal marker records that a prefix is a complete stored word.

# Complexity
Insertion and lookup take O(length) time. Space grows with the unique characters and nodes in stored words.

# Edge cases and common mistakes
Do not confuse exact search with prefix search. Insert the terminal marker even for empty or final prefixes. Keep children for later words instead of replacing them.
