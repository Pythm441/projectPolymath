// Curriculum data. Edit this file to change nodes, prerequisites, XP and quarters; no interface code needs touching.
const DISC={M:["Mathematics","∑"],P:["Physics","⚛"],C:["Computer Science","λ"],H:["History","⌛"],F:["Philosophy","Φ"]};
// id,name,disc,week,prereqs,xp,desc,mastery
const D=[
["M1","Algebra and Variables","M",1,[],40,"Symbols as stand-ins for quantities; solving and rearranging equations.","Solve five multi-step equations and rearrange a physics formula for a chosen variable."],
["M2","Functions and Graphs","M",2,["M1"],40,"A function as a rule linking inputs to outputs, drawn as a curve.","Sketch linear, quadratic and inverse graphs and read values from them."],
["M3","Vectors and Coordinates","M",4,["M2"],40,"Quantities with direction; components on a plane.","Add and decompose vectors in two dimensions."],
["M4","Trigonometry","M",6,["M3"],40,"Sine, cosine and tangent as relations in triangles and circles.","Resolve an angled force or velocity into components."],
["M5","Rates of Change","M",8,["M4","P3"],40,"Slope as instantaneous change; the idea behind the derivative.","Estimate a slope from a position–time graph and explain what it means."],
["M6","Mathematical Modeling","M",10,["M5","C5"],50,"Turning a real situation into equations, and judging the fit.","Build a model of a falling object and state where it breaks."],
["P1","Measurement and Quantities","P",1,[],40,"Units, dimensions, uncertainty and significant figures.","Convert units correctly and report a measurement with its uncertainty."],
["P2","Position and Motion","P",3,["P1","M2"],40,"Describing where something is and how that changes with time.","Draw and interpret position–time graphs."],
["P3","Velocity and Acceleration","P",4,["P2"],40,"Constant-acceleration motion and its equations.","Solve motion problems and explain each term."],
["P4","Newton’s Laws","P",6,["P3","M3"],40,"Inertia, F = ma, and action–reaction.","Predict motion from a net force in three different setups."],
["P5","Forces and Free-Body Diagrams","P",7,["P4","M4"],40,"Isolating an object and drawing every force on it.","Draw correct diagrams for an incline and a pulley, then solve one."],
["P6","Work and Energy","P",9,["P5"],40,"Energy transfer, kinetic and potential energy, conservation.","Use energy conservation to solve a problem that forces make awkward."],
["P7","Momentum and Collisions","P",10,["P6"],40,"Conservation of momentum; elastic and inelastic collisions.","Predict post-collision velocities and check energy loss."],
["C1","Python Fundamentals","C",1,[],40,"Running code, printing, and reading error messages.","Write and run a small program without copying it."],
["C2","Variables and Data Types","C",2,["C1"],40,"Numbers, strings, lists and booleans.","Store and manipulate data in each type."],
["C3","Calculations and Input/Output","C",3,["C2","M1"],40,"Turning formulas into code that asks and answers.","Write a unit-converting calculator."],
["C4","Conditions and Loops","C",5,["C3"],40,"Branching and repetition.","Write a loop that steps through time and stops on a condition."],
["C5","Functions","C",6,["C4"],40,"Reusable, named pieces of logic.","Refactor a script into tested functions."],
["C6","Numerical Modeling","C",8,["C5","P3"],60,"Approximating motion in small time steps (Euler’s method).","Simulate constant acceleration and compare with the exact formula."],
["C7","Basic Simulation","C",10,["C6","P5"],60,"Structuring a simulation: state, update, display.","Animate or plot a projectile with air resistance."],
["B1","THE BOUNCING BOX (Boss Quest)","C",12,["C7","P7","M6"],250,"Build a 2D physics simulation: position, velocity, gravity, collisions, boundaries, energy, visualization.","Working code, a written physics explanation, graphs of observations, and a discussion of the simulation’s limits."],
["H1","Early Human Measurement","H",1,[],30,"Calendars, lengths and weights: how people first quantified the world.","Explain two ancient measurement systems and their limits."],
["H2","The Scientific Revolution","H",3,["H1"],30,"Why 1500–1700 changed how knowledge is made.","Describe three shifts in method with examples."],
["H3","Galileo and Experimentation","H",5,["H2","P3"],30,"Inclined planes, telescopes, and mathematics applied to nature.","Reproduce or simulate a Galileo experiment and compare."],
["H4","Newton’s Synthesis","H",8,["H3","P4"],30,"Unifying earthly and heavenly motion.","Explain how one law covers both a falling apple and the Moon."],
["H5","Evolution of Scientific Ideas","H",11,["H4"],30,"How theories are revised, not simply replaced.","Trace one idea through two revisions."],
["F1","What Is Knowledge?","F",2,[],30,"Belief, truth, justification.","Argue whether a given claim counts as knowledge."],
["F2","Observation and Evidence","F",4,["F1"],30,"What counts as evidence, and how observation is theory-laden.","Critique the evidence behind a news claim."],
["F3","Scientific Reasoning","F",6,["F2","H2"],30,"Induction, falsifiability, hypotheses.","Design a falsifiable test for a hypothesis."],
["F4","Models and Reality","F",9,["F3","C6"],30,"All models are simplifications; when are they useful?","Identify the assumptions behind your own simulation."],
["F5","Limits of Scientific Knowledge","F",11,["F4"],30,"Uncertainty, underdetermination, and what science cannot settle.","Write a short essay on one limit with an example."]
].map(a=>({id:a[0],name:a[1],d:a[2],w:a[3],pre:a[4],xp:a[5],desc:a[6],mast:a[7]}));
D.forEach(n=>n.q=1);
Object.assign(DISC,{A:["Astronomy","☉"],B:["Biology","❦"],K:["Chemistry","⚗"],E:["Engineering","⚙"]});
const QL={1:["M","P","C","H","F"],2:["M","P","K","A","C","H","F"],3:["K","B","M","P","C","H","F"],4:["E","M","P","C","B","H","F"]};
const QI=[["Quarter I — Foundations of Scientific Thinking","How do we understand, describe, and predict the natural world? Capstone: The Bouncing Box."],["Quarter II — The Universe and Its Machinery","What is the universe made of, and what principles govern its behavior? Capstone: The Solar System Simulator."],["Quarter III — The Science of Life","What makes something alive, and how do living systems work? Capstone: Life in Numbers."],["Quarter IV — The Age of Invention","How can we combine knowledge to create something useful? Capstone: The Polymath Project."]];
// id,name,disc,week,prereqs,xp,desc,mastery,quarter
[
["M7","Exponentials and Logarithms","M",2,["M2"],40,"Growth, decay and log scales. Use: Khan Academy.","Fit an exponential to data and interpret its rate.",2],
["M8","Derivatives and Integrals in Practice","M",5,["M5"],50,"Change and accumulation as slope and area. Use: 3Blue1Brown, Essence of Calculus.","Differentiate and integrate simple motion functions and explain the meaning.",2],
["P8","Circular Motion and Gravitation","P",4,["P5","M4"],40,"Centripetal force and Newton’s law of gravitation. Use: PhET Gravity and Orbits.","Derive circular orbit speed and test it.",2],
["P9","Waves and Light","P",7,["P6","M4"],40,"Frequency, wavelength, reflection, refraction, the EM spectrum. Use: PhET Wave Interference.","Explain refraction and predict a bending angle.",2],
["P10","Electricity and Magnetism","P",10,["P9","M7"],50,"Charge, circuits, Ohm’s law, magnetic fields. Use: PhET Circuit Construction Kit.","Build a virtual circuit and match calculated to measured values.",2],
["K1","Atoms and Bonding","K",3,["P6"],40,"Atomic structure, periodic trends, bond types. Use: OpenStax Chemistry 2e.","Predict bond type and shape for three molecules.",2],
["K2","Reactions and Energy Changes","K",8,["K1","P6"],40,"Balanced equations, conservation of mass, exothermic and endothermic change.","Balance equations and relate energy change to bond energies.",2],
["A1","The Solar System and Kepler’s Laws","A",5,["P8","M4"],40,"Planetary motion and orbit shapes. Use: NASA solar system data.","Verify Kepler’s third law with real planetary data.",2],
["A2","Stars, Galaxies and Cosmic Scale","A",9,["A1","P9"],40,"Starlight, stellar life cycles, distance ladders, expansion.","Use brightness or spectra to estimate a property of a star.",2],
["C8","NumPy and Matplotlib","C",3,["C5"],40,"Arrays and plots for numerical work. Use: NumPy quickstart.","Plot a function and a dataset read from a file.",2],
["C9","N-Body Integration","C",7,["C8","C6","P8"],60,"Time-stepping gravitational systems and checking energy drift.","Simulate two bodies and show conserved quantities.",2],
["H6","From Ptolemy to Kepler","H",6,["H3","A1"],30,"Ancient, medieval and Copernican astronomy, and the evidence that decided between models.","Explain why heliocentrism won, citing observations.",2],
["F6","Do Models Describe Reality?","F",9,["F4","A1"],30,"Scientific realism and instrumentalism. Use: Stanford Encyclopedia of Philosophy.","Defend a position using epicycles versus Kepler as the case.",2],
["B2","THE SOLAR SYSTEM SIMULATOR (Boss Quest)","C",12,["C9","A1","M8"],250,"Model the Sun and planets, visualize orbits, state assumptions, compare with real data.","Working code, orbit plots, an assumptions list and a comparison with observations.",2],
["K3","Organic Chemistry, Acids and Bases","K",1,["K2"],40,"Carbon backbones, functional groups, pH and buffers. Use: OpenStax Organic Chemistry.","Identify functional groups and calculate a pH.",3],
["BI1","Biological Molecules and Enzymes","B",3,["K3"],40,"Proteins, lipids, carbohydrates, nucleic acids; catalysis. Use: HHMI BioInteractive.","Explain how an enzyme changes reaction rate.",3],
["BI2","Cells and Membranes","B",5,["BI1"],40,"Organelles, membranes, transport, respiration.","Trace energy from glucose to ATP in a diagram.",3],
["BI3","DNA to Protein","B",7,["BI2"],40,"Replication, transcription, translation, mutation.","Translate a sequence by hand and predict a mutation’s effect.",3],
["BI4","Natural Selection and Population Genetics","B",9,["BI3","M9"],40,"Variation, selection, allele frequencies.","Compute allele frequency change over one generation.",3],
["BI5","Homeostasis and Physiological Systems","B",11,["BI2","P12"],40,"Feedback control in circulation, nerves and hormones.","Describe a negative feedback loop and what its failure looks like.",3],
["M9","Statistics and Probability","M",2,["M7"],40,"Distributions, uncertainty, testing basics. Use: OpenStax Statistics.","Summarize a dataset and judge whether a difference is meaningful.",3],
["M10","Growth Models and Differential Equations","M",6,["M8","M9"],50,"Population change as rate equations, solved numerically.","Model logistic growth and interpret its parameters.",3],
["P12","Diffusion, Fluids and Bioelectricity","P",8,["P10","BI2"],40,"Diffusion, osmosis, pressure, membrane potential.","Estimate a diffusion time and explain a membrane potential.",3],
["C10","Data Cleaning and Visualization","C",4,["C8","M9"],40,"Working with messy tables in pandas.","Clean a public dataset and plot a clear finding.",3],
["C11","DNA Sequence Analysis","C",8,["C10","BI3"],60,"Counting, searching and comparing sequences in Python.","Write and test functions for GC content and motif search.",3],
["H7","Microscopes and Cell Theory","H",3,["H5"],30,"How instruments created the cell and shaped biology’s questions.","Explain how a new instrument changed a scientific field.",3],
["F7","Reductionism, Classification and Ethics","F",9,["F5","BI3"],30,"Nature versus nurture, what counts as a species, genome ethics.","Argue both sides of one ethical question from a real discovery.",3],
["B3","LIFE IN NUMBERS (Boss Quest)","C",12,["C11","M10","BI4"],250,"Choose population, epidemic, enzyme kinetics, inheritance or diffusion. Define the question, model, visualize, discuss limits.","Working model, plots, stated assumptions and a biological explanation. Not a clinical tool.",3],
["E1","Engineering Design Process","E",1,["P6"],40,"Requirements, prototype, test, iterate on a low-cost problem.","Write requirements and a test plan for your own idea.",4],
["E2","Circuits, Sensors and Measurement","E",4,["E1","P10"],50,"Reading sensors, noise and calibration. Use: Tinkercad Circuits.","Build and calibrate one sensor and report its error.",4],
["E3","Control Systems and Feedback","E",8,["E2","M8"],50,"Feedback loops and simple controllers.","Tune a controller and show the response.",4],
["M11","Optimization and Numerical Methods","M",5,["M8","M10"],40,"Finding best values and solving what can’t be solved by hand.","Optimize a design variable numerically and check the result.",4],
["M12","Interpreting Experimental Data","M",3,["M9"],40,"Error bars, fitting and honest conclusions.","Fit a model to your measurements with uncertainty.",4],
["C12","Object-Oriented Python","C",2,["C9"],40,"Classes and reproducible projects. Use: CS50P.","Refactor a simulation into classes with tests.",4],
["C13","Algorithms and Machine Learning Ideas","C",7,["C12","M12"],50,"Complexity, and what training a model means.","Train a simple model and explain where it fails.",4],
["P13","Energy Conversion and Signals","P",6,["P10","E1"],30,"Efficiency, power and signals as carriers of information.","Compute a real system’s efficiency and analyze a signal.",4],
["BE","Medical Instrumentation and Imaging Principles","B",6,["E2","P9","BI5"],50,"How ECG, ultrasound and X-ray work, conceptually.","Explain a device’s physics and its measurement limits.",4],
["BE2","Biosensors and Diagnostics","B",9,["BE","K3"],40,"Detecting molecules; sensitivity and specificity. Conceptual only.","Calculate sensitivity and specificity for a test and interpret them.",4],
["H9","Industrial Revolution and Computing","H",4,["H5"],30,"How machines and computers changed science and society.","Trace one invention and its social effects.",4],
["F8","Ethics of Invention","F",10,["F7","H9"],30,"Responsibility, risk and technology in society.","Write an ethical assessment of your capstone idea.",4],
["B4","THE POLYMATH PROJECT (Boss Quest)","E",12,["E3","C13","M12","F8"],250,"A self-chosen interdisciplinary creation: problem, question, background, method, results, limits, reflection.","A portfolio project covering all nine required elements.",4]
].forEach(a=>D.push({id:a[0],name:a[1],d:a[2],w:a[3],pre:a[4],xp:a[5],desc:a[6],mast:a[7],q:a[8]}));

