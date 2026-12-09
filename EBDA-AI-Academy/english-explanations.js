/* Full English explanations for EBDA lessons, keyed by the English lesson title
 * used in data.js. Written for a student reading English on their own: plain words,
 * one idea per sentence, and the reasoning spelled out instead of compressed.
 * "how" and "example" are lists of short lines, one idea each, so they read easily
 * on a phone. Lessons without an entry fall back to the short English summary blocks
 * in bilingual-content.js. The Arabic explanation is untouched and stays in place.
 */
const ENGLISH_EXPLANATIONS = {
  "Computer systems": {
    idea: "A computer does four jobs in a fixed order: input, processing, storage and output. Every task on a laptop or a phone runs through those four steps.",
    flow: ["Input", "Processing", "Storage", "Output"],
    how: [
      "The keyboard turns your keypress into a code and sends it to the processor, the CPU.",
      "The CPU does the arithmetic and the decisions, using RAM as a fast temporary workspace.",
      "What must last is written to storage, such as the SSD; the finished result leaves through an output device, like the screen.",
      "RAM clears when the power goes off, storage keeps files, and everything inside is bits: 0 or 1, eight bits to a byte."
    ],
    example: [
      "Type 10, 20 and 30, then press Average.",
      "Input: the three numbers arrive from the keyboard.",
      "Processing: the CPU adds them to get 60, then divides by 3.",
      "Storage: the numbers and the total sit in RAM while the work runs.",
      "Output: the screen shows 20.",
      "If the monitor were off, the work would still have happened; only the last step would be missing."
    ],
    remember: "A bit is 0 or 1, and eight bits make a byte. RAM is temporary working memory; storage keeps files.",
    think: "If the screen stops working, does that mean the processor did not do the work?",
    thinkAnswer: "No. Processing and output are separate steps. The calculation can finish correctly and the result can be stored, while the output device fails to show it."
  },
  "Excel visualization": {
    idea: "A chart turns a table of numbers into a picture you can read at a glance. In Excel the chart type follows the question you are asking about the data.",
    flow: ["Table", "Chart type", "Chart", "Pattern"],
    how: [
      "Start from a clean table: one row per record, one column per variable, and a header on every column.",
      "Select the range, then pick the chart that matches the question: columns compare amounts, a line shows change over time, a pie shows parts of a whole.",
      "Give the chart a title, label both axes and keep the rows in a sensible order, so each bar or point has a clear meaning.",
      "Read the chart back and say the pattern in one sentence: the tallest bar, the crossing lines, the widest slice."
    ],
    example: [
      "You have five students in a table: names in column A, marks in column B.",
      "Select A1:B6, then insert a column chart.",
      "Set the title to 'Marks out of 100' and label the vertical axis 'Mark'.",
      "The columns show that three students scored above 70 and two scored below.",
      "Sort the table by mark and the columns move with their students; the shape of the data does not change.",
      "A chart that ignores the axis start or the row order can suggest a pattern the numbers do not contain."
    ],
    remember: "The question picks the chart: columns to compare, a line for change over time, a pie for parts of a whole. Always label the axes.",
    think: "Two students charted the same marks. One vertical axis starts at 0 and the other starts at 60, so the second chart makes a small gap look huge. Which chart tells the truth about the data, and why?",
    thinkAnswer: "The one starting at 0. Cutting the axis stretches every difference, so a small gap looks large and the reader sees a change the data does not support."
  },
  "Python basics and flow control": {
    idea: "A variable is a name that holds a value, a condition chooses which path the program takes, and a loop repeats work. Those three ideas carry most beginner programs.",
    flow: ["Variable", "Condition", "Loop", "Result"],
    how: [
      "Store a value in a name first, for example mark = 75, so you can use it later without repeating the number.",
      "A condition compares values and runs one block: if mark >= 50 the student passes, otherwise the else block runs.",
      "A loop repeats the same lines for a range of items, so ten marks do not need ten copies of the same code.",
      "Read the program from top to bottom and say what changes each time a loop repeats; that is how you predict the output."
    ],
    example: [
      "mark = 75 stores the value 75 under the name mark.",
      "if mark >= 50: print('Pass') prints Pass because 75 is at least 50.",
      "for i in range(3): print(i) prints 0, then 1, then 2.",
      "range(3) starts at 0 and stops before 3, which is why 3 itself never prints.",
      "Change 3 to 5 and the loop prints five numbers instead of three."
    ],
    remember: "if chooses a path, for repeats work, and range(n) counts from 0 up to n-1.",
    think: "What is the difference between if and for?",
    thinkAnswer: "if runs a block once when a condition is true; for runs a block again and again for each item in a range or list."
  },
  "Functions and debugging": {
    idea: "A function groups instructions under one name so you can reuse them. Debugging means following the values until you find the line where the result stops matching what you expected.",
    flow: ["Input", "Function", "Return", "Check"],
    how: [
      "Decide what goes into the function (parameters) and what should come out (return value) before writing the body.",
      "Call the function with an ordinary value and with an edge value, such as 0 or a negative number, and compare both results.",
      "If a result is wrong, print the value at each step instead of guessing which line broke.",
      "A function that prints is not the same as a function that returns: printing shows a value on screen, returning hands it back to the caller."
    ],
    example: [
      "def square(x): return x * x defines a function that returns the square of its input.",
      "square(4) returns 16, and the returned value can be stored: y = square(4).",
      "def show(x): print(x) shows a value but returns None.",
      "y = show(4) stores None, which is the classic beginner bug.",
      "square(-2) returns 4, which shows the function works for negative input too."
    ],
    remember: "Return hands a value back; print only shows it. Test one normal case and one edge case.",
    think: "Is print the same as return?",
    thinkAnswer: "No. print shows a value on the screen and gives back None; return sends the value to the code that called the function."
  },
  "Python libraries and modules": {
    idea: "A module is a file of code you can import, and a library is a collection of ready tools. Importing saves you from rewriting work that already exists and is already tested.",
    flow: ["Module", "Import", "Use", "Reuse"],
    how: [
      "Import the module first, then call its functions with the module name in front: import math, then math.sqrt.",
      "Put functions you reuse in your own file and import them, so the same logic lives in one place.",
      "Check that the module is available in your environment before relying on it in a lesson or a project.",
      "Keep the import lines at the top of the file so a reader sees the dependencies immediately."
    ],
    example: [
      "import math brings the math module into the program.",
      "math.sqrt(25) returns 5.0, a square root without writing the algorithm.",
      "from math import sqrt lets you call sqrt(25) directly.",
      "import random, then random.randint(1, 6) simulates a die.",
      "A file called helpers.py can hold your own functions and be imported the same way."
    ],
    remember: "Import before you use, and keep shared functions in one module instead of copying them.",
    think: "Why do we use import?",
    thinkAnswer: "To reuse code that already exists, instead of rewriting and retesting the same logic in every file."
  },
  "Data building blocks": {
    idea: "A list keeps items in order, and a dictionary links a key to a value. Choosing between them depends on how you will look the data up later.",
    flow: ["List", "Dictionary", "Lookup", "Update"],
    how: [
      "Use a list when the position matters, such as the marks of students in the order they sit.",
      "Use a dictionary when each value needs a clear label, such as a product code mapped to its price.",
      "Read one item from a list by its index, starting at 0, and one value from a dictionary by its key.",
      "Add and update items in both, then print the structure to confirm the change landed where you expected."
    ],
    example: [
      "marks = [70, 90, 80] keeps three marks in order.",
      "marks[1] is 90, because counting starts at 0.",
      "scores = {'Ali': 90} maps the name Ali to the value 90.",
      "scores['Ali'] returns 90, and scores['Mona'] = 85 adds a new pair.",
      "A list of dictionaries, such as [{'code': 'A1', 'price': 20}], holds records with named fields."
    ],
    remember: "List means order and position; dictionary means a named key for each value.",
    think: "Which structure fits linking a product number to its price?",
    thinkAnswer: "A dictionary, because the product number is a key and the price is the value it points to."
  },
  "Managing data and risks": {
    idea: "Good programs check what they receive, handle the errors they expect, and keep secrets out of the code. Skipping those three steps is how small bugs become lost data.",
    flow: ["Validate", "Handle", "Protect", "Log"],
    how: [
      "Check the type and the range of an input before you use it, and reject what does not fit.",
      "Catch the specific error you expect, such as ValueError, and show a message the user can act on.",
      "Never write passwords or keys inside the code; read them from a safe place instead.",
      "When something fails, keep a short record of what happened so the problem can be found later."
    ],
    example: [
      "age = int(input()) fails if the user types letters.",
      "try: age = int(text) except ValueError: print('Please type a number') handles that case.",
      "Catching every error with a bare except hides real bugs, so name the error you expect.",
      "A message like 'Please type a number' helps the user; a silent failure does not.",
      "A password typed into the source file is visible to anyone who reads the file."
    ],
    remember: "Validate the input, catch the error you expect, and never store a secret in the code.",
    think: "What is the risk of ignoring an error without a message?",
    thinkAnswer: "The program fails silently, the user does not know what went wrong, and the cause becomes much harder to find."
  },
  "OOP fundamentals": {
    idea: "A class describes what something has and what it can do, and an object is one real example built from that class.",
    flow: ["Class", "Object", "Attribute", "Method"],
    how: [
      "Name the class after the thing it represents, such as Product, and list the attributes every product must have.",
      "Write the method that uses those attributes, such as a function that returns the price after a discount.",
      "Create objects from the class, one per real item, and give each its own values.",
      "Read the object's attributes back to confirm that two objects hold different data."
    ],
    example: [
      "class Product: pass is an empty class, useful only as a first step.",
      "class Product: def __init__(self, name, price): self.name = name; self.price = price stores both attributes.",
      "laptop = Product('Laptop', 800) creates one object with its own values.",
      "phone = Product('Phone', 400) creates a second object that does not share the laptop's data.",
      "laptop.price returns 800 while phone.price returns 400."
    ],
    remember: "The class is the design; the object is one copy of it with its own values.",
    think: "Are an object and a class the same thing?",
    thinkAnswer: "No. The class is the definition; an object is one instance created from that definition."
  },
  "OOP principles": {
    idea: "Inheritance lets a child class reuse what the parent class already has, and polymorphism lets different classes answer the same call in their own way.",
    flow: ["Parent", "Child", "Override", "Same call"],
    how: [
      "Start with a general class that holds what every device shares, such as a name and a power state.",
      "Create a child class for the specific kind, such as a sensor, and let it inherit the shared parts.",
      "Override only the method whose behaviour really differs, instead of copying the whole parent.",
      "Call the same method name on two different children and check that each gives its own answer."
    ],
    example: [
      "class Device: def start(self): return 'Device on' defines the shared behaviour.",
      "class Sensor(Device): pass inherits start without writing it again.",
      "class Camera(Device): def start(self): return 'Camera recording' overrides one method.",
      "Looping over both objects and calling start() returns a different result for each.",
      "If the parent changes, every child that did not override it changes too, which is the point of reuse."
    ],
    remember: "Inherit what is shared, override only what differs, and keep one call name across classes.",
    think: "Why do we override a method?",
    thinkAnswer: "Because the child needs its own behaviour for that action while keeping the rest of the parent's code."
  },
  "Project development": {
    idea: "A project starts with the problem, not the code: describe the problem, design the solution, test it, then document what you built.",
    flow: ["Problem", "Design", "Build", "Test"],
    how: [
      "Write the problem in one sentence and name the inputs and the outputs it needs.",
      "Break the work into small tasks that can each be built and checked on its own.",
      "Test normal cases and edge cases, such as an empty list or a zero value.",
      "Document how to run it and what it assumes, so someone else can use it without asking you."
    ],
    example: [
      "Problem: average a list of student marks.",
      "Inputs: a list of numbers. Output: one average, plus a clear message when the list is empty.",
      "Build: one function that sums the list and divides by its length.",
      "Test with [10, 20, 30] to get 20, and with [] to check the empty case.",
      "Document: 'average(marks) returns the mean, or None when the list is empty.'"
    ],
    remember: "Problem first, then inputs and outputs, then code, then tests, then documentation.",
    think: "What is the first step in a project?",
    thinkAnswer: "Describing the problem clearly, because every later decision depends on what the problem actually asks for."
  },
  "Probability and statistics": {
    idea: "Probability measures how likely an event is, on a scale from 0 to 1, and the mean summarises a set of values with one number.",
    flow: ["Event", "Sample space", "Probability", "Mean"],
    how: [
      "Name the event you are measuring and list every possible outcome, which is the sample space.",
      "In a fair experiment, divide the number of outcomes you want by the number of all possible outcomes.",
      "Run the experiment many times and compare the observed frequency with the calculated probability.",
      "For a set of values, add them and divide by how many there are to get the mean."
    ],
    example: [
      "Rolling a fair die: the sample space is 1 to 6, so the probability of a 4 is 1/6.",
      "The probability of an even number is 3/6, because 2, 4 and 6 are even.",
      "Roll the die 60 times and count the fours; the count should be near 10 but rarely exactly 10.",
      "The mean of 2, 4 and 6 is (2 + 4 + 6) / 3 = 4.",
      "A probability of 0 means the event cannot happen, and 1 means it always happens."
    ],
    remember: "Probability is wanted outcomes divided by all outcomes, between 0 and 1; the mean is the total divided by the count.",
    think: "Must the experimental probability always equal the theoretical one?",
    thinkAnswer: "No. The observed frequency gets closer to the theoretical value as the number of trials grows, but small samples vary."
  },
  "Excel basics": {
    idea: "A spreadsheet organises data in rows and columns, and every formula in Excel starts with the equals sign.",
    flow: ["Table", "Header", "Formula", "Result"],
    how: [
      "Put each variable in its own column and give every column a clear header in the first row.",
      "Start a formula with = and use cell references instead of typing the numbers again.",
      "Use SUM to add a range and AVERAGE to take the mean of a range.",
      "When you copy a formula, check whether the references moved the way you wanted."
    ],
    example: [
      "A1 to A3 hold 10, 20 and 30.",
      "=SUM(A1:A3) returns 60.",
      "=AVERAGE(A1:A3) returns 20.",
      "A1:A5 means the five cells from A1 down to A5 in column A.",
      "Copying =SUM(A1:A3) one row down becomes =SUM(A2:A4), which may not be what you intended."
    ],
    remember: "Every formula starts with =, and a range like A1:A5 names the cells between the two ends.",
    think: "What does A1:A5 mean?",
    thinkAnswer: "The range of five cells in column A, from row 1 to row 5."
  },
  "Logic and set theory": {
    idea: "AND is true only when both parts are true, and a union collects the members of two sets without repeating any.",
    flow: ["Condition", "AND / OR", "Set", "Membership"],
    how: [
      "Write each condition separately, then combine them with AND or OR and say what the combination requires.",
      "Test all four combinations of two conditions: true and true, true and false, false and true, false and false.",
      "For sets, compare the union (everything in either set) with the intersection (only what is in both).",
      "Turn a membership question into a true or false value before writing it as code."
    ],
    example: [
      "True AND False is False, because one side fails.",
      "True AND True is True, and False OR True is True.",
      "If A = {1, 2, 3} and B = {3, 4}, the union is {1, 2, 3, 4}.",
      "The intersection of A and B is {3}, the only shared member.",
      "3 in A is True, while 5 in A is False."
    ],
    remember: "AND needs both sides true; OR needs one; the union joins without repeating, the intersection keeps only shared members.",
    think: "When is AND true?",
    thinkAnswer: "Only when every condition joined by AND is true at the same time."
  },
  "Linear algebra": {
    idea: "A vector is an ordered list of numbers and a matrix is a grid of numbers. Two matrices can be added only when they have the same shape.",
    flow: ["Vector", "Matrix", "Shape", "Add"],
    how: [
      "Check the dimensions first: a 2 by 3 matrix can only be added to another 2 by 3 matrix.",
      "Add the entries in matching positions, one by one.",
      "Remember that order matters in a vector: [1, 2] is not the same as [2, 1].",
      "Before multiplying matrices, check that the inner dimensions match."
    ],
    example: [
      "[1, 2] + [3, 4] = [4, 6], adding each position.",
      "Adding [1, 2] to [3, 4, 5] is not allowed, because the shapes differ.",
      "A 2 by 2 matrix plus another 2 by 2 matrix adds four pairs of entries.",
      "A matrix of shape 2 by 3 can multiply a matrix of shape 3 by 1, and the result is 2 by 1.",
      "Swapping two entries of a vector changes the vector itself, because position carries meaning."
    ],
    remember: "Same shape to add, matching inner dimensions to multiply, and position always matters.",
    think: "Can you add two matrices with different dimensions?",
    thinkAnswer: "No. Addition pairs entries by position, so the two matrices must have exactly the same shape."
  },
  "Calculus for AI": {
    idea: "The derivative measures how fast a function changes when its input changes, which is the slope of the curve at that point.",
    flow: ["Function", "Slope", "Derivative", "Point"],
    how: [
      "Picture the curve of the function and the straight line that just touches it at one point; that line's slope is the derivative there.",
      "Use the rule for the function you have: for x squared, the derivative is 2x.",
      "Substitute the point into the derivative to get the slope at that exact place.",
      "A positive slope means the function is rising, negative means falling, and zero marks a turning point."
    ],
    example: [
      "For f(x) = x squared, the derivative is f'(x) = 2x.",
      "At x = 3 the slope is 2 times 3 = 6, so the curve is rising quickly there.",
      "At x = 0 the slope is 0, which is the bottom of the curve.",
      "At x = -2 the slope is -4, so the curve is falling at that point.",
      "The derivative is a rule that gives a slope for every input, not a single number."
    ],
    remember: "The derivative of x squared is 2x: substitute the point to get the slope there.",
    think: "What is the derivative of x squared at x = 3?",
    thinkAnswer: "6, because the derivative is 2x and 2 times 3 is 6."
  },
  "Gradient descent": {
    idea: "Gradient descent improves a model step by step: it moves each parameter a small amount in the direction that lowers the loss.",
    flow: ["Start", "Gradient", "Step", "Lower loss"],
    how: [
      "Start from an initial value for the parameter and pick a learning rate, which is the size of each step.",
      "Compute the gradient, which points toward the direction where the loss grows.",
      "Move the parameter against the gradient, because you want the loss to fall, not rise.",
      "Compare the loss before and after the step to see whether the step helped."
    ],
    example: [
      "The update rule is: new w = w - learning rate times gradient.",
      "With w = 4, a gradient of 8 and a learning rate of 0.1, the new w is 4 - 0.8 = 3.2.",
      "The loss after the step is lower than before, so the direction was right.",
      "A very small learning rate takes many steps and learns slowly.",
      "A very large learning rate can jump past the minimum and make the loss grow."
    ],
    remember: "Subtract the gradient, scaled by the learning rate; too big a step overshoots, too small is slow.",
    think: "What happens if the learning rate is far too large?",
    thinkAnswer: "The steps overshoot the minimum, the loss can grow instead of falling, and training may never settle."
  },
  "Advanced visualization": {
    idea: "The chart follows the question, not the other way round. Pick the question first, then the chart that answers it.",
    flow: ["Question", "Data type", "Chart", "Answer"],
    how: [
      "Say the question in one sentence: compare groups, show change over time, or show a relationship between two numbers.",
      "Match the data type to the chart: columns for categories, a line for time, a scatter for two numeric variables.",
      "Keep one message per chart and remove decoration that does not carry information.",
      "Label the axes and the units so the reader does not have to guess what the numbers mean."
    ],
    example: [
      "Comparing sales of three branches: a column chart shows the difference at a glance.",
      "Monthly sales across one year: a line chart shows the direction and the turning points.",
      "Height and weight of the same students: a scatter plot shows whether the two move together.",
      "A pie chart with twelve slices is hard to read; a sorted column chart answers the same question better.",
      "A scatter plot with a clear upward trend suggests a relationship, not a cause."
    ],
    remember: "Columns compare, lines show change over time, scatter shows a relationship between two numeric variables.",
    think: "What does a scatter plot reveal?",
    thinkAnswer: "Whether two numeric variables move together, and how tightly they follow that pattern."
  },
  "Python data storytelling": {
    idea: "A chart becomes a story when it carries a conclusion, the context around it and the limits of what the data can support.",
    flow: ["Clean data", "Chart", "Claim", "Limits"],
    how: [
      "Clean the data first: fix types, remove duplicates and decide openly what to do with missing values.",
      "Choose the chart that shows the evidence for your claim, not the chart that looks most impressive.",
      "Write the claim as a sentence and make the title say it, so the reader knows what to look for.",
      "State the units, the period and the limits, because a chart alone rarely proves a cause."
    ],
    example: [
      "Plot monthly sales for a year and describe the overall direction in one sentence.",
      "Title it with the claim, such as 'Sales rose in the second half of the year'.",
      "Add the unit (EGP) and the period (January to December) under the chart.",
      "If two lines move together, say they are related, not that one caused the other.",
      "Mention what the data does not include, such as returns or discounts."
    ],
    remember: "Clean, chart, claim, limits: a chart supports a sentence, it does not replace one.",
    think: "Is a chart enough to prove causation?",
    thinkAnswer: "No. A chart can show that two things move together, but proving cause needs a design that rules out other explanations."
  },
  "Python scripting": {
    idea: "A script runs a fixed series of steps automatically, so a repeated task gives the same result without being redone by hand.",
    flow: ["Task", "Script", "Run", "Same result"],
    how: [
      "Pick one task you repeat, such as tidying a sales file, and write down the steps in order.",
      "Read the input, process it, then write the output to a new file so the original stays safe.",
      "Run the script twice on the same input and confirm both runs give identical output.",
      "Keep the script in a file with a clear name so it can be run again next week without editing."
    ],
    example: [
      "A script reads sales.csv, sorts the rows by date and saves sorted.csv.",
      "Running it again on the same file produces the same sorted file.",
      "Running it on a new file produces the new result without changing the code.",
      "The script never edits sales.csv itself, so a mistake cannot destroy the source data.",
      "A short message at the end, such as '120 rows written', confirms the run finished."
    ],
    remember: "Same input, same output, and never overwrite the source file.",
    think: "Why use a script for automation?",
    thinkAnswer: "Because it repeats the same steps the same way every time, without manual work and without drifting between runs."
  },
  "File manipulation": {
    idea: "Files are opened, used and closed, and the mode you choose decides whether you read, overwrite or append.",
    flow: ["Open", "Mode", "Read or write", "Close"],
    how: [
      "Choose the mode on purpose: r reads, w overwrites, a adds to the end.",
      "Use with open(...) as f so the file is closed even if an error happens inside the block.",
      "Check that the file exists before reading, and expect a FileNotFoundError when it does not.",
      "Name the encoding when the text is not plain English, so characters are read the way they were written."
    ],
    example: [
      "with open('data.txt', 'r') as f: text = f.read() reads the whole file and closes it.",
      "'w' creates the file if missing and erases it if it exists.",
      "'a' keeps the old content and adds the new lines at the end.",
      "Reading a file that does not exist raises FileNotFoundError, which you can catch and report.",
      "Writing without the correct encoding can turn Arabic or accented letters into unreadable symbols."
    ],
    remember: "r reads, w erases and writes, a appends; with closes the file for you.",
    think: "What is the risk of opening an existing file with w?",
    thinkAnswer: "It erases the current content immediately, so the old data is lost before you write anything."
  },
  "Regular expressions": {
    idea: "A regular expression describes a pattern, and the tool tells you whether that pattern appears inside a text.",
    flow: ["Pattern", "Match", "Test", "Extract"],
    how: [
      "Start with the smallest pattern that works, such as digits, and test it on text you know should match.",
      "Test the same pattern on text that should not match, because a pattern that matches everything is useless.",
      "Know whether you are searching inside the text or matching the whole text, since the two give different answers.",
      "Only then add repetition and groups, one step at a time, testing after each change."
    ],
    example: [
      "The pattern \\d+ matches one or more digits, such as 42 inside 'order 42'.",
      "The plus sign means one or more of the thing before it.",
      "The pattern \\d+ finds 7 in 'there are 7 books' but finds nothing in 'no numbers here'.",
      "Anchoring the pattern with ^ and $ requires the whole text to be digits.",
      "Searching for a date pattern like \\d{4}-\\d{2}-\\d{2} finds 2026-12-09 inside a longer line."
    ],
    remember: "Build the pattern in small steps, and always test one text that should match and one that should not.",
    think: "What does the plus sign after a group mean in a regex?",
    thinkAnswer: "One or more repetitions of the thing before it, so the pattern must appear at least once."
  },
  "Data preprocessing": {
    idea: "Clean the data and settle its types before analysis, and write down how you handled every missing value.",
    flow: ["Inspect", "Clean", "Convert", "Document"],
    how: [
      "Look at the data first: count missing values, duplicates and values stored in the wrong type.",
      "Decide a rule for missing values based on what the column means; deleting every row with a gap can bias the result.",
      "Convert text that holds numbers into numbers, and dates into dates, before any calculation.",
      "Compare the row count and a few values before and after the cleaning step to prove nothing was lost by accident."
    ],
    example: [
      "A temperature column holding '23.5' as text will not sum until it is converted to a number.",
      "Duplicated rows inflate every count and every average, so they are removed first.",
      "A missing mark can be left empty and reported, or filled with the class mean, but the choice is recorded.",
      "Before: 500 rows, 40 with a missing mark. After: 500 rows, 0 missing, with the rule documented.",
      "A conversion that drops rows silently is the most common preprocessing mistake."
    ],
    remember: "Inspect, decide the rule, convert the types, and record what you changed.",
    think: "Should every missing value be deleted automatically?",
    thinkAnswer: "No. Deleting them all can remove real information and bias the result; the rule should follow what the column means."
  },
  "Modularization recursion sorting": {
    idea: "Break a program into small functions, and when a function calls itself, give it a stopping condition.",
    flow: ["Split", "Function", "Base case", "Sort"],
    how: [
      "Split the work into functions that each do one job and can be tested alone.",
      "In a recursive function, write the base case first: the smallest input that returns without calling itself.",
      "Make sure every call moves closer to the base case, otherwise the recursion never ends.",
      "Compare sorting algorithms on the same list and note how the number of comparisons changes with the size."
    ],
    example: [
      "factorial(n) returns n times factorial(n - 1).",
      "The base case factorial(0) = 1 stops the chain.",
      "Without the base case, the function keeps calling itself until the program crashes.",
      "Sorting [3, 1, 2] gives [1, 2, 3], and the algorithm used decides how many comparisons that took.",
      "A list already in order is the fastest case for some sorts and the slowest for others."
    ],
    remember: "Every recursion needs a base case and a step that moves toward it.",
    think: "What happens without a base case?",
    thinkAnswer: "The function keeps calling itself with no way to stop, until the program runs out of memory or hits the recursion limit."
  },
  "Error handling": {
    idea: "Handle the error you expect, test the edge cases, and never hide every error behind one silent block.",
    flow: ["Expect", "Catch", "Edge case", "Report"],
    how: [
      "List the operations that can fail, such as converting text to a number or opening a missing file.",
      "Catch that specific error and give the user a message they can act on.",
      "Test empty input, wrong type and boundary values, because those are where programs break first.",
      "Let unexpected errors surface, so a real bug is not disguised as a handled case."
    ],
    example: [
      "int('abc') raises ValueError, which you can catch and report.",
      "A bare except catches everything, including typos in your own code, and hides the real cause.",
      "An empty list makes an average divide by zero, which is why the empty case is tested.",
      "A message like 'Row 3 has no mark' tells the user exactly where to look.",
      "Logging the error and stopping is better than continuing with wrong data."
    ],
    remember: "Catch what you expect, test the edges, and keep unexpected errors visible.",
    think: "Why test edge cases?",
    thinkAnswer: "Because the smallest and largest inputs, and the empty ones, are where most failures appear."
  },
  "Data modeling": {
    idea: "A data model describes the things in a system, their properties and how they relate, before any table is created.",
    flow: ["Entity", "Attribute", "Relationship", "Model"],
    how: [
      "Read the problem description and underline the nouns that are things you must store, such as Student or Order.",
      "List the properties of each entity, and check that each property belongs to exactly one thing.",
      "Draw the relationships and say how many of each side: one customer has many orders.",
      "Review the model against the description before writing any SQL."
    ],
    example: [
      "A school system has the entities Student, Classroom and Teacher.",
      "Student has the attributes name, birth date and student number.",
      "Student relates to Classroom, and one classroom holds many students.",
      "A student's name is an attribute of Student, not a separate entity.",
      "Drawing the model first shows a missing link before it becomes a broken table."
    ],
    remember: "Entity is the thing, attribute describes it, relationship connects two things.",
    think: "What is the difference between an entity and an attribute?",
    thinkAnswer: "An entity is a thing you store, such as a student; an attribute is a fact about that thing, such as the student's name."
  },
  "Normalization": {
    idea: "Normalization organises tables so that the same fact is stored once, which removes repeated data and update mistakes.",
    flow: ["Repeat", "Split", "Key", "Update once"],
    how: [
      "Look for the same information stored on many rows, such as the customer's address inside every order.",
      "Move that information into its own table, with one row per customer.",
      "Link the two tables with a key, so each order points to its customer instead of repeating the details.",
      "Change a customer address once and check that every order shows the new value."
    ],
    example: [
      "Before: every order row repeats the customer's name and address.",
      "After: a Customers table holds one row per customer, and Orders holds a customer_id.",
      "Changing an address now means editing one row, not twenty.",
      "If a customer has no orders yet, the Customers table can still hold them.",
      "The join between the two tables rebuilds the full order view whenever it is needed."
    ],
    remember: "One fact in one place, joined by a key, so an update happens once.",
    think: "How does normalization reduce update errors?",
    thinkAnswer: "It keeps a shared fact in one row, so changing it there changes it everywhere and no copy is left stale."
  },
  "Database schemas": {
    idea: "A schema fixes the tables, the columns, the type of each column and the rules a value must follow.",
    flow: ["Table", "Column", "Type", "Constraint"],
    how: [
      "Choose a type that matches the data: numbers for amounts, dates for dates, text for names.",
      "Add the constraints that protect the data, such as NOT NULL for a required value and UNIQUE for a value that must not repeat.",
      "Write the schema down, then test it by trying to insert a row that breaks each rule.",
      "Change the schema on purpose, not by accident: an added column needs a default or a plan for existing rows."
    ],
    example: [
      "Orders has order_id, customer_id, order_date and total.",
      "order_id is the primary key, so no two orders share it.",
      "total is a number, and order_date is a date, not text.",
      "NOT NULL on customer_id means an order cannot be saved without a customer.",
      "UNIQUE on the customer email stops two accounts with the same address."
    ],
    remember: "The schema is the contract: types plus constraints, tested by trying to break them.",
    think: "Why use a UNIQUE constraint?",
    thinkAnswer: "To stop the same value being stored twice in that column, such as two customers with the same email."
  },
  "Database keys": {
    idea: "A primary key identifies one row, and a foreign key points to a row in another table.",
    flow: ["Row", "Primary key", "Foreign key", "Relation"],
    how: [
      "Give every table a column that is unique for each row and never reused, such as a customer number.",
      "In the related table, store that value as a foreign key to point at the row it belongs to.",
      "Expect a foreign key to repeat: one customer can have many orders.",
      "Use the foreign key in a join to rebuild the full picture from both tables."
    ],
    example: [
      "Customers has customer_id as the primary key.",
      "Orders has customer_id as a foreign key pointing to Customers.",
      "Three orders can carry the same customer_id, which is the one-to-many relation.",
      "A foreign key value that matches no customer is an orphan row and should be rejected.",
      "Joining Orders to Customers on customer_id adds the customer's name to each order."
    ],
    remember: "Primary key is unique per row; foreign key repeats and points at the other table's primary key.",
    think: "Can a foreign key repeat?",
    thinkAnswer: "Yes. In a one-to-many relation the same key appears on many rows, such as one customer with many orders."
  },
  "Advanced normalization": {
    idea: "Check which columns depend on which, and move out any column that depends on something other than the table's key.",
    flow: ["Dependency", "Split", "Key", "Rejoin"],
    how: [
      "Ask of each column: does this depend on the whole key, or only on part of it, or on another non-key column?",
      "Move the columns that depend on something else into a table keyed by that thing.",
      "Keep a key in the original table so the split parts can be joined again.",
      "After splitting, run the join and check that no row is lost or duplicated."
    ],
    example: [
      "An Orders table storing the department name depends on the department, not on the order.",
      "Move department details into a Departments table keyed by department_id.",
      "Orders keeps department_id as a foreign key.",
      "Joining the two tables gives the original view back.",
      "If the join returns more rows than before, the split created a mistake."
    ],
    remember: "Columns that depend on another non-key column move to their own table, and the key keeps them joinable.",
    think: "Why must the link survive the split?",
    thinkAnswer: "So the original information can be rebuilt by joining, without losing rows or creating wrong ones."
  },
  "Practical SQL": {
    idea: "SELECT chooses the columns you see, and WHERE chooses the rows you see.",
    flow: ["SELECT", "FROM", "WHERE", "Rows"],
    how: [
      "Start with SELECT and the columns you need, then name the table with FROM.",
      "Add WHERE with a condition to keep only the rows that matter.",
      "Run the query without the condition first, then with it, and compare the row counts.",
      "Name the columns instead of using the star once the query is going into a report."
    ],
    example: [
      "SELECT * FROM students returns every column and every row.",
      "SELECT name, score FROM students returns two columns.",
      "WHERE score >= 80 keeps only the rows where the score is at least 80.",
      "SELECT name FROM students WHERE score >= 80 returns the names of the top students.",
      "Using >= instead of > changes the result whenever a score is exactly 80."
    ],
    remember: "SELECT picks columns, WHERE picks rows, and you test both by comparing counts.",
    think: "Does WHERE choose the columns?",
    thinkAnswer: "No. WHERE filters rows; SELECT decides which columns appear."
  },
  "Advanced database design": {
    idea: "A design is finished when its keys, relations and constraints keep the data correct on their own, without anyone remembering the rules.",
    flow: ["Rules", "Keys", "Relations", "Constraints"],
    how: [
      "Write the business rules first, such as 'an order always belongs to one customer'.",
      "Turn each rule into a key or a constraint that the database enforces.",
      "Check the relations from both directions: one customer with many orders, and every order with exactly one customer.",
      "Test the design by trying to insert a row that breaks a rule and confirming the database refuses it."
    ],
    example: [
      "One customer has many orders, so Orders carries customer_id as a foreign key.",
      "The foreign key refuses an order whose customer does not exist.",
      "NOT NULL on order_date stops an order with no date.",
      "A unique order number stops two orders sharing an identifier.",
      "A rule that only lives in a document is a rule that will eventually be broken."
    ],
    remember: "Every business rule becomes a key or a constraint the database itself enforces.",
    think: "What do referential constraints protect?",
    thinkAnswer: "They stop rows pointing at records that do not exist, so relations between records stay valid."
  },
  "Indexing and denormalization": {
    idea: "An index can make a read faster, but it costs storage and slows writes. Denormalization is a deliberate trade of tidiness for speed.",
    flow: ["Query", "Index", "Cost", "Trade"],
    how: [
      "Look at the query you want to speed up and the column it filters or sorts on.",
      "Read the query plan before and after adding the index, and compare the work done.",
      "Remember that every insert and update must also update the index, so writes get slower.",
      "Denormalize only with a measured reason, and record what must be kept in step."
    ],
    example: [
      "Searching orders by customer_id on a large table scans every row without an index.",
      "An index on customer_id lets the database jump to the matching rows.",
      "The same index adds work to every insert into Orders.",
      "Copying a customer name into each order makes reading faster but creates two copies that can disagree.",
      "A copy that is never updated shows an old name beside a new one."
    ],
    remember: "Index for reads, pay on writes; denormalize only with a measured reason.",
    think: "Does every index improve every query?",
    thinkAnswer: "No. It helps the queries that use that column, and adds cost to every write, so it depends on the pattern of use."
  },
  "Advanced SQL": {
    idea: "JOIN combines rows from two tables through a matching column, and GROUP BY summarises rows into totals.",
    flow: ["Two tables", "Join key", "JOIN", "GROUP BY"],
    how: [
      "Identify the column the two tables share, such as customer_id.",
      "Choose the join type on purpose: INNER keeps only matches, LEFT keeps every row of the left table.",
      "Add GROUP BY with an aggregate such as COUNT or SUM to summarise per group.",
      "Check the row count before and after the join to see whether rows were lost or duplicated."
    ],
    example: [
      "SELECT * FROM Orders INNER JOIN Customers ON Orders.customer_id = Customers.customer_id returns only orders that have a customer.",
      "LEFT JOIN keeps every order even when no customer row matches.",
      "GROUP BY customer_id with SUM(total) gives the total spent per customer.",
      "COUNT(*) tells you how many rows the join produced.",
      "A join on a non-unique column multiplies rows, which is a common double-counting bug."
    ],
    remember: "INNER drops unmatched rows, LEFT keeps them; GROUP BY turns many rows into one per group.",
    think: "What is the difference between INNER and LEFT JOIN?",
    thinkAnswer: "INNER keeps only rows that match in both tables; LEFT keeps every row of the left table even when nothing matches."
  },
  "Views and triggers": {
    idea: "A view saves a query under a name, and a trigger runs an action when a particular change happens.",
    flow: ["Query", "View", "Event", "Trigger"],
    how: [
      "Put a query you run often into a view so everyone uses the same definition.",
      "Treat a normal view as a saved query, not a copy of the data.",
      "Write a trigger for a specific event, such as after an insert, and say exactly what it must do.",
      "Test the trigger on a training table and check its side effects before using it on real data."
    ],
    example: [
      "CREATE VIEW top_students AS SELECT name, score FROM students WHERE score >= 80 saves the query.",
      "Selecting from the view later returns the current data, not a frozen copy.",
      "A trigger after INSERT on Orders can write an audit row.",
      "A trigger that updates the same table it fired on can loop, so its effect must be checked.",
      "Dropping a view removes the saved query, not the underlying rows."
    ],
    remember: "A view stores a query; a trigger reacts to an event. Test triggers before real data.",
    think: "Does every view store its own copy of the data?",
    thinkAnswer: "No. A normal view defines a query that runs against the current tables each time it is used."
  },
  "Database security": {
    idea: "Authentication proves who you are, authorization decides what you may do, and encryption protects the data itself.",
    flow: ["Identity", "Permission", "Encrypt", "Audit"],
    how: [
      "Separate the two questions: who is this, and what is this account allowed to do.",
      "Give each account the least permission it needs, so a reporting account reads and never writes.",
      "Encrypt data in transit and at rest, because a copy of the file should not be readable on its own.",
      "Keep an audit log of who changed what, so a mistake can be traced."
    ],
    example: [
      "The reports account gets SELECT only, so a mistake cannot delete rows.",
      "Each person signs in with their own account, never a shared one.",
      "A password is stored as a hash, never as plain text.",
      "An audit row records the user, the time and the change.",
      "A developer with full rights on production is a risk that least privilege removes."
    ],
    remember: "Identity, then permission, then encryption, then a log you can read afterwards.",
    think: "What is the difference between authentication and authorization?",
    thinkAnswer: "Authentication checks who you are; authorization decides what you are allowed to do once you are identified."
  },
  "Monitoring and management": {
    idea: "A database stays healthy when you watch its logs, its speed and its backups, and prove a restore actually works.",
    flow: ["Logs", "Speed", "Backup", "Restore test"],
    how: [
      "Read the logs and the error rate regularly, instead of waiting for a user to report a problem.",
      "Track slow queries and the time they take, then compare before and after a change.",
      "Take backups on a schedule, and store them somewhere separate from the database itself.",
      "Restore a backup into a training environment and check that the data is complete."
    ],
    example: [
      "A slow query log shows which statement takes the longest.",
      "An error rate that jumps after a deploy points at the change.",
      "A nightly backup that is never restored is an untested assumption.",
      "Restoring yesterday's copy into a test database proves the backup is usable.",
      "After a fix, the same measurement shows whether it actually helped."
    ],
    remember: "A backup you never restored is not a backup; measure before and after every fix.",
    think: "Is a backup enough without testing it?",
    thinkAnswer: "No. Only a restore proves the copy is complete and usable when it is needed."
  },
  "Descriptive and inferential statistics": {
    idea: "Descriptive statistics summarise the data you actually have; inferential statistics draw a conclusion about a wider population from a sample.",
    flow: ["Population", "Sample", "Describe", "Infer"],
    how: [
      "Name the population, the sample and the variable before computing anything.",
      "Describe the sample with a mean and a measure of spread, such as the range or standard deviation.",
      "Infer only when the sample is representative and large enough for the question.",
      "Say clearly which numbers describe the data and which are estimates about the population."
    ],
    example: [
      "The average mark of one class is a descriptive number.",
      "The average mark of a sample of 100 students, used to speak about the whole school, is an inference.",
      "A sample taken only from the top class will overstate the school average.",
      "The spread matters: two classes can share a mean and differ completely.",
      "A mean alone hides the student who scored zero."
    ],
    remember: "Describe what you measured, infer only from a sample that can stand for the population.",
    think: "Does a sample mean prove the population mean?",
    thinkAnswer: "No. It estimates it, and the estimate needs a representative sample and a stated margin of uncertainty."
  },
  "Probability distributions": {
    idea: "A discrete variable lists its probabilities in a PMF, a continuous variable is described by a density PDF, and the PMF values must add to one.",
    flow: ["Discrete", "Continuous", "PMF / PDF", "Total = 1"],
    how: [
      "Decide whether the variable is counted in whole steps or measured on a continuous scale.",
      "For a discrete variable, write each value with its probability and check that they sum to 1.",
      "For a continuous variable, work with the area under the density curve over an interval.",
      "Remember that the density at a single point is not a probability."
    ],
    example: [
      "The number of heads in three coin flips is discrete: 0, 1, 2 or 3.",
      "Its probabilities are 1/8, 3/8, 3/8 and 1/8, which sum to 1.",
      "Height is continuous, so we ask for the probability of a range, such as 160 to 170 cm.",
      "That probability is the area under the curve between the two values.",
      "The density at exactly 165 cm can be large while the probability of exactly 165 is zero."
    ],
    remember: "Counted values use a PMF that sums to 1; measured values use a PDF where area is the probability.",
    think: "Is the value of the PDF at a point the probability of that point?",
    thinkAnswer: "No. For a continuous variable the probability of one exact value is zero; only the area over an interval is a probability."
  },
  "Hypothesis testing": {
    idea: "A test compares the data with a claim: state the null and the alternative hypothesis, fix the significance level, then choose the right test.",
    flow: ["H0 / H1", "Level", "Test", "Decision"],
    how: [
      "Write the null hypothesis, which is usually 'no difference', and the alternative you are testing for.",
      "Fix the significance level before looking at the data, so the decision is not tuned to the result.",
      "Choose the test that matches the data and its assumptions, such as a z-test when the population standard deviation is known.",
      "Compare the test statistic with the critical value, or compare the p-value with the level, and state the decision in words."
    ],
    example: [
      "H0: the two teaching methods give the same average mark.",
      "H1: the methods give different average marks.",
      "With a known population standard deviation and the assumptions met, a z-test fits.",
      "A p-value below the level means the data are unlikely under H0, so H0 is rejected.",
      "A p-value above the level means the evidence is not strong enough to reject H0."
    ],
    remember: "Fix the level first, pick the test by its assumptions, then decide, and never prove H0.",
    think: "Does failing to reject H0 prove it?",
    thinkAnswer: "No. It means the evidence was not strong enough to reject it, which is not the same as proving it true."
  },
  "ANOVA correlation regression": {
    idea: "ANOVA compares the means of several groups, correlation measures how two variables move together, and regression describes or predicts one from another.",
    flow: ["Question", "Method", "Assumptions", "Result"],
    how: [
      "Say what you are asking: are these group means different, do two variables move together, or what value should be predicted.",
      "Choose ANOVA for several group means, correlation for the strength of a relation, regression for a prediction.",
      "Check the assumptions of the method before trusting the result.",
      "Report the size of the effect, not only whether it is significant."
    ],
    example: [
      "Three classes taught differently: ANOVA compares their mean marks.",
      "Hours studied and mark: correlation shows how strongly they move together.",
      "Regression gives a line that predicts a mark from hours studied.",
      "A strong correlation between ice cream sales and drowning does not mean one causes the other.",
      "A significant result on a tiny effect can still be practically unimportant."
    ],
    remember: "Group means: ANOVA. Strength of relation: correlation. Prediction: regression. Correlation is not cause.",
    think: "Does a strong correlation prove a cause?",
    thinkAnswer: "No. A third factor can drive both variables, so correlation alone cannot establish causation."
  },
  "Nonparametric multivariate Bayesian": {
    idea: "Nonparametric tests fit data that break the usual assumptions, multivariate analysis handles several variables at once, and Bayesian methods update a belief with evidence.",
    flow: ["Assumptions", "Alternative test", "Several variables", "Update belief"],
    how: [
      "Check the assumptions first; when they fail, choose a test that does not require them.",
      "For several variables, analyse them together instead of one at a time, because they interact.",
      "In a Bayesian approach, state the prior belief before seeing the data.",
      "Update the prior with the evidence to get the posterior, and say what changed."
    ],
    example: [
      "A rank-based test replaces a t-test when the data are clearly not normal.",
      "Two variables examined separately can hide a pattern that appears when they are analysed together.",
      "Prior belief: a coin is fair. Twenty heads in a row makes that belief very unlikely.",
      "The posterior is the updated belief after the evidence, not a verdict.",
      "Reporting the prior makes the reasoning open to review."
    ],
    remember: "When assumptions fail, change the test; in Bayesian work, state the prior, then update it.",
    think: "What does the posterior represent?",
    thinkAnswer: "The updated belief after the new evidence is taken into account, starting from the prior."
  },
  "Statistical case studies": {
    idea: "A case study starts from a clear question, picks the data and the method to answer it, and ends with the limits of what the answer covers.",
    flow: ["Question", "Data", "Method", "Limits"],
    how: [
      "Write the question so that a number could answer it.",
      "Choose a sample and a method that fit the question and state their assumptions.",
      "Present the result as an answer to the question, not as a list of numbers.",
      "Name the limits: what the sample does not cover and what the method cannot claim."
    ],
    example: [
      "Question: does the new revision plan raise the average mark?",
      "Data: marks of two comparable classes, one using each plan.",
      "Method: a test for the difference in means, with the assumptions checked.",
      "Result: the difference and its size, not only whether it is significant.",
      "Limit: one school and one term, so the result does not automatically transfer to every school."
    ],
    remember: "Question, data, method, result, limits: the limits are part of the answer.",
    think: "Why do we state the limits?",
    thinkAnswer: "So the result is not generalised beyond what the data and the method can actually support."
  },
  "Data sourcing": {
    idea: "Before collecting anything, decide what the project needs, where the data may come from, and whether that source is suitable, good enough and allowed to be used.",
    flow: ["Need", "Source", "Quality", "Permission"],
    how: [
      "Write down the variables you need and the period they must cover.",
      "Compare possible sources on fit, coverage, quality and the licence that allows you to use them.",
      "Check how the data was collected, because a convenient sample can misrepresent the population.",
      "Record the source, the date and the licence for every dataset, so a later reader can check it."
    ],
    example: [
      "A project on school performance needs marks by class, not only the school total.",
      "An open licensed dataset can be used and cited; a scraped one may not be.",
      "A dataset covering only private schools cannot answer a question about all schools.",
      "Two sources for the same figure that disagree need a documented decision about which to trust.",
      "Recording the download date matters, because published figures are revised."
    ],
    remember: "Fit, quality, coverage and permission: check all four before you collect.",
    think: "Is the amount of data enough on its own?",
    thinkAnswer: "No. Quality, coverage and the right to use it matter more than how many rows there are."
  },
  "Data annotation": {
    idea: "Annotation adds the reference information a model learns from: a label for an image, a class for a text, a transcription for audio.",
    flow: ["Task", "Classes", "Label", "Export"],
    how: [
      "Define the annotation task and the exact list of classes before labelling anything.",
      "For images, choose boxes when the position matters and a single label when only the class matters.",
      "For text, decide whether you are labelling the whole sentence or specific entities inside it.",
      "Export in the format the training tool expects, and keep the class names consistent."
    ],
    example: [
      "A product photo labelled 'defective' carries one class for the whole image.",
      "A photo with a box around the damaged part carries a class and a position.",
      "Text labelled at sentence level gives one class per sentence.",
      "Text with entity labels marks each name and its type inside the sentence.",
      "Mixing two class spellings splits one class into two and weakens training."
    ],
    remember: "Classes first, then the shape of the label: whole item or a box inside it.",
    think: "What is the difference between classification and a bounding box?",
    thinkAnswer: "Classification gives the class of the item; a bounding box also gives where the item is in the image."
  },
  "Annotation tools": {
    idea: "Annotation tools let you mark items, assign a class and export the coordinates in a format a model can read.",
    flow: ["Draw", "Class", "Review", "Export"],
    how: [
      "Zoom in and draw the boundary tightly around the item you are labelling.",
      "Assign the class from the fixed list, never by typing a new name.",
      "Check the coordinates and the class of every item before exporting.",
      "Export once in the agreed format and keep the exported file with the images."
    ],
    example: [
      "A box drawn loosely around a car includes background that the model will learn as part of the car.",
      "The class menu prevents spelling differences between annotators.",
      "An exported file lists the image name, the class and four coordinates per box.",
      "A box with coordinates outside the image size is a sign of a scaling mistake.",
      "Keeping the export beside the source images makes the dataset reproducible."
    ],
    remember: "Tight box, class from the list, check the export: position and class must both be right.",
    think: "Why review the annotation after export?",
    thinkAnswer: "To confirm the class and the coordinates survived the export in the format the model will read."
  },
  "Annotation quality": {
    idea: "Quality comes from clear rules and consistent reviewers, not from speed: the same item should get the same label from anyone who follows the rules.",
    flow: ["Rules", "Examples", "Compare", "Resolve"],
    how: [
      "Write short annotation instructions and show hard examples with the expected answer.",
      "Have more than one person label a sample of the same items.",
      "Compare the labels and list every disagreement with the rule it touches.",
      "Settle each disagreement in the rules, then apply the corrected rule to the rest."
    ],
    example: [
      "Two annotators label the same 50 images.",
      "If they disagree on 10 of them, the rule for those cases is unclear.",
      "Rewriting the rule and relabelling the 10 items fixes the source of the disagreement.",
      "High agreement on a wrong rule means both annotators are consistently wrong.",
      "A shared example sheet is faster than explaining the rule again for every item."
    ],
    remember: "Agreement measures consistency; clear rules and review are what make it correct.",
    think: "Does agreement between annotators guarantee correctness?",
    thinkAnswer: "No. They can agree on the same wrong label, so the rules themselves need review against real examples."
  },
  "Transformation and consistency": {
    idea: "When an image or a file changes size or format, the labels must change with it, or they will point at the wrong place.",
    flow: ["Resize", "Scale", "Check bounds", "Re-export"],
    how: [
      "Record the original size before any transformation.",
      "Multiply the label coordinates by the same ratio the image was resized by.",
      "Check that no coordinate now falls outside the new width or height.",
      "Re-export and open a few items to confirm the boxes still sit on their objects."
    ],
    example: [
      "An image 1000 pixels wide becomes 500 pixels wide, a ratio of 0.5.",
      "A box starting at x = 200 moves to x = 100.",
      "Doubling the image doubles the pixel coordinates as well.",
      "A box that ends beyond the new width has been scaled wrongly.",
      "Normalised coordinates, stored as fractions of the size, survive resizing without changes."
    ],
    remember: "Resize the image and scale the labels by the same ratio, then check the bounds.",
    think: "Do the coordinates stay the same when the image is doubled in size?",
    thinkAnswer: "No. The pixel coordinates double with the image, unless they are stored as fractions of the size."
  },
  "Annotation projects": {
    idea: "A project runs on fixed classes, written quality rules and a reviewed sample before the whole dataset is labelled.",
    flow: ["Classes", "Guidelines", "Pilot", "Deliver"],
    how: [
      "Fix the class list and the acceptance criteria with the person who will use the data.",
      "Write the guidelines with examples of the difficult cases.",
      "Label a small pilot sample and review it before the full batch.",
      "Document the errors found and the fixes, and review a sample of the final output."
    ],
    example: [
      "A project to spot defective products defines what counts as a defect.",
      "The pilot of 100 images shows two classes that annotators confuse.",
      "Merging those two classes early saves relabelling thousands of images later.",
      "The final review samples the output at random and reports the error rate.",
      "The delivered folder holds the images, the labels and the guidelines together."
    ],
    remember: "Classes and rules first, a reviewed pilot second, the full batch last.",
    think: "Why test a sample before labelling everything?",
    thinkAnswer: "Because unclear rules show up in a small sample, where fixing them is cheap instead of relabelling the whole dataset."
  },
  "AI system metrics": {
    idea: "Monitoring measures how a running system behaves: how fast it answers, how often it fails and how well the model performs on live data.",
    flow: ["Metric", "Baseline", "Alert", "Act"],
    how: [
      "Choose metrics that match what the system is for: response time, error rate and model quality.",
      "Record a baseline so a change has something to be compared with.",
      "Set a threshold that triggers an alert, instead of watching dashboards by eye.",
      "When a metric moves, find the cause before changing anything."
    ],
    example: [
      "Average response time in milliseconds is a speed metric.",
      "The share of requests that end in an error is a reliability metric.",
      "Accuracy on labelled live samples is a quality metric.",
      "A model can answer quickly and still be wrong, so speed alone proves nothing about quality.",
      "An alert at three times the baseline error rate catches a regression early."
    ],
    remember: "Speed, errors and quality are three different questions; a good answer to one says nothing about the others.",
    think: "Does a low latency guarantee good predictions?",
    thinkAnswer: "No. Latency measures speed of response, not whether the answer was correct."
  },
  "Performance monitoring tools": {
    idea: "Metrics show that something changed, logs explain what happened, and traces show where a single request spent its time.",
    flow: ["Metrics", "Logs", "Traces", "Cause"],
    how: [
      "Use metrics to notice a change quickly, such as a rising response time.",
      "Open the logs around that time to read the actual events and errors.",
      "Follow one slow request through its trace to see which step took the time.",
      "Fix the step the trace points at, then watch the same metric recover."
    ],
    example: [
      "A dashboard shows response time doubling at 14:00.",
      "The logs at 14:00 show a burst of timeouts on the database call.",
      "The trace shows 90 percent of the request spent waiting on that call.",
      "Adding an index or a cache on that step brings the metric back down.",
      "Without the trace, the fix would be a guess about which step to change."
    ],
    remember: "Metrics tell you when, logs tell you what, traces tell you where.",
    think: "Which element shows the path of one request?",
    thinkAnswer: "The trace, because it records each step the request passed through and how long each one took."
  },
  "User activity and database health": {
    idea: "Usage patterns and database logs together explain slow periods, but a pattern in time is not yet a cause.",
    flow: ["Usage", "Peak", "Database", "Check"],
    how: [
      "Group activity by hour and by day to find the peak periods.",
      "Compare peak hours with query time and error counts from the database logs.",
      "Look for the specific query that slows down under load.",
      "Test the suspected cause by changing one thing and measuring again."
    ],
    example: [
      "Requests per hour show a peak between 10:00 and 12:00.",
      "Query time also rises in that window, so the two are related in time.",
      "The slow query log names a report query that scans a large table.",
      "Adding an index or scheduling the report outside the peak changes the result.",
      "Two events happening together is a lead, not proof of the cause."
    ],
    remember: "Find the peak, find the slow query, then change one thing and measure.",
    think: "Why check query time during the peak?",
    thinkAnswer: "Because that is when load exposes bottlenecks that a quiet period hides."
  },
  "Backup restoration and optimization": {
    idea: "A backup is only proven by restoring it, and a query is only optimised by measuring it before and after.",
    flow: ["Backup", "Restore test", "Measure", "Optimise"],
    how: [
      "Choose a backup schedule and a separate place to keep the copies.",
      "Restore a copy into a training environment and check the row counts and a few values.",
      "Measure the query time you want to improve, and write the number down.",
      "Change one thing, measure again, and keep the change only if the number improves."
    ],
    example: [
      "A nightly backup runs at 02:00 and is stored outside the database server.",
      "The restore test rebuilds yesterday's copy and confirms the order count matches.",
      "A report query takes 4 seconds before the change.",
      "After adding an index it takes 0.4 seconds, measured on the same data.",
      "A change that is not measured cannot be shown to have helped."
    ],
    remember: "Test the restore, and measure the query before and after.",
    think: "Does a successful backup mean a successful restore?",
    thinkAnswer: "No. Creating the copy and restoring it are separate steps, and only a restore proves the copy is usable."
  },
  "System updates testing verification": {
    idea: "Test an update away from production, run the old checks again, and keep a way back to the last stable version.",
    flow: ["Test copy", "Regression", "Deploy", "Rollback"],
    how: [
      "Apply the update in a separate environment that copies the real data structure.",
      "Run the regression tests, which check that the features that worked before still work.",
      "Watch the key metrics after deploying, during the first minutes and hours.",
      "Keep a rollback plan ready, with the exact steps and the version to return to."
    ],
    example: [
      "The update is installed on a staging copy, not on production.",
      "Regression tests cover login, saving a record and running a report.",
      "After deployment the error rate and response time are compared with the baseline.",
      "A rollback returns the system to the previous version when a problem cannot be fixed safely at once.",
      "Without a rollback plan, a bad release turns into a long outage."
    ],
    remember: "Test away from production, re-run the old checks, and know the way back before you deploy.",
    think: "When is a rollback needed?",
    thinkAnswer: "When a new release causes a problem that cannot be fixed safely straight away, so returning to the stable version is the safest move."
  },
  "User feedback": {
    idea: "Feedback becomes useful when it is collected with care for privacy, sorted by impact and frequency, and then tested after the change.",
    flow: ["Collect", "Sort", "Fix", "Verify"],
    how: [
      "Collect feedback in a way that does not expose personal data, and say how it will be used.",
      "Group the notes into themes, and rank them by how many users are affected and how badly.",
      "Consider the severity of harm, not only the count: one data-loss report can outrank many cosmetic requests.",
      "After the change, ask the same users whether the problem is gone."
    ],
    example: [
      "Twelve users report the same broken button: high frequency.",
      "One user reports that a save deletes data: low frequency, high severity.",
      "The data-loss report is fixed first.",
      "A cosmetic request waits until both are resolved.",
      "Checking back with the same users shows whether the fix actually landed."
    ],
    remember: "Frequency and severity both count, and the fix is not done until the reporter confirms it.",
    think: "Is the most frequent issue always the highest priority?",
    thinkAnswer: "No. Severity and risk matter too, so a rare report about lost data can outrank a common cosmetic complaint."
  },
};
