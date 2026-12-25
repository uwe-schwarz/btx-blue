import { initBtxScreen } from "./components/btx/BtxInput";
import { initTerminal } from "./components/terminal/TerminalExperience";

if (document.querySelector("[data-terminal]")) void initTerminal();
else initBtxScreen();