// Learning content lives with the curriculum, while completion lives in a separate store.
const LEARNING_OVERRIDES={};
const RESOURCE_STARTERS={
M:{type:"Reference",name:"OpenStax Mathematics",url:"https://openstax.org/subjects/math",description:"Open textbooks and references for building the mathematical background behind this node."},
P:{type:"Reference",name:"OpenStax Physics",url:"https://openstax.org/subjects/science",description:"Free, structured physics explanations and worked examples to support this node."},
C:{type:"Documentation",name:"Python Documentation",url:"https://docs.python.org/3/tutorial/",description:"Primary documentation and tutorials for implementing the computational ideas in this node."},
H:{type:"Reference",name:"World History Encyclopedia",url:"https://www.worldhistory.org/",description:"Contextual historical articles to place this node’s ideas and developments in time."},
F:{type:"Reference",name:"Stanford Encyclopedia of Philosophy",url:"https://plato.stanford.edu/",description:"Peer-reviewed philosophical entries for examining the assumptions and questions raised by this node."},
K:{type:"Reference",name:"OpenStax Chemistry",url:"https://openstax.org/subjects/science",description:"Open chemistry chapters and examples relevant to the node’s scientific foundations."},
A:{type:"Reference",name:"NASA Solar System Exploration",url:"https://science.nasa.gov/solar-system/",description:"Authoritative astronomy material and datasets for connecting this node to observations."},
B:{type:"Reference",name:"OpenStax Biology",url:"https://openstax.org/subjects/science",description:"Open biology chapters and diagrams for grounding this node in biological evidence."},
E:{type:"Reference",name:"NASA STEM Resources",url:"https://www.nasa.gov/learning-resources/stem-engagement/",description:"Engineering and design learning materials for applying this node to a real problem."}
};
function defaultLearningPlan(n){const source=RESOURCE_STARTERS[n.d]||{type:"Reference",name:"Atlas notes",description:"Use the node description and mastery requirement as the starting point for this topic."};return {checklist:[
{id:n.id+"-concepts",label:"Explain the fundamental concepts of "+n.name+" in my own words",mandatory:true},
{id:n.id+"-reading",label:"Study a reliable reference for "+n.name,mandatory:true},
{id:n.id+"-practice",label:"Complete practice problems or a worked example for "+n.name,mandatory:true},
{id:n.id+"-application",label:"Apply "+n.name+" to a concrete example or activity",mandatory:true},
{id:n.id+"-assessment",label:"Complete the mastery requirement",mandatory:true},
{id:n.id+"-extension",label:"Explore one further question or connection",mandatory:false}
],resources:[source,{type:"Atlas brief",name:n.name+" learning brief",description:n.desc+" Use the mastery requirement as the finish line: "+n.mast}]}}
D.forEach(n=>{const plan=Object.assign(defaultLearningPlan(n),LEARNING_OVERRIDES[n.id]||{});n.checklist=plan.checklist;n.resources=plan.resources});

