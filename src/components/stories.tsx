import { Go, Key, List, Next, Say, type Step } from "./Story";

const RED = "#ed334a", AMBER = "#fab31a", GREEN = "#33c285";
type Rest = Step[];

// Scores and signals are real NSL-KDD test rows scored by the trained model. "Normal" is measured on its 67,343 normal training connections.
export const network: Rest = [
  { name: "a flood", tone: "alarm", form: "net:flood", grow: 1.22, note: <><Key c="#fff">Not checked yet</Key><Key c={GREEN}>Normal</Key><Key c={RED}>Alarm</Key></>, say: (next) => (
    <Say of="Network Guardian" big="Caught.">
      <p>Nobody taught it what a flood is. It only knows that normal traffic never does this.</p>
      <List rows={[["Connections in 2 seconds", "130, normal is 4"], ["Left unanswered", "All of them"], ["How unusual", "87 of 100, alarm at 50"]]} />
      <Go to={next}>Try something quieter</Go>
    </Say>) },
  { name: "a slow password guess", tone: "doubt", form: "net:miss", grow: 1.22, note: <><Key c={GREEN}>Normal</Key><Key c={AMBER}>Attack, not noticed</Key></>, say: (next) => (
    <Say of="Network Guardian" big="It missed this one.">
      <p>One polite password guess at a time looks almost normal. It scored 32 of 100, so no alarm rang. That was a real blind spot.</p>
      <Go to={next}>See how I fixed it</Go>
    </Say>) },
  // AUTH_BRUTEFORCE_THRESHOLD in main.py: the rule sits beside the model and raises its own alarm.
  { name: "the fix", tone: "safe", form: "net:fixed", grow: 1.22, note: <><Key c={GREEN}>Normal</Key><Key c={RED}>Alarm</Key></>, say: () => (
    <Say of="Network Guardian" big="Now it notices.">
      <p>I added a counter beside the model. Fifteen login attempts from one address within a minute raise the alarm, however politely they arrive.</p>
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
      <Next href="#compliance">Next, Compliance Intelligence</Next>
    </Say>) },
];

// Answers recorded from a real run on data/sample_policy.txt with a local Qwen 2.5 7B model. The last step plants a false quote on purpose.
export const audit: Rest = [
  { name: "a question it can answer", tone: "safe", form: "docfound", note: "ISO 27001, control A.8.13: partially met", say: (next) => (
    <Say of="Do you test your backups?" big="Yes. Line found.">
      <blockquote className="border-l-4 border-[#fab31a] pl-5">&ldquo;Backup integrity is tested on a monthly basis by the infrastructure team.&rdquo;</blockquote>
      <p>It never just says yes. It shows the exact sentence from the sample company&apos;s policy.</p>
      <Go to={next}>Ask something harder</Go>
    </Say>) },
  { name: "a gap in the policy", tone: "doubt", form: "docgap", note: "DPDP Act, breach notification: missing", say: (next) => (
    <Say of="If customer data leaks, do you tell them?" big="Nobody wrote that down.">
      <p>The policy tells staff to call the helpdesk, but never mentions the people affected. Better to find that gap before the auditor does.</p>
      <Go to={next}>What if the AI lies?</Go>
    </Say>) },
  { name: "a made-up quote", tone: "alarm", form: "docfalse", note: "Rejected: these words are not in the policy", say: () => (
    <Say of="What if the AI makes something up?" big="Thrown out.">
      <blockquote className="border-l-4 border-[#ed334a] pl-5">&ldquo;All customer data is encrypted at rest with AES-256.&rdquo;</blockquote>
      <p>I planted that false quote. The code looks for the exact words, cannot find them, and refuses the answer.</p>
      <Next href="#zerotrust">Next, ZeroTrustUs</Next>
    </Say>) },
];

// The check is validator.py from the Shadow Audit repo: read the live value and require at least 2048.
export const bank: Rest = [
  { name: "what the form says", tone: "rest", form: "text:2048", grow: 2.2, note: "Bits per encryption key, according to the form", say: (next) => (
    <Say of="ZeroTrustUs" big="The form says it is safe.">
      <p>Someone ticked a box: our encryption keys are 2048 bits. Many audits stop there, at what people say.</p>
      <Go to={next}>Ask the database</Go>
    </Say>) },
  { name: "what the database says", tone: "alarm", form: "bad:1024", grow: 2.2, note: "Bits per encryption key, read from the database", say: (next) => (
    <Say of="ZeroTrustUs" big="The form was wrong.">
      <p>The real keys are half that size. The audit fails and the task stays locked until someone fixes it.</p>
      <Go to={next}>Fix it and check again</Go>
    </Say>) },
  { name: "checked again", tone: "safe", form: "locked", note: "Shown with an example form and a test database", say: () => (
    <Say of="ZeroTrustUs" big="Verified, not assumed.">
      <p>It read the live setting again and unlocked the task. Do not believe the claim, check the system.</p>
      <Next href="#skills">Next, the skills behind these</Next>
    </Say>) },
];
