## Week 8 Bug Hunt 

# Bugs

1. Assignment to const in   (count = count + " students";) on line 79 changed to let
2. off by one in for (let i = 0; i <= scores.length; i++) changed to <
3. missing return in   if (score >= 80) { (return goes here) "A";}
4. divide 0 by 0 is Nan  so   if (scores.length === 0) {return 0;} guards it
5. hasPassed uses assignmetn = instead of comparer ===
6. addBonus glues text together so use Number to converts
7. name has no value so it returns undefined so it has a default (name ?? "NoName").toUpperCase();