// Keep curriculum mistakes visible to the application and to future data audits.
const CURRICULUM_AUDIT=(()=>{
const ids=D.map(n=>n.id),known=new Set(ids),duplicates=ids.filter((id,i)=>ids.indexOf(id)!==i);
const missing=D.flatMap(n=>n.pre.filter(p=>!known.has(p)).map(p=>({node:n.id,prerequisite:p})));
const colour=new Map(),cycles=[];
function visit(id,path=[]){if(colour.get(id)===1){cycles.push([...path,id]);return}if(colour.get(id)===2)return;colour.set(id,1);const n=D.find(x=>x.id===id);if(n)n.pre.forEach(p=>visit(p,[...path,id]));colour.set(id,2)}
ids.forEach(id=>visit(id));
const links={};D.forEach(n=>n.pre.forEach(p=>{(links[n.id]??=[]).push(p);(links[p]??=[]).push(n.id)}));
const components=[],seen=new Set();ids.forEach(id=>{if(seen.has(id))return;const part=[],todo=[id];while(todo.length){const current=todo.pop();if(seen.has(current))continue;seen.add(current);part.push(current);(links[current]||[]).forEach(next=>{if(!seen.has(next))todo.push(next)})}components.push(part)});
return {duplicates:[...new Set(duplicates)],missing,cycles,roots:D.filter(n=>n.pre.length===0).map(n=>n.id),components,isolated:components.filter(part=>part.length===1).flat()}
})();
