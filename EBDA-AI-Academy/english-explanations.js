/* Full English explanations for EBDA lessons, keyed by the English lesson title
 * used in data.js. Written for a student reading English on their own: plain words,
 * one idea per sentence, and the reasoning spelled out instead of compressed.
 * "how" is a list of short lines, one idea each, so it reads easily on a phone.
 * Lessons without an entry fall back to the short English summary blocks in
 * bilingual-content.js. The Arabic explanation is untouched and stays in place.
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
  }
};
