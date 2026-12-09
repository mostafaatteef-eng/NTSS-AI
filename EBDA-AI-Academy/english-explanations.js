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
  }
};
