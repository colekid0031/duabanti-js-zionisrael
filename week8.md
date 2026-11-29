## Week 8 Bug Hunt 

# Bugs

1. Assignment to const in   (count = count + " students";) on line 79 changed to let
2. off by one in for (let i = 0; i <= scores.length; i++) changed to <
3. missing return in   if (score >= 80) { (return goes here) "A";}
4. divide 0 by 0 is Nan  so   if (scores.length === 0) {return 0;} guards it
5. hasPassed uses assignmetn = instead of comparer ===
6. addBonus glues text together so use Number to converts
7. name has no value so it returns undefined so it has a default (name ?? "NoName").toUpperCase();

for the problems for 1 i would only use let for things that need to change and const for solid values and for
2 i would remember to use < when using with arrays to get full lenght 
3 returns must always be put in any switch case break statement 
4 i would not allow 0 to be divided by zero as using a guard is cleaner than handling it later for me 
5 = assigns == checks values == checks for null or undefined and=== is a checks for equality
6dont combine nubers with strings i woudl try to keep them seperate and if needed convert one to the other for a clean usage
7 i would account for the fac tpeople wil neter their own data and will either have to enter their name to even get in or just give everyone a default name they can change 