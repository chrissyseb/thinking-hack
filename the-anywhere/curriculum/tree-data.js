// TH.E Anywhere skill-tree source data. Thinking Hack™ · © Christine Sebastian, all rights reserved, no copying.
// Line format: "Strand > Title {v=visual; q=type,type; pre=ID,ID; opt=AMath}"
// Titles are verb phrases so the "can do" line reads "I can <title>".
// Prerequisites: automatic chain to the previous skill in the same strand (same level, else the level below),
// plus any explicit pre= ids. Primary Maths also includes the 99 skills already live in index.html.
module.exports = {
MA: {
P1: `Whole numbers > count to 120 in ones, twos, fives and tens {v=number line}
Whole numbers > read and write numbers to 100 in words {q=text entry}
Whole numbers > use ordinal numbers (first to tenth) {v=picture; q=mcq}
Whole numbers > show tens and ones with place-value blocks {v=place-value chart}
Whole numbers > order up to four numbers within 100
Addition and subtraction > add by counting on from the larger number {v=number line}
Addition and subtraction > subtract by counting back {v=number line}
Addition and subtraction > find the missing part in a number bond {v=part-whole model}
Addition and subtraction > solve one-step word problems within 100 {v=bar model}
Multiplication and division > add equal groups (repeated addition) {v=picture}
Length > compare lengths: longer, shorter, longest {v=picture; q=mcq}
Money > recognise Singapore coins and notes {v=picture; q=mcq}
Money > count notes up to $100 {v=picture}
Time > use a calendar: days and months {v=calendar; q=mcq}
Shapes > describe and continue shape patterns {v=picture; q=mcq}
Shapes > identify cones, cubes, cuboids and cylinders {v=picture; q=mcq}`,
P2: `Whole numbers > count in 2s, 5s, 10s and 100s within 1000 {v=number line}
Whole numbers > compare and order numbers within 1000
Whole numbers > identify odd and even numbers {q=mcq}
Addition and subtraction > add and subtract mentally (within 100)
Addition and subtraction > solve comparison word problems {v=bar model}
Multiplication and division > multiply and divide using the commutative property {v=array}
Multiplication and division > solve multiplication word problems {v=bar model}
Fractions > compare unit fractions {v=fraction bar; q=mcq}
Length > measure length in m and choose the right unit {q=mcq}
Mass > read a weighing scale in kg and g {v=scale dial}
Volume > compare volumes of liquid in containers {v=picture; q=mcq}
Time > find duration in hours {v=clock}
Shapes > identify semicircles and quarter circles {v=diagram; q=mcq}
Shapes > make figures from basic shapes {v=diagram; q=mcq}`,
P3: `Whole numbers > compare and order numbers within 10 000
Whole numbers > find the missing number in a pattern within 10 000
Addition and subtraction > estimate sums and differences by rounding
Multiplication and division > recall times tables 6, 7, 8 and 9
Multiplication and division > multiply and divide by 10 mentally
Multiplication and division > solve two-step word problems with all four operations {v=bar model}
Fractions > find equivalent fractions {v=fraction bar}
Fractions > write fractions in simplest form
Money > add and subtract money in decimal notation
Length > convert between m and cm
Mass > solve word problems on mass {v=bar model}
Volume > convert litres and millilitres
Time > use the 24-hour clock {v=clock}
Time > find start and end time
Angles > identify angles in 2D figures {v=diagram; q=mcq}
Lines > identify perpendicular and parallel lines {v=diagram; q=mcq}
Graphs > draw and complete bar graphs {v=bar graph}`,
P4: `Whole numbers > read and write numbers to 100 000
Whole numbers > identify prime and composite numbers within 100 {q=mcq}
Multiplication and division > estimate products and quotients
Multiplication and division > solve multi-step whole number word problems {v=bar model}
Fractions > find a fraction of a set {v=picture}
Fractions > convert improper fractions to mixed numbers
Fractions > add and subtract mixed numbers
Decimals > convert decimals to fractions
Decimals > divide a decimal by a 1-digit number
Decimals > compare and order decimals {v=number line}
Time > use a timetable and the 24-hour clock {v=table}
Angles > measure angles with a protractor {v=protractor}
Angles > draw angles to the nearest degree {v=protractor}
Angles > use 8-point compass directions and turns {v=compass}
Shapes > recognise properties of squares and rectangles {v=diagram; q=mcq}
Symmetry > identify lines of symmetry {v=grid; q=mcq}
Symmetry > complete a symmetric figure {v=grid}
Graphs > complete tables from given data {v=table}`,
P5: `Whole numbers > multiply and divide by 10, 100, 1000 and their multiples
Whole numbers > estimate with whole numbers to the nearest 1000
Fractions > multiply a fraction by a whole number {v=fraction bar}
Fractions > multiply proper and improper fractions {v=area model}
Fractions > solve fraction word problems (before–after) {v=bar model}
Fractions > convert fractions to decimals
Decimals > multiply and divide decimals by 10, 100 and 1000
Decimals > convert measurements involving decimals
Percentage > express a part of a whole as a percentage {v=hundred grid}
Percentage > find discount, GST and annual interest
Rate > find rate and solve rate problems {v=table}
Area > find the area of a triangle {v=diagram}
Area > find the area of composite figures with triangles {v=diagram}
Volume > find volume of a cube and cuboid {v=3D diagram}
Volume > find the volume of water in a tank {v=3D diagram}
Angles > find angles at a point and vertically opposite angles {v=diagram}
Shapes > find unknown angles in parallelograms, rhombuses and trapeziums {v=diagram}
Ratio > find equivalent ratios
Ratio > solve ratio word problems with two quantities {v=bar model}
Average > find the total from the average`,
P6: `Algebra > use letters to represent unknown numbers
Algebra > evaluate algebraic expressions by substitution
Algebra > solve simple linear equations {q=numeric entry}
Fractions > divide a whole number or proper fraction by a proper fraction {v=fraction bar}
Percentage > find the whole given a part and percentage
Percentage > find percentage increase and decrease
Ratio > solve ratio problems with changing quantities {v=bar model}
Ratio > relate fraction and ratio {v=bar model}
Speed > find distance, time and speed
Speed > convert km/h and m/s
Circles > find the circumference of a circle {v=diagram}
Circles > find area and perimeter of semicircles and quarter circles {v=diagram}
Volume > find the base area or height of a solid {v=3D diagram}
Nets and solids > identify nets of cubes, cuboids, prisms and pyramids {v=net; q=mcq}
Graphs > read and interpret pie charts {v=pie chart}
Angles > find unknown angles in composite figures {v=diagram}
Problem solving > solve non-routine problems with heuristics {v=bar model}`,
S1: `Numbers and operations > find prime factorisation of a number {v=factor tree}
Numbers and operations > find HCF and LCM by prime factorisation
Numbers and operations > find squares, cubes, square roots and cube roots
Numbers and operations > use negative numbers on a number line {v=number line}
Numbers and operations > add and subtract integers
Numbers and operations > multiply and divide integers
Numbers and operations > follow order of operations with integers
Numbers and operations > identify rational and irrational numbers {q=mcq}
Numbers and operations > order real numbers on a number line {v=number line}
Numbers and operations > round to decimal places
Numbers and operations > round to significant figures
Numbers and operations > estimate calculations
Ratio and proportion > compare ratios involving fractions and decimals
Ratio and proportion > solve direct proportion problems
Percentage > express one quantity as a percentage of another
Percentage > find reverse percentage
Rate and speed > find average speed
Rate and speed > convert units of rate
Algebra > use letters to represent numbers
Algebra > evaluate algebraic expressions
Algebra > simplify expressions by collecting like terms
Algebra > expand a(b + c)
Algebra > factorise by taking out common factors
Algebra > solve linear equations with brackets
Algebra > solve linear equations with fractional coefficients
Algebra > form and solve linear equations from word problems
Algebra > solve simple linear inequalities {v=number line}
Algebra > continue number patterns and find the nth term
Functions and graphs > plot points on Cartesian coordinates {v=graph}
Functions and graphs > find the gradient of a straight line {v=graph}
Functions and graphs > identify y = mx + c and read gradient and intercept {v=graph}
Functions and graphs > draw graphs of linear functions {v=graph}
Angles and polygons > find angles on parallel lines {v=diagram}
Angles and polygons > find angles in triangles and quadrilaterals {v=diagram}
Angles and polygons > find interior and exterior angles of polygons {v=diagram}
Geometrical construction > construct triangles and bisectors {v=construction}
Mensuration > find perimeter and area of parallelograms and trapeziums {v=diagram}
Mensuration > find volume and surface area of prisms and cylinders {v=3D diagram}
Statistics > read and draw dot diagrams, stem-and-leaf diagrams {v=chart}
Statistics > interpret pictograms, bar graphs, pie charts and line graphs {v=chart}`,
S2: `Numbers and operations > convert between standard form and ordinary numbers
Ratio and proportion > solve inverse proportion problems
Ratio and proportion > use map scales {v=map}
Algebra > expand two binomials (x + a)(x + b)
Algebra > expand special products (a ± b)² and (a + b)(a − b)
Algebra > factorise quadratic expressions
Algebra > factorise using algebraic identities
Algebra > multiply and divide algebraic fractions
Algebra > add and subtract algebraic fractions
Algebra > change the subject of a formula
Algebra > solve simultaneous linear equations by elimination
Algebra > solve simultaneous linear equations by substitution
Algebra > solve simultaneous equations graphically {v=graph}
Algebra > solve quadratic equations by factorisation
Algebra > solve word problems with simultaneous equations
Functions and graphs > draw graphs of quadratic functions {v=graph}
Functions and graphs > read the line of symmetry and turning point of a parabola {v=graph}
Congruence and similarity > identify congruent and similar figures {v=diagram; q=mcq}
Congruence and similarity > find lengths in similar figures {v=diagram}
Congruence and similarity > use scale drawings {v=diagram}
Pythagoras' theorem > find a side using Pythagoras' theorem {v=right triangle}
Pythagoras' theorem > test for a right-angled triangle
Pythagoras' theorem > solve problems with Pythagoras' theorem {v=diagram}
Trigonometry > identify opposite, adjacent and hypotenuse {v=right triangle; q=mcq}
Trigonometry > find sides with sin, cos and tan {v=right triangle}
Trigonometry > find angles with inverse trig ratios {v=right triangle}
Mensuration > find volume and surface area of pyramids, cones and spheres {v=3D diagram}
Statistics > find mean, median and mode
Statistics > find mean, median and mode from frequency tables {v=table}
Statistics > read histograms {v=histogram}
Probability > find the probability of a single event
Probability > list outcomes of an experiment`,
S3: `Numbers and operations > apply the laws of indices
Numbers and operations > evaluate zero, negative and fractional indices
Numbers and operations > find compound interest
Numbers and operations > solve hire purchase, tax and money exchange problems
Algebra > solve quadratic equations by completing the square
Algebra > solve quadratic equations by the formula
Algebra > solve quadratic equations graphically {v=graph}
Algebra > solve equations with algebraic fractions
Algebra > solve linear inequalities and represent them {v=number line}
Functions and graphs > sketch graphs of y = axⁿ (n = −2, −1, 0, 1, 2, 3) {v=graph; q=mcq}
Functions and graphs > sketch exponential graphs y = kaˣ {v=graph}
Functions and graphs > find gradients of curves by tangents {v=graph}
Coordinate geometry > find the length of a line segment {v=graph}
Coordinate geometry > find the midpoint of a line segment {v=graph}
Coordinate geometry > find the equation of a line through two points {v=graph}
Coordinate geometry > find gradients of parallel lines {v=graph}
Trigonometry > solve problems on angles of elevation and depression {v=diagram}
Trigonometry > use bearings {v=compass}
Trigonometry > use sine and cosine of obtuse angles
Trigonometry > apply the sine rule {v=triangle}
Trigonometry > apply the cosine rule {v=triangle}
Trigonometry > find area of a triangle with ½ab sin C {v=triangle}
Congruence and similarity > find areas and volumes of similar figures
Congruence and similarity > prove triangles congruent or similar {v=diagram; q=proof}
Mensuration > convert degrees and radians
Mensuration > find arc length and sector area {v=diagram}
Mensuration > find area of a segment {v=diagram}
Properties of circles > use symmetry properties of circles {v=circle diagram}
Properties of circles > use angle properties of circles {v=circle diagram}
Statistics > read cumulative frequency curves, quartiles and percentiles {v=graph}
Statistics > interpret box-and-whisker plots {v=box plot}
Statistics > find standard deviation
Probability > find probability of combined events with tree diagrams {v=tree diagram}
Probability > use possibility diagrams {v=table}
Sets > use set notation and Venn diagrams {v=Venn diagram}`,
S4: `Numbers and operations > solve real-world money problems (utilities, profit, loss)
Algebra > solve problems with quadratic equations in context
Algebra > find and use formulae for sequences
Functions and graphs > interpret travel and speed-time graphs {v=graph}
Functions and graphs > find distance as area under a speed-time graph {v=graph}
Matrices > add, subtract and multiply matrices {v=matrix}
Matrices > represent and interpret data in matrices {v=matrix}
Vectors > add and subtract vectors {v=vector diagram}
Vectors > find the magnitude of a vector
Vectors > express vectors in terms of given vectors {v=vector diagram}
Vectors > use vectors to prove collinearity and parallel lines {v=vector diagram; q=proof}
Transformations > describe reflections, rotations and translations {v=grid; q=mcq}
Transformations > describe and apply enlargements {v=grid}
Mensuration > solve composite solid problems {v=3D diagram}
Properties of circles > solve multi-step circle geometry problems {v=circle diagram}
Trigonometry > solve 3D trigonometry problems {v=3D diagram}
Statistics > compare two distributions using statistics {v=box plot}
Probability > solve probability without replacement {v=tree diagram}
Problem solving > solve SEC real-world task problems {v=table}
Problem solving > interpret graphs of real-world situations {v=graph}
Problem solving > review mixed G3 paper 1 skills
Problem solving > review mixed G3 paper 2 skills`,
S3A: `A-Math Algebra > solve simultaneous equations: one linear, one non-linear
A-Math Algebra > use the discriminant for nature of roots
A-Math Algebra > find conditions for a quadratic to be always positive or negative
A-Math Algebra > solve quadratic inequalities {v=graph}
A-Math Algebra > use sum and product of roots
A-Math Algebra > use laws of surds and rationalise denominators
A-Math Algebra > solve equations with surds
A-Math Algebra > divide polynomials and use the remainder theorem
A-Math Algebra > use the factor theorem and solve cubic equations
A-Math Algebra > express rational functions in partial fractions
A-Math Algebra > expand with the binomial theorem
A-Math Algebra > find a specific term in a binomial expansion
A-Math Algebra > solve exponential equations
A-Math Algebra > use laws of logarithms
A-Math Algebra > solve logarithmic equations
A-Math Graphs > sketch exponential and logarithmic graphs {v=graph}
A-Math Graphs > sketch the modulus of a linear function {v=graph}
A-Math Graphs > convert non-linear relationships to linear form {v=graph}
A-Math Geometry > find the equation of a circle {v=graph}
A-Math Geometry > find areas of rectilinear figures with coordinates {v=graph}
A-Math Geometry > prove geometric properties with coordinates {v=graph; q=proof}
A-Math Trigonometry > use the six trig ratios and special angles
A-Math Trigonometry > sketch trig graphs: amplitude, period, shifts {v=graph}
A-Math Trigonometry > prove trig identities {q=proof}
A-Math Trigonometry > solve trig equations in a given range
A-Math Trigonometry > use double angle and addition formulae
A-Math Trigonometry > express a cos θ + b sin θ as R cos(θ ± α)`,
S4A: `A-Math Calculus > differentiate powers of x
A-Math Calculus > use chain, product and quotient rules
A-Math Calculus > find gradients, tangents and normals {v=graph}
A-Math Calculus > find rates of change and connected rates
A-Math Calculus > find stationary points and their nature {v=graph}
A-Math Calculus > solve maximum and minimum problems
A-Math Calculus > differentiate trig, exponential and log functions
A-Math Calculus > find indefinite integrals of powers of x
A-Math Calculus > integrate trig and exponential functions
A-Math Calculus > evaluate definite integrals
A-Math Calculus > find area under a curve and between curves {v=graph}
A-Math Calculus > solve kinematics problems with calculus {v=graph}
A-Math Calculus > use integration as reverse differentiation
A-Math Review > solve mixed A-Math paper 1 problems
A-Math Review > solve mixed A-Math paper 2 problems`
},

SC: {
P1: ``, P2: ``,
P3: `Diversity > tell living from non-living things {v=picture}
Diversity > list characteristics of living things {v=picture}
Diversity > classify plants: flowering and non-flowering {v=picture}
Diversity > classify animals: mammals, birds, fish, insects, amphibians, reptiles {v=picture}
Diversity > identify fungi and bacteria {v=picture}
Diversity > use a classification key {v=flowchart}
Diversity > classify materials by properties {v=table}
Diversity > match materials to their uses {v=picture}
Diversity > interpret results of tests on materials (strength, flexibility, waterproof) {v=table}
Cycles > describe the life cycle of a butterfly {v=cycle diagram}
Cycles > describe life cycles of the mosquito, frog, cockroach and chicken {v=cycle diagram}
Cycles > compare 3-stage and 4-stage life cycles {v=cycle diagram}
Cycles > describe the life cycle of a flowering plant {v=cycle diagram}
Systems > name parts of a plant and their functions {v=plant diagram}
Systems > describe the digestive system {v=body diagram}
Systems > name organ systems and their functions {v=body diagram}
Interactions > describe how magnets attract and repel {v=magnet diagram}
Interactions > identify magnetic and non-magnetic materials {v=picture}
Interactions > make magnets by the stroke and electrical methods {v=diagram}
Interactions > describe uses of magnets {v=picture}
Process skills > identify the variable changed in a fair test {v=table}
Process skills > read results from a table or bar graph {v=bar graph}`,
P4: `Cycles > describe the three states of matter {v=particle diagram}
Cycles > measure mass and volume of solids, liquids and gases {v=apparatus}
Cycles > show that air has mass and occupies space {v=apparatus}
Energy > tell heat from temperature
Energy > read a thermometer and a temperature graph {v=thermometer}
Energy > describe heat gain and heat loss {v=diagram}
Energy > identify good and poor conductors of heat {v=table}
Energy > explain effects of heat: expansion and contraction {v=diagram}
Energy > describe how light travels and reflection {v=ray diagram}
Energy > explain how shadows form {v=ray diagram}
Energy > predict shadow size and shape {v=ray diagram}
Energy > identify light sources and how we see objects {v=ray diagram}
Systems > identify plant transport tubes (xylem and phloem) {v=plant diagram}
Systems > describe the human digestive organs in order {v=body diagram}
Process skills > identify constant variables in an experiment {v=apparatus}
Process skills > draw conclusions from line graphs {v=line graph}`,
P5: `Cycles > describe melting, freezing, boiling, evaporation and condensation {v=graph}
Cycles > identify factors affecting evaporation {v=apparatus}
Cycles > describe the water cycle {v=cycle diagram}
Cycles > explain the importance of water and water conservation
Cycles > describe pollination and fertilisation {v=flower diagram}
Cycles > describe seed dispersal by wind, water, animals and splitting {v=picture}
Cycles > describe germination and its conditions {v=apparatus}
Cycles > describe reproduction in humans {v=diagram}
Cycles > describe reproduction by spores {v=picture}
Systems > name parts of plant and animal cells {v=cell diagram}
Systems > describe functions of cell parts {v=cell diagram}
Systems > describe the human respiratory system {v=body diagram}
Systems > describe gaseous exchange in plants, fish and humans {v=diagram}
Systems > describe the human circulatory system {v=body diagram}
Systems > describe the plant transport system {v=plant diagram}
Systems > describe an electric circuit and its parts {v=circuit diagram}
Systems > identify electrical conductors and insulators {v=circuit diagram}
Systems > predict which bulbs light up in a circuit {v=circuit diagram}
Systems > compare series and parallel circuits {v=circuit diagram}
Energy > state forms of energy {v=picture}`,
P6: `Energy > describe energy conversions in devices {v=picture}
Energy > describe photosynthesis {v=leaf diagram}
Energy > test factors affecting photosynthesis {v=apparatus}
Energy > state sources of energy and renewable energy
Interactions > identify types of forces: push, pull, gravity, friction, magnetic, elastic {v=diagram}
Interactions > describe the effects of a force {v=diagram}
Interactions > describe friction and how to change it {v=diagram}
Interactions > interpret spring extension results {v=graph}
Interactions > describe weight as the force of gravity
Interactions > describe food chains and food webs {v=food web}
Interactions > predict population changes in a food web {v=food web}
Interactions > describe producers, consumers and decomposers {v=food web}
Interactions > describe community, population, habitat {v=picture}
Interactions > describe adaptations: structural and behavioural {v=picture}
Interactions > describe man's impact on the environment {v=picture}
Process skills > plan a fair test and identify the aim {v=apparatus}
Process skills > answer open-ended PSLE questions with key words {q=open response}`,
S1: `Scientific endeavour > follow laboratory safety and identify apparatus {v=apparatus}
Scientific endeavour > measure length, volume, mass and time with correct instruments {v=apparatus}
Scientific endeavour > read measurements to correct precision {v=apparatus}
Scientific endeavour > plan investigations with variables {v=table}
Diversity > classify matter: elements, compounds and mixtures {v=particle diagram}
Diversity > describe properties of metals and non-metals {v=table}
Diversity > separate mixtures: filtration, evaporation, distillation, chromatography {v=apparatus}
Diversity > interpret a chromatogram {v=chromatogram}
Diversity > use a dichotomous key {v=flowchart}
Diversity > distinguish solutes, solvents and solubility {v=apparatus}
Models > describe the particulate nature of matter {v=particle diagram}
Models > explain diffusion and expansion with the particle model {v=particle diagram}
Models > describe atoms, protons, neutrons and electrons {v=atom diagram}
Models > read atomic and mass numbers
Models > describe molecules and chemical formulae {v=particle diagram}
Models > describe cells: specialised cells, tissues, organs {v=cell diagram}
Models > describe the ray model of light: reflection {v=ray diagram}
Models > describe refraction and dispersion {v=ray diagram}
Systems > describe the human digestive system and enzymes {v=body diagram}
Systems > describe transport in plants: osmosis, diffusion {v=diagram}
Systems > describe the human transport system {v=body diagram}
Systems > describe sexual reproduction in humans {v=diagram}
Systems > describe sexual reproduction in flowering plants {v=flower diagram}
Interactions > describe forces and their effects {v=force diagram}
Interactions > find mass and weight with g = 10 N/kg
Interactions > use moments and the principle of moments {v=lever diagram}
Interactions > describe pressure`,
S2: `Energy > describe work done and energy {v=diagram}
Energy > describe energy stores and transfers {v=Sankey diagram}
Energy > calculate kinetic and gravitational potential energy
Energy > describe efficiency and power
Energy > describe transfer of heat: conduction, convection, radiation {v=diagram}
Energy > describe effects of heat: expansion, state changes {v=graph}
Energy > describe sound waves and echoes {v=wave diagram}
Energy > use frequency, amplitude, pitch and loudness {v=wave diagram}
Interactions > describe electric circuits: current, p.d., resistance {v=circuit diagram}
Interactions > use Ohm's law V = IR {v=circuit diagram}
Interactions > find current and p.d. in series and parallel circuits {v=circuit diagram}
Interactions > describe electrical safety and cost of electricity
Interactions > describe chemical changes vs physical changes {v=apparatus}
Interactions > describe acids, alkalis and pH {v=pH scale}
Interactions > describe neutralisation and indicators {v=apparatus}
Interactions > describe oxidation, combustion and thermal decomposition {v=apparatus}
Interactions > describe ecosystems and energy flow {v=food web}
Interactions > describe the carbon cycle {v=cycle diagram}
Interactions > describe the impact of humans on ecosystems
Systems > describe the human respiratory system and gaseous exchange {v=body diagram}
Systems > describe aerobic and anaerobic respiration
Systems > describe photosynthesis and leaf structure {v=leaf diagram}
Models > describe genes, chromosomes and inheritance {v=diagram}
Models > describe the Earth's structure and atmosphere {v=diagram}`,
S3: `Physics: Measurement > use physical quantities, SI units and prefixes
Physics: Measurement > distinguish scalars and vectors
Physics: Kinematics > find speed, velocity and acceleration
Physics: Kinematics > interpret distance-time graphs {v=graph}
Physics: Kinematics > interpret speed-time graphs {v=graph}
Physics: Dynamics > apply Newton's laws of motion {v=force diagram}
Physics: Dynamics > find resultant force and use F = ma {v=force diagram}
Physics: Dynamics > describe friction and air resistance {v=force diagram}
Physics: Turning effect > find moments and centre of gravity {v=lever diagram}
Physics: Pressure > use p = F/A and liquid pressure p = hρg {v=diagram}
Physics: Energy > use work, energy and power equations
Physics: Energy > use conservation of energy {v=Sankey diagram}
Physics: Thermal > describe kinetic particle model of matter {v=particle diagram}
Physics: Thermal > use specific heat capacity and latent heat {v=graph}
Chemistry: Experimental > choose methods of purification and test purity {v=apparatus}
Chemistry: Particles > describe atomic structure and isotopes {v=atom diagram}
Chemistry: Particles > draw electronic configurations {v=atom diagram}
Chemistry: Bonding > describe ionic bonding {v=dot-and-cross diagram}
Chemistry: Bonding > describe covalent bonding {v=dot-and-cross diagram}
Chemistry: Bonding > describe metallic bonding and structures {v=diagram}
Chemistry: Formulae > write chemical formulae and balanced equations
Chemistry: Formulae > write ionic equations
Chemistry: Mole concept > calculate relative masses and moles
Chemistry: Mole concept > calculate reacting masses and gas volumes
Chemistry: Mole concept > calculate concentration and percentage yield
Chemistry: Acids and bases > describe acids, bases and their reactions {v=pH scale}
Chemistry: Acids and bases > prepare salts {v=apparatus}
Chemistry: Acids and bases > identify ions with qualitative analysis {v=table}
Biology: Cells > describe cell structure and organelles {v=cell diagram}
Biology: Cells > describe diffusion, osmosis and active transport {v=diagram}
Biology: Molecules > describe carbohydrates, fats, proteins and food tests {v=table}
Biology: Molecules > describe enzymes and factors affecting them {v=graph}
Biology: Nutrition > describe digestion and absorption in humans {v=body diagram}
Biology: Plants > describe photosynthesis and leaf structure {v=leaf diagram}
Biology: Plants > describe transport in flowering plants and transpiration {v=diagram}
Biology: Transport > describe the heart, blood vessels and blood {v=heart diagram}
Biology: Respiration > describe aerobic and anaerobic respiration and gas exchange {v=diagram}`,
S4: `Physics: Waves > describe general wave properties {v=wave diagram}
Physics: Waves > describe the electromagnetic spectrum
Physics: Light > use reflection and refraction, n = sin i / sin r {v=ray diagram}
Physics: Light > describe total internal reflection {v=ray diagram}
Physics: Light > draw ray diagrams for thin lenses {v=ray diagram}
Physics: Sound > describe sound and ultrasound {v=wave diagram}
Physics: Electricity > describe static electricity and electric fields {v=diagram}
Physics: Electricity > use current, e.m.f., p.d. and resistance {v=circuit diagram}
Physics: Electricity > analyse D.C. circuits and potential dividers {v=circuit diagram}
Physics: Electricity > use practical electricity, power and cost
Physics: Magnetism > describe magnetism and magnetic fields {v=field diagram}
Physics: Electromagnetism > describe the motor effect and electromagnets {v=field diagram}
Physics: Electromagnetism > describe electromagnetic induction and transformers {v=diagram}
Physics: Radioactivity > describe radioactivity and half-life {v=graph}
Chemistry: Periodic Table > describe trends in Groups 1, 17 and 18 {v=periodic table}
Chemistry: Metals > use the reactivity series {v=table}
Chemistry: Metals > describe extraction of iron and rusting {v=diagram}
Chemistry: Energetics > describe exothermic and endothermic reactions {v=energy profile}
Chemistry: Rates > describe factors affecting rate of reaction {v=graph}
Chemistry: Redox > identify oxidation and reduction
Chemistry: Electrolysis > predict products of electrolysis {v=apparatus}
Chemistry: Organic > describe alkanes and alkenes {v=structural formula}
Chemistry: Organic > describe alcohols, carboxylic acids and polymers {v=structural formula}
Chemistry: Atmosphere > describe air, pollutants and the greenhouse effect
Biology: Coordination > describe the nervous system and reflex arc {v=diagram}
Biology: Coordination > describe the eye {v=eye diagram}
Biology: Coordination > describe hormones and homeostasis {v=diagram}
Biology: Excretion > describe the kidney and nephron {v=kidney diagram}
Biology: Infectious diseases > describe pathogens and immune defence
Biology: Reproduction > describe asexual and sexual reproduction in plants and humans {v=diagram}
Biology: Inheritance > describe DNA, genes and protein synthesis {v=diagram}
Biology: Inheritance > solve monohybrid crosses with Punnett squares {v=Punnett square}
Biology: Inheritance > describe variation and natural selection
Biology: Ecology > describe food chains, energy flow and nutrient cycles {v=food web}
Biology: Ecology > describe human impact and conservation`
},

EN: {
P1: `Grammar > use capital letters for names and sentence beginnings
Grammar > end sentences with full stops and question marks
Grammar > use a and an
Grammar > make regular plurals with -s and -es
Grammar > use is and are
Grammar > use he, she, it and they
Grammar > use simple present tense with I and we
Grammar > use in, on and under {v=picture}
Grammar > join ideas with and
Vocabulary > name colours, shapes and numbers {v=picture}
Vocabulary > name family members and body parts {v=picture}
Vocabulary > match opposites (big/small)
Vocabulary > sort words into groups (animals, food, places)
Vocabulary > use action words {v=picture}
Vocabulary > recognise sight words
Phonics > match letters to sounds {q=audio mcq}
Phonics > blend CVC words {q=audio mcq}
Phonics > identify rhyming words
Comprehension > answer who, what and where questions {v=passage}
Comprehension > sequence pictures in a story {v=picture}
Writing > write a sentence about a picture {v=picture; q=open response}`,
P2: `Grammar > use regular plurals: -ies and -ves
Grammar > use irregular plurals (child/children)
Grammar > use was and were
Grammar > use simple past tense of regular verbs
Grammar > use has and have
Grammar > use this, that, these and those
Grammar > use my, your, his, her, our, their
Grammar > use present continuous tense
Grammar > join ideas with but and because
Grammar > use question words (who, what, when, where, why, how)
Grammar > use prepositions of place (behind, beside, between) {v=picture}
Vocabulary > use simple antonyms
Vocabulary > use simple synonyms
Vocabulary > use collective nouns (a flock of birds)
Vocabulary > form compound words
Vocabulary > use adjectives to describe nouns {v=picture}
Phonics > read words with digraphs (sh, ch, th) {q=audio mcq}
Spelling > spell common high-frequency words
Comprehension > find details in a passage {v=passage}
Comprehension > sequence events in a story {v=passage}
Writing > write a picture composition with sequence words {v=picture; q=open response}`,
P3: `Grammar > use simple past tense of irregular verbs
Grammar > use past continuous tense
Grammar > use subject-verb agreement with singular and plural subjects
Grammar > use subject and object pronouns
Grammar > use possessive pronouns (mine, yours)
Grammar > use comparative and superlative adjectives
Grammar > use adverbs of manner (-ly)
Grammar > use prepositions of time: in, on, at
Grammar > use much, many, a few, a little
Grammar > use conjunctions so, or, when
Grammar > use apostrophes for possession
Grammar > use contractions
Vocabulary > use antonyms with prefixes un- and dis-
Vocabulary > use homophones correctly
Vocabulary > use words in context
Vocabulary > use words for feelings
Spelling > spell words with suffixes -ful and -less
Editing > correct spelling errors in a passage {v=passage}
Comprehension > answer literal questions {v=passage}
Comprehension > use context to find word meaning {v=passage}
Cloze > complete a grammar cloze {v=passage}
Writing > write a short story with a beginning, middle and end {q=open response}`,
P4: `Grammar > use present perfect tense
Grammar > use subject-verb agreement with each, every, everyone
Grammar > use question tags
Grammar > use relative pronouns who, which, whose
Grammar > use either…or and neither…nor
Grammar > use quantifiers with countable and uncountable nouns
Grammar > use irregular comparatives (good/better/best)
Grammar > use gerunds and infinitives after verbs
Grammar > use direct speech punctuation
Grammar > use since and for
Vocabulary > use prefixes im-, in-, il-, ir-, mis-, re-
Vocabulary > use suffixes to form nouns (-ness, -ment, -tion)
Vocabulary > use phrasal verbs (look after, give up)
Vocabulary > use similes
Vocabulary > choose vocabulary MCQ answers in context
Editing > correct grammar errors in a passage {v=passage}
Comprehension > make inferences {v=passage}
Comprehension > identify true/false statements with evidence {v=passage}
Cloze > complete a vocabulary cloze {v=passage}
Synthesis > combine sentences with who, which and whose
Synthesis > combine sentences with although and because
Writing > use show-not-tell in descriptions {q=open response}`,
P5: `Grammar > use past perfect tense
Grammar > use subject-verb agreement with tricky subjects (along with, as well as)
Grammar > use conditional sentences (type 1)
Grammar > use modal verbs
Grammar > use active and passive voice
Grammar > use reported speech: statements
Grammar > use reported speech: questions
Grammar > use the correct preposition after adjectives and verbs
Vocabulary > use idioms
Vocabulary > use words with multiple meanings
Vocabulary > use advanced synonyms and antonyms
Spelling > spell commonly misspelt words
Editing > correct spelling and grammar in a passage {v=passage}
Comprehension > answer inference and why questions {v=passage}
Comprehension > sequence events and identify cause and effect {v=passage}
Comprehension > use the BUG method for open-ended questions {v=passage; q=open response}
Visual text > interpret a poster or advertisement {v=poster}
Cloze > complete a comprehension cloze {v=passage}
Synthesis > transform with unless, if
Synthesis > transform with despite, in spite of
Synthesis > transform to reported speech
Synthesis > transform active to passive
Writing > plan a situational writing task (PAC) {q=open response}
Writing > write a continuous writing story with a climax {q=open response}`,
P6: `Grammar > use conditional sentences (types 2 and 3)
Grammar > use wish and if only
Grammar > use inversion with not only, no sooner, hardly
Grammar > use participle phrases
Grammar > use subject-verb agreement with collective nouns and indefinite pronouns
Vocabulary > use PSLE-level vocabulary in context
Vocabulary > use idioms and proverbs
Vocabulary > use word forms (noun/verb/adjective/adverb)
Editing > edit a PSLE-style passage {v=passage}
Comprehension > answer PSLE open-ended inference questions {v=passage; q=open response}
Comprehension > explain the writer's purpose and tone {v=passage}
Comprehension > answer vocabulary-in-context questions {v=passage}
Visual text > answer PSLE visual text MCQs {v=poster}
Cloze > complete a PSLE grammar cloze {v=passage}
Cloze > complete a PSLE comprehension cloze {v=passage}
Synthesis > transform with no sooner…than, hardly…when
Synthesis > transform with not only…but also
Synthesis > transform with neither…nor, either…or
Synthesis > transform with too…to, so…that, enough
Synthesis > transform with on, upon + -ing
Synthesis > transform with regardless of, in order to
Writing > write situational writing with correct purpose, audience, context {q=open response}
Writing > write continuous writing with a strong plot {q=open response}
Oral > describe a stimulus picture and share a personal response {v=picture; q=open response}`,
S1: `Grammar > use all tenses accurately in context
Grammar > use complex sentences with subordinate clauses
Grammar > use punctuation: commas, semicolons, colons
Grammar > use modals for degrees of certainty
Grammar > avoid run-on sentences and fragments
Vocabulary > use word roots, prefixes and suffixes
Vocabulary > use connotation and denotation
Vocabulary > use formal and informal register
Vocabulary > use discourse markers and connectors
Editing > edit for grammar, punctuation and spelling {v=passage}
Comprehension > identify main ideas and supporting details {v=passage}
Comprehension > make inferences from narrative texts {v=passage}
Comprehension > explain the effect of language use {v=passage}
Comprehension > answer visual text questions {v=poster}
Comprehension > summarise a passage in own words {v=passage; q=open response}
Writing > write a narrative with a clear structure {q=open response}
Writing > write a descriptive essay with sensory detail {q=open response}
Writing > write an informal email {q=open response}
Oral > read aloud with expression {q=audio}
Listening > take notes while listening {q=audio}`,
S2: `Grammar > use reported speech accurately
Grammar > use the passive voice for formality
Grammar > use relative clauses (defining and non-defining)
Grammar > use conditionals in argument
Vocabulary > use vocabulary in context (SEC style)
Vocabulary > use emotive and persuasive language
Editing > edit a passage for SEC-type errors {v=passage}
Comprehension > identify writer's purpose, audience and tone {v=passage}
Comprehension > compare texts {v=passage}
Comprehension > interpret figurative language {v=passage}
Comprehension > answer flowchart questions on narrative {v=flowchart}
Comprehension > summarise key points {v=passage; q=open response}
Writing > write an expository essay {q=open response}
Writing > write a formal letter {q=open response}
Writing > write a report {q=open response}
Writing > write a speech {q=open response}
Oral > discuss a topic with reasons and examples {q=audio}
Listening > answer listening comprehension questions {q=audio}`,
S3: `Grammar > use advanced sentence structures for variety
Grammar > use cohesive devices across paragraphs
Vocabulary > use precise vocabulary in argumentative writing
Vocabulary > answer vocabulary questions on literary passages {v=passage}
Editing > edit for SEC error types (tense, SVA, prepositions, word form) {v=passage}
Comprehension > answer Paper 2 Section A visual text questions {v=poster}
Comprehension > answer Paper 2 Section B narrative comprehension {v=passage}
Comprehension > answer Paper 2 Section C non-narrative comprehension {v=passage}
Comprehension > explain writer's craft and effect {v=passage}
Comprehension > use the BUG method for inferential questions {v=passage; q=open response}
Summary > identify summary points from a passage {v=passage}
Summary > paraphrase points concisely {q=open response}
Summary > write a 80-word summary {q=open response}
Writing > write situational writing (email, letter, report, speech, article) {q=open response}
Writing > analyse PACT for a situational writing task
Writing > write an argumentative essay {q=open response}
Writing > write a personal recount {q=open response}
Oral > plan and deliver a spoken interaction {q=audio}
Listening > answer note-taking listening tasks {q=audio}`,
S4: `Grammar > review all SEC grammar areas
Vocabulary > review SEC vocabulary in context {v=passage}
Editing > complete timed SEC editing {v=passage}
Comprehension > complete a full Paper 2 under timed conditions {v=passage}
Comprehension > answer application questions in Paper 2 {v=passage; q=open response}
Summary > write a timed summary with own words {q=open response}
Writing > complete Paper 1 editing, situational and continuous writing {q=open response}
Writing > write argumentative essays with counter-arguments {q=open response}
Writing > write discursive essays {q=open response}
Writing > write a reflective essay {q=open response}
Oral > complete reading aloud and spoken interaction (SEC) {q=audio}
Listening > complete SEC listening comprehension {q=audio}`
}
};
