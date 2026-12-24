import { Go, Key, List, Next, Say, type Step } from "./Story";

const AMBER = "#fab31a";
export const RED = "#ed334a", GREEN = "#33c285";
type Rest = Step[];

// Results of bench/run_vampi.py in the authz-hunt repo, on VAmPI, an API written by someone else.
export const access: Rest = [
  { name: "the question", tone: "doubt", form: "text:200 OK", note: "What the server says when Bob asks for Alice's book", say: (next) => (
    <Say of="authz-hunt" big="Did Bob get in?">
      <p>Bob asks for Alice&apos;s private book and the server says 200 OK. That could be her book, or an empty page. Many checkers just guess from that number.</p>
      <Go to={next}>Find out for sure</Go>
    </Say>) },
  { name: "the proof", tone: "alarm", form: "access", note: <><span>Rows are requests, columns are users</span><Key c={RED}>Leak</Key></>, say: (next) => (
    <Say of="authz-hunt" big="Caught, with proof.">
      <p>I hide a secret mark in Alice&apos;s data. If it turns up in Bob&apos;s answer, he got in.</p>
      <List rows={[["Leaks found", "8 of 8"], ["False alarms", "0"], ["False alarms by status code", "3"]]} />
      <Go to={next}>Now fix the app</Go>
    </Say>) },
  { name: "the guard", tone: "safe", form: "accessfixed", note: "The three left are real: the app keeps its debug page open", say: () => (
    <Say of="authz-hunt" big="Fixed, and it stays fixed.">
      <p>It saves a map of who can reach what. If a later change opens one of these doors again, the build fails before it ships.</p>
      <Next href="#risk-autopsy">Next, Risk Autopsy</Next>
    </Say>) },
];

// Counts come from running each rule on the 935 simulated customers. Checks are v1 and v3 in data/policy_history.json.
export const risk: Rest = [
  { name: "today's rule", tone: "alarm", form: "crowd:today", note: <><Key c={RED}>28 of 48 fraudsters stopped</Key><Key c={AMBER}>57 honest people blocked</Key></>, say: (next) => (
    <Say of="Risk Autopsy" big="57 honest people blocked.">
      <p>This shop blocks every order above ₹25,000. Twenty fraudsters still walk in and take ₹2,71,121.</p>
      <Go to={next}>Try a smarter rule</Go>
    </Say>) },
  { name: "a smarter rule", tone: "doubt", form: "crowd:better", note: <><Key c={RED}>48 of 48 fraudsters stopped</Key><Key c={AMBER}>5 honest people blocked</Key></>, say: (next) => (
    <Say of="Risk Autopsy" big="All 48 caught. Ship it?">
      <p>Fraudsters work in teams of four that share one address. The new rule sees that, and it looks ready.</p>
      <Go to={next}>Switch it on</Go>
    </Say>) },
  { name: "the safety checks", tone: "alarm", form: "checks", note: "Eight checks, four failed", say: (next) => (
    <Say of="Risk Autopsy" big="My system says no.">
      <List rows={[["Catches new attacks", "88.4%, needs 90%"], ["Hard to dodge", "A small change slips past"], ["Fair to every group", "One group hit far harder"], ["Saves as much money", "₹4,000 short"]]} />
      <Go to={next}>Let it repair the rule</Go>
    </Say>) },
  { name: "the repaired rule", tone: "safe", form: "crowd:final", note: <><Key c={RED}>48 of 48 fraudsters stopped</Key><span>Nobody blocked by mistake</span></>, say: () => (
    <Say of="Risk Autopsy" big="Nobody innocent blocked.">
      <p>The repaired rule passes all eight checks, and still waits for a person to approve it.</p>
      <p className="text-base lg:text-lg">These customers are simulated. On harder lookalikes, 74.7% of its alarms were right.</p>
      <Next href="#more-projects">Next, three more projects</Next>
    </Say>) },
];
