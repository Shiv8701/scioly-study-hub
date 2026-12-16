const NAV = [
  ["Workspace", [["home","Overview","⌂"],["library","Resource Library","▤"],["schedule","Schedule","◷"]]],
  ["Events", [["circuit","Circuit Lab","ϟ"],["thermo","Thermodynamics","♨"]]],
  ["Study modes", [["review","Concept Review","◈"],["quiz","Practice Quiz","✓"],["drills","Lab Drills","⚙"],["reference","Reference Builder","≡"],["gaps","Gap Check","◎"]]]
];
const EVENTS = {
  circuit: {
    name:"Circuit Lab", icon:"ϟ", intro:"Electricity, DC circuits, digital logic, and hands-on measurements.",
    handbook:"circuit-handbook.docx",
    milestones:[
      ["History of electricity","Connect the named scientists to their discoveries."],
      ["Charge and static electricity","Review electric fields and Coulomb’s law."],
      ["AC and DC","Identify current direction, sources, and examples."],
      ["Current, voltage, power and energy","Use Ohm’s law and convert electrical units."],
      ["DC circuits","Reduce series, parallel, and mixed resistor networks."],
      ["Control devices","Identify switches, fuses, breakers, relays, and GFCIs."],
      ["Diodes and LEDs","Explain polarity and use a series resistor."],
      ["Digital logic","Read symbols and construct truth tables."],
      ["Kirchhoff’s laws","Division B state and national preparation in the draft-based materials."],
      ["Breadboard and multimeter","Identify circuit nodes and plan a measurement."],
      ["Hands-on stations","Practice the sample build and troubleshooting tasks."],
      ["Reference binder","Prepare a formula page and an index."],
      ["Timed practice","Complete and review at least three practice tests."]
    ]
  },
  thermo: {
    name:"Thermodynamics", icon:"♨", intro:"Heat transfer, energy, gas processes, and the heat-collecting device.",
    handbook:"thermo-handbook.docx",
    milestones:[
      ["Systems and temperature","Classify systems and convert temperature scales."],
      ["Phases and gas laws","Distinguish sensible and latent heat and apply the ideal gas law."],
      ["Heat transfer","Compare conduction, convection, and radiation."],
      ["Processes, cycles, and laws","Read pressure–volume diagrams and use the first law."],
      ["History","Connect the named scientists to their contributions."],
      ["Radiation and third law","Division B state and national preparation in the draft-based materials."],
      ["Device design","Document the design and explain how it collects heat."],
      ["Device built","Record materials and assembly details."],
      ["Device testing and prediction","Log trials and use measured temperatures to prepare a prediction."],
      ["Rules check and impound","Use the final rules to confirm device and impound requirements."],
      ["Reference binder","Collect formulas, worked examples, and a prediction table."],
      ["Timed practice","Complete and review at least three practice tests."]
    ]
  }
};
const MODES = [
  ["review","Concept Review","◈","Formulas and worked examples"],
  ["quiz","Practice Quiz","✓","Get feedback after you answer"],
  ["drills","Lab Drills","⚙","Build, measure, and solve"],
  ["reference","Reference Builder","≡","Make a printable formula sheet"],
  ["gaps","Gap Check","◎","See what needs more practice"]
];
const SOURCES = [
  {event:"circuit",title:"Circuit Lab 2027 Starter Pack",type:"PDF",description:"Notes, eight sample lab tasks, formula sheet, and Division B/C tests with answer keys.",files:[["Open PDF","circuit-starter.pdf"]],extras:[["Formula sheet","circuit-starter.pdf#page=23"],["Division B tests","circuit-starter.pdf#page=24"]]},
  {event:"circuit",title:"Circuit Lab Season Handbook",type:"DOCX",description:"2026–27 Division B milestones, weekly practice, and reference binder guidance.",files:[["Download","circuit-handbook.docx"]]},
  {event:"circuit",title:"Circuit Lab 2020 Division B Notes",type:"PDF",description:"Supplemental background on electricity, resistor bands, capacitors, inductors, and transformers.",files:[["Open PDF","circuit-notes.pdf"]]},
  {event:"thermo",title:"Thermodynamics 2027 Starter Pack",type:"PDF",description:"Concept notes, formula sheet, and Division B/C exam sets with explanations. All 211 original pages across two PDFs.",files:[["Pages 1–119","thermo-starter-1.pdf"],["Pages 120–211","thermo-starter-2.pdf"]],extras:[["Formula sheet","thermo-starter-1.pdf#page=18"],["Division B tests","thermo-starter-1.pdf#page=20"]]},
  {event:"thermo",title:"Thermodynamics Season Handbook",type:"DOCX",description:"2026–27 Division B milestones, heat-collecting device, build log, and prediction guidance.",files:[["Download","thermo-handbook.docx"]]},
  {event:"circuit",title:"scio.ly Circuit Lab Guide (2027, Div B/C)",type:"Web",description:"Community study guide covering event history, Ohm's law, AC/DC, resistor networks, diodes/LEDs, and digital logic, plus a self-test section. Supplemental — verify against the official rules manual.",files:[],links:[["Read guide","https://scio.ly/guides/circuit-lab"],["Practice questions","https://scio.ly/practice?event=Circuit%20Lab"]]},
  {event:"thermo",title:"scio.ly Thermodynamics Guide (2027, Div B/C)",type:"Web",description:"Community study guide covering temperature and phases, the ideal gas law, heat transfer, cycles and engines, and the heat-collecting device, plus a self-test section. Supplemental — verify against the official rules manual.",files:[],links:[["Read guide","https://scio.ly/guides/thermodynamics"],["Practice questions","https://scio.ly/practice?event=Thermodynamics"]]}
];
const EXAMS = [
  ["circuit","B","Regional",24,31],["circuit","B","State",41,53],["circuit","B","National",67,84],
  ["circuit","C","Regional",32,40],["circuit","C","State",54,66],["circuit","C","National",86,104],
  ["thermo","B","Regional",20,32],["thermo","B","State",60,77],["thermo","B","National",120,146],
  ["thermo","C","Regional",40,52],["thermo","C","State",89,107],["thermo","C","National",165,192]
];
const SCHEDULE = [
  {date:"2026-12-12",name:"Academies of Loudoun Invitational",division:"B",status:"confirmed",note:"Open Division B invitational hosted in Loudoun County.",source:"https://www.virginiaso.org/invitationals"},
  {date:"2027-01-09",name:"Thomas Jefferson Invitational",division:"B",status:"confirmed",note:"In-person Division B invitational, Northern Virginia.",source:"https://www.virginiaso.org/invitationals"},
  {date:null,name:"VASO National-Ready Regional",division:"B/C",status:"tbd",note:"Hosted at University of Mary Washington (UMW). Date not yet published by VASO for the 2026–27 season.",source:"https://www.virginiaso.org/clarifications"},
  {date:null,name:"Virginia State Tournament",division:"B/C",status:"tbd",note:"Date and site not yet published by VASO for the 2026–27 season.",source:"https://www.virginiaso.org/div-bc-reg"}
];
const LESSONS = [
  {id:"ohm",event:"circuit",title:"Ohm’s law",formula:"V = IR",units:"V in volts (V), I in amperes (A), R in ohms (Ω).",tip:"Use the voltage across the resistor whose current you want.",example:"A 6.0 Ω resistor has a 12.0 V drop. Find the current.",steps:["Rearrange to I = V/R.","Substitute I = 12.0 V ÷ 6.0 Ω.","Report 2.0 A to two significant figures."],page:9,
  practice:{prompt:"A 4.0 Ω resistor carries a current of 3.0 A. Find the voltage across it.",options:["0.75 V","4.0 V","7.0 V","12 V"],correct:3,explanation:"V = IR = (3.0 A)(4.0 Ω) = 12 V."}},
  {id:"resistance",event:"circuit",title:"Equivalent resistance",formula:"Series: Rₑq = R₁ + R₂ + …\nParallel: 1/Rₑq = 1/R₁ + 1/R₂ + …",units:"Use ohms (Ω) for every resistance.",tip:"Parallel branches share the same voltage. Combine the branches one group at a time.",example:"A 6.0 Ω and a 3.0 Ω resistor share the same two nodes.",steps:["Use the parallel relation: 1/Rₑq = 1/(6.0 Ω) + 1/(3.0 Ω).","The sum is 0.50 Ω⁻¹.","Invert to get Rₑq = 2.0 Ω."],page:10,
  practice:{prompt:"Two 10 Ω resistors are connected in parallel. Find the equivalent resistance.",options:["20 Ω","10 Ω","5.0 Ω","2.5 Ω"],correct:2,explanation:"1/Rₑq = 1/10 + 1/10 = 1/5, so Rₑq = 5.0 Ω — for two equal resistors in parallel, Rₑq is always half of one of them."}},
  {id:"power",event:"circuit",title:"Power and energy",formula:"P = IV = I²R = V²/R\nE = Pt",units:"P in watts (W), t in seconds (s), E in joules (J).",tip:"Use voltage and current for the same component. The resistor forms use Ohm’s law.",example:"A component draws 0.25 A across 8.0 V for 15 s.",steps:["P = (0.25 A)(8.0 V) = 2.0 W.","E = (2.0 W)(15 s) = 3.0 × 10¹ J."],page:11,
  practice:{prompt:"A device draws 2.0 A across a 5.0 V supply. Find the power it dissipates.",options:["2.5 W","7.0 W","10. W","25 W"],correct:2,explanation:"P = IV = (2.0 A)(5.0 V) = 10. W."}},
  {id:"kirchhoff",event:"circuit",title:"Kirchhoff’s laws",formula:"Junction: ΣIᵢₙ = ΣIₒᵤₜ\nLoop: ΣΔV = 0",units:"Current in amperes (A), voltage in volts (V).",tip:"The pack places Kirchhoff’s laws at state and national level for Division B.",example:"At a node, 1.20 A enters and 0.450 A leaves through one branch.",steps:["Set entering current equal to the sum of the two outgoing currents.","I₂ = 1.20 A − 0.450 A = 0.750 A before rounding.","Report 0.75 A using the decimal precision of 1.20 A."],page:16,
  practice:{prompt:"At a node, 2.00 A enters and splits into two branches. One branch carries 0.80 A. Find the current in the other branch.",options:["0.80 A","1.20 A","1.60 A","2.80 A"],correct:1,explanation:"By Kirchhoff's junction rule, ΣIᵢₙ = ΣIₒᵤₜ, so the second branch carries 2.00 A − 0.80 A = 1.20 A."}},
  {id:"heat",event:"thermo",title:"Sensible and latent heat",formula:"Q = mcΔT\nQ = mL",units:"With m in kilograms, use c in J/(kg·K) and L in J/kg.",tip:"Use mcΔT for a temperature change in one phase and mL for a phase change at fixed temperature.",example:"Warm 0.100 kg of liquid water by 5.00 K. Use c = 4180 J/(kg·K).",steps:["Choose Q = mcΔT because the water stays liquid.","Q = (0.100 kg)(4180 J/(kg·K))(5.00 K) = 2090 J.","Using three significant figures, report 2.09 × 10³ J."],page:8,
  practice:{prompt:"How much heat is needed to warm 0.200 kg of liquid water by 10.0 K? Use c = 4180 J/(kg·K).",options:["418 J","2090 J","4180 J","8360 J"],correct:3,explanation:"Q = mcΔT = (0.200 kg)(4180 J/(kg·K))(10.0 K) = 8360 J."}},
  {id:"gas",event:"thermo",title:"Ideal gas law",formula:"PV = nRT",units:"For R = 8.314 J/(mol·K), use P in Pa, V in m³, T in K.",tip:"Convert Celsius to kelvin and liters to cubic meters before substituting.",example:"Find P for 0.500 mol in 0.0100 m³ at 300. K.",steps:["Rearrange to P = nRT/V.","P = (0.500 mol)(8.314 J/(mol·K))(300. K)/(0.0100 m³).","Report P = 1.25 × 10⁵ Pa to three significant figures."],page:8,
  practice:{prompt:"1.00 mol of an ideal gas occupies 0.0200 m³ at 400. K. Find the pressure.",options:["1.66 × 10⁴ Pa","1.66 × 10⁵ Pa","8.31 × 10⁴ Pa","3.32 × 10⁵ Pa"],correct:1,explanation:"P = nRT/V = (1.00 mol)(8.314 J/(mol·K))(400. K)/(0.0200 m³) = 1.66 × 10⁵ Pa."}},
  {id:"first",event:"thermo",title:"First law and PV work",formula:"ΔU = Q − W",units:"Q, W, and ΔU are in joules (J). W is work done by the system.",tip:"On a constant-volume leg, expansion work is zero. Positive W reduces ΔU for fixed Q.",example:"A gas absorbs 150. J and does 40.0 J of work.",steps:["Heat enters the gas, so Q = +150. J.","The gas does work, so W = +40.0 J.","ΔU = 150. J − 40.0 J = 110. J."],page:12,
  practice:{prompt:"A gas releases 80.0 J of heat while 30.0 J of work is done on it. Find the change in internal energy.",options:["−110. J","−50.0 J","+50.0 J","+110. J"],correct:1,explanation:"Q = −80.0 J (heat leaves), W = −30.0 J (work done on the gas, not by it). ΔU = Q − W = −80.0 J − (−30.0 J) = −50.0 J."}},
  {id:"carnot",event:"thermo",title:"Heat-engine efficiency",formula:"η = Wₒᵤₜ/Qₕ\nη꜀ₐᵣₙₒₜ = 1 − T꜀/Tₕ",units:"Use kelvin for both temperatures. Efficiency is dimensionless.",tip:"Use the Carnot expression for the reversible upper limit.",example:"Find the reversible upper limit between 600. K and 300. K.",steps:["Place the cold temperature in the numerator.","η꜀ₐᵣₙₒₜ = 1 − (300. K)/(600. K) = 0.500.","Convert to 50.0%."],page:11,
  practice:{prompt:"A Carnot engine operates between a hot reservoir at 500. K and a cold reservoir at 250. K. Find its maximum possible efficiency.",options:["25.0%","50.0%","66.7%","75.0%"],correct:1,explanation:"η꜀ₐᵣₙₒₜ = 1 − T꜀/Tₕ = 1 − (250. K)/(500. K) = 0.500 = 50.0%."}},
  {id:"history-circuit",event:"circuit",title:"History of electricity",formula:"Ampère → current & electromagnetism; Coulomb → force between charges; Kirchhoff → circuit laws; Volta → the first battery; Ohm → V = IR; Hertz → EM waves & frequency; Boole → logic/binary algebra.",units:"No units — match each name to their contribution.",tip:"The pack tests you on matching each name to a one-line contribution, not biography details.",example:"Identify which scientist is credited with the first chemical battery.",steps:["Volta built the voltaic pile, the first chemical battery.","Ampère is honored for current and electromagnetism.","Ohm is honored for the V = IR relationship."],page:3,
  practice:{prompt:"True or false: Georg Ohm is credited with building the first chemical battery.",options:["True","False"],correct:1,explanation:"False — Volta built the voltaic pile, the first chemical battery. Ohm is honored for the V = IR relationship."}},
  {id:"charge",event:"circuit",title:"Charge and static electricity",formula:"F = kq₁q₂/r²  (Coulomb's law)",units:"F in newtons (N), q in coulombs (C), r in meters (m), k ≈ 8.99 × 10⁹ N·m²/C².",tip:"Like charges repel, opposite charges attract; force falls off with the square of the distance.",example:"The distance between two charges triples. Find the factor change in force.",steps:["Force varies as 1/r².","Tripling r gives 1/3² = 1/9 of the original force.","Report the force as decreased by a factor of 9."],page:5,
  practice:{prompt:"Two point charges are moved to half their original separation. By what factor does the Coulomb force between them change?",options:["It is halved","It doubles","It quadruples","It stays the same"],correct:2,explanation:"F ∝ 1/r², so halving r multiplies the force by 1/(0.5)² = 4 — the force quadruples."}},
  {id:"ac-dc",event:"circuit",title:"AC and DC",formula:"DC: current flows one direction. AC: current reverses direction periodically (60 Hz in the US).",units:"Frequency in hertz (Hz); most Circuit Lab math uses DC.",tip:"Batteries and solar cells are DC; wall outlets and power lines are AC. Transformers only work on AC.",example:"Identify whether a USB power bank and a wall outlet are AC or DC sources.",steps:["A USB power bank supplies DC to charge electronics.","A wall outlet supplies AC that alternates at 60 Hz in the US.","Transformers rely on a changing magnetic field, so they only work with AC."],page:7,
  practice:{prompt:"Which of these is a DC source?",options:["A wall outlet","A solar cell","A power line transformer","A generator at a power plant"],correct:1,explanation:"A solar cell produces direct current. Wall outlets, power lines, and AC generators all supply alternating current."}},
  {id:"control-devices",event:"circuit",title:"Control devices",formula:"Switch → opens/closes a path. Fuse → melts open above a rated current. Breaker → trips open above a rated current, resettable. Relay → switch controlled by another circuit. GFCI → trips on a hot/neutral current imbalance.",units:"Fuses and breakers are rated in amperes (A).",tip:"A fuse is one-time use; a breaker can be reset. A GFCI protects people from shock, not just equipment from overcurrent.",example:"A 5 A fuse sits in a circuit where a short pushes the current to 20 A.",steps:["Compare the fault current (20 A) to the fuse rating (5 A).","20 A exceeds the rating, so the fuse's element melts.","The circuit opens and current stops flowing."],page:12,
  practice:{prompt:"Which control device automatically resets after it trips on overcurrent, unlike a fuse?",options:["A relay","A GFCI","A circuit breaker","A switch"],correct:2,explanation:"A circuit breaker trips open above its rated current and can be reset; a fuse's element melts and must be replaced."}},
  {id:"diodes-leds",event:"circuit",title:"Diodes and LEDs",formula:"A diode conducts only when forward-biased (anode at higher potential than cathode).",units:"An LED's color depends on the semiconductor's band gap, which sets its forward voltage drop.",tip:"On an LED, the longer leg is the anode (+) and the shorter leg is the cathode (−). Always include a series resistor to limit current.",example:"An LED is wired backwards in a circuit with a battery.",steps:["Current only flows through a diode when it is forward-biased.","Wired backwards, the LED is reverse-biased.","No current flows, so the LED stays dark."],page:13,
  practice:{prompt:"An LED's cathode (shorter leg) is connected to the positive terminal of a battery, and its anode to the negative terminal. What happens?",options:["It lights at normal brightness","It lights dimly","No current flows and it stays dark","It draws excess current and burns out"],correct:2,explanation:"This wiring reverse-biases the LED. A diode only conducts when forward-biased (anode at the higher potential), so no current flows and the LED stays dark."}},
  {id:"digital-logic",event:"circuit",title:"Digital logic",formula:"AND: 1 only if both inputs are 1. OR: 1 if either input is 1. NOT: inverts the input. XOR: 1 only if inputs differ.",units:"Inputs and outputs are binary: 0 or 1.",tip:"Build truth tables by testing all input combinations systematically — don't just check the 'obvious' case.",example:"Design a gate combination that outputs 1 only when A = 0 and B = 1.",steps:["Invert A with a NOT gate.","Feed the inverted A and B into an AND gate.","Check all four input pairs to confirm only (0,1) gives 1."],page:14,
  practice:{prompt:"An XOR gate has inputs A = 1 and B = 1. What is the output?",options:["0","1","Undefined","Depends on a third input"],correct:0,explanation:"XOR outputs 1 only when its inputs differ. With A = B = 1, the inputs match, so the output is 0."}},
  {id:"battery-emf",event:"circuit",title:"Batteries, EMF, and internal resistance",formula:"V_terminal = ε − Ir",units:"ε (EMF) and V in volts (V), I in amperes (A), r (internal resistance) in ohms (Ω).",tip:"A real battery's terminal voltage drops below its labeled EMF as it supplies more current — that drop is the current times the battery's own internal resistance.",example:"A 9.00 V battery with 0.50 Ω internal resistance supplies 2.0 A to a circuit. Find the terminal voltage.",steps:["V_terminal = ε − Ir.","V_terminal = 9.00 V − (2.0 A)(0.50 Ω).","V_terminal = 8.0 V."],source:["scio.ly Circuit Lab guide","https://scio.ly/guides/circuit-lab"],
  practice:{prompt:"A battery has an EMF of 12.0 V and an internal resistance of 1.0 Ω. It delivers 3.0 A to a circuit. Find its terminal voltage.",options:["3.0 V","9.0 V","12.0 V","15.0 V"],correct:1,explanation:"V_terminal = ε − Ir = 12.0 V − (3.0 A)(1.0 Ω) = 9.0 V."}},
  {id:"resistor-color-code",event:"circuit",title:"Resistor color code",formula:"4-band: [1st digit][2nd digit][multiplier][tolerance]\n5-band: [1st digit][2nd digit][3rd digit][multiplier][tolerance]",units:"Read with the tolerance band (often gold or silver) on the right. Resistance comes out in ohms (Ω).",tip:"Digit colors in order: black=0, brown=1, red=2, orange=3, yellow=4, green=5, blue=6, violet=7, gray=8, white=9. The multiplier band is the same color scale read as a power of ten (number of zeros to add).",example:"A 4-band resistor reads yellow, violet, red, gold.",steps:["Yellow = 4, violet = 7, so the first two digits are 47.","Red multiplier = ×10², i.e. add two zeros.","47 × 10² = 4700 Ω, or 4.7 kΩ, with gold meaning ±5% tolerance."],source:["scio.ly Circuit Lab guide","https://scio.ly/guides/circuit-lab"],
  practice:{prompt:"A 4-band resistor is marked brown, black, orange, silver. Find its resistance.",options:["10 Ω","1.0 kΩ","10 kΩ","100 kΩ"],correct:2,explanation:"Brown = 1, black = 0, giving digits 10. Orange multiplier = ×10³. 10 × 10³ = 10,000 Ω = 10 kΩ (silver band means ±10% tolerance)."}},
  {id:"battery-capacity",event:"circuit",title:"Battery capacity, series, and parallel packs",formula:"t = Q/I (discharge time)\nE = V × Q (stored energy, in Wh when Q is in Ah)",units:"Capacity in ampere-hours (Ah) or milliampere-hours (mAh); 1 Ah = 3600 C and 1 mAh = 3.6 C.",tip:"Cells in series (+ of one to − of the next) add their voltages but keep one cell's Ah capacity. Cells in parallel keep one cell's voltage but add their capacities. Either way the stored energy (in Wh) comes out the same.",example:"Four identical 1.5 V, 2500 mAh cells are connected in series. Find the pack's voltage and capacity.",steps:["In series, voltages add: 4 × 1.5 V = 6.0 V.","Capacity in series stays that of one cell: 2500 mAh.","So the pack is 6.0 V at 2500 mAh."],source:["scio.ly Circuit Lab guide","https://scio.ly/guides/circuit-lab"],
  practice:{prompt:"Four identical 1.5 V, 2500 mAh cells are connected in parallel instead. Find the pack's voltage and capacity.",options:["1.5 V, 2500 mAh","1.5 V, 10,000 mAh","6.0 V, 2500 mAh","6.0 V, 10,000 mAh"],correct:1,explanation:"In parallel, voltage stays that of one cell (1.5 V) while capacities add: 4 × 2500 mAh = 10,000 mAh."}},
  {id:"shock-hazards",event:"circuit",title:"Electrical safety and shock hazards",formula:"Current through the body, not voltage alone, determines harm: I = V/R_body. Ventricular fibrillation risk begins near 0.1–0.2 A (100–200 mA) through the chest.",units:"Current in amperes (A) or milliamperes (mA); dry body resistance (mostly the skin) is typically in the thousands of ohms.",tip:"Voltage only matters because it drives current through the body's resistance — a 12 V car battery can deliver huge current into a short circuit but can't push a dangerous current through dry skin, while a 10 kV static spark carries too little charge to hurt you. Water, sweat, and broken skin all lower body resistance and raise the danger at the same voltage.",example:"A person with 2,000 Ω of body resistance accidentally contacts a 120 V household circuit. Estimate the current through their body.",steps:["I = V/R = 120 V ÷ 2000 Ω.","I = 0.060 A = 60 mA.","This is below the roughly 100–200 mA fibrillation range but still well above the few-milliampere 'can't let go' threshold — dangerous, not necessarily lethal."],source:["scio.ly Circuit Lab guide","https://scio.ly/guides/circuit-lab"],
  practice:{prompt:"Which of these is the main reason a GFCI (ground-fault circuit interrupter) protects people from shock better than a standard circuit breaker?",options:["It trips at a much higher current than a breaker","It trips in about 1/40 of a second on a tiny current imbalance between hot and neutral, far too small and fast for a breaker to catch","It automatically lowers the circuit's voltage","It only works on AC circuits, not DC"],correct:1,explanation:"A GFCI senses a small imbalance between the current flowing out on the hot wire and returning on the neutral — meaning some current is leaking through a person or fault — and trips in about 1/40 of a second, far faster and more sensitive than a breaker, which only responds to large overcurrents."}},
  {id:"systems-temperature",event:"thermo",title:"Systems and temperature",formula:"T(K) = T(°C) + 273.15",units:"Kelvin (K) is the absolute scale; 0 K is absolute zero, where molecular motion is minimal.",tip:"Classify a system as isolated, closed, or open based on whether matter and energy cross its boundary.",example:"Convert 25.0 °C to kelvin.",steps:["Add 273.15 to the Celsius value.","25.0 + 273.15 = 298.15 K.","Report 298 K to three significant figures."],page:5,
  practice:{prompt:"A sealed, rigid container of gas exchanges no matter and no energy with its surroundings. What type of system is it?",options:["Open","Closed","Isolated","Adiabatic only"],correct:2,explanation:"A system that exchanges neither matter nor energy with its surroundings is isolated. A closed system can still exchange energy (heat or work)."}},
  {id:"zeroth-law",event:"thermo",title:"Zeroth law of thermodynamics",formula:"If A is in thermal equilibrium with C, and B is in thermal equilibrium with C, then A is in thermal equilibrium with B.",units:"No units — this is a statement about equilibrium, not a calculation.",tip:"This is the principle that makes a thermometer meaningful: the thermometer is object C, and comparing two objects to it tells you whether they'd be in equilibrium with each other.",example:"A thermometer reads the same temperature when touched to a cup of water and to a metal block.",steps:["The thermometer (C) is in equilibrium with the water (A) and separately with the block (B).","By the zeroth law, A and B must also be in equilibrium with each other.","So the water and the block are at the same temperature."],source:["scio.ly Thermodynamics guide","https://scio.ly/guides/thermodynamics"],
  practice:{prompt:"Object A is in thermal equilibrium with object C. Object B is also in thermal equilibrium with object C. What can you conclude about A and B?",options:["Nothing, without measuring A and B directly","A and B are in thermal equilibrium with each other","A and B must have different temperatures","A and B must be made of the same material"],correct:1,explanation:"This is exactly the zeroth law: if A and B are each in equilibrium with a third object C, they are in equilibrium with each other too."}},
  {id:"heat-transfer",event:"thermo",title:"Heat transfer",formula:"Conduction: through direct contact. Convection: through bulk fluid motion. Radiation: through electromagnetic waves, no medium needed.",units:"Conduction rate depends on material conductivity, area, and thickness.",tip:"Radiation is the only mechanism that works through a vacuum — that's how the Sun warms Earth.",example:"A metal spoon left in a hot pot gets warm at the handle.",steps:["Heat moves through the solid metal by conduction.","There is no bulk fluid motion within the solid spoon.","So conduction, not convection, explains the warming handle."],page:9,
  practice:{prompt:"Which heat-transfer mechanism is the only one that can carry energy across a vacuum, such as from the Sun to Earth?",options:["Conduction","Convection","Radiation","None — a vacuum blocks all heat transfer"],correct:2,explanation:"Radiation travels as electromagnetic waves and needs no medium, so it is the only mechanism that works through a vacuum."}},
  {id:"absorptivity-emissivity",event:"thermo",title:"Absorptivity, emissivity, and the heat-collecting device",formula:"absorptivity + reflectivity + transmissivity = 1\nKirchhoff's law: emissivity = absorptivity (at a given wavelength and temperature)",units:"Absorptivity, reflectivity, transmissivity, and emissivity are all unitless ratios between 0 and 1.",tip:"A good absorber is also a good emitter. A matte black surface absorbs radiation efficiently — which is exactly what you want on the face of a heat-collecting device aimed at a lamp — but it will also re-radiate heat back out efficiently, so pair it with insulation on every surface that isn't meant to collect heat.",example:"A device has a matte black absorbing face and shiny, uninsulated sides.",steps:["The matte black face has high absorptivity, so it efficiently absorbs the lamp's radiated energy.","By Kirchhoff's law, that same face also has high emissivity, so it readily radiates heat back out once warm.","The shiny sides have low emissivity and reflect rather than absorb, but without insulation, heat can still escape from them by conduction and convection — so a well-designed device insulates every non-absorbing surface rather than relying on shininess alone."],source:["scio.ly Thermodynamics guide","https://scio.ly/guides/thermodynamics"],
  practice:{prompt:"Why does a matte black surface work well as the absorbing face of a heat-collecting device, rather than a shiny metallic one?",options:["Black surfaces have higher thermal conductivity than metal","Black surfaces have high absorptivity, so they absorb more of the lamp's radiated energy","Shiny surfaces are always better insulators","Color has no effect on how much radiation a surface absorbs"],correct:1,explanation:"A matte black surface has high absorptivity, so it absorbs most of the radiation that hits it rather than reflecting it. Shiny surfaces have low absorptivity (high reflectivity) and absorb radiation poorly."}},
  {id:"history-thermo",event:"thermo",title:"History",formula:"Black → latent heat; Carnot → ideal heat-engine efficiency; Joule → mechanical equivalent of heat; Kelvin → absolute temperature scale; Clausius → entropy & the second law; Maxwell & Boltzmann → kinetic theory of gases; Planck → blackbody radiation (state/national).",units:"No units — match each name to their contribution.",tip:"Kelvin and Carnot are the names most likely to appear in a calculation question; the rest are usually matching questions.",example:"Identify which scientist's name is used for the absolute temperature scale.",steps:["The kelvin scale is named for Lord Kelvin.","Carnot's name is attached to the maximum possible heat-engine efficiency.","Clausius is credited with formalizing entropy and the second law."],page:4,
  practice:{prompt:"Which scientist's name is attached to the mechanical equivalent of heat, the experiment linking mechanical work to a measurable temperature rise?",options:["Joule","Clausius","Boltzmann","Planck"],correct:0,explanation:"Joule's paddle-wheel experiment established the mechanical equivalent of heat, the basis for measuring energy in joules."}},
  {id:"radiation-third-law",event:"thermo",title:"Radiation and third law",formula:"Stefan–Boltzmann law: P = σAT⁴ (state/national only)",units:"P in watts (W), A in m², T in kelvin (K), σ ≈ 5.67 × 10⁻⁸ W/(m²·K⁴).",tip:"This is state/national-level content — regional exams stay with conduction, convection, and the first law.",example:"An object's absolute temperature doubles. Find the factor change in radiated power.",steps:["Radiated power scales as T⁴.","Doubling T gives a factor of 2⁴ = 16.","Report the radiated power as 16 times greater."],page:14,
  practice:{prompt:"An object's absolute temperature triples. By what factor does its radiated power increase, according to the Stefan–Boltzmann law?",options:["3","9","27","81"],correct:3,explanation:"P = σAT⁴, so tripling T multiplies the radiated power by 3⁴ = 81."}},
  {id:"conduction-rate",event:"thermo",title:"Conduction rate",formula:"Q/t = kAΔT/L",units:"Q/t in watts (W), k in W/(m·K), A in m², ΔT in K, L in m.",tip:"A larger k (better conductor), bigger area, or bigger ΔT increases the rate; a thicker wall (bigger L) slows it down.",example:"A 0.0200 m thick wall (k = 0.040 W/(m·K), A = 2.00 m²) has a 15.0 K difference across it. Find the heat flow rate.",steps:["Q/t = kAΔT/L.","Q/t = (0.040 W/(m·K))(2.00 m²)(15.0 K)/(0.0200 m).","Q/t = 60. W."],page:10,
  practice:{prompt:"A wall with k = 0.80 W/(m·K), area 1.0 m², and thickness 0.10 m has a 20. K temperature difference across it. Find the conduction rate.",options:["1.6 W","16 W","160 W","1600 W"],correct:1,explanation:"Q/t = kAΔT/L = (0.80 W/(m·K))(1.0 m²)(20. K)/(0.10 m) = 16 W."}},
  {id:"newton-cooling",event:"thermo",title:"Newton's law of cooling",formula:"T(t) = Tₑₙᵥ + (T₀ − Tₑₙᵥ)e^(−t/τ)",units:"T in kelvin or Celsius (use consistent units throughout); t and τ in seconds.",tip:"The temperature difference from the environment decays exponentially — it never fully reaches Tₑₙᵥ in finite time.",example:"A device starts 20.0 K above room temperature with a time constant of 300. s. Find the temperature difference after 300. s.",steps:["At t = τ, the exponential factor is e⁻¹ ≈ 0.368.","ΔT = 20.0 K × 0.368 ≈ 7.36 K above room temperature.","Add the room temperature to get the device's actual temperature."],page:10,
  practice:{prompt:"True or false: under Newton's law of cooling, the temperature difference between an object and its environment can reach exactly zero in a finite amount of time.",options:["True","False"],correct:1,explanation:"False — the exponential decay e^(−t/τ) only approaches zero asymptotically, so the temperature difference never reaches exactly zero in finite time."}},
  {id:"gas-laws-individual",event:"thermo",title:"Boyle's, Charles's, and Gay-Lussac's laws",formula:"Boyle's: P₁V₁ = P₂V₂ (constant T)\nCharles's: V₁/T₁ = V₂/T₂ (constant P)\nGay-Lussac's: P₁/T₁ = P₂/T₂ (constant V)",units:"Always convert temperature to kelvin before substituting.",tip:"Each law holds one variable fixed — identify which quantity stays constant before picking the law.",example:"A gas at 2.00 atm and 4.00 L is compressed to 8.00 L at constant temperature. Find the new pressure.",steps:["Constant temperature means Boyle's law applies.","P₁V₁ = P₂V₂ → (2.00 atm)(4.00 L) = P₂(8.00 L).","P₂ = 1.00 atm."],page:8,
  practice:{prompt:"A gas at constant pressure has a volume of 2.00 L at 300. K. Find its volume at 450. K.",options:["1.33 L","2.00 L","3.00 L","4.50 L"],correct:2,explanation:"Constant pressure means Charles's law applies: V₁/T₁ = V₂/T₂ → V₂ = (2.00 L)(450. K)/(300. K) = 3.00 L."}},
  {id:"wien-law",event:"thermo",title:"Wien's displacement law",formula:"λₘₐₓT = b  (state/national only)",units:"λₘₐₓ in meters (m), T in kelvin (K), b ≈ 2.898 × 10⁻³ m·K.",tip:"Hotter objects radiate most strongly at shorter wavelengths — this is why a hotter flame looks bluer-white.",example:"Find the peak wavelength radiated by an object at 2900 K.",steps:["λₘₐₓ = b/T.","λₘₐₓ = (2.898 × 10⁻³ m·K)/(2900 K).","λₘₐₓ = 1.00 × 10⁻⁶ m = 1.00 μm (infrared)."],page:14,
  practice:{prompt:"An object's temperature increases, shifting its peak radiated wavelength from 2.90 μm to 1.45 μm. What happened to its absolute temperature?",options:["It was halved","It stayed the same","It doubled","It quadrupled"],correct:2,explanation:"Wien's law gives λₘₐₓT = b, a constant, so λₘₐₓ and T are inversely proportional. Halving λₘₐₓ means T doubled."}}
];
const QUESTIONS = [
  ["circuit","Current, Voltage, Power","A 12.0 V drop is measured across a 4.00 Ω resistor. What is the current?",["0.333 A","3.00 A","8.00 A","48.0 A"],1,"Rearrange V = IR to isolate current.","I = V/R = 12.0 V ÷ 4.00 Ω = 3.00 A. Multiplying voltage and resistance gives the wrong units.",9],
  ["circuit","DC Circuits & Components","Two 8.0 Ω resistors are connected in parallel. What is their equivalent resistance?",["4.0 Ω","8.0 Ω","16 Ω","64 Ω"],0,"Both resistors share the same two nodes.","1/Rₑq = 1/(8.0 Ω) + 1/(8.0 Ω) = 0.25 Ω⁻¹, so Rₑq = 4.0 Ω. Adding the resistances is the series rule.",10],
  ["circuit","Current, Voltage, Power","A device draws 0.30 A at 9.0 V. How much power does it use?",["0.033 W","0.30 W","2.7 W","30 W"],2,"Power is the product of two measured quantities.","P = IV = (0.30 A)(9.0 V) = 2.7 W. The units A·V equal watts.",11],
  ["circuit","Digital Logic","Which gate outputs 1 when exactly one of its two inputs is 1?",["AND","OR","NAND","XOR"],3,"Test the case where both inputs are 1.","XOR gives 1 for (0,1) and (1,0). OR also gives 1 for (1,1), which this question excludes.",14],
  ["circuit","DC Circuits & Components","A 4.0 Ω resistor is in series with a parallel pair of 6.0 Ω and 3.0 Ω resistors. What is the total resistance?",["2.0 Ω","6.0 Ω","9.0 Ω","13 Ω"],1,"Reduce the parallel pair first.","The pair gives (6.0 Ω × 3.0 Ω)/(6.0 Ω + 3.0 Ω) = 2.0 Ω. Add the series resistor to get 6.0 Ω.",10],
  ["circuit","DC Circuits & Components","A switch in series with a bulb is left open. What is the current through the bulb?",["Maximum","Zero","Equal to the source current","Double the normal value"],1,"An open switch breaks the only path for current.","An open switch is an open circuit at that point — no closed path exists, so the current through the bulb is zero.",10],
  ["circuit","History","Which scientist is credited with building the first true battery, the voltaic pile?",["Ampère","Volta","Ohm","Kirchhoff"],1,"Think about who the earliest electrochemical cell is named after.","Volta stacked zinc and copper discs to build the voltaic pile, the first chemical battery. Ampère is honored for current and electromagnetism instead.",3],
  ["circuit","History","Which scientist's name is attached to the SI unit of electrical resistance?",["Ohm","Volta","Ampère","Hertz"],0,"Think of which name matches the unit you already use for resistance.","The ohm (Ω) is named for Georg Ohm, whose law relates voltage, current, and resistance.",3],
  ["circuit","Charge & Static","Two point charges are moved to half their original distance apart. How does the electrostatic force between them change?",["Halves","Doubles","Quadruples","Stays the same"],2,"Coulomb's law depends on 1/r².","Halving r makes 1/r² four times larger, so the force quadruples.",5],
  ["circuit","Charge & Static","A balloon rubbed on hair sticks to a wall even though the wall was never directly charged. What explains this?",["The wall becomes permanently magnetized","The balloon induces a redistribution of charge in the wall, causing attraction","The wall conducts current to the balloon","Static electricity requires the wall to be charged first"],1,"The wall itself starts electrically neutral.","A charged object induces a polarization of charge in a nearby neutral object, producing an attractive force — no direct charging of the wall is needed.",5],
  ["circuit","AC & DC","Which of these is a source of alternating current (AC)?",["A AA battery","A solar cell","A household wall outlet","A USB power bank"],2,"Think about what needs a transformer to step voltage up or down.","Wall outlets supply AC, which transformers can step up or down for transmission. Batteries, solar cells, and USB banks are DC sources.",7],
  ["circuit","AC & DC","Why can a transformer efficiently change the voltage of household power but not the voltage from a battery?",["Transformers only work with the changing magnetic field that AC produces","Transformers only work with high currents","Batteries produce too little voltage for any transformer","Transformers reverse the direction of DC current"],0,"Think about what a transformer actually relies on to induce a voltage.","A transformer works by electromagnetic induction, which requires a continuously changing magnetic field — only AC's alternating current produces that; steady DC does not.",7],
  ["circuit","Control Devices","Which device can be reset after it trips, unlike a fuse which must be replaced?",["Fuse","Circuit breaker","Resistor","Capacitor"],1,"One of these options uses a mechanical switch instead of a melting element.","A circuit breaker trips open and can be reset; a fuse's element melts and must be replaced.",12],
  ["circuit","Control Devices","Which device's main purpose is protecting a person from shock, rather than protecting equipment from overcurrent?",["Fuse","Circuit breaker","Ground fault circuit interrupter (GFCI)","Relay"],2,"Think about where you find this device — often near sinks and outdoor outlets.","A GFCI detects a tiny imbalance between hot and neutral current (meaning some is leaking through a person) and trips fast enough to prevent a dangerous shock.",12],
  ["circuit","PN Junctions & LEDs","An LED is connected with its shorter leg toward the positive battery terminal. What happens?",["It lights normally","It lights more brightly","It does not light","It changes color"],2,"The shorter leg is the cathode.","The shorter leg is the cathode (−); connecting it to the positive terminal reverse-biases the LED, so no current flows and it stays dark.",13],
  ["circuit","PN Junctions & LEDs","What primarily determines the color of light an LED emits?",["The length of its leads","The band gap of its semiconductor material","The direction current flows through it","The size of its epoxy case"],1,"Think about what's different between a red LED and a blue LED made of different materials.","Different semiconductor materials have different band gaps, which set the energy (and therefore color/wavelength) of the light the LED emits.",13],
  ["circuit","Digital Logic","A logic gate outputs 1 only when both of its inputs are 1. Which gate is this?",["OR","NOT","AND","XOR"],2,"Check all four input combinations for each gate.","AND outputs 1 only for (1,1). OR would also output 1 for (0,1) and (1,0).",14],
  ["circuit","Kirchhoff's Laws (S/N)","At a circuit junction, 2.0 A and 3.0 A flow in, and 1.0 A flows out through one branch. What current flows out through the remaining branch?",["1.0 A","4.0 A","5.0 A","6.0 A"],1,"Total current in must equal total current out.","Total current in = 2.0 A + 3.0 A = 5.0 A. One branch carries 1.0 A out, so the remaining branch carries 5.0 A − 1.0 A = 4.0 A.",16],
  ["circuit","Kirchhoff's Laws (S/N)","Kirchhoff's Voltage Law states that around any closed loop in a circuit, the sum of:",["currents equals zero","voltage rises and drops equals zero","resistances equals the total resistance","powers equals the source power"],1,"This is about energy conservation around a loop, not current at a node.","KVL: going around any closed loop, the sum of voltage rises (like batteries) equals the sum of voltage drops (like resistors) — net voltage change is zero.",16],
  ["thermo","Systems & Temperature","A gas sample is at 373 K. What is its temperature in degrees Celsius?",["100 °C","373 °C","646 °C","0 °C"],0,"Subtract 273.15 (or 273) from the kelvin value.","T(°C) = T(K) − 273.15 = 373 − 273 ≈ 100 °C.",5],
  ["thermo","Systems & Temperature","Object A and Object B are each in thermal equilibrium with Object C. According to the zeroth law of thermodynamics, what must be true?",["A and B must be touching each other","A and B are in thermal equilibrium with each other","A and B have the same mass","A and B have the same specific heat"],1,"The zeroth law is what lets a thermometer (Object C) work at all.","The zeroth law states that two systems each in equilibrium with a third system are in equilibrium with each other — this is why a thermometer can compare two objects indirectly.",5],
  ["thermo","Phases & Gas Law","How much heat warms 0.200 kg of water by 5.00 K? Use c = 4180 J/(kg·K).",["418 J","836 J","4.18 × 10³ J","8.36 × 10³ J"],2,"The water stays in one phase.","Q = mcΔT = (0.200 kg)(4180 J/(kg·K))(5.00 K) = 4.18 × 10³ J. Both kg and K cancel.",8],
  ["thermo","Phases & Gas Law","A pure substance receives heat at its boiling point while liquid and vapor coexist at constant pressure. What changes?",["Only the liquid temperature rises","The liquid turns into vapor at constant temperature","The vapor turns into liquid","The specific heat becomes zero"],1,"Look for the plateau on a heating curve.","The supplied energy is latent heat. It drives the phase change while temperature stays at the boiling point.",7],
  ["thermo","Phases & Gas Law","A gas is compressed at constant temperature from 6.00 L to 2.00 L. If the initial pressure was 1.00 atm, what is the new pressure?",["0.333 atm","1.00 atm","3.00 atm","6.00 atm"],2,"Constant temperature means Boyle's law applies.","P₁V₁ = P₂V₂ → (1.00 atm)(6.00 L) = P₂(2.00 L), so P₂ = 3.00 atm.",8],
  ["thermo","Heat Transfer","Heat travels through a stationary metal rod from one end to the other. What is the main mechanism within the rod?",["Convection","Conduction","Evaporation","Latent heat"],1,"There is no bulk movement of the metal.","Conduction transfers thermal energy within the material. Convection involves bulk fluid motion.",9],
  ["thermo","Heat Transfer","Heat reaches Earth from the Sun through the vacuum of space. Which mechanism makes this possible?",["Conduction","Convection","Radiation","Latent heat"],2,"Only one mechanism needs no medium to travel through.","Radiation travels as electromagnetic waves and needs no medium, unlike conduction and convection.",9],
  ["thermo","Heat Transfer","A wall's thickness is doubled while k, A, and ΔT stay the same. How does the conduction heat-flow rate change?",["Doubles","Halves","Quadruples","Stays the same"],1,"Q/t = kAΔT/L — L is in the denominator.","Doubling L halves Q/t, since conduction rate is inversely proportional to thickness.",10],
  ["thermo","Heat Transfer","An object cools toward room temperature following Newton's law of cooling. After one time constant τ, what fraction of the original temperature difference remains?",["0%","37%","50%","63%"],1,"Evaluate e⁻¹.","e⁻¹ ≈ 0.368, so about 37% of the original difference remains after one time constant.",10],
  ["thermo","Processes & Engines","An ideal gas is heated in a rigid container. What is the expansion work done by the gas?",["Zero","Positive","Negative","Equal to all the heat added"],0,"A rigid container has constant volume.","Volume cannot change, so the expansion work is zero. The added heat increases internal energy.",10],
  ["thermo","Processes & Engines","What is the reversible maximum efficiency between 500. K and 300. K?",["20.0%","33.3%","60.0%","40.0%"],3,"Use the cold-to-hot temperature ratio in kelvin.","η = 1 − T꜀/Tₕ = 1 − 300./500. = 0.400 = 40.0%. The 60.0% choice is the ratio before subtracting.",11],
  ["thermo","History","Whose name is attached to the maximum possible efficiency of a heat engine operating between two temperatures?",["Joule","Carnot","Clausius","Maxwell"],1,"This scientist's formula appears in the Processes, cycles, and laws milestone.","Carnot's efficiency, η = 1 − T_C/T_H, describes the reversible upper limit for a heat engine.",4],
  ["thermo","History","Whose work established the mechanical equivalent of heat, linking mechanical work and thermal energy?",["Kelvin","Joule","Clausius","Boltzmann"],1,"This scientist's name is now the SI unit of energy.","James Joule's experiments showed that a specific amount of mechanical work always produces the same amount of heat, establishing the mechanical equivalent of heat.",4],
  ["thermo","Radiation & Third Law (S/N)","An object's absolute temperature triples. By what factor does its radiated power increase (Stefan–Boltzmann law)?",["3","9","27","81"],3,"Radiated power scales with T⁴.","P ∝ T⁴, so tripling T gives 3⁴ = 81 times the radiated power.",14],
  ["thermo","Radiation & Third Law (S/N)","An object's absolute temperature doubles. By what factor does its peak radiated wavelength change (Wien's law)?",["Doubles","Halves","Quadruples","Stays the same"],1,"λₘₐₓ = b/T — T is in the denominator.","Doubling T halves λₘₐₓ, since peak wavelength is inversely proportional to temperature.",14],
  ["circuit","Charge & Static","True or False: the net charge of an isolated system can never be zero.",["True","False"],1,"Think of a neutral atom, or equal numbers of separated positive and negative charges.","False — an isolated system's net charge is whatever it started with, including zero (e.g. equal + and − charges, or a neutral object).",5],
  ["circuit","DC Circuits & Components","Should a voltmeter be connected in series or in parallel with the component whose voltage it measures?",["Series","Parallel"],1,"An ideal voltmeter has very high resistance.","A voltmeter is placed in parallel so it reads the same voltage across the component without diverting its current.",10],
  ["circuit","AC & DC","An ideal (lossless) transformer steps 240.0 V down to 24.0 V. If the secondary current is 5.00 A, what is the primary current?",["0.400 A","0.500 A","1.00 A","2.50 A"],1,"Power in equals power out for an ideal transformer: VₚIₚ = VₛIₛ.","Iₚ = VₛIₛ/Vₚ = (24.0 V)(5.00 A)/(240.0 V) = 0.500 A.",7],
  ["circuit","PN Junctions & LEDs","Which value is closest to the typical forward voltage drop of a red LED?",["1.3 V","1.5 V","1.8 V","2.1 V"],2,"Red LEDs have the smallest band gap of the common colors, so the lowest forward voltage.","A red LED typically drops about 1.8 V, lower than green, blue, or white LEDs.",13],
  ["circuit","AC & DC","What is the standard frequency of alternating current from a wall outlet in the United States?",["0 Hz","30 Hz","60 Hz","120 Hz"],2,"This is a fixed value set by the power grid, not something you calculate.","U.S. household AC alternates at 60 Hz; many other countries use 50 Hz instead.",7],
  ["circuit","Kirchhoff's Laws (S/N)","Which description best matches Mesh Current Analysis?",["Relates voltage, current, and resistance","States that the sum of voltages around a closed loop is zero","Reduces a circuit to a single voltage source and resistor","Applies Kirchhoff's Voltage Law to multiple independent loops at once"],3,"Mesh analysis is a systematic technique built on top of one of Kirchhoff's two laws.","Mesh current analysis assigns a loop current to each independent loop and applies KVL to each one simultaneously to solve multi-loop circuits.",16],
  ["thermo","History","Which scientist proposed the concept of conservation of energy in 1841, laying the foundation for the first law of thermodynamics?",["Julius Robert Mayer","James Clerk Maxwell","Max Planck","Amedeo Avogadro"],0,"This physician-physicist's name is less famous than Joule's, though their idea came first.","Julius Robert Mayer, a German physician and physicist, proposed conservation of energy in 1841, which Joule's later experiments helped confirm experimentally.",4],
  ["thermo","Systems & Temperature","Convert 60.0 °C to kelvin.",["−213.15 K","15.56 K","140.0 K","288.71 K","333.15 K","413.15 K"],4,"Add 273.15 to the Celsius value — don't confuse this with a Fahrenheit conversion.","T(K) = 60.0 + 273.15 = 333.15 K.",5],
  ["thermo","Systems & Temperature","How many laws of thermodynamics are there, including the zeroth law?",["Three","Four","Five","There is no zeroth law"],1,"Count: zeroth, first, second, third.","The four laws are the zeroth, first, second, and third laws of thermodynamics.",5],
  ["thermo","Processes & Engines","For a closed system moving between the same two states, how does the work done by the system in a reversible process compare to an irreversible process?",["Always less than","Always equal to","Always more than or equal to","Depends entirely on the gas used"],2,"A reversible process is the idealized, no-loss limit — think about which direction real inefficiency pushes work output.","A reversible process is the maximum-work idealization; irreversibility (friction, turbulence) only ever reduces the work a system can do, so reversible work is always ≥ irreversible work between the same states.",10],
  ["thermo","Radiation & Third Law (S/N)","For an adiabatic, internally reversible (isentropic) process, what is the net change in entropy of the system?",["Entropy increases","Entropy decreases","Entropy is undefined","Entropy stays the same"],3,"\"Adiabatic\" means no heat transfer; \"internally reversible\" means no generation of entropy from irreversibilities.","With no heat transfer (adiabatic) and no internal irreversibilities (reversible), there is no entropy change — this is why such a process is called isentropic.",14]
];
const DRILLS = {
  circuit:[
    ["Mystery resistor","A known 100 Ω resistor and an unknown resistor are in series. Plan which voltages to measure and how to infer the unknown resistance.","The same current flows through two series resistors. Use the drop across 100 Ω to find the current, then use the unknown resistor’s voltage drop and that current to infer its resistance.",21],
    ["Target equivalent resistance","You have two 120 Ω and one 60 Ω resistors. Design a circuit using all three with a total resistance of 120 Ω.","Put the two 120 Ω resistors in parallel to get 60 Ω. Place that pair in series with the 60 Ω resistor.",21],
    ["Truth-table build","Sketch a logic circuit that outputs 1 when A = 0 and B = 1, and outputs 0 for the other three inputs.","Invert A with a NOT gate, then use an AND gate with the inverted A and B. Check all four input combinations.",14]
  ],
  thermo:[
    ["Pressure–volume cycle","Sketch a clockwise rectangular cycle on a PV diagram. Identify the two legs with zero work and the sign of the net work done by the gas.","The vertical legs have constant volume and zero expansion work. Expansion occurs at the higher pressure, so the enclosed area gives positive net work by the gas.",10],
    ["Phase change or temperature change","Outline the expressions you would use to warm ice to 0 °C, melt it, and then warm the resulting water.","Use mcΔT with the specific heat of ice, then mL with the latent heat of fusion, then mcΔT with the specific heat of water. Add the three energy terms.",8],
    ["Heat-collecting device prediction","Plan a controlled set of lamp trials and explain how you will use the data to predict a final water temperature.","Record starting water temperature, elapsed time, device setup, and final water temperature. Keep the setup consistent across comparison trials and use the measured temperature rise to build your prediction table.",null]
  ]
};
const GUIDES = {
  circuit: {
    intro:"Circuit Lab pairs a written test on electricity and electronics with a hands-on bench task: wiring a breadboard, reading a multimeter, or building and troubleshooting a small circuit. This guide follows the same shape as our Circuit Lab Season Handbook — read it start to finish once, then come back to individual sections as you drill weak spots in Gap Check.",
    sections:[
      {id:"event-format",title:"Event format",blocks:[
        {t:"table",headers:["Item","Detail"],rows:[
          ["Team size","Up to 2 students"],
          ["Time","About 50 minutes for the written test and hands-on tasks together"],
          ["Notes","Any paper notes — binders, books, folders, tabs — of any size and source"],
          ["Calculators","Up to two Class III calculators"],
          ["Hands-on","At least one bench task: breadboard wiring, multimeter reading, or building or troubleshooting a logic circuit"],
          ["Scoring","Written test 50–75% of the score; hands-on tasks the remaining 25–50%"]
        ]},
        {t:"callout",kind:"facts",label:"KEY FACTS",title:"Before you walk in",items:[
          "The written test is weighted higher than the hands-on stations, so don't let bench-task anxiety crowd out formula review.",
          "A basic personal multimeter may be allowed at the supervisor's discretion — confirm with your event supervisor well before competition day, not in line at check-in.",
          "Scoring rewards correct measurements, calculations, and data analysis on the hands-on part, not just a circuit that happens to work."
        ]}
      ]},
      {id:"rules-cover",title:"What the rules cover",blocks:[
        {t:"table",headers:["Area","Typical topics"],rows:[
          ["History","Named scientists and their one-line contributions"],
          ["Charge & static electricity","Coulomb's law, conductors vs. insulators, charging methods"],
          ["Current, voltage, power","Ohm's law, power and energy formulas, electrical units"],
          ["DC circuits","Series and parallel resistor networks, equivalent resistance"],
          ["Control devices","Switches, fuses, breakers, relays, GFCIs"],
          ["Diodes & LEDs","Forward/reverse bias, polarity, current-limiting resistors"],
          ["Digital logic","Gate symbols, truth tables, combinational circuits"],
          ["Kirchhoff's laws","Junction and loop rules for multi-branch circuits"]
        ]},
        {t:"callout",kind:"scope",label:"RULES SCOPE",title:"Regional vs. state/national",text:"Division B regional tests stay close to DC fundamentals and basic digital logic; Kirchhoff's laws and more advanced combinational logic design show up more at the state and national level. Always check your current season's official rules manual for the exact breakdown — this guide mirrors our own milestones, not a specific year's manual."}
      ]},
      {id:"history",title:"History of electricity",blocks:[
        {t:"p",text:"Every Circuit Lab test includes at least one history question, and it's close to a free point if you know one law or invention and one memorable fact for each named scientist."},
        {t:"callout",kind:"facts",label:"KEY FACTS",title:"Scientists to know cold",items:[
          "Ampère — current and electromagnetism; the ampere is named for him.",
          "Coulomb — the inverse-square law of force between charges.",
          "Kirchhoff — the junction and loop rules for circuit analysis.",
          "Volta — built the voltaic pile, the first chemical battery.",
          "Ohm — the V = IR relationship between voltage, current, and resistance.",
          "Hertz — electromagnetic waves and frequency; the hertz is named for him.",
          "Boole — the algebra of logic that underlies digital logic gates."
        ]},
        {t:"callout",kind:"tip",label:"TIP",title:"How these are actually tested",text:"Tests usually ask you to match a name to a one-line contribution, not recite a biography — so a single clean sentence per scientist beats a paragraph of extra detail you won't be asked for."}
      ]},
      {id:"charge-static",title:"Charge and static electricity",blocks:[
        {t:"p",text:"Charge comes in two signs: like charges repel, unlike charges attract, and the force between two point charges follows Coulomb's law, falling off with the square of the distance between them. Materials are classified by how freely their electrons move: conductors (most metals) let charge flow easily, insulators (rubber, glass, dry wood) hold their electrons in place, and semiconductors sit in between."},
        {t:"p",text:"An object becomes charged almost always by gaining or losing electrons, not protons — protons are locked inside the nucleus. Objects can be charged by friction (rubbing two materials together), by contact (touching a charged object), or by induction (a nearby charge rearranges electrons in a neutral object without touching it)."},
        {t:"callout",kind:"tip",label:"TIP",title:"Friction vs. induction",text:"Friction and contact both transfer charge directly onto an object. Induction never transfers charge by itself — it only separates charges that were already there — which is why a charged balloon can attract a neutral wall without ever touching it or giving it away any charge."}
      ]},
      {id:"current-voltage-power",title:"Current, voltage, resistance, power and energy",blocks:[
        {t:"p",text:"Current is the rate charge flows past a point (I = Q/t); voltage is the energy given to each unit of charge that moves; resistance opposes that flow. Ohm's law, V = IR, ties the three together for an ohmic device such as a resistor or metal wire at constant temperature. Power is the rate energy is transferred, P = IV, and it has two other forms you get by substituting Ohm's law: P = I²R and P = V²/R."},
        {t:"callout",kind:"example",label:"WORKED EXAMPLE",title:"Picking the right power formula",steps:[
          "A heater draws 4.0 A from a 12.0 V supply. Find the power it dissipates, then find its resistance.",
          "Use the form that matches what you're given: both current and voltage are known, so P = IV = (4.0 A)(12.0 V) = 48 W.",
          "Now find resistance from Ohm's law: R = V/I = 12.0 V ÷ 4.0 A = 3.0 Ω.",
          "Check it: P = I²R = (4.0 A)²(3.0 Ω) = 48 W — matches, so the answer is consistent."
        ]}
      ]},
      {id:"dc-circuits",title:"DC circuits: series and parallel",blocks:[
        {t:"p",text:"In series, every component shares the same current, and the voltages across each one add up to the source voltage. In parallel, every branch shares the same voltage, and the branch currents add up to the total current drawn from the source. Most hands-on stations and written problems reduce to combining series and parallel groups one step at a time, starting from the innermost group and working outward."},
        {t:"reference",title:"Series vs. parallel at a glance",headers:["Quantity","Series","Parallel"],rows:[
          ["Current","Same through every component","Divides between branches"],
          ["Voltage","Divides across components","Same across every branch"],
          ["Equivalent resistance","Adds directly: Rₑq = R₁ + R₂ + …","Adds as reciprocals: 1/Rₑq = 1/R₁ + 1/R₂ + …, always less than the smallest branch"],
          ["Effect of adding a resistor","Raises total resistance, lowers current","Lowers total resistance, raises current drawn from the source"],
          ["If one component fails open","Breaks the whole loop — everything stops","Only that branch stops — the rest keep working"]
        ]}
      ]},
      {id:"ac-dc",title:"AC and DC power",blocks:[
        {t:"p",text:"Direct current flows in one direction only; an ideal DC source holds a constant voltage. Alternating current periodically reverses direction, tracing a sine wave — a US wall outlet alternates at 60 Hz. Transformers, which step voltage up or down for power transmission, only work with AC, because they rely on a changing magnetic field."},
        {t:"table",headers:["","DC","AC"],rows:[
          ["Typical sources","Batteries, solar cells","Wall outlets, power lines, generators"],
          ["Direction","One direction only","Reverses periodically"],
          ["Works with transformers?","No","Yes"],
          ["Used for","Electronics, charging, logic circuits","Long-distance power transmission, household power"]
        ]}
      ]},
      {id:"digital-logic",title:"Digital logic",blocks:[
        {t:"p",text:"Digital logic uses binary inputs and outputs — 0 or 1 — combined by logic gates. Build truth tables by checking every input combination systematically, not just the one that seems obvious."},
        {t:"reference",title:"Basic gate truth tables",headers:["A","B","AND","OR","XOR"],rows:[
          ["0","0","0","0","0"],
          ["0","1","0","1","1"],
          ["1","0","0","1","1"],
          ["1","1","1","1","0"]
        ]},
        {t:"callout",kind:"tip",label:"TIP",title:"NOT is the odd one out",text:"NOT takes a single input and inverts it (0 becomes 1, 1 becomes 0) — it's not part of the two-input table above, but it's what you'll combine with AND/OR/XOR to build more complex combinational circuits, like the classic \"output 1 only when A = 0 and B = 1\" design."}
      ]},
      {id:"diodes-control",title:"Diodes, LEDs, and control devices",blocks:[
        {t:"p",text:"A diode conducts only when forward-biased — its anode at higher potential than its cathode. An LED is a diode that emits light when forward-biased; wired backwards, it stays dark rather than drawing damaging current, which is why a series resistor (to limit current) matters more than getting polarity wrong once."},
        {t:"p",text:"Control devices manage current rather than carry the main load: a switch simply opens or closes a path; a fuse melts open once and must be replaced; a breaker trips open and can be reset; a relay is a switch controlled by a separate circuit; and a GFCI trips on a tiny imbalance between hot and neutral current, protecting people rather than just equipment."}
      ]},
      {id:"batteries-safety",title:"Batteries, capacity, and electrical safety",blocks:[
        {t:"p",text:"A real battery behaves like an ideal voltage source (its EMF) in series with a small internal resistance, so its terminal voltage drops below its labeled EMF as it supplies more current. Battery capacity is measured in ampere-hours (Ah) or milliampere-hours (mAh); cells in series add their voltages while keeping one cell's capacity, and cells in parallel keep one cell's voltage while adding capacities."},
        {t:"callout",kind:"scope",label:"RULES SCOPE",title:"Shock hazards show up on the written test too",text:"It's current through the body — not voltage alone — that determines harm, which is why a 12 V car battery can deliver huge current into a short circuit but can't push a dangerous current through dry skin, while a static spark of several thousand volts carries too little charge to hurt you. See the Resistor color code, Battery capacity, and Electrical safety lessons on this page for worked practice problems on each of these."}
      ]}
    ]
  },
  thermo: {
    intro:"Thermodynamics checks the same physics twice: a written test on heat, energy, and gas processes, and a heat-collecting device you design, build, and impound before the tournament. This guide follows the same shape as our Thermodynamics Season Handbook — read it start to finish once, then use Gap Check for hands-on build and calibration steps.",
    sections:[
      {id:"event-format",title:"Event format",blocks:[
        {t:"table",headers:["Item","Detail"],rows:[
          ["Team size","Up to 2 students"],
          ["Time","About 50 minutes"],
          ["Parts","Part I: written test. Part II: testing a heat-collecting device built and impounded before the tournament"],
          ["Impound","Yes, for the device and spare parts only"],
          ["Calculators","Up to two Class III calculators"],
          ["Notes","Unlimited paper notes in any form"],
          ["Provided by the supervisor","Heat lamp setup, water bath, the cup of water, and the thermometer — do not bring your own"],
          ["Scoring","Exam score, temperature score, and prediction score combine for the final total"]
        ]},
        {t:"callout",kind:"facts",label:"KEY FACTS",title:"Before you walk in",items:[
          "Your device must be impounded at room temperature — a device that's been pre-heated or pre-cooled is a rules violation, not a clever trick.",
          "You bring only your device, spare parts, setup tools, and any prepared graphs or tables — not your own lamp, cup, or thermometer.",
          "Your prediction has to come from data you collected ahead of time, since you won't get a practice run with the actual competition setup."
        ]}
      ]},
      {id:"rules-cover",title:"What the rules cover",blocks:[
        {t:"table",headers:["Area","Typical topics"],rows:[
          ["Systems & temperature","Open/closed/isolated systems, temperature scales, the zeroth law"],
          ["Phases & gas laws","Latent and sensible heat, phase diagrams, the ideal gas law"],
          ["Heat transfer","Conduction, convection, radiation, thermal conductivity"],
          ["Processes & cycles","PV diagrams, the first law, heat-engine efficiency"],
          ["History","Named scientists and their one-line contributions"],
          ["Radiation & third law","Stefan–Boltzmann law, Wien's law, the third law (state/national)"],
          ["Entropy & enthalpy","Division C only, mostly at state and national tournaments"]
        ]},
        {t:"callout",kind:"scope",label:"RULES SCOPE",title:"Regional vs. state/national",text:"Regional Division B tests lean on conduction, convection, and the first law; radiation formulas (Stefan–Boltzmann, Wien's law) and the third law are more likely at state and national. Entropy and enthalpy calculations are Division C content. Always check your current season's official rules manual for the exact breakdown."}
      ]},
      {id:"systems-temperature",title:"Systems, properties and temperature",blocks:[
        {t:"p",text:"A system is whatever you choose to study; everything else is its surroundings, and the boundary separates them. Systems are classified by what can cross that boundary: an isolated system exchanges neither matter nor energy, a closed system can exchange energy but not matter, and an open system can exchange both."},
        {t:"p",text:"Temperature measures the average kinetic energy of a substance's particles; heat is energy in transit because of a temperature difference. An object doesn't \"contain\" heat — it contains internal energy, and heat is what crosses its boundary. The zeroth law is what makes a thermometer meaningful: if two objects are each in thermal equilibrium with a third (the thermometer), they're in equilibrium with each other."},
        {t:"callout",kind:"example",label:"WORKED EXAMPLE",title:"Converting between scales",steps:[
          "Convert 98.6 °F (approximate human body temperature) to kelvin.",
          "First convert to Celsius: °C = (°F − 32)/1.8 = (98.6 − 32)/1.8 = 37.0 °C.",
          "Then add 273.15: K = 37.0 + 273.15 = 310.15 K.",
          "Report 310. K to three significant figures."
        ]},
        {t:"reference",title:"Temperature scale landmarks",headers:["Landmark","K","°C","°F"],rows:[
          ["Absolute zero","0","−273.15","−459.67"],
          ["Ice point of water","273.15","0.00","32.0"],
          ["Body temperature","310.15","37.0","98.6"],
          ["Boiling point of water","373.15","100.00","212.0"]
        ]}
      ]},
      {id:"phases-gas-laws",title:"Phases, latent heat and the ideal gas law",blocks:[
        {t:"p",text:"Sensible heat changes an object's temperature without changing its phase (Q = mcΔT); latent heat changes its phase at a fixed temperature, with no temperature change while the transition is underway (Q = mL). A heating curve plots temperature against heat added: sloped segments are sensible heating, and flat plateaus are phase changes, where the added energy breaks intermolecular attractions instead of speeding up particles."},
        {t:"p",text:"The ideal gas law, PV = nRT, combines Boyle's, Charles's, and Gay-Lussac's laws: each one holds a different variable fixed while the other two change. Always convert to kelvin and to SI volume units (m³) before substituting into PV = nRT."},
        {t:"callout",kind:"tip",label:"TIP",title:"Reading a heating curve",text:"A steeper sloped segment means a smaller heat capacity for that phase — less energy is needed per degree of temperature change. The plateau for boiling is almost always longer than the plateau for melting, because vaporizing requires far more energy than melting for most substances, including water."}
      ]},
      {id:"heat-transfer",title:"Heat transfer: conduction, convection and radiation",blocks:[
        {t:"p",text:"Conduction moves energy through direct particle-to-particle contact; the material itself doesn't move. Convection moves energy through the bulk motion of a fluid — it needs a liquid or gas, and can't happen through a solid or a vacuum. Radiation moves energy as electromagnetic waves and needs no medium at all, which is how a heat lamp warms water from a distance and how the Sun warms Earth across a vacuum."},
        {t:"reference",title:"Typical thermal conductivities",headers:["Material","k, W/(m·K)"],rows:[
          ["Copper","≈ 400"],
          ["Aluminum","≈ 240"],
          ["Glass","≈ 1"],
          ["Water","≈ 0.6"],
          ["Wood","≈ 0.1–0.2"],
          ["Polystyrene foam","≈ 0.03"],
          ["Still air","≈ 0.026"]
        ]},
        {t:"callout",kind:"tip",label:"TIP",title:"Why foam insulates so well",text:"Foam, fiberglass, and trapped air all insulate well for the same reason: still air has one of the lowest thermal conductivities of any common material, so a layer that traps small pockets of it — rather than a solid layer of any particular material — is usually your best insulation choice for a heat-collecting device."}
      ]},
      {id:"processes-cycles",title:"Processes, cycles and the laws of thermodynamics",blocks:[
        {t:"p",text:"The first law is energy conservation with heat included: ΔU = Q − W, where W is work done by the system. On a pressure–volume diagram, the work done by a gas is the area under its process curve — positive when volume grows, zero along a constant-volume leg. A thermodynamic cycle returns a system to its starting state, so ΔU = 0 over the full loop and net work equals net heat."},
        {t:"p",text:"A heat engine takes heat from a hot reservoir, does work, and rejects the rest to a cold reservoir. The Carnot efficiency, η = 1 − T_C/T_H (temperatures in kelvin), is the reversible upper limit no real engine can beat — real engines fall well short because of friction and heat leaks."},
        {t:"callout",kind:"scope",label:"RULES SCOPE",title:"Division C goes further",text:"Division C adds entropy and enthalpy as quantities, mostly tested at state and national tournaments — predicting the sign of an entropy change, using standard molar entropies, and relating ΔH and ΔS at a phase transition. Division B is not expected to calculate these directly."}
      ]},
      {id:"history",title:"History of thermodynamics",blocks:[
        {t:"p",text:"History questions ask you to match a scientist to a discovery, not recite a biography — learn one or two contributions and a key year for each name."},
        {t:"callout",kind:"facts",label:"KEY FACTS",title:"Scientists to know cold",items:[
          "Joseph Black — introduced latent heat and specific heat.",
          "Sadi Carnot — described the ideal, reversible heat engine and its efficiency limit.",
          "James Joule — established the mechanical equivalent of heat.",
          "Lord Kelvin — proposed the absolute temperature scale.",
          "Rudolf Clausius — formalized entropy and a statement of the second law.",
          "Maxwell and Boltzmann — developed the kinetic theory of gases and the distribution of molecular speeds.",
          "Max Planck — explained blackbody radiation, the start of quantum theory (state/national)."
        ]}
      ]},
      {id:"heat-collecting-device",title:"The heat-collecting device",blocks:[
        {t:"p",text:"Your device's job is to sit between the lamp and the cup and get as much of the lamp's radiated energy into that water as possible, then hold onto it. A matte black absorbing surface takes in radiation far more efficiently than a shiny one, and insulating every surface that isn't your absorbing face keeps heat from leaking back out before it reaches the water."},
        {t:"callout",kind:"scope",label:"RULES SCOPE",title:"What you build vs. what's provided",text:"Under the rules, the heat lamp setup, the water bath, the cup of water, and the thermometer are all supplied at the tournament. You design, build, and impound only the device itself — not a full lamp-and-cup setup of your own. See the Construction checklist and Calibration protocol on the Gap Check page for a full step-by-step build guide."},
        {t:"callout",kind:"example",label:"WORKED EXAMPLE",title:"Using calibration trials to predict",steps:[
          "Run at least three timed trials with your actual device, keeping the setup and starting water temperature as close to competition conditions as you can.",
          "Tabulate temperature versus elapsed time from each trial.",
          "Use the trend across all three trials — not a single lucky run — to predict the final temperature for the competition's time limit.",
          "Build in a small safety margin, since the competition's lamp, cup, and thermometer will differ slightly from whatever you practiced with at home."
        ]}
      ]}
    ]
  }
};
