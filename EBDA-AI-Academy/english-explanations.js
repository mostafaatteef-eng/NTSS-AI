/* Full English explanations for EBDA lessons, keyed by the English lesson title
 * used in data.js. Written for a student reading English on their own: plain words,
 * one idea per sentence, and the reasoning spelled out instead of compressed.
 * Lessons without an entry fall back to the short English summary blocks in
 * bilingual-content.js. The Arabic explanation is untouched and stays in place.
 */
const ENGLISH_EXPLANATIONS = {
  "Computer systems": {
    idea: "A computer does four jobs, always in the same order: it takes input, processes it, stores what it needs, and produces output. Every task on a laptop or a phone runs through those four steps, whether you are typing a message, taking a photo or playing a video.",
    flow: ["Input", "Processing", "Storage", "Output"],
    how: "Follow one keystroke. The keyboard turns the key you press into a code and sends it to the processor, the CPU. The CPU does the arithmetic and the decisions, and it uses RAM as a fast workspace that holds the work while it is happening. Anything that must survive is written to storage, such as the SSD, and the finished result leaves through an output device: the screen, the speaker or a printer. The difference between RAM and storage matters. RAM is fast and temporary, and its contents disappear when the power goes off. Storage is slower and keeps files when the machine is off. Underneath, everything is stored as bits. A bit holds one of two values, 0 or 1, and eight bits make a byte.",
    example: "Type 10, 20 and 30, then press Average. Input: the three numbers arrive from the keyboard. Processing: the CPU adds them to get 60 and divides by 3. Storage: the numbers and the total are held in RAM while the work runs. Output: the screen shows 20. If the monitor were switched off, the work would still have happened. Only the last step would be missing.",
    remember: "A bit is 0 or 1, and eight bits make a byte. RAM is temporary working memory; storage keeps files.",
    think: "If the screen stops working, does that mean the processor did not do the work?",
    thinkAnswer: "No. Processing and output are separate steps. The calculation can finish correctly and the result can be stored, while the output device fails to show it."
  }
};
