export interface TopicItem {
  code?: string;
  name: string;
  description?: string;
}

export interface CategoryItem {
  categoryName: string;
  topics: TopicItem[];
}

export interface LevelItem {
  levelNumber: string;
  levelLabel: string;
  levelSlug: string;
  shortCode?: string;
  description?: string;
  categories: CategoryItem[];
}

export interface SubjectCurriculumSeed {
  countryCode: string;
  countryName: string;
  subjectSlug: string;
  subjectName: string;
  systemLabel: string;
  description: string;
  levels: LevelItem[];
}

export const ukMathematicsData: SubjectCurriculumSeed = {
  countryCode: "gb",
  countryName: "United Kingdom",
  subjectSlug: "mathematics",
  subjectName: "Mathematics",
  systemLabel: "Year",
  description: "Comprehensive UK National Curriculum for Mathematics from Key Stage 1 to Key Stage 5 (A-Levels).",
  levels: [
    {
      levelNumber: "1",
      levelLabel: "Year 1",
      levelSlug: "year-1",
      shortCode: "1",
      description: "Foundational mathematics for pupils aged 5–6.",
      categories: [
        {
          categoryName: "A. Number and Place Value",
          topics: [
            { code: "A.1", name: "Counting to 100 forwards and backwards", description: "Count reliably to and across 100, forwards and backwards." },
            { code: "A.2", name: "Count in multiples of 2, 5, and 10", description: "Count in multiples of twos, fives and tens from zero." },
            { code: "A.3", name: "One more and one less", description: "Identify one more and one less than a given number up to 100." },
            { code: "A.4", name: "Read and write numbers from 1 to 20 in numerals and words", description: "Convert between numerals and written English words." },
            { code: "A.5", name: "Compare numbers using equal to, more than, less than", description: "Use mathematical language equal to, more than, less than (most, least)." },
          ],
        },
        {
          categoryName: "B. Addition and Subtraction",
          topics: [
            { code: "B.1", name: "Read, write, and interpret statements involving +, - and =", description: "Understand mathematical symbols and equations." },
            { code: "B.2", name: "Number bonds and related subtraction facts to 20", description: "Represent and use number bonds and related subtraction facts within 20." },
            { code: "B.3", name: "Add and subtract one-digit and two-digit numbers to 20", description: "Add and subtract one-digit and two-digit numbers to 20, including zero." },
            { code: "B.4", name: "Solve one-step addition and subtraction word problems", description: "Solve practical problems using concrete objects and pictorial representations." },
          ],
        },
        {
          categoryName: "C. Multiplication and Division",
          topics: [
            { code: "C.1", name: "Count in equal groups of 2, 5, and 10", description: "Explore grouping and arrays using visual objects." },
            { code: "C.2", name: "Doubles and halves of numbers to 20", description: "Calculate doubling and halving of small quantities." },
            { code: "C.3", name: "Solve one-step problems using arrays and repeated addition", description: "Solve one-step multiplication problems with teacher support." },
          ],
        },
        {
          categoryName: "D. Fractions",
          topics: [
            { code: "D.1", name: "Recognise, find and name a half (1/2) of an object or shape", description: "Understand half as one of two equal parts." },
            { code: "D.2", name: "Recognise, find and name a quarter (1/4) of an object or quantity", description: "Understand quarter as one of four equal parts." },
          ],
        },
        {
          categoryName: "E. Measurement and Geometry",
          topics: [
            { code: "E.1", name: "Compare, describe and solve practical problems for lengths and heights", description: "Use language like long/short, longer/shorter, tall/short." },
            { code: "E.2", name: "Tell the time to the hour and half past the hour", description: "Draw the hands on a clock face to show these times." },
            { code: "E.3", name: "Recognise and name common 2D and 3D shapes", description: "Identify rectangles, squares, circles, triangles, cuboids, pyramids, spheres." },
          ],
        },
      ],
    },
    {
      levelNumber: "2",
      levelLabel: "Year 2",
      levelSlug: "year-2",
      shortCode: "2",
      description: "Key Stage 1 progression for pupils aged 6–7.",
      categories: [
        {
          categoryName: "A. Number and Place Value",
          topics: [
            { code: "A.1", name: "Count in steps of 2, 3, and 5 from 0, and in tens from any number", description: "Master skip counting forward and backward." },
            { code: "A.2", name: "Recognise place value in two-digit numbers (tens and ones)", description: "Partition 2-digit numbers into tens and ones." },
            { code: "A.3", name: "Compare and order numbers from 0 up to 100", description: "Use <, > and = signs correctly." },
            { code: "A.4", name: "Read and write numbers to at least 100 in numerals and in words", description: "Spelling and numeral consistency." },
          ],
        },
        {
          categoryName: "B. Addition and Subtraction",
          topics: [
            { code: "B.1", name: "Recall and use addition and subtraction facts to 20 fluently", description: "Derive and use related facts up to 100." },
            { code: "B.2", name: "Add and subtract 2-digit numbers and tens", description: "Add and subtract multiples of ten and 2-digit numbers." },
            { code: "B.3", name: "Show that addition of two numbers can be done in any order (commutative)", description: "Understand inverse relationship between addition and subtraction." },
          ],
        },
        {
          categoryName: "C. Multiplication and Division",
          topics: [
            { code: "C.1", name: "Recall and use multiplication and division facts for 2, 5 and 10 tables", description: "Calculate mathematical statements for multiplication and division." },
            { code: "C.2", name: "Recognise odd and even numbers", description: "Determine parity of whole numbers." },
            { code: "C.3", name: "Solve multiplication and division word problems", description: "Use arrays, repeated addition, mental methods, and facts." },
          ],
        },
        {
          categoryName: "D. Fractions",
          topics: [
            { code: "D.1", name: "Recognise, find, name and write fractions 1/3, 1/4, 2/4 and 3/4", description: "Identify fractions of lengths, shapes, or discrete sets." },
            { code: "D.2", name: "Write simple fraction equivalence, e.g., 2/4 = 1/2", description: "Understand simple equivalent fractions." },
          ],
        },
        {
          categoryName: "E. Geometry and Statistics",
          topics: [
            { code: "E.1", name: "Identify and describe properties of 2D and 3D shapes", description: "Count sides, vertices, edges, faces, and lines of symmetry." },
            { code: "E.2", name: "Interpret and construct simple pictograms, tally charts, block diagrams and tables", description: "Ask and answer simple questions by counting objects in categories." },
          ],
        },
      ],
    },
    {
      levelNumber: "3",
      levelLabel: "Year 3",
      levelSlug: "year-3",
      shortCode: "3",
      description: "Key Stage 2 foundational mathematics for pupils aged 7–8.",
      categories: [
        {
          categoryName: "A. Number and Place Value",
          topics: [
            { code: "A.1", name: "Count from 0 in multiples of 4, 8, 50 and 100", description: "Find 10 or 100 more or less than a given number." },
            { code: "A.2", name: "Recognise the place value of each digit in a three-digit number", description: "Hundreds, tens, and units breakdown." },
            { code: "A.3", name: "Compare and order numbers up to 1,000", description: "Read and write numbers up to 1,000 in numerals and words." },
          ],
        },
        {
          categoryName: "B. Addition and Subtraction",
          topics: [
            { code: "B.1", name: "Add and subtract numbers mentally (3-digit and ones/tens/hundreds)", description: "Develop fast mental arithmetic strategies." },
            { code: "B.2", name: "Formal column addition and subtraction with up to 3 digits", description: "Columnar addition and subtraction methods." },
            { code: "B.3", name: "Estimate the answer to a calculation and use inverse operations to check", description: "Check calculations with inverse operations." },
          ],
        },
        {
          categoryName: "C. Multiplication and Division",
          topics: [
            { code: "C.1", name: "Recall and use multiplication and division facts for 3, 4 and 8 tables", description: "Build speed and accuracy across 3, 4, 8 multiplication tables." },
            { code: "C.2", name: "Write and calculate mathematical statements for multiplication (2-digit by 1-digit)", description: "Use mental methods and progressing to formal written methods." },
          ],
        },
        {
          categoryName: "D. Fractions",
          topics: [
            { code: "D.1", name: "Count up and down in tenths", description: "Recognise that tenths arise from dividing an object into 10 equal parts." },
            { code: "D.2", name: "Add and subtract fractions with the same denominator within one whole", description: "e.g., 5/7 + 1/7 = 6/7." },
            { code: "D.3", name: "Recognise and show equivalent fractions with small denominators", description: "Visual and numerical equivalence." },
          ],
        },
        {
          categoryName: "E. Measurement and Statistics",
          topics: [
            { code: "E.1", name: "Measure, compare, add and subtract: lengths, mass, volume/capacity", description: "Use mm, cm, m; g, kg; ml, l." },
            { code: "E.2", name: "Tell and write time from 12-hour and 24-hour clocks", description: "Use Roman numerals from I to XII and calculate durations." },
            { code: "E.3", name: "Interpret and present data using bar charts, pictograms and tables", description: "Solve one-step and two-step data questions." },
          ],
        },
      ],
    },
    {
      levelNumber: "4",
      levelLabel: "Year 4",
      levelSlug: "year-4",
      shortCode: "4",
      description: "Key Stage 2 intermediate mathematics for pupils aged 8–9.",
      categories: [
        {
          categoryName: "A. Number and Place Value",
          topics: [
            { code: "A.1", name: "Count in multiples of 6, 7, 9, 25 and 1,000", description: "Find 1,000 more or less than a given number." },
            { code: "A.2", name: "Count backwards through zero to include negative numbers", description: "Understand negative numbers on a number line." },
            { code: "A.3", name: "Recognise place value of each digit in a 4-digit number", description: "Order and compare numbers beyond 1,000." },
            { code: "A.4", name: "Round any number to the nearest 10, 100 or 1,000", description: "Master rounding strategies for estimation." },
            { code: "A.5", name: "Read Roman numerals to 100 (I to C)", description: "Understand historical numeral notation." },
          ],
        },
        {
          categoryName: "B. Addition and Subtraction",
          topics: [
            { code: "B.1", name: "Add and subtract numbers with up to 4 digits using formal columnar methods", description: "Regrouping and exchanging across columns." },
            { code: "B.2", name: "Estimate and use inverse operations in multi-step problems", description: "Solve addition and subtraction two-step problems in context." },
          ],
        },
        {
          categoryName: "C. Multiplication and Division",
          topics: [
            { code: "C.1", name: "Recall multiplication and division facts for tables up to 12 × 12", description: "Full fluency in the times tables check." },
            { code: "C.2", name: "Multiply 2-digit and 3-digit numbers by a 1-digit number", description: "Use formal written layout." },
            { code: "C.3", name: "Factor pairs and commutativity in mental calculations", description: "Identify common factor pairs." },
          ],
        },
        {
          categoryName: "D. Fractions and Decimals",
          topics: [
            { code: "D.1", name: "Recognise and write decimal equivalents of any number of tenths or hundredths", description: "Decimal place value to hundredths." },
            { code: "D.2", name: "Recognise and write decimal equivalents to 1/4, 1/2, 3/4", description: "Benchmark fractional and decimal equivalences." },
            { code: "D.3", name: "Find the effect of dividing a 1- or 2-digit number by 10 and 100", description: "Understanding shift in place value." },
            { code: "D.4", name: "Round decimals with one decimal place to nearest whole number", description: "Rounding tenths to integer values." },
          ],
        },
        {
          categoryName: "E. Geometry, Perimeter and Area",
          topics: [
            { code: "E.1", name: "Measure and calculate perimeter of rectilinear figures in cm and m", description: "Perimeter of composite shapes." },
            { code: "E.2", name: "Find area of rectilinear shapes by counting squares", description: "Area fundamentals." },
            { code: "E.3", name: "Identify acute and obtuse angles and compare angles", description: "Classify angles up to 180 degrees." },
          ],
        },
      ],
    },
    {
      levelNumber: "5",
      levelLabel: "Year 5",
      levelSlug: "year-5",
      shortCode: "5",
      description: "Key Stage 2 upper primary mathematics for pupils aged 9–10.",
      categories: [
        {
          categoryName: "A. Number and Place Value",
          topics: [
            { code: "A.1", name: "Read, write, order and compare numbers to at least 1,000,000", description: "Determine the value of each digit in 7-digit numbers." },
            { code: "A.2", name: "Count forwards or backwards in steps of powers of 10", description: "Multiples of 10, 100, 1,000, 10,000, 100,000." },
            { code: "A.3", name: "Interpret negative numbers in context (e.g., temperature)", description: "Calculate intervals across zero." },
            { code: "A.4", name: "Read Roman numerals to 1,000 (M) and recognise years written in Roman numerals", description: "Understand historic notation." },
          ],
        },
        {
          categoryName: "B. Addition, Subtraction, Multiplication & Division",
          topics: [
            { code: "B.1", name: "Add and subtract whole numbers with more than 4 digits", description: "Formal columnar addition and subtraction." },
            { code: "B.2", name: "Multiply numbers up to 4 digits by a 1- or 2-digit number (long multiplication)", description: "Master standard long multiplication algorithm." },
            { code: "B.3", name: "Divide numbers up to 4 digits by a 1-digit number (short division)", description: "Interpret remainders appropriately for the context." },
            { code: "B.4", name: "Identify multiples, factors, prime numbers, prime factors and composite numbers", description: "Establish prime numbers up to 100." },
            { code: "B.5", name: "Recognise and use square numbers and cube numbers", description: "Understand index notation for squares (2) and cubes (3)." },
          ],
        },
        {
          categoryName: "C. Fractions, Decimals and Percentages",
          topics: [
            { code: "C.1", name: "Compare and order fractions whose denominators are all multiples of the same number", description: "Find common denominators." },
            { code: "C.2", name: "Convert improper fractions to mixed numbers and vice-versa", description: "Fraction forms and conversions." },
            { code: "C.3", name: "Add and subtract fractions with denominators that are multiples of the same number", description: "Calculate fractions with common multiples." },
            { code: "C.4", name: "Multiply proper fractions and mixed numbers by whole numbers", description: "Fraction multiplication." },
            { code: "C.5", name: "Understand percentages as a fraction with denominator 100", description: "Solve percentage problems with decimal and fraction equivalence." },
          ],
        },
        {
          categoryName: "D. Measurement, Geometry and Statistics",
          topics: [
            { code: "D.1", name: "Convert between different units of metric measure", description: "km and m; cm and m; cm and mm; g and kg; l and ml." },
            { code: "D.2", name: "Calculate area of rectangles using standard units (cm2 and m2)", description: "Estimate area of irregular shapes." },
            { code: "D.3", name: "Identify 3D shapes from 2D representations (nets)", description: "Recognise prisms, pyramids, and cylinders." },
            { code: "D.4", name: "Complete, read and interpret information in tables and line graphs", description: "Solve comparison, sum and difference problems using information presented in a line graph." },
          ],
        },
      ],
    },
    {
      levelNumber: "6",
      levelLabel: "Year 6",
      levelSlug: "year-6",
      shortCode: "6",
      description: "Key Stage 2 SATs preparation and advanced primary maths for pupils aged 10–11.",
      categories: [
        {
          categoryName: "A. Number, Calculations and Algebra",
          topics: [
            { code: "A.1", name: "Read, write, order and compare numbers up to 10,000,000", description: "Place value mastery with large integers." },
            { code: "A.2", name: "Multiply multi-digit numbers up to 4 digits by a 2-digit whole number", description: "Fluent long multiplication." },
            { code: "A.3", name: "Divide numbers up to 4 digits by a 2-digit whole number (long division)", description: "Interpret remainders as whole numbers, fractions, or decimals." },
            { code: "A.4", name: "Order of operations: BIDMAS / BODMAS", description: "Use brackets and priority of arithmetic operations." },
            { code: "A.5", name: "Use simple algebraic formulae and express missing number problems algebraically", description: "Find pairs of numbers that satisfy an equation with two unknowns." },
          ],
        },
        {
          categoryName: "B. Fractions, Decimals and Percentages",
          topics: [
            { code: "B.1", name: "Use common factors to simplify fractions and find common denominators", description: "Fraction simplification to lowest terms." },
            { code: "B.2", name: "Add and subtract fractions with different denominators and mixed numbers", description: "Use the concept of equivalent fractions." },
            { code: "B.3", name: "Multiply simple pairs of proper fractions, writing answer in simplest form", description: "e.g., 1/4 × 1/2 = 1/8." },
            { code: "B.4", name: "Divide proper fractions by whole numbers", description: "e.g., 1/3 ÷ 2 = 1/6." },
            { code: "B.5", name: "Calculate percentages of amounts", description: "e.g., 15% of 360 and percentage increase/decrease." },
          ],
        },
        {
          categoryName: "C. Ratio and Proportion",
          topics: [
            { code: "C.1", name: "Solve problems involving relative sizes of two quantities", description: "Sharing into a given ratio a:b." },
            { code: "C.2", name: "Solve problems involving scale factors in shapes", description: "Enlargement and similar figures." },
            { code: "C.3", name: "Solve problems involving unequal sharing and grouping", description: "Proportional reasoning applications." },
          ],
        },
        {
          categoryName: "D. Geometry, Measurement and Statistics",
          topics: [
            { code: "D.1", name: "Calculate area of parallelograms and triangles", description: "Use formulae 1/2 × base × height and base × height." },
            { code: "D.2", name: "Calculate, estimate and compare volume of cubes and cuboids", description: "Use cm3 and m3." },
            { code: "D.3", name: "Draw and translate shapes on the full coordinate grid (all 4 quadrants)", description: "Reflect shapes across axes." },
            { code: "D.4", name: "Interpret and construct pie charts and line graphs", description: "Calculate and interpret the mean as an average." },
          ],
        },
      ],
    },
    {
      levelNumber: "7",
      levelLabel: "Year 7",
      levelSlug: "year-7",
      shortCode: "7",
      description: "Key Stage 3 secondary mathematics foundations for pupils aged 11–12.",
      categories: [
        {
          categoryName: "A. Number and Arithmetic Fluency",
          topics: [
            { code: "A.1", name: "Calculations with directed numbers (positive and negative integers)", description: "Four operations with negative numbers." },
            { code: "A.2", name: "Prime factor decomposition, HCF and LCM", description: "Venn diagrams for Highest Common Factor and Lowest Common Multiple." },
            { code: "A.3", name: "Standard index form and powers of 10", description: "Express large and small numbers in scientific notation." },
            { code: "A.4", name: "Rounding and significant figures", description: "Estimate calculations using rounding to 1 significant figure." },
          ],
        },
        {
          categoryName: "B. Algebraic Expressions and Equations",
          topics: [
            { code: "B.1", name: "Algebraic notation, simplifying and collecting like terms", description: "Multiply and divide terms algebraically." },
            { code: "B.2", name: "Expanding single brackets and factorising linear expressions", description: "Distributive law applications." },
            { code: "B.3", name: "Solve linear equations with one unknown", description: "Equations with unknowns on one and both sides." },
            { code: "B.4", name: "Generate terms of a sequence from an nth term rule", description: "Linear arithmetic sequences." },
          ],
        },
        {
          categoryName: "C. Proportional Reasoning and Statistics",
          topics: [
            { code: "C.1", name: "Ratio notation, simplifying and dividing into a ratio", description: "Unitary method for proportion." },
            { code: "C.2", name: "Fractions, decimals and percentage conversions and calculations", description: "Percentage change and reverse percentages." },
            { code: "C.3", name: "Averages and spread: Mean, Median, Mode, and Range", description: "Compare distributions from grouped and ungrouped data." },
            { code: "C.4", name: "Angle facts: angles on a line, at a point, and in triangles/quadrilaterals", description: "Parallel line angle rules: alternate, corresponding, co-interior." },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Year 8",
      levelSlug: "year-8",
      shortCode: "8",
      description: "Key Stage 3 intermediate secondary maths for pupils aged 12–13.",
      categories: [
        {
          categoryName: "A. Advanced Algebra and Graphs",
          topics: [
            { code: "A.1", name: "Plotting linear graphs y = mx + c", description: "Identify gradient m and y-intercept c." },
            { code: "A.2", name: "Expanding double brackets (binomial expansion)", description: "e.g., (x + 3)(x - 5) = x2 - 2x - 15." },
            { code: "A.3", name: "Factorising quadratic expressions x2 + bx + c", description: "Find integer factor pairs." },
            { code: "A.4", name: "Rearranging formulae to change the subject", description: "Make a chosen variable the subject." },
          ],
        },
        {
          categoryName: "B. Ratio, Rates of Change and Compound Measures",
          topics: [
            { code: "B.1", name: "Compound units: Speed, Distance, Time", description: "Formula triangles and unit conversions (m/s to km/h)." },
            { code: "B.2", name: "Density, Mass, Volume and Pressure, Force, Area", description: "Solve scientific compound measure problems." },
            { code: "B.3", name: "Direct and inverse proportion calculations", description: "Algebraic and graphical representations of proportion." },
          ],
        },
        {
          categoryName: "C. Geometry and Probability",
          topics: [
            { code: "C.1", name: "Area and circumference of circles", description: "Use πr2 and 2πr or πd." },
            { code: "C.2", name: "Pythagoras' theorem in 2D right-angled triangles", description: "Calculate hypotenuse and shorter sides: a2 + b2 = c2." },
            { code: "C.3", name: "Theoretical and experimental probability", description: "Sample space diagrams, Venn diagrams and two-way tables." },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Year 9",
      levelSlug: "year-9",
      shortCode: "9",
      description: "Key Stage 3 to GCSE transition mathematics for pupils aged 13–14.",
      categories: [
        {
          categoryName: "A. GCSE Foundation & Higher Algebra",
          topics: [
            { code: "A.1", name: "Simultaneous linear equations (elimination and substitution)", description: "Solve algebraic pairs with two variables." },
            { code: "A.2", name: "Solving quadratic equations by factorising and quadratic formula", description: "x = (-b ± √(b2 - 4ac)) / 2a." },
            { code: "A.3", name: "Linear and quadratic inequalities on number lines", description: "Represent solution sets algebraically and graphically." },
            { code: "A.4", name: "Index laws with negative and fractional powers", description: "Evaluate expressions with roots and reciprocal powers." },
          ],
        },
        {
          categoryName: "B. Trigonometry and Advanced Geometry",
          topics: [
            { code: "B.1", name: "Right-angled trigonometry: SOH CAH TOA", description: "Calculate missing lengths and angles using Sine, Cosine and Tangent." },
            { code: "B.2", name: "Surface area and volume of cylinders, cones, and spheres", description: "Apply 3D geometric formulae." },
            { code: "B.3", name: "Transformations: Rotations, Reflections, Translations, and Enlargements", description: "Fractional and negative scale factors." },
          ],
        },
        {
          categoryName: "C. Probability Trees and Statistical Graphs",
          topics: [
            { code: "C.1", name: "Probability tree diagrams with and without replacement", description: "Independent and conditional probability." },
            { code: "C.2", name: "Cumulative frequency curves and Box plots", description: "Find median, interquartile range (IQR), and outliers." },
            { code: "C.3", name: "Scatter graphs and correlation", description: "Line of best fit, interpolation, and extrapolation." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Year 10",
      levelSlug: "year-10",
      shortCode: "10",
      description: "GCSE Year 1 (Edexcel, AQA, OCR) for pupils aged 14–15.",
      categories: [
        {
          categoryName: "A. Number and Surds",
          topics: [
            { code: "A.1", name: "Surds: Simplifying, multiplying, and rationalising denominators", description: "Manipulate exact root expressions." },
            { code: "A.2", name: "Recurring decimals to exact fractions", description: "Algebraic proof and conversion." },
            { code: "A.3", name: "Upper and lower bounds with error intervals", description: "Calculations involving truncated and rounded numbers." },
          ],
        },
        {
          categoryName: "B. Functions, Graphs and Quadratics",
          topics: [
            { code: "B.1", name: "Completing the square and turning points of parabolas", description: "Express in form a(x + p)2 + q." },
            { code: "B.2", name: "Algebraic fractions: addition, subtraction, multiplication and simplification", description: "Factorising numerators and denominators." },
            { code: "B.3", name: "Cubic, reciprocal, exponential, and circle graphs (x2 + y2 = r2)", description: "Sketch non-linear curves and tangents." },
          ],
        },
        {
          categoryName: "C. Advanced Geometry and Circle Theorems",
          topics: [
            { code: "C.1", name: "Circle theorems: 8 fundamental rules and geometric proofs", description: "Angles at centre/circumference, cyclic quadrilaterals, alternate segment theorem." },
            { code: "C.2", name: "Sine Rule and Cosine Rule for non-right angled triangles", description: "Calculate unknown sides and angles; Area = 1/2 ab sin C." },
            { code: "C.3", name: "Vectors: Column vectors, geometric proofs, and collinearity", description: "Express journeys in terms of vectors a and b." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Year 11",
      levelSlug: "year-11",
      shortCode: "11",
      description: "GCSE Final Year & Exam Mastery for pupils aged 15–16.",
      categories: [
        {
          categoryName: "A. Higher GCSE Algebraic Topics",
          topics: [
            { code: "A.1", name: "Composite and inverse functions f(g(x)) and f-1(x)", description: "Function notation and transformations f(x + a), af(x)." },
            { code: "A.2", name: "Algebraic proof and deductive reasoning", description: "Prove conjectures for odd/even, consecutive, and square numbers." },
            { code: "A.3", name: "Iteration and numerical methods for solving equations", description: "Find approximate roots using iterative formulae." },
            { code: "A.4", name: "Non-linear simultaneous equations (one linear, one quadratic)", description: "Intersection points of lines and curves." },
          ],
        },
        {
          categoryName: "B. Rates of Change, Area under Curves & Histograms",
          topics: [
            { code: "B.1", name: "Estimating gradient by drawing tangents to curves", description: "Instantaneous rate of change." },
            { code: "B.2", name: "Estimating area under curves using trapeziums", description: "Total distance from velocity-time graphs." },
            { code: "B.3", name: "Histograms with unequal class widths", description: "Frequency density calculations and area representations." },
          ],
        },
        {
          categoryName: "C. GCSE Exam Techniques and Multi-topic Problems",
          topics: [
            { code: "C.1", name: "Multi-step reasoning and problem solving", description: "Combine trigonometry, algebra, and ratio." },
            { code: "C.2", name: "Targeted past paper exam walk-throughs", description: "Full marks strategies for Edexcel, AQA and OCR." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Year 12",
      levelSlug: "year-12",
      shortCode: "12",
      description: "A-Level Year 1 (AS-Level Pure & Applied Mathematics) for pupils aged 16–17.",
      categories: [
        {
          categoryName: "A. Pure Mathematics (Algebra, Calculus & Coordinate Geometry)",
          topics: [
            { code: "A.1", name: "Coordinate Geometry of circles and lines", description: "Equations of circles (x - a)2 + (y - b)2 = r2, tangents, and normals." },
            { code: "A.2", name: "Differentiation from first principles and basic calculus rules", description: "Find gradients, stationary points, tangents, and normals." },
            { code: "A.3", name: "Integration as inverse of differentiation and definite integrals", description: "Find area bounded by curves and the x-axis." },
            { code: "A.4", name: "Exponentials and Logarithms: laws, solving ax = b, and natural logs ln(x)", description: "Exponential growth, decay, and linear reduction." },
            { code: "A.5", name: "Binomial Expansion for positive integer powers (a + b)n", description: "Use nCr notation and Pascal's triangle." },
          ],
        },
        {
          categoryName: "B. Applied Mathematics (Statistics & Mechanics)",
          topics: [
            { code: "B.1", name: "Statistical sampling, large data set, and hypothesis testing", description: "Binomial distribution hypothesis testing." },
            { code: "B.2", name: "Kinematics: Constant acceleration equations (SUVAT)", description: "Motion in 1D and 2D with vector calculus." },
            { code: "B.3", name: "Newton's laws of motion and connected particles", description: "Forces, pulleys, and friction on inclined planes." },
          ],
        },
      ],
    },
    {
      levelNumber: "13",
      levelLabel: "Year 13",
      levelSlug: "year-13",
      shortCode: "13",
      description: "A-Level Year 2 (Full A-Level Pure & Applied Mathematics) for pupils aged 17–18.",
      categories: [
        {
          categoryName: "A. Advanced Pure Mathematics",
          topics: [
            { code: "A.1", name: "Parametric equations, implicit differentiation, and chain/product/quotient rules", description: "Advanced differential calculus." },
            { code: "A.2", name: "Advanced Integration: substitution, by parts, partial fractions, and differential equations", description: "Solve first order differential equations." },
            { code: "A.3", name: "Trigonometric identities: double angle, compound angle, sec, cosec, cot, and R-addition", description: "Solve trigonometric equations in radians." },
            { code: "A.4", name: "Vectors in 3D: dot product, equations of lines, and geometric intersections", description: "3D vector geometry." },
          ],
        },
        {
          categoryName: "B. Applied Mathematics: Normal Distribution & Advanced Mechanics",
          topics: [
            { code: "B.1", name: "The Normal Distribution and hypothesis testing with known/unknown variance", description: "Standardising z-scores and central limit theorem." },
            { code: "B.2", name: "Moments of forces and rigid bodies in equilibrium", description: "Tilting, ladders, and non-uniform rods." },
            { code: "B.3", name: "Projectiles in 2D with gravity and variable acceleration calculus", description: "Trajectory equations, range, and time of flight." },
          ],
        },
      ],
    },
  ],
};

export const ukEnglishData: SubjectCurriculumSeed = {
  countryCode: "gb",
  countryName: "United Kingdom",
  subjectSlug: "english",
  subjectName: "English",
  systemLabel: "Year",
  description: "UK National Curriculum for English Language and English Literature from Primary to A-Levels.",
  levels: [
    {
      levelNumber: "1",
      levelLabel: "Year 1",
      levelSlug: "year-1",
      shortCode: "1",
      description: "Phonics, early reading and writing composition.",
      categories: [
        {
          categoryName: "A. Phonics and Reading",
          topics: [
            { code: "A.1", name: "Apply phonic knowledge to decode regular words", description: "Blend sounds in unfamiliar words using the 44 phonemes." },
            { code: "A.2", name: "Read common exception words (tricky words)", description: "Recognise words with irregular spelling patterns." },
            { code: "A.3", name: "Listening to and discussing a wide range of stories and poems", description: "Express personal responses to illustrated texts." },
          ],
        },
        {
          categoryName: "B. Writing and Grammar",
          topics: [
            { code: "B.1", name: "Letter formation: lowercase and capital letters", description: "Form letters correctly and leave finger spaces between words." },
            { code: "B.2", name: "Use capital letters and full stops to demarcate sentences", description: "Basic sentence punctuation." },
            { code: "B.3", name: "Join words and clauses using 'and'", description: "Compound sentences using coordinating conjunctions." },
          ],
        },
      ],
    },
    {
      levelNumber: "2",
      levelLabel: "Year 2",
      levelSlug: "year-2",
      shortCode: "2",
      description: "Key Stage 1 reading fluency, grammar, and creative writing.",
      categories: [
        {
          categoryName: "A. Reading Comprehension",
          topics: [
            { code: "A.1", name: "Accurate and fluent reading without overt sounding out", description: "Read aloud books matched to phonic knowledge." },
            { code: "A.2", name: "Making inferences on the basis of what is being said and done", description: "Answer who, what, why questions about texts." },
          ],
        },
        {
          categoryName: "B. Grammar, Punctuation and Spelling",
          topics: [
            { code: "B.1", name: "Use question marks (?) and exclamation marks (!)", description: "Sentence types: statements, questions, exclamations, commands." },
            { code: "B.2", name: "Expanded noun phrases for description and specification", description: "e.g., 'the blue butterfly with sparkling wings'." },
            { code: "B.3", name: "Use subordinating and coordinating conjunctions (when, if, that, because)", description: "Complex sentence development." },
          ],
        },
      ],
    },
    {
      levelNumber: "3",
      levelLabel: "Year 3",
      levelSlug: "year-3",
      shortCode: "3",
      description: "Key Stage 2 lower primary English literacy.",
      categories: [
        {
          categoryName: "A. Reading Comprehension",
          topics: [
            { code: "A.1", name: "Identify themes and conventions in fairy tales, myths, and legends", description: "Compare characters, settings, and plots." },
            { code: "A.2", name: "Retrieve and record information from non-fiction texts", description: "Use indexes, glossaries, and subheadings." },
          ],
        },
        {
          categoryName: "B. Grammar and Composition",
          topics: [
            { code: "B.1", name: "Express time, place and cause using conjunctions, adverbs, and prepositions", description: "e.g., before, after, during, in, because." },
            { code: "B.2", name: "Introduction to inverted commas (speech marks) for direct speech", description: "Punctuating dialogue accurately." },
            { code: "B.3", name: "Organise paragraphs around a central theme", description: "Structure longer fictional and non-fictional texts." },
          ],
        },
      ],
    },
    {
      levelNumber: "4",
      levelLabel: "Year 4",
      levelSlug: "year-4",
      shortCode: "4",
      description: "Developing expressive vocabulary and grammatical precision.",
      categories: [
        {
          categoryName: "A. Reading and Literary Appreciation",
          topics: [
            { code: "A.1", name: "Deduce character motives and feelings from textual evidence", description: "In-depth character analysis." },
            { code: "A.2", name: "Explain how language and figurative devices enhance meaning", description: "Similes, metaphors, and onomatopoeia." },
          ],
        },
        {
          categoryName: "B. Grammar and Punctuation",
          topics: [
            { code: "B.1", name: "Use fronted adverbials followed by a comma", description: "e.g., 'Later that evening, the storm began.'" },
            { code: "B.2", name: "Possessive apostrophes with plural nouns", description: "e.g., the girls' coats vs. the child's toy." },
            { code: "B.3", name: "Use standard English verb inflections (we were vs we was)", description: "Maintain formal tone and agreement." },
          ],
        },
      ],
    },
    {
      levelNumber: "5",
      levelLabel: "Year 5",
      levelSlug: "year-5",
      shortCode: "5",
      description: "Upper KS2 reading analysis, formal writing, and complex grammar.",
      categories: [
        {
          categoryName: "A. Critical Reading",
          topics: [
            { code: "A.1", name: "Summarise main ideas drawn from more than one paragraph", description: "Synthesise textual details accurately." },
            { code: "A.2", name: "Distinguish between statements of fact and opinion", description: "Evaluate bias and authorial intent." },
          ],
        },
        {
          categoryName: "B. Advanced Grammar and Cohesion",
          topics: [
            { code: "B.1", name: "Relative clauses beginning with who, which, where, when, whose, that", description: "Embed relative clauses using commas or dashes." },
            { code: "B.2", name: "Modal verbs (might, should, will, must) to indicate degrees of possibility", description: "Modal auxiliaries and adverbs of certainty." },
            { code: "B.3", name: "Use brackets, dashes, or commas to indicate parenthesis", description: "Add non-essential information with correct punctuation." },
          ],
        },
      ],
    },
    {
      levelNumber: "6",
      levelLabel: "Year 6",
      levelSlug: "year-6",
      shortCode: "6",
      description: "KS2 SATs mastery and high school transition literacy.",
      categories: [
        {
          categoryName: "A. SATs Reading Comprehension",
          topics: [
            { code: "A.1", name: "Explain and comment on writer's use of language, structure, and presentation", description: "3-mark extended inference questions." },
            { code: "A.2", name: "Provide reasoned justifications for views using direct quotation", description: "Point, Evidence, Explanation (PEE) structure." },
          ],
        },
        {
          categoryName: "B. Punctuation, Passive Voice and Formal Register",
          topics: [
            { code: "B.1", name: "Use semicolons, colons, and dashes to mark boundaries between independent clauses", description: "Sophisticated clause punctuation." },
            { code: "B.2", name: "Recognise and use active and passive voice", description: "Shift focus and register in formal reports." },
            { code: "B.3", name: "Hyphens to avoid ambiguity (e.g., man eating shark vs man-eating shark)", description: "Punctuation precision." },
          ],
        },
      ],
    },
    {
      levelNumber: "7",
      levelLabel: "Year 7",
      levelSlug: "year-7",
      shortCode: "7",
      description: "KS3 English: Intro to Shakespeare, modern prose, and analytical writing.",
      categories: [
        {
          categoryName: "A. Literary Analysis",
          topics: [
            { code: "A.1", name: "Introduction to Shakespearean theatre, context, and language", description: "Study plays such as A Midsummer Night's Dream or The Tempest." },
            { code: "A.2", name: "Analyzing narrative voice, setting, and atmosphere in 19th & 20th century novels", description: "Explore genre conventions in Gothic and adventure prose." },
          ],
        },
        {
          categoryName: "B. Creative and Transactional Writing",
          topics: [
            { code: "B.1", name: "Descriptive writing: sensory imagery, motif, and structural variety", description: "Craft evocative descriptive paragraphs." },
            { code: "B.2", name: "Persuasive writing: speeches, articles, and rhetoric (DAFOREST)", description: "Direct address, alliteration, facts, opinions, rhetorical questions, emotive language." },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Year 8",
      levelSlug: "year-8",
      shortCode: "8",
      description: "KS3 English: Poetry analysis, dramatic monologue, and rhetoric.",
      categories: [
        {
          categoryName: "A. Poetry and Drama",
          topics: [
            { code: "A.1", name: "Analyzing poetic form, meter, rhyme, enjambment, and stanza structure", description: "Explore romantic, war, and contemporary poetry." },
            { code: "A.2", name: "Character development and dramatic irony in stage drama", description: "Explore tragedy and conflict in Blood Brothers or Julius Caesar." },
          ],
        },
        {
          categoryName: "B. Critical Essay Writing",
          topics: [
            { code: "B.1", name: "Writing structured literary essays (What, How, Why framework)", description: "Evaluate authorial message and social themes." },
            { code: "B.2", name: "Compare two viewpoints and synthesise perspectives across texts", description: "Comparative reading skills." },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Year 9",
      levelSlug: "year-9",
      shortCode: "9",
      description: "GCSE English readiness: 19th-century fiction and persuasive rhetoric.",
      categories: [
        {
          categoryName: "A. 19th Century Prose and Unseen Texts",
          topics: [
            { code: "A.1", name: "Unseen fiction analysis: Victorian social context and stylistic features", description: "Dickens, Conan Doyle, and Bronte excerpts." },
            { code: "A.2", name: "Evaluating language effects: semantic fields, symbolism, and juxtaposition", description: "Close reading analysis." },
          ],
        },
        {
          categoryName: "B. Transactional and Opinion Writing",
          topics: [
            { code: "B.1", name: "Writing broadsheet newspaper columns and opinion editorials", description: "Maintain a sophisticated authorial persona." },
            { code: "B.2", name: "Crafting impactful opening hooks and circular narrative endings", description: "Advanced structural techniques." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Year 10",
      levelSlug: "year-10",
      shortCode: "10",
      description: "GCSE English Language & Literature (AQA / Edexcel / OCR).",
      categories: [
        {
          categoryName: "A. GCSE English Literature Texts",
          topics: [
            { code: "A.1", name: "Shakespeare Tragedy: Macbeth or Romeo and Juliet in full depth", description: "Tragic flaw, hubris, soliloquies, and Jacobean context." },
            { code: "A.2", name: "19th-Century Novel: A Christmas Carol / Jekyll & Hyde / Frankenstein", description: "Allegory, morality, Victorian poverty, and duality." },
            { code: "A.3", name: "Modern Drama/Prose: An Inspector Calls or Lord of the Flies", description: "Socialism vs capitalism, responsibility, and human nature." },
          ],
        },
        {
          categoryName: "B. GCSE English Language Paper 1",
          topics: [
            { code: "B.1", name: "Explorations in Creative Reading: Language (Q2), Structure (Q3), Evaluation (Q4)", description: "Systematic question-by-question mastery." },
            { code: "B.2", name: "Creative Writing: Descriptive or narrative writing from an image prompt (Q5)", description: "Original vocabulary, structural shifts, and punctuation variety." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Year 11",
      levelSlug: "year-11",
      shortCode: "11",
      description: "GCSE Final Year: Poetry Anthology, Unseen Poetry & Language Paper 2.",
      categories: [
        {
          categoryName: "A. Power and Conflict / Love and Relationships Poetry",
          topics: [
            { code: "A.1", name: "Comparison of Anthology poems (Ozymandias, Remains, War Photographer, Exposure)", description: "Compare presentation of theme, tone, and technique." },
            { code: "A.2", name: "Unseen Poetry: 24-mark single poem and 8-mark comparative analysis", description: "Fast analysis of unfamiliar contemporary poems." },
          ],
        },
        {
          categoryName: "B. GCSE English Language Paper 2 (Writers' Viewpoints & Perspectives)",
          topics: [
            { code: "B.1", name: "Synthesising differences (Q2), language analysis (Q3), and comparative methods (Q4)", description: "Comparing 19th-century non-fiction and 21st-century articles." },
            { code: "B.2", name: "Writing to present a point of view: speeches, letters, articles (Q5)", description: "Passionate rhetorical argument with high-level vocabulary." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Year 12",
      levelSlug: "year-12",
      shortCode: "12",
      description: "A-Level English Literature / Language Year 1.",
      categories: [
        {
          categoryName: "A. A-Level English Literature: Tragedy and Crime Fiction",
          topics: [
            { code: "A.1", name: "Tragedy: Othello, King Lear, and The Great Gatsby", description: "Critical theories: Marxist, Feminist, and Psychoanalytic readings." },
            { code: "A.2", name: "Crime Fiction: Elements of detection, guilt, punishment, and justice", description: "Rime of the Ancient Mariner, When Will There Be Good News?" },
          ],
        },
        {
          categoryName: "B. A-Level English Language: Language Variation and Child Language Acquisition",
          topics: [
            { code: "B.1", name: "Language and gender, occupation, class, and regional dialects", description: "Sociolinguistic theories (Lakoff, Cameron, Labov, Trudgill)." },
            { code: "B.2", name: "Child Language Acquisition: Phonology, syntax, and semantics development", description: "Chomsky (Nativism), Skinner (Behaviorism), Piaget, Vygotsky." },
          ],
        },
      ],
    },
    {
      levelNumber: "13",
      levelLabel: "Year 13",
      levelSlug: "year-13",
      shortCode: "13",
      description: "A-Level English Final Year: NEA Coursework, Language Change & Comparative Literature.",
      categories: [
        {
          categoryName: "A. Comparative Literature & Unseen Texts",
          topics: [
            { code: "A.1", name: "Comparative study of prose texts across distinct historical eras", description: "Independent critical investigation and thesis development." },
            { code: "A.2", name: "Close analysis of unseen modern prose and poetry", description: "Nuanced critical argumentation and contextual synthesis." },
          ],
        },
        {
          categoryName: "B. Language Change and Global English",
          topics: [
            { code: "B.1", name: "Historical language evolution from Old English to Modern Digital Communication", description: "Borrowing, broadening, narrowing, pejoration, and amelioration." },
            { code: "B.2", name: "World Englishes: Kachru's Three Circles model and linguistic imperialism", description: "English as a global lingua franca." },
          ],
        },
      ],
    },
  ],
};

export const ukGeneralScienceData: SubjectCurriculumSeed = {
  countryCode: "gb",
  countryName: "United Kingdom",
  subjectSlug: "general-science",
  subjectName: "General Science",
  systemLabel: "Year",
  description: "UK National Curriculum for Science covering Biology, Chemistry, and Physics foundations.",
  levels: [
    {
      levelNumber: "1",
      levelLabel: "Year 1",
      levelSlug: "year-1",
      shortCode: "1",
      description: "Plants, animals, everyday materials, and seasonal changes.",
      categories: [
        {
          categoryName: "A. Plants and Animals",
          topics: [
            { code: "A.1", name: "Identify common wild and garden plants and trees", description: "Deciduous and evergreen trees, leaves, stems, roots, flowers." },
            { code: "A.2", name: "Identify common animals: fish, amphibians, reptiles, birds, mammals", description: "Carnivores, herbivores, and omnivores." },
            { code: "A.3", name: "Identify and label parts of the human body and associated senses", description: "Sight, hearing, touch, taste, and smell." },
          ],
        },
        {
          categoryName: "B. Everyday Materials and Seasonal Changes",
          topics: [
            { code: "B.1", name: "Distinguish between an object and the material from which it is made", description: "Wood, plastic, glass, metal, water, rock." },
            { code: "B.2", name: "Observe changes across the four seasons and weather patterns", description: "Day length variation, sun safety." },
          ],
        },
      ],
    },
    {
      levelNumber: "2",
      levelLabel: "Year 2",
      levelSlug: "year-2",
      shortCode: "2",
      description: "Living things and habitats, animal life cycles, and uses of materials.",
      categories: [
        {
          categoryName: "A. Living Things and Their Habitats",
          topics: [
            { code: "A.1", name: "Differences between things that are living, dead, and never lived", description: "Life processes: movement, growth, reproduction, feeding." },
            { code: "A.2", name: "Habitats and micro-habitats (woodland, ocean, under logs)", description: "How habitats provide for basic needs of animals and plants." },
            { code: "A.3", name: "Simple food chains: producers, prey, and predators", description: "Source of food energy." },
          ],
        },
        {
          categoryName: "B. Plants and Uses of Everyday Materials",
          topics: [
            { code: "B.1", name: "How seeds and bulbs grow into mature plants", description: "Requirements: water, light, suitable temperature." },
            { code: "B.2", name: "Compare suitability of materials for particular uses", description: "Squashing, bending, twisting, stretching." },
          ],
        },
      ],
    },
    {
      levelNumber: "3",
      levelLabel: "Year 3",
      levelSlug: "year-3",
      shortCode: "3",
      description: "Plants, skeletons, light, forces and magnets, rocks and fossils.",
      categories: [
        {
          categoryName: "A. Plants, Animals, and Humans",
          topics: [
            { code: "A.1", name: "Functions of parts of flowering plants: roots, stem/trunk, leaves, flowers", description: "Water transport in plants and pollination/seed dispersal." },
            { code: "A.2", name: "Nutrition, skeletons, and muscles in animals and humans", description: "Support, protection, and movement." },
          ],
        },
        {
          categoryName: "B. Rocks, Light, and Forces",
          topics: [
            { code: "B.1", name: "Compare and group rocks based on appearance and physical properties", description: "Fossil formation and soil composition." },
            { code: "B.2", name: "Light, shadows, and reflection", description: "Light need for sight, darkness as absence of light, dangers of direct sunlight." },
            { code: "B.3", name: "Forces, friction, and magnetic attraction/repulsion", description: "Magnetic poles, magnetic materials (iron, steel)." },
          ],
        },
      ],
    },
    {
      levelNumber: "4",
      levelLabel: "Year 4",
      levelSlug: "year-4",
      shortCode: "4",
      description: "Living things, digestive system, states of matter, sound, electricity.",
      categories: [
        {
          categoryName: "A. Biology: Classification and Digestion",
          topics: [
            { code: "A.1", name: "Classify living things using classification keys", description: "Vertebrates, invertebrates, flowering and non-flowering plants." },
            { code: "A.2", name: "Human digestive system and functions of teeth", description: "Mouth, oesophagus, stomach, small/large intestines, carnivore vs herbivore teeth." },
          ],
        },
        {
          categoryName: "B. Chemistry and Physics: States of Matter, Sound, Electricity",
          topics: [
            { code: "B.1", name: "States of matter: solids, liquids, gases", description: "Evaporation, condensation, melting, freezing, and the water cycle." },
            { code: "B.2", name: "Sound: vibrations, pitch, volume, and medium travel", description: "Distance and sound intensity." },
            { code: "B.3", name: "Simple series electrical circuits and switches", description: "Cells, wires, bulbs, buzzers, conductors and insulators." },
          ],
        },
      ],
    },
    {
      levelNumber: "5",
      levelLabel: "Year 5",
      levelSlug: "year-5",
      shortCode: "5",
      description: "Life cycles, properties and changes of materials, Earth and space, forces.",
      categories: [
        {
          categoryName: "A. Life Cycles and Human Development",
          topics: [
            { code: "A.1", name: "Life cycles of mammals, amphibians, insects, and birds", description: "Sexual and asexual reproduction in plants and animals." },
            { code: "A.2", name: "Changes as humans develop to old age (puberty and gestation)", description: "Growth milestones and physiological changes." },
          ],
        },
        {
          categoryName: "B. Earth, Space, Forces and Material Changes",
          topics: [
            { code: "B.1", name: "Movement of the Earth, Moon, and other planets relative to the Sun", description: "Day and night, seasons, solar system." },
            { code: "B.2", name: "Forces: Gravity, air resistance, water resistance, and friction", description: "Levers, pulleys, and gears." },
            { code: "B.3", name: "Reversible and irreversible chemical changes", description: "Dissolving, filtering, sieving, evaporating, rusting, burning." },
          ],
        },
      ],
    },
    {
      levelNumber: "6",
      levelLabel: "Year 6",
      levelSlug: "year-6",
      shortCode: "6",
      description: "Circulatory system, evolution and inheritance, light, and electricity circuits.",
      categories: [
        {
          categoryName: "A. Biology: Circulatory System and Evolution",
          topics: [
            { code: "A.1", name: "Human circulatory system: heart, blood vessels, and blood", description: "Impact of diet, exercise, and lifestyle on body function." },
            { code: "A.2", name: "Evolution and inheritance: fossils, adaptation, and variation", description: "Darwinian natural selection basics." },
          ],
        },
        {
          categoryName: "B. Physics: Light and Electricity",
          topics: [
            { code: "B.1", name: "Light travels in straight lines: reflection, refraction, shadows", description: "How the eye detects light." },
            { code: "B.2", name: "Electric circuits: brightness of bulbs and loudness of buzzers", description: "Voltage, cell count, and standard circuit diagram symbols." },
          ],
        },
      ],
    },
    {
      levelNumber: "7",
      levelLabel: "Year 7",
      levelSlug: "year-7",
      shortCode: "7",
      description: "KS3 General Science: Cells, Particles, Forces, and Energy.",
      categories: [
        {
          categoryName: "A. Cells and Human Reproduction",
          topics: [
            { code: "A.1", name: "Animal and plant cell structures and specialized cells", description: "Microscopy, nucleus, cytoplasm, cell membrane, chloroplasts, vacuole." },
            { code: "A.2", name: "Human reproduction, fertilization, and embryonic development", description: "Hormones, menstrual cycle, and gestation." },
          ],
        },
        {
          categoryName: "B. Particles, Elements and Chemical Reactions",
          topics: [
            { code: "B.1", name: "Particle model of solids, liquids, and gases", description: "Brownian motion, diffusion, gas pressure, expansion." },
            { code: "B.2", name: "Elements, compounds, and chemical formulae", description: "Periodic table symbols, naming compounds, word equations." },
            { code: "B.3", name: "Acids and Alkalis: pH scale and neutralization reactions", description: "Indicators, litmus, universal indicator, salt formation." },
          ],
        },
        {
          categoryName: "C. Forces and Energy Transfers",
          topics: [
            { code: "C.1", name: "Contact and non-contact forces: balanced and unbalanced forces", description: "Resultant forces, Hooke's law, weight = mass × gravity." },
            { code: "C.2", name: "Energy stores and transfers", description: "Kinetic, gravitational potential, chemical, thermal, conservation of energy." },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Year 8",
      levelSlug: "year-8",
      shortCode: "8",
      description: "KS3 General Science: Nutrition, Respiration, Reactivity, Waves, and Electromagnetism.",
      categories: [
        {
          categoryName: "A. Nutrition, Digestion and Respiration",
          topics: [
            { code: "A.1", name: "Balanced diet, nutrient testing, and digestive enzymes", description: "Amylase, protease, lipase, nutrient deficiencies." },
            { code: "A.2", name: "Aerobic and anaerobic cellular respiration", description: "Gas exchange system in lungs, alveoli, breathing mechanics." },
          ],
        },
        {
          categoryName: "B. The Reactivity Series and Earth Structure",
          topics: [
            { code: "B.1", name: "Reactivity series of metals and displacement reactions", description: "Reactions with water, acids, and oxygen." },
            { code: "B.2", name: "Carbon cycle, climate change, and recycling of materials", description: "Greenhouse effect, global warming, sustainable resources." },
          ],
        },
        {
          categoryName: "C. Waves, Light, Sound and Magnetism",
          topics: [
            { code: "C.1", name: "Light: Law of reflection, refraction, and the visible spectrum", description: "Lenses, prisms, dispersion, colour filters." },
            { code: "C.2", name: "Sound waves, frequency, amplitude, and the human ear", description: "Auditory range, oscilloscope traces, ultrasound." },
            { code: "C.3", name: "Magnetic fields and building electromagnets", description: "Field lines around bar magnets, solenoids, factors affecting electromagnet strength." },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Year 9",
      levelSlug: "year-9",
      shortCode: "9",
      description: "KS3 to GCSE Science transition: Genetics, Quantitative Chemistry, and Motion.",
      categories: [
        {
          categoryName: "A. Genetics, Natural Selection and Ecosystems",
          topics: [
            { code: "A.1", name: "DNA, chromosomes, genes, and genetic inheritance", description: "Punnett squares, dominant and recessive alleles." },
            { code: "A.2", name: "Ecology, bioaccumulation, and biodiversity conservation", description: "Sampling with quadrats and transects." },
          ],
        },
        {
          categoryName: "B. Chemical Bonding and Rates of Reaction",
          topics: [
            { code: "B.1", name: "Ionic, covalent, and metallic bonding basics", description: "Electron sharing and transfer, giant lattices." },
            { code: "B.2", name: "Measuring rates of reaction and collision theory", description: "Effect of temperature, concentration, surface area, and catalysts." },
          ],
        },
        {
          categoryName: "C. Electricity, Work Done, and Radioactive Decay",
          topics: [
            { code: "C.1", name: "Current, potential difference, and resistance (Ohm's Law: V = IR)", description: "Series and parallel circuits." },
            { code: "C.2", name: "Work done, power, and calculating efficiency", description: "Work = Force × distance; Efficiency = Useful / Total energy." },
          ],
        },
      ],
    },
  ],
};

export const ukBiologyData: SubjectCurriculumSeed = {
  countryCode: "gb",
  countryName: "United Kingdom",
  subjectSlug: "biology",
  subjectName: "Biology",
  systemLabel: "Year",
  description: "UK Biology Curriculum from Key Stage 3 through GCSE and A-Level Biology.",
  levels: [
    {
      levelNumber: "7",
      levelLabel: "Year 7",
      levelSlug: "year-7",
      shortCode: "7",
      description: "Cells, organ systems, and microscopic organisms.",
      categories: [
        {
          categoryName: "A. Cell Biology and Microscopy",
          topics: [
            { code: "A.1", name: "Eukaryotic cells (Plant & Animal) vs Prokaryotic cells", description: "Organelle functions: nucleus, mitochondria, ribosomes, chloroplasts." },
            { code: "A.2", name: "Specialized cells: Sperm, nerve, muscle, root hair, xylem", description: "Structure-function adaptations." },
            { code: "A.3", name: "Using light microscopes: slide preparation and calculating magnification", description: "Magnification = Image size / Real size." },
          ],
        },
        {
          categoryName: "B. Movement and Organ Systems",
          topics: [
            { code: "B.1", name: "Human skeletal and muscular systems: antagonistic muscle pairs", description: "Bones, joints, cartilage, tendons, and biomechanics." },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Year 8",
      levelSlug: "year-8",
      shortCode: "8",
      description: "Human physiology, respiration, photosynthesis, and ecosystems.",
      categories: [
        {
          categoryName: "A. Gas Exchange and Respiration",
          topics: [
            { code: "A.1", name: "Human respiratory system and gas exchange in alveoli", description: "Inhalation, exhalation, diaphragm action, and lung adaptations." },
            { code: "A.2", name: "Aerobic vs Anaerobic respiration in humans and yeast", description: "Lactic acid formation, fermentation, and oxygen debt." },
          ],
        },
        {
          categoryName: "B. Plant Biology and Photosynthesis",
          topics: [
            { code: "B.1", name: "Photosynthesis equation: Carbon dioxide + Water -> Glucose + Oxygen", description: "Leaf structure, stomata, guard cells, and light absorption." },
            { code: "B.2", name: "Ecology: Food webs, pyramid of numbers, and biomass", description: "Interdependence, predation, and trophic levels." },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Year 9",
      levelSlug: "year-9",
      shortCode: "9",
      description: "Cell transport, genetics, and infectious diseases.",
      categories: [
        {
          categoryName: "A. Cell Transport Mechanisms",
          topics: [
            { code: "A.1", name: "Diffusion: Concentration gradients, temperature, and surface area", description: "Gas exchange in gills, alveoli, and small intestine." },
            { code: "A.2", name: "Osmosis: Movement of water across selectively permeable membranes", description: "Turgor pressure, plasmolysis, and percentage mass change required practical." },
            { code: "A.3", name: "Active Transport: Movement against concentration gradients", description: "Mineral uptake in root hair cells and glucose absorption in gut." },
          ],
        },
        {
          categoryName: "B. Pathogens and Human Immunity",
          topics: [
            { code: "B.1", name: "Infectious diseases: Viruses, bacteria, fungi, and protists", description: "Measles, HIV, Salmonella, Gonorrhoea, Malaria." },
            { code: "B.2", name: "Human defence systems: Skin, mucus, stomach acid, and white blood cells", description: "Phagocytosis, antibodies, and antitoxins." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Year 10",
      levelSlug: "year-10",
      shortCode: "10",
      description: "GCSE Biology Year 1: Cell division, Organization, Infection, Bioenergetics.",
      categories: [
        {
          categoryName: "A. Cell Division and Stem Cells",
          topics: [
            { code: "A.1", name: "The Cell Cycle and Mitosis", description: "Chromosome replication, stages of mitosis, growth, and repair." },
            { code: "A.2", name: "Stem cells: Embryonic, adult, and plant meristem stem cells", description: "Therapeutic cloning, ethics, and medical applications." },
          ],
        },
        {
          categoryName: "B. Animal and Plant Organization",
          topics: [
            { code: "B.1", name: "Human digestive enzymes: Amylase, Protease, Lipase and Bile action", description: "Lock and key model, enzyme denaturation, pH and temperature." },
            { code: "B.2", name: "The heart, blood vessels (arteries, veins, capillaries), and cardiovascular disease", description: "Coronary heart disease, stents, statins, artificial valves." },
            { code: "B.3", name: "Plant tissues and transport: Transpiration and Translocation", description: "Xylem, phloem, factors affecting transpiration rate (potometer)." },
          ],
        },
        {
          categoryName: "C. Infection, Response, and Bioenergetics",
          topics: [
            { code: "C.1", name: "Monoclonal antibodies: production and diagnostic/therapeutic uses", description: "Hybridoma cells, pregnancy tests, and cancer targeting." },
            { code: "C.2", name: "Photosynthesis: Limiting factors (Light, CO2, Temperature)", description: "Inverse square law and required practical with pondweed." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Year 11",
      levelSlug: "year-11",
      shortCode: "11",
      description: "GCSE Biology Year 2: Homeostasis, Inheritance, Evolution, Ecology.",
      categories: [
        {
          categoryName: "A. Homeostasis and Response",
          topics: [
            { code: "A.1", name: "Human nervous system and reflex arcs", description: "Sensory, relay, and motor neurones, synapses, neurotransmitters." },
            { code: "A.2", name: "The brain and the eye (structure, function, and vision defects)", description: "Myopia, hyperopia, accommodation, cerebral cortex, cerebellum." },
            { code: "A.3", name: "Endocrine system: Blood glucose control, insulin, glucagon, diabetes", description: "Negative feedback mechanisms." },
            { code: "A.4", name: "Human water balance: Kidneys, nephrons, ADH hormone, and dialysis", description: "Ultrafiltration and selective reabsorption." },
          ],
        },
        {
          categoryName: "B. Inheritance, Variation and Evolution",
          topics: [
            { code: "B.1", name: "DNA structure, genetic code, and protein synthesis", description: "Nucleotide bases (A, T, C, G), transcription, and translation." },
            { code: "B.2", name: "Meiosis and sexual vs asexual reproduction", description: "Formation of haploid gametes and genetic variation." },
            { code: "B.3", name: "Genetic disorders (Cystic fibrosis, Polydactyly) and genetic screening", description: "Family pedigree charts and probability calculation." },
            { code: "B.4", name: "Selective breeding, genetic engineering, and cloning", description: "GM crops, insulin production via bacterial plasmids." },
          ],
        },
        {
          categoryName: "C. Ecology and Biodiversity",
          topics: [
            { code: "C.1", name: "Biotic and abiotic factors in ecosystems", description: "Competition, predator-prey cycles, and adaptations (extremophiles)." },
            { code: "C.2", name: "Carbon cycle and Water cycle in detail", description: "Decomposition and biogas generation." },
            { code: "C.3", name: "Global biodiversity, deforestation, peat bogs, and climate change", description: "Maintaining biodiversity and conservation programs." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Year 12",
      levelSlug: "year-12",
      shortCode: "12",
      description: "A-Level Biology Year 1: Biological Molecules, Cells, Exchange, and Genetics.",
      categories: [
        {
          categoryName: "A. Biological Molecules and Enzymes",
          topics: [
            { code: "A.1", name: "Carbohydrates, Lipids, and Proteins: structure and biochemical tests", description: "Condensation and hydrolysis reactions, glycosidic/peptide/ester bonds." },
            { code: "A.2", name: "Enzyme kinetics: Induced fit model, competitive & non-competitive inhibitors", description: "Vmax, Km, and allosteric regulation." },
            { code: "A.3", name: "DNA replication: Semi-conservative replication (Meselson-Stahl experiment)", description: "DNA polymerase and helicase." },
          ],
        },
        {
          categoryName: "B. Cell Structure, Transport and Immunity",
          topics: [
            { code: "B.1", name: "Ultrastructure of eukaryotic and prokaryotic cells and cell fractionation", description: "Differential centrifugation and organelle isolation." },
            { code: "B.2", name: "Cell membrane structure: Fluid mosaic model and transport mechanisms", description: "Co-transport of glucose and sodium in ileum epithelial cells." },
            { code: "B.3", name: "Cell-mediated and humoral immunity: B and T lymphocytes, ELISA test", description: "Clonal selection, memory cells, and antigen variability." },
          ],
        },
        {
          categoryName: "C. Exchange Surfaces and Genetic Diversity",
          topics: [
            { code: "C.1", name: "Gas exchange in fish (counter-current system) and insects (tracheal system)", description: "Fick's Law of diffusion." },
            { code: "C.2", name: "Mass transport in animals: Haemoglobin dissociation curves and Bohr effect", description: "Cardiac cycle and pressure changes." },
            { code: "C.3", name: "Meiosis, crossing over, independent segregation, and genetic diversity", description: "Index of diversity calculation: d = N(N - 1) / Σn(n - 1)." },
          ],
        },
      ],
    },
    {
      levelNumber: "13",
      levelLabel: "Year 13",
      levelSlug: "year-13",
      shortCode: "13",
      description: "A-Level Biology Year 2: Energy Transfers, Homeostasis, Genetics, and Gene Expression.",
      categories: [
        {
          categoryName: "A. Photosynthesis and Respiration",
          topics: [
            { code: "A.1", name: "Light-dependent and Light-independent reactions of photosynthesis (Calvin cycle)", description: "Photophosphorylation, photolysis, RuBisCO, GP, TP, and RuBP." },
            { code: "A.2", name: "Glycolysis, Link reaction, Krebs cycle, and Oxidative phosphorylation", description: "Electron transport chain, chemiosmosis, and ATP synthase." },
          ],
        },
        {
          categoryName: "B. Nervous Coordination, Muscles and Homeostasis",
          topics: [
            { code: "B.1", name: "Action potentials, resting potential, and saltatory conduction in axons", description: "Voltage-gated Na+/K+ channels and refractory period." },
            { code: "B.2", name: "Synaptic transmission: Cholinergic synapses and summation", description: "Spatial and temporal summation, inhibitory synapses." },
            { code: "B.3", name: "Sliding filament theory of muscle contraction", description: "Actin, myosin, tropomyosin, calcium ions, and phosphocreatine." },
            { code: "B.4", name: "Control of blood glucose and osmoregulation by the kidneys", description: "Second messenger model (cAMP) and Loop of Henle counter-current multiplier." },
          ],
        },
        {
          categoryName: "C. Population Genetics, Gene Technologies and Epigenetics",
          topics: [
            { code: "C.1", name: "Hardy-Weinberg principle: p2 + 2pq + q2 = 1", description: "Allele frequency calculation and evolutionary pressures." },
            { code: "C.2", name: "Gene expression: Transcription factors, RNA interference (siRNA), epigenetics", description: "DNA methylation and histone acetylation." },
            { code: "C.3", name: "Recombinant DNA technology: PCR, gel electrophoresis, gene therapy, CRISPR", description: "Reverse transcriptase, restriction endonucleases, DNA probes." },
          ],
        },
      ],
    },
  ],
};

export const ukChemistryData: SubjectCurriculumSeed = {
  countryCode: "gb",
  countryName: "United Kingdom",
  subjectSlug: "chemistry",
  subjectName: "Chemistry",
  systemLabel: "Year",
  description: "UK Chemistry Curriculum covering Physical, Inorganic, and Organic Chemistry from KS3 to A-Levels.",
  levels: [
    {
      levelNumber: "7",
      levelLabel: "Year 7",
      levelSlug: "year-7",
      shortCode: "7",
      description: "Particles, mixtures, separation techniques, acids and alkalis.",
      categories: [
        {
          categoryName: "A. Particles and States of Matter",
          topics: [
            { code: "A.1", name: "Particle arrangement and kinetic theory in solids, liquids, and gases", description: "Changes of state, energy absorption/release." },
            { code: "A.2", name: "Pure substances and mixtures: Melting and boiling point identification", description: "Sharp melting points of pure elements/compounds." },
          ],
        },
        {
          categoryName: "B. Separation Techniques and Acids",
          topics: [
            { code: "B.1", name: "Filtration, crystallisation, simple distillation, and chromatography", description: "Rf values and lab separation practicals." },
            { code: "B.2", name: "Acids, alkalis, pH scale, and neutralisation", description: "Acid + Alkali -> Salt + Water." },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Year 8",
      levelSlug: "year-8",
      shortCode: "8",
      description: "Periodic table trends, chemical reactions, and Earth's resources.",
      categories: [
        {
          categoryName: "A. Elements, Compounds and the Periodic Table",
          topics: [
            { code: "A.1", name: "Metals and non-metals: Physical and chemical properties", description: "Electrical/thermal conductivity, malleability, acid-base oxides." },
            { code: "A.2", name: "Group 1 (Alkali metals) and Group 7 (Halogens) trends", description: "Reactivity trends down Group 1 and up Group 7." },
          ],
        },
        {
          categoryName: "B. Types of Chemical Reactions",
          topics: [
            { code: "B.1", name: "Combustion, thermal decomposition, and conservation of mass", description: "Word and balanced symbol equations." },
            { code: "B.2", name: "Exothermic and endothermic chemical reactions", description: "Energy changes in hand warmers and cold packs." },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Year 9",
      levelSlug: "year-9",
      shortCode: "9",
      description: "Atomic structure, electronic configuration, bonding, and quantitative chemistry.",
      categories: [
        {
          categoryName: "A. Atomic Structure and Periodic Table",
          topics: [
            { code: "A.1", name: "Protons, neutrons, electrons, atomic number, and mass number", description: "Calculate subatomic particles in atoms and ions." },
            { code: "A.2", name: "Isotopes and calculating relative atomic mass (Ar)", description: "Ar = Σ(abundance × mass) / 100." },
            { code: "A.3", name: "History of the atom: Dalton, Thomson plum pudding, Rutherford, Bohr, Chadwick", description: "Alpha particle scattering experiment." },
          ],
        },
        {
          categoryName: "B. Chemical Bonding Foundations",
          topics: [
            { code: "B.1", name: "Ionic bonding: Dot-and-cross diagrams of metal and non-metal compounds", description: "Giant ionic lattices and high melting points." },
            { code: "B.2", name: "Covalent bonding: Simple molecular substances vs giant covalent structures", description: "Diamond, graphite, graphene, fullerenes." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Year 10",
      levelSlug: "year-10",
      shortCode: "10",
      description: "GCSE Chemistry Year 1: Quantitative Chemistry, Chemical Changes, Energy Changes.",
      categories: [
        {
          categoryName: "A. Quantitative Chemistry (Calculations)",
          topics: [
            { code: "A.1", name: "The Mole concept, Avogadro's constant (6.02 × 1023), and Moles = Mass / Mr", description: "Reacting mass calculations and limiting reactants." },
            { code: "A.2", name: "Concentration in mol/dm3 and g/dm3: Concentration = Moles / Volume", description: "Titration calculations and required practical." },
            { code: "A.3", name: "Percentage yield and Atom economy calculations", description: "Industrial sustainability and reaction efficiency." },
          ],
        },
        {
          categoryName: "B. Chemical and Energy Changes",
          topics: [
            { code: "B.1", name: "Reactions of acids with metals, metal oxides, hydroxides, and carbonates", description: "Preparing pure dry crystals of a soluble salt." },
            { code: "B.2", name: "Electrolysis of molten ionic compounds and aqueous solutions", description: "Extraction of Aluminium using cryolite; half equations at anode and cathode." },
            { code: "B.3", name: "Bond energy calculations: ΔH = Bonds broken - Bonds made", description: "Reaction profile diagrams and activation energy." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Year 11",
      levelSlug: "year-11",
      shortCode: "11",
      description: "GCSE Chemistry Year 2: Rates, Organic Chemistry, Analysis, Earth's Atmosphere.",
      categories: [
        {
          categoryName: "A. Rates of Reaction and Reversible Reactions",
          topics: [
            { code: "A.1", name: "Collision theory, Maxwell-Boltzmann curves, and catalyst mechanisms", description: "Disappearing cross and gas collection practicals." },
            { code: "A.2", name: "Reversible reactions and Le Chatelier's Principle", description: "Effect of temperature, pressure, and concentration on dynamic equilibrium." },
            { code: "A.3", name: "The Haber Process: N2 + 3H2 ⇌ 2NH3 under industrial compromises", description: "450°C, 200 atm, and iron catalyst." },
          ],
        },
        {
          categoryName: "B. Organic Chemistry",
          topics: [
            { code: "B.1", name: "Crude oil, fractional distillation, and cracking of alkanes to alkenes", description: "General formula CnH2n+2 and CnH2n." },
            { code: "B.2", name: "Reactions of alkenes: Addition reactions with halogens, hydrogen, and steam", description: "Bromine water test for unsaturation." },
            { code: "B.3", name: "Alcohols, carboxylic acids, esters, and addition/condensation polymerisation", description: "Functional groups -OH, -COOH, -COO-." },
          ],
        },
        {
          categoryName: "C. Chemical Analysis and Earth Chemistry",
          topics: [
            { code: "C.1", name: "Flame tests and test for positive/negative ions (halides, sulfates, carbonates)", description: "Precipitation reactions with sodium hydroxide." },
            { code: "C.2", name: "Potable water production, desalination, and waste water treatment", description: "Life cycle assessments (LCAs)." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Year 12",
      levelSlug: "year-12",
      shortCode: "12",
      description: "A-Level Chemistry Year 1: Physical, Inorganic, and Organic Chemistry.",
      categories: [
        {
          categoryName: "A. Physical Chemistry (A-Level)",
          topics: [
            { code: "A.1", name: "Atomic orbitals (s, p, d, f), electronic configurations, and ionisation energies", description: "Successive ionisation energy graphs and sub-shell evidence." },
            { code: "A.2", name: "Shapes of molecules: VSEPR theory (Linear, Trigonal planar, Tetrahedral, Octahedral)", description: "Bond angles and lone pair repulsions." },
            { code: "A.3", name: "Energetics: Hess's Law cycles and Enthalpies of formation / combustion", description: "Calorimetry calculations: q = mcΔT." },
            { code: "A.4", name: "Equilibrium constant Kc and gas equilibrium Kp", description: "Calculate equilibrium concentrations and units." },
          ],
        },
        {
          categoryName: "B. Organic Chemistry Mechanisms",
          topics: [
            { code: "B.1", name: "Free radical substitution in alkanes (Initiation, Propagation, Termination)", description: "Chlorination of methane mechanism." },
            { code: "B.2", name: "Electrophilic addition in alkenes with HBr, H2SO4, and Br2", description: "Carbocation stability and Markovnikov's rule." },
            { code: "B.3", name: "Nucleophilic substitution and elimination in halogenoalkanes", description: "SN1 and SN2 pathways." },
            { code: "B.4", name: "Infrared (IR) spectroscopy and Mass spectrometry (TOF)", description: "Deduce organic structure from spectral data." },
          ],
        },
      ],
    },
    {
      levelNumber: "13",
      levelLabel: "Year 13",
      levelSlug: "year-13",
      shortCode: "13",
      description: "A-Level Chemistry Year 2: Thermodynamics, Transition Metals, and Organic Synthesis.",
      categories: [
        {
          categoryName: "A. Thermodynamics, Rates and Acids/Bases",
          topics: [
            { code: "A.1", name: "Born-Haber cycles, lattice enthalpy, entropy (ΔS), and Gibbs free energy (ΔG)", description: "Spontaneity and feasible temperatures: ΔG = ΔH - TΔS." },
            { code: "A.2", name: "Rate equations, orders of reaction (0, 1st, 2nd), and Arrhenius equation", description: "k = Ae^(-Ea/RT) and ln(k) vs 1/T plots." },
            { code: "A.3", name: "Acids, bases, pH curves, buffer solutions, Ka, pKa, and Kw", description: "Calculate pH of strong/weak acids and buffer solutions." },
          ],
        },
        {
          categoryName: "B. Transition Metals and Coordination Complexes",
          topics: [
            { code: "B.1", name: "Ligands, coordination number, and complex ion shapes (Octahedral, Square planar)", description: "Monodentate, bidentate, and multidentate ligands (EDTA4-)." },
            { code: "B.2", name: "Origin of colour in transition metal complexes: d-orbital splitting", description: "ΔE = hν = hc/λ." },
            { code: "B.3", name: "Variable oxidation states and catalytic properties (homo- & heterogeneous)", description: "Contact process and autocatalysis." },
          ],
        },
        {
          categoryName: "C. Advanced Organic Chemistry and NMR",
          topics: [
            { code: "C.1", name: "Aromatic chemistry: Electrophilic substitution of benzene (Nitration, Friedel-Crafts)", description: "Delocalised ring stability vs Kekule structure." },
            { code: "C.2", name: "Aldehydes, Ketones, Carboxylic acid derivatives, and Amines", description: "Nucleophilic addition-elimination mechanisms." },
            { code: "C.3", name: "1H and 13C NMR spectroscopy, splitting patterns (n+1 rule), and chemical shift", description: "Structural determination of complex organic molecules." },
          ],
        },
      ],
    },
  ],
};

export const ukPhysicsData: SubjectCurriculumSeed = {
  countryCode: "gb",
  countryName: "United Kingdom",
  subjectSlug: "physics",
  subjectName: "Physics",
  systemLabel: "Year",
  description: "UK Physics Curriculum covering Mechanics, Waves, Electricity, Magnetism, and Astrophysics.",
  levels: [
    {
      levelNumber: "7",
      levelLabel: "Year 7",
      levelSlug: "year-7",
      shortCode: "7",
      description: "Forces, motion, energy stores, sound and light.",
      categories: [
        {
          categoryName: "A. Forces and Motion",
          topics: [
            { code: "A.1", name: "Measuring forces using newton meters and understanding friction/drag", description: "Balanced and unbalanced forces on moving objects." },
            { code: "A.2", name: "Speed calculations: Speed = Distance / Time", description: "Interpreting distance-time graphs." },
          ],
        },
        {
          categoryName: "B. Energy and Waves",
          topics: [
            { code: "B.1", name: "Energy stores: Thermal, chemical, kinetic, gravitational potential, elastic", description: "Energy conservation in simple mechanical systems." },
            { code: "B.2", name: "Light reflection in plane mirrors and pinhole camera models", description: "Ray diagrams and angle of incidence = angle of reflection." },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Year 8",
      levelSlug: "year-8",
      shortCode: "8",
      description: "Electricity, magnetism, pressure, thermal transfer, and space.",
      categories: [
        {
          categoryName: "A. Electricity and Magnetism",
          topics: [
            { code: "A.1", name: "Series and parallel circuits: Current and voltage distribution", description: "Ammeters in series, voltmeters in parallel." },
            { code: "A.2", name: "Magnetic fields and building simple electromagnets", description: "Plotting magnetic field lines with a compass." },
          ],
        },
        {
          categoryName: "B. Heat Transfer, Pressure, and Space Physics",
          topics: [
            { code: "B.1", name: "Conduction, Convection, and Thermal Radiation (Infrared)", description: "Insulation experiments and vacuum flask design." },
            { code: "B.2", name: "Pressure in fluids: Pressure = Force / Area", description: "Hydraulic systems and atmospheric pressure." },
            { code: "B.3", name: "The solar system, seasons, lunar phases, and eclipses", description: "Orbital periods of planets and gravity in space." },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Year 9",
      levelSlug: "year-9",
      shortCode: "9",
      description: "Kinematics, electrical resistance, density, and atomic physics.",
      categories: [
        {
          categoryName: "A. Motion, Newton's Laws and Work",
          topics: [
            { code: "A.1", name: "Velocity-time graphs: Acceleration and distance travelled", description: "Acceleration = Δv / t; Area under graph = distance." },
            { code: "A.2", name: "Newton's First and Second Laws: F = m × a", description: "Inertia, mass, and acceleration relationships." },
          ],
        },
        {
          categoryName: "B. Electrical Resistance and Density",
          topics: [
            { code: "B.1", name: "Ohm's Law: V = I × R and I-V characteristics of components", description: "Filament lamps, diodes, thermistors, LDRs." },
            { code: "B.2", name: "Density: Density = Mass / Volume required practical", description: "Displacement can (Eureka can) for irregular solids." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Year 10",
      levelSlug: "year-10",
      shortCode: "10",
      description: "GCSE Physics Year 1: Energy, Electricity, Particle Model, Atomic Structure.",
      categories: [
        {
          categoryName: "A. Energy Stores and Conservation",
          topics: [
            { code: "A.1", name: "Kinetic energy (1/2 mv2) and Gravitational potential energy (mgh)", description: "Calculate mechanical energy transfers." },
            { code: "A.2", name: "Power = Energy / Time = Work / Time", description: "Efficiency = Useful power output / Total power input." },
            { code: "A.3", name: "Specific heat capacity (ΔE = mcΔθ) required practical", description: "Measure energy absorbed by blocks of metal." },
          ],
        },
        {
          categoryName: "B. Electricity and Particle Model",
          topics: [
            { code: "B.1", name: "National Grid, step-up and step-down transformers", description: "Transmission at high voltage to minimize thermal losses: P = I2R." },
            { code: "B.2", name: "Specific latent heat (E = mL) of fusion and vaporisation", description: "Heating and cooling curves analysis." },
            { code: "B.3", name: "Internal energy and Boyle's Law: p × V = constant", description: "Gas pressure and temperature (Kelvin scale)." },
          ],
        },
        {
          categoryName: "C. Radioactivity and Nuclear Physics",
          topics: [
            { code: "C.1", name: "Alpha (α), Beta (β), and Gamma (γ) radiation properties", description: "Ionising power, penetration, and decay equations." },
            { code: "C.2", name: "Radioactive half-life calculations from decay curves", description: "Background radiation, contamination vs irradiation." },
            { code: "C.3", name: "Nuclear fission vs Nuclear fusion", description: "Uranium-235 chain reactions in reactors vs stars." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Year 11",
      levelSlug: "year-11",
      shortCode: "11",
      description: "GCSE Physics Year 2: Forces, Waves, Magnetism, Space Physics.",
      categories: [
        {
          categoryName: "A. Forces and Momentum",
          topics: [
            { code: "A.1", name: "Vectors vs Scalars, and resolving forces into perpendicular components", description: "Free body diagrams." },
            { code: "A.2", name: "Hooke's Law: Force = spring constant × extension (F = kx)", description: "Elastic potential energy = 1/2 kx2 and limit of proportionality." },
            { code: "A.3", name: "Momentum = Mass × Velocity (p = mv) and conservation of momentum", description: "Impact forces and vehicle safety (seatbelts, crumple zones)." },
          ],
        },
        {
          categoryName: "B. Waves and Electromagnetic Spectrum",
          topics: [
            { code: "B.1", name: "Transverse vs Longitudinal waves: Wave equation v = f × λ", description: "Ripple tank and standing wave practicals." },
            { code: "B.2", name: "Electromagnetic Spectrum: Radio, Microwave, IR, Visible, UV, X-ray, Gamma", description: "Uses and hazards across the EM spectrum." },
            { code: "B.3", name: "Lenses, magnification, and Ray diagrams for convex/concave lenses", description: "Real vs virtual, magnified vs diminished images." },
          ],
        },
        {
          categoryName: "C. Electromagnetism and Space Physics",
          topics: [
            { code: "C.1", name: "Motor effect, Fleming's Left-Hand Rule, and Electric motors", description: "Force = B × I × L." },
            { code: "C.2", name: "Electromagnetic induction, dynamos, and alternators", description: "Lenz's Law and AC generator design." },
            { code: "C.3", name: "Life cycle of stars (Protostar, Main sequence, Red giant, Supernova, Black hole)", description: "Red-shift, expanding universe, and Big Bang theory evidence (CMBR)." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Year 12",
      levelSlug: "year-12",
      shortCode: "12",
      description: "A-Level Physics Year 1: Particles, Quantum, Waves, Mechanics, Electricity.",
      categories: [
        {
          categoryName: "A. Particles, Radiation and Quantum Phenomena",
          topics: [
            { code: "A.1", name: "Constituents of the atom, specific charge, and strong nuclear force", description: "Antiparticles, annihilation, and pair production." },
            { code: "A.2", name: "Quarks and leptons: Baryons, mesons, and conservation laws", description: "Beta minus and beta plus decay at quark level." },
            { code: "A.3", name: "Photoelectric effect: Work function, threshold frequency, Einstein equation", description: "hf = Φ + Ek(max) and wave-particle duality (de Broglie wavelength: λ = h/p)." },
          ],
        },
        {
          categoryName: "B. Waves and Optics",
          topics: [
            { code: "B.1", name: "Stationary waves on strings and air columns (nodes and antinodes)", description: "Harmonics and fundamental frequencies." },
            { code: "B.2", name: "Interference: Young's double-slit experiment (w = λD/s) and diffraction gratings", description: "d sin θ = nλ." },
            { code: "B.3", name: "Refraction, Snell's Law, and total internal reflection in optical fibres", description: "n1 sin θ1 = n2 sin θ2, modal dispersion." },
          ],
        },
        {
          categoryName: "C. Mechanics and Materials",
          topics: [
            { code: "C.1", name: "Moments, center of mass, and conditions for static equilibrium", description: "Couples and principle of moments." },
            { code: "C.2", name: "Stress, Strain, and Young Modulus: E = (F/A) / (ΔL/L)", description: "Stress-strain curves, tensile strength, yield point." },
          ],
        },
      ],
    },
    {
      levelNumber: "13",
      levelLabel: "Year 13",
      levelSlug: "year-13",
      shortCode: "13",
      description: "A-Level Physics Year 2: Circular Motion, Fields, Nuclear, and Astrophysics.",
      categories: [
        {
          categoryName: "A. Circular Motion and Simple Harmonic Motion (SHM)",
          topics: [
            { code: "A.1", name: "Centripetal acceleration (a = v2/r) and centripetal force (F = mv2/r)", description: "Angular velocity (ω = 2πf) and banked tracks." },
            { code: "A.2", name: "Simple harmonic motion: a = -ω2x, displacement, velocity, energy exchanges", description: "Mass-spring systems and simple pendulums." },
            { code: "A.3", name: "Free and forced vibrations, resonance, and damping", description: "Bridges, buildings, and critical damping applications." },
          ],
        },
        {
          categoryName: "B. Gravitational, Electric and Magnetic Fields",
          topics: [
            { code: "B.1", name: "Newton's law of gravitation and gravitational field strength: g = GM/r2", description: "Gravitational potential V = -GM/r, orbital speed, escape velocity." },
            { code: "B.2", name: "Coulomb's law, electric field strength, and electric potential", description: "F = (1/4πε0) × (q1q2/r2) and comparison with gravity." },
            { code: "B.3", name: "Capacitance (C = Q/V), energy stored, and RC exponential discharge curves", description: "Q = Q0 e^(-t/RC) and time constant τ = RC." },
            { code: "B.4", name: "Magnetic flux (Φ = BA), flux linkage (NΦ), Faraday's and Lenz's Laws", description: "Induced EMF = -N(ΔΦ/Δt) and AC generators." },
          ],
        },
        {
          categoryName: "C. Nuclear Physics and Astrophysics",
          topics: [
            { code: "C.1", name: "Rutherford scattering and nuclear radius (R = R0 A1/3)", description: "Nuclear density calculation." },
            { code: "C.2", name: "Mass defect and nuclear binding energy: E = mc2", description: "Binding energy per nucleon curve." },
            { code: "C.3", name: "Astronomical telescopes, stellar classification, and Hubble's Law (v = H0 d)", description: "Black body radiation, Wien's displacement law, Stefan-Boltzmann law." },
          ],
        },
      ],
    },
  ],
};

export const usaEnglishData: SubjectCurriculumSeed = {
  countryCode: "us",
  countryName: "USA",
  subjectSlug: "english",
  subjectName: "English Language Arts",
  systemLabel: "Grade",
  description: "Comprehensive United States English Language Arts (ELA) Curriculum Framework across Grades 1–12, synthesizing Common Core State Standards and state-specific frameworks.",
  levels: [
    {
      levelNumber: "1",
      levelLabel: "Grade 1",
      levelSlug: "grade-1",
      shortCode: "1",
      description: "Foundational reading, writing, and early communication skills for Grade 1.",
      categories: [
        {
          categoryName: "A. Reading Foundations",
          topics: [
            { code: "A.1", name: "Phonological awareness: rhyme, syllables, onset-rime, phoneme blending, segmentation, and substitution", description: "Master phoneme manipulation, blending, and rhyming patterns." },
            { code: "A.2", name: "Letter-sound correspondences; short and long vowels; consonant blends and digraphs", description: "Recognize sound-spelling patterns and common digraphs." },
            { code: "A.3", name: "Decode regularly spelled one-syllable words; recognize common high-frequency words", description: "Read single-syllable words and sight words with automaticity." },
            { code: "A.4", name: "Read grade-level text accurately, with attention to phrasing, expression, and self-correction", description: "Develop oral reading fluency and self-monitoring strategies." },
          ],
        },
        {
          categoryName: "B. Literature and Informational Text",
          topics: [
            { code: "B.1", name: "Ask and answer questions about key details in a text", description: "Demonstrate understanding of main ideas and explicit text details." },
            { code: "B.2", name: "Retell stories and identify characters, setting, major events, and lesson or message", description: "Analyze story elements and central message." },
            { code: "B.3", name: "Identify topic and supporting details in informational text; use headings and illustrations", description: "Locate key facts using informational text features." },
            { code: "B.4", name: "Describe connections between words, images, and ideas; compare characters or experiences", description: "Compare story characters and connect text illustrations to ideas." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Write opinion pieces naming a topic/book and giving a reason", description: "State preferences and support with clear reasons." },
            { code: "C.2", name: "Write informative pieces naming a topic and supplying facts", description: "Compose informational text with factual statements." },
            { code: "C.3", name: "Write narratives with two or more sequenced events, details, temporal words, and closure", description: "Sequence narrative events using time-order words." },
            { code: "C.4", name: "Participate in shared research; gather information from provided sources and recall experiences", description: "Conduct group inquiry and gather notes from texts." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Participate in conversations, follow discussion rules, build on others' comments, and ask questions", description: "Engage in collaborative classroom discussions." },
            { code: "D.2", name: "Describe people, places, things, and events with relevant details; speak audibly", description: "Deliver clear oral descriptions with expressive detail." },
            { code: "D.3", name: "Use complete sentences, nouns, verbs, adjectives, and basic subject-verb agreement", description: "Apply foundational grammar and parts of speech." },
            { code: "D.4", name: "Apply capitalization, end punctuation, spelling patterns, and context clues for word meaning", description: "Apply conventions of standard English in writing and vocabulary." },
          ],
        },
      ],
    },
    {
      levelNumber: "2",
      levelLabel: "Grade 2",
      levelSlug: "grade-2",
      shortCode: "2",
      description: "Developing fluency, text structure comprehension, and multi-paragraph writing for Grade 2.",
      categories: [
        {
          categoryName: "A. Reading Foundations",
          topics: [
            { code: "A.1", name: "Decode regularly spelled two-syllable words and words with common prefixes and suffixes", description: "Apply morphological knowledge in decoding." },
            { code: "A.2", name: "Recognize and use vowel teams, r-controlled vowels, and spelling-sound patterns", description: "Identify complex vowel patterns." },
            { code: "A.3", name: "Read grade-level text with accuracy, rate, expression, and comprehension", description: "Fluent oral reading with comprehension monitoring." },
            { code: "A.4", name: "Use context and word parts to confirm or correct word recognition", description: "Self-correct and confirm meaning using context." },
          ],
        },
        {
          categoryName: "B. Literature and Informational Text",
          topics: [
            { code: "B.1", name: "Describe how characters respond to major events and challenges; identify central message or lesson", description: "Analyze character reactions and thematic takeaways." },
            { code: "B.2", name: "Describe story structure and how beginning, middle, and end connect", description: "Understand chronological structure in literature." },
            { code: "B.3", name: "Identify main topic and focus; explain how paragraphs and specific details support it", description: "Determine paragraph focus in non-fiction texts." },
            { code: "B.4", name: "Use captions, bold print, glossaries, indexes, and diagrams to locate information; compare accounts", description: "Extract data using informational reference tools." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Develop opinion writing with reasons, linking words, and a concluding statement", description: "Structure opinion paragraphs with connective words." },
            { code: "C.2", name: "Write informative texts with a topic, facts, definitions, and closure", description: "Organize informational topics with definitions." },
            { code: "C.3", name: "Write narratives with elaborated events, dialogue, temporal words, and a conclusion", description: "Craft narratives incorporating early dialogue and transitions." },
            { code: "C.4", name: "Participate in shared research, take notes from sources, and report findings", description: "Collaborative research and note-taking." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Engage in collaborative discussions; ask for clarification and recount key ideas", description: "Active listening and conversational exchange." },
            { code: "D.2", name: "Give short presentations using complete sentences and relevant details", description: "Oral reporting with clarity and appropriate pacing." },
            { code: "D.3", name: "Use collective nouns, irregular plurals, past-tense verbs, adjectives, and compound sentences", description: "Expanded grammar and syntax structures." },
            { code: "D.4", name: "Apply commas in greetings/closings, apostrophes, capitalization, spelling, and reference tools", description: "Standard punctuation, apostrophes, and dictionary skills." },
          ],
        },
      ],
    },
    {
      levelNumber: "3",
      levelLabel: "Grade 3",
      levelSlug: "grade-3",
      shortCode: "3",
      description: "Critical reading, structured essay paragraphs, and vocabulary morphology for Grade 3.",
      categories: [
        {
          categoryName: "A. Reading Foundations",
          topics: [
            { code: "A.1", name: "Decode multisyllabic words using syllable patterns, prefixes, suffixes, and roots", description: "Master multisyllabic decoding strategies." },
            { code: "A.2", name: "Read grade-level prose and poetry with accuracy, appropriate rate, and expression", description: "Read poetry and prose fluently with proper prosody." },
            { code: "A.3", name: "Use context, morphology, and reference materials to determine word meaning", description: "Investigate root words, prefixes, and suffixes." },
            { code: "A.4", name: "Monitor comprehension and reread or use strategies when meaning breaks down", description: "Active comprehension repair strategies." },
          ],
        },
        {
          categoryName: "B. Literature and Informational Text",
          topics: [
            { code: "B.1", name: "Refer to details to explain theme, character traits, motivation, and sequence", description: "Use text evidence for character analysis and theme." },
            { code: "B.2", name: "Distinguish own point of view from that of a narrator or character", description: "Understand author and narrator perspectives." },
            { code: "B.3", name: "Determine main idea and explain how key details support it; summarize objectively", description: "Identify central ideas and write objective summaries." },
            { code: "B.4", name: "Describe relationships among events, ideas, and concepts; interpret text features and illustrations", description: "Cause-effect and sequence relationships in non-fiction." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Write opinion pieces with reasons, linking words, and a concluding section", description: "Formulate claims supported by logical reasons." },
            { code: "C.2", name: "Write informative/explanatory texts with grouped information, facts, definitions, and illustrations", description: "Organize explanatory essays into structured paragraphs." },
            { code: "C.3", name: "Write narratives with dialogue, description, event sequence, and a sense of closure", description: "Develop creative stories with character dialogue." },
            { code: "C.4", name: "Conduct short research projects, take notes, sort evidence, and cite source titles", description: "Gather evidence from multiple sources and cite titles." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Build on others' ideas in discussions and explain thinking clearly", description: "Express and defend personal thinking in seminars." },
            { code: "D.2", name: "Report on a topic with organized facts, relevant details, and appropriate volume", description: "Structured oral presentations." },
            { code: "D.3", name: "Use parts of speech, subject-verb/pronoun agreement, verb tenses, and varied sentence types", description: "Accurate grammatical syntax and agreement rules." },
            { code: "D.4", name: "Use prefixes, suffixes, roots, literal/nonliteral language, punctuation, and spelling conventions", description: "Understand idioms, figurative phrases, and conventions." },
          ],
        },
      ],
    },
    {
      levelNumber: "4",
      levelLabel: "Grade 4",
      levelSlug: "grade-4",
      shortCode: "4",
      description: "Analytical reading, evidence citation, and multi-paragraph composition for Grade 4.",
      categories: [
        {
          categoryName: "A. Reading Foundations",
          topics: [
            { code: "A.1", name: "Read increasingly complex grade-level texts fluently and independently", description: "Sustain reading stamina with complex literary and informational texts." },
            { code: "A.2", name: "Use word roots, affixes, syllabication, and context to determine unfamiliar words", description: "Etymology and structural analysis." },
            { code: "A.3", name: "Consult print and digital references to clarify pronunciation, meaning, and nuance", description: "Use glossaries, thesauri, and digital dictionaries." },
            { code: "A.4", name: "Use comprehension strategies to monitor, question, infer, and summarize", description: "Deep inference making and synthesis." },
          ],
        },
        {
          categoryName: "B. Literature and Informational Text",
          topics: [
            { code: "B.1", name: "Explain theme using details; describe character, setting, and event development", description: "Analyze literary devices, setting, and thematic development." },
            { code: "B.2", name: "Compare first- and third-person narration and explain how point of view shapes a text", description: "Evaluate point of view and narrative perspective." },
            { code: "B.3", name: "Determine main ideas, summarize, and explain how evidence supports an author's points", description: "Evaluate an author's claims and supporting evidence." },
            { code: "B.4", name: "Interpret timelines, charts, diagrams, text structures, and accounts of the same event", description: "Compare firsthand and secondhand accounts." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Develop organized opinion essays with reasons, evidence, linking words, and conclusion", description: "Draft multi-paragraph opinion essays." },
            { code: "C.2", name: "Write explanatory pieces with clear sections, domain vocabulary, facts, and examples", description: "Write informative texts with domain-specific vocabulary." },
            { code: "C.3", name: "Craft narratives with dialogue, pacing, description, and a coherent sequence", description: "Pacing and character description in narrative writing." },
            { code: "C.4", name: "Conduct research using relevant sources; take notes, paraphrase, and organize information", description: "Paraphrase information without plagiarizing." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Participate in discussions, pose questions, and refer to evidence when explaining ideas", description: "Cite evidence in group discussions." },
            { code: "D.2", name: "Present organized information with appropriate pacing, volume, and visuals", description: "Use audio-visual aids in oral presentations." },
            { code: "D.3", name: "Use relative pronouns, progressive verbs, prepositional phrases, and complete sentences", description: "Complex sentence construction." },
            { code: "D.4", name: "Apply capitalization, punctuation, spelling, and vocabulary strategies to edit and revise", description: "Peer review, revision, and editing conventions." },
          ],
        },
      ],
    },
    {
      levelNumber: "5",
      levelLabel: "Grade 5",
      levelSlug: "grade-5",
      shortCode: "5",
      description: "Synthesis across texts, argument writing, and advanced grammar for Grade 5.",
      categories: [
        {
          categoryName: "A. Reading Foundations",
          topics: [
            { code: "A.1", name: "Read grade-level complex texts independently and fluently", description: "Read grade 5 complexity texts with automaticity and deep comprehension." },
            { code: "A.2", name: "Use morphology, context, and reference tools to interpret academic and domain-specific vocabulary", description: "Greek and Latin roots and affixes." },
            { code: "A.3", name: "Explain figurative language, idioms, and word relationships", description: "Analyze similes, metaphors, hyperboles, and imagery." },
            { code: "A.4", name: "Summarize and synthesize information while distinguishing key ideas from details", description: "Synthesize central themes across multiple texts." },
          ],
        },
        {
          categoryName: "B. Literature and Informational Text",
          topics: [
            { code: "B.1", name: "Compare themes, settings, and plots across stories and cultures", description: "Comparative literature and cultural perspectives." },
            { code: "B.2", name: "Explain how a narrator's or speaker's perspective influences description and events", description: "Analyze authorial voice and bias." },
            { code: "B.3", name: "Analyze how reasons and evidence support points in informational texts", description: "Assess the validity of informational claims." },
            { code: "B.4", name: "Integrate information from several sources and interpret diagrams, multimedia, and text structures", description: "Synthesize multimodal information." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Write arguments with logically ordered claims, reasons, evidence, and a conclusion", description: "Structured argumentative writing with claims and evidence." },
            { code: "C.2", name: "Develop informative texts with precise language, domain vocabulary, and coherent organization", description: "Expository writing with formatting, headings, and technical terms." },
            { code: "C.3", name: "Write narratives with effective technique, dialogue, transitions, and descriptive details", description: "Advanced storytelling with sensory imagery." },
            { code: "C.4", name: "Research a topic using multiple sources; quote or paraphrase, summarize, and document sources", description: "Bibliography formatting and direct quotation citations." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Participate in discussions by building on others' ideas and expressing agreement or disagreement respectfully", description: "Constructive academic discourse." },
            { code: "D.2", name: "Summarize information presented orally or through media and identify supporting evidence", description: "Evaluate oral presentations and media clips." },
            { code: "D.3", name: "Use verb tense, conjunctions, correlative conjunctions, and sentence variety", description: "Master correlative conjunctions (either/or, neither/nor)." },
            { code: "D.4", name: "Edit for grammar, punctuation, spelling, and precise vocabulary; use technology to publish", description: "Digital publication and rigorous self-editing." },
          ],
        },
      ],
    },
    {
      levelNumber: "6",
      levelLabel: "Grade 6",
      levelSlug: "grade-6",
      shortCode: "6",
      description: "Middle school literary analysis, formal argument essays, and rhetorical foundations for Grade 6.",
      categories: [
        {
          categoryName: "A. Reading Literature",
          topics: [
            { code: "A.1", name: "Cite textual evidence to support explicit understanding and inferences", description: "Support inferences with precise direct citations." },
            { code: "A.2", name: "Determine theme or central idea and explain its development; provide an objective summary", description: "Trace how theme unfolds across chapters." },
            { code: "A.3", name: "Analyze how plot unfolds and how characters respond or change", description: "Character dynamic evolution and conflict resolution." },
            { code: "A.4", name: "Explain how word choice, figurative language, and point of view shape tone and meaning", description: "Analyze authorial tone, mood, and diction." },
          ],
        },
        {
          categoryName: "B. Reading Informational Text",
          topics: [
            { code: "B.1", name: "Cite evidence to support analysis of central ideas and conclusions", description: "Textual evidence in informational contexts." },
            { code: "B.2", name: "Trace how a key individual, event, or idea is introduced and developed", description: "Analyze biographical and historical development." },
            { code: "B.3", name: "Analyze how a section, sentence, or structure contributes to the whole text", description: "Evaluate text organization (cause/effect, problem/solution)." },
            { code: "B.4", name: "Evaluate an author's argument, claims, reasons, and evidence; distinguish fact from opinion", description: "Identify fallacious reasoning and unsupported claims." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Write arguments with clear claims, relevant evidence, counterarguments, and formal style", description: "Compose formal persuasive essays acknowledging counterclaims." },
            { code: "C.2", name: "Write informative texts using organization, relevant facts, transitions, and precise vocabulary", description: "Expository essays with transitions and precise definitions." },
            { code: "C.3", name: "Develop narratives with point of view, dialogue, pacing, and descriptive techniques", description: "Craft short stories with distinctive point of view." },
            { code: "C.4", name: "Conduct research with multiple sources; assess credibility, integrate quotations, and cite", description: "Source evaluation, standard citation, and avoiding plagiarism." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Engage effectively in collaborative discussions and build on others' ideas", description: "Socratic questioning in academic discussions." },
            { code: "D.2", name: "Present claims and findings with logical sequence, relevant evidence, and appropriate media", description: "Formal oral presentations with slide decks and media." },
            { code: "D.3", name: "Use varied sentence patterns, pronouns, verb mood, and precise word choice", description: "Pronoun-antecedent agreement and intensive pronouns." },
            { code: "D.4", name: "Determine meaning, connotation, and relationships among words; edit for conventions", description: "Connotation vs. denotation and punctuation conventions." },
          ],
        },
      ],
    },
    {
      levelNumber: "7",
      levelLabel: "Grade 7",
      levelSlug: "grade-7",
      shortCode: "7",
      description: "Comparative literature, structural text analysis, and argumentative counterclaims for Grade 7.",
      categories: [
        {
          categoryName: "A. Reading Literature",
          topics: [
            { code: "A.1", name: "Analyze how theme develops through plot, setting, and character interactions", description: "Deep thematic analysis in novels and drama." },
            { code: "A.2", name: "Analyze how an author's choices about structure and form create effects", description: "Examine form, soliloquy, stanzas, and pacing." },
            { code: "A.3", name: "Explain how elements of a story or drama interact and advance the plot", description: "Analyze dramatic structure and subplot interaction." },
            { code: "A.4", name: "Analyze how sound, rhythm, figurative language, and point of view contribute to meaning", description: "Poetic devices: alliteration, meter, rhyme scheme, assonance." },
          ],
        },
        {
          categoryName: "B. Reading Informational Text",
          topics: [
            { code: "B.1", name: "Trace an argument's claims, reasons, and evidence; assess relevance and sufficiency", description: "Critical analysis of argumentative rigor." },
            { code: "B.2", name: "Analyze interactions among individuals, events, and ideas in a text", description: "Evaluate influence and historical trajectories." },
            { code: "B.3", name: "Compare how two authors present information or interpret facts", description: "Analyze contrasting perspectives on identical events." },
            { code: "B.4", name: "Evaluate how text structure, graphics, and word choice shape purpose and perspective", description: "Deconstruct author bias and rhetorical choices." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Develop arguments with claims, logical reasoning, relevant evidence, and counterclaims", description: "Write structured essays with rebuttals and counterarguments." },
            { code: "C.2", name: "Write explanatory analyses with clear organization, transitions, and domain-specific vocabulary", description: "Produce analytical prose with sophisticated topic sentences." },
            { code: "C.3", name: "Craft narratives using pacing, dialogue, point of view, and purposeful details", description: "Employ non-linear chronology and descriptive realism." },
            { code: "C.4", name: "Develop research questions, synthesize credible sources, and document information accurately", description: "Formulate research inquiries and MLA bibliography." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Collaborate in discussions, pose questions, and acknowledge alternative viewpoints", description: "Seminar discussions and consensus building." },
            { code: "D.2", name: "Present arguments and findings with relevant evidence and strategic use of visuals", description: "Oral rhetoric and multimedia presentation." },
            { code: "D.3", name: "Use clauses, sentence variety, active/passive voice, and precise modifiers", description: "Dangling modifiers and subordinate clauses." },
            { code: "D.4", name: "Analyze connotation, figurative language, word relationships, and conventions", description: "Nuance in vocabulary and grammatical precision." },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Grade 8",
      levelSlug: "grade-8",
      shortCode: "8",
      description: "High school readiness: rigorous textual evidence, rhetorical evaluation, and research synthesis for Grade 8.",
      categories: [
        {
          categoryName: "A. Reading Literature",
          topics: [
            { code: "A.1", name: "Analyze dialogue and incidents that reveal character or advance action", description: "Subtext and motivation in dramatic dialogue." },
            { code: "A.2", name: "Determine theme and analyze how it is developed through details and structure", description: "Trace complex motifs and recurring symbols." },
            { code: "A.3", name: "Analyze how differences in point of view create effects such as suspense or humor", description: "Dramatic irony, satire, and unreliable narrators." },
            { code: "A.4", name: "Compare a written work with a filmed or staged version and evaluate choices", description: "Analyze directorial choices and text adaptation." },
          ],
        },
        {
          categoryName: "B. Reading Informational Text",
          topics: [
            { code: "B.1", name: "Cite strongest evidence and distinguish supported inference from unsupported claim", description: "Differentiate empirical evidence from speculation." },
            { code: "B.2", name: "Determine central ideas and analyze their development and relationships", description: "Examine complex exposition in seminal non-fiction." },
            { code: "B.3", name: "Evaluate arguments, reasoning, evidence, and recognition of opposing claims", description: "Detect logical fallacies and persuasive appeals." },
            { code: "B.4", name: "Analyze how author purpose, structure, graphics, and word choice affect meaning", description: "Rhetorical analysis of non-fiction speeches and articles." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Write arguments with sound reasoning, relevant evidence, counterclaims, and formal style", description: "Compose persuasive research papers." },
            { code: "C.2", name: "Produce informative writing that integrates ideas and evidence from multiple sources", description: "Multi-source synthesis and explanatory essays." },
            { code: "C.3", name: "Write narratives with coherent sequence, deliberate pacing, and purposeful language", description: "Craft literary fiction with nuanced character arcs." },
            { code: "C.4", name: "Conduct inquiry, evaluate source reliability, integrate citations, and avoid plagiarism", description: "Advanced source verification and in-text citations." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Participate in discussions, connect comments to evidence, and clarify misunderstandings", description: "Lead and contribute to peer inquiry seminars." },
            { code: "D.2", name: "Present findings with organized claims, appropriate eye contact, pacing, and media", description: "Confident public speaking with rhetorical strategies." },
            { code: "D.3", name: "Use verbals, active/passive voice, parallel structure, and varied syntax", description: "Participles, gerunds, infinitives, and parallelism." },
            { code: "D.4", name: "Use context, roots, reference materials, and knowledge of connotation to refine word choice", description: "Refine diction for precision and audience effect." },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Grade 9",
      levelSlug: "grade-9",
      shortCode: "9",
      description: "High school freshman ELA: complex literary analysis, seminal documents, and ethical research for Grade 9.",
      categories: [
        {
          categoryName: "A. Reading Literature",
          topics: [
            { code: "A.1", name: "Analyze how complex characters develop and interact with plot and theme", description: "Dynamic vs. static characters and tragic flaws." },
            { code: "A.2", name: "Analyze how an author's choices concerning structure, sequence, and pacing create effects", description: "Frame narratives, flashbacks, and tension." },
            { code: "A.3", name: "Determine meaning of words and phrases, including figurative and connotative meanings", description: "Analyze metaphors, symbolism, and poetic meters." },
            { code: "A.4", name: "Cite strong evidence to support analysis of ambiguity, tone, and literary devices", description: "Analyze irony, tone, and literary ambiguity." },
          ],
        },
        {
          categoryName: "B. Reading Informational Text",
          topics: [
            { code: "B.1", name: "Analyze central ideas and their development; provide objective summaries", description: "Analyze complex expository essays and historical texts." },
            { code: "B.2", name: "Evaluate how an author uses rhetoric, reasoning, evidence, and word choice", description: "Ethos, pathos, logos, and rhetorical devices." },
            { code: "B.3", name: "Analyze seminal documents and diverse accounts, including conflicting perspectives", description: "Study foundational US documents and historical speeches." },
            { code: "B.4", name: "Assess credibility and identify assumptions, fallacies, and limitations in arguments", description: "Identify ad hominem, straw man, and false dichotomy." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Write evidence-based arguments with precise claims, logical organization, and counterclaims", description: "Formulate defensible thesis statements and counterarguments." },
            { code: "C.2", name: "Develop literary analyses and explanatory essays using quotations and close reading", description: "Integrate textual quotes with thorough analytical commentary." },
            { code: "C.3", name: "Write narratives with purposeful structure, characterization, and style", description: "Write creative prose showcasing voice and stylistic devices." },
            { code: "C.4", name: "Conduct sustained research; evaluate primary/secondary sources and integrate citations ethically", description: "Primary vs. secondary sources and MLA/APA formatting." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Initiate and participate in seminars; synthesize multiple perspectives", description: "Socratic seminars and analytical dialogue." },
            { code: "D.2", name: "Present claims and evidence with clear organization and appropriate digital media", description: "Structured persuasive speeches with digital aids." },
            { code: "D.3", name: "Use rhetorical devices, syntax, diction, and transitions to strengthen communication", description: "Anaphora, chiasmus, antithesis, and varied syntax." },
            { code: "D.4", name: "Apply grammar, usage, and editing conventions; build academic and domain vocabulary", description: "Semicolons, colons, conjunctive adverbs, and vocabulary." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Grade 10",
      levelSlug: "grade-10",
      shortCode: "10",
      description: "Sophomore ELA: world literature, nuanced arguments, and comparative synthesis for Grade 10.",
      categories: [
        {
          categoryName: "A. Reading Literature",
          topics: [
            { code: "A.1", name: "Analyze how authors develop layered themes, motifs, character arcs, and ambiguity", description: "Explore universal archetypes and moral ambiguity." },
            { code: "A.2", name: "Evaluate how structure, chronology, and point of view shape interpretation", description: "Evaluate stream-of-consciousness, shifting narrators, and framing." },
            { code: "A.3", name: "Analyze figurative language, tone, allusion, and patterns of imagery", description: "Biblical, mythological, and historical allusions." },
            { code: "A.4", name: "Support interpretations with precise evidence and acknowledge alternate readings", description: "Engage with literary criticism and multiple interpretations." },
          ],
        },
        {
          categoryName: "B. Reading Informational Text",
          topics: [
            { code: "B.1", name: "Analyze complex arguments and assess evidence quality, relevance, and sufficiency", description: "Evaluate evidentiary strength in philosophical and political treatises." },
            { code: "B.2", name: "Evaluate rhetoric, assumptions, reasoning, and the treatment of counterclaims", description: "Scrutinize unstated premises and rhetorical appeals." },
            { code: "B.3", name: "Compare accounts of the same topic and explain differences in emphasis and interpretation", description: "Cross-examine journalistic and historical accounts." },
            { code: "B.4", name: "Analyze how historical context and medium influence meaning and audience response", description: "Evaluate cultural context in speeches and public essays." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Compose sustained arguments with nuanced claims, counterarguments, and well-integrated evidence", description: "Write in-depth persuasive research essays." },
            { code: "C.2", name: "Write comparative and analytical essays with coherent structure and purposeful transitions", description: "Synthesize two literary works or non-fiction texts." },
            { code: "C.3", name: "Develop narratives or reflective pieces using deliberate craft and voice", description: "Compose reflective personal essays and creative works." },
            { code: "C.4", name: "Complete research projects involving synthesis, credible sourcing, citation, and revision", description: "Manage annotated bibliographies and rigorous synthesis." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Lead and contribute to collaborative discussions; test ideas and build consensus", description: "Facilitate group discussions and peer critiques." },
            { code: "D.2", name: "Deliver presentations that integrate evidence, visuals, and audience-aware language", description: "Audience-adapted formal presentations." },
            { code: "D.3", name: "Use sentence variety, parallelism, rhetorical patterns, and precise diction", description: "Stylistic sentence crafting and parallel structures." },
            { code: "D.4", name: "Edit for style, coherence, grammar, and conventions; assess the effect of language choices", description: "Advanced style revision and rhetorical impact analysis." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Grade 11",
      levelSlug: "grade-11",
      shortCode: "11",
      description: "Junior ELA (AP/Honors/General US Literature): American literary heritage, rhetorical analysis, and synthesis for Grade 11.",
      categories: [
        {
          categoryName: "A. Reading Literature",
          topics: [
            { code: "A.1", name: "Analyze complex literary works for structure, voice, allusion, symbolism, and ambiguity", description: "Study foundational American and global literary masterpieces." },
            { code: "A.2", name: "Evaluate how cultural, historical, and philosophical contexts shape interpretation", description: "Examine Transcendentalism, Realism, Modernism, and Postmodernism." },
            { code: "A.3", name: "Compare critical interpretations and defend a reading with close textual evidence", description: "Apply critical lenses (feminist, historical, psychoanalytic)." },
            { code: "A.4", name: "Analyze how authors use form, rhetoric, and language to create layered meaning", description: "Deconstruct stylistic nuances and irony in American prose and poetry." },
          ],
        },
        {
          categoryName: "B. Reading Informational Text",
          topics: [
            { code: "B.1", name: "Evaluate reasoning and rhetoric in speeches, essays, public documents, and journalism", description: "Analyze foundational American speeches and Supreme Court rulings." },
            { code: "B.2", name: "Assess source credibility, evidence, assumptions, and logical fallacies", description: "Deconstruct media bias, rhetorical fallacies, and underlying dogma." },
            { code: "B.3", name: "Synthesize competing perspectives and distinguish evidence-based conclusions from claims", description: "Synthesize divergent historical perspectives." },
            { code: "B.4", name: "Analyze how diction, structure, and rhetorical choices address particular audiences", description: "AP Language-level rhetorical analysis of nonfiction." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Write research-based arguments and synthesis essays with nuanced claims and counterarguments", description: "Synthesize 4-6 diverse source documents into a cohesive argument." },
            { code: "C.2", name: "Produce literary criticism and explanatory writing with integrated evidence", description: "Write formal literary analysis evaluating thematic resonance." },
            { code: "C.3", name: "Conduct independent inquiry using primary and secondary sources and accurate documentation", description: "Formulate research hypotheses and manage academic citations." },
            { code: "C.4", name: "Revise for cohesion, style, precision, and ethical representation of source material", description: "Substantive revision for tone, academic register, and clarity." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Participate in advanced seminars, respond thoughtfully, and synthesize viewpoints", description: "Collegiate-level Harkness and Socratic seminars." },
            { code: "D.2", name: "Present research findings with appropriate evidence, organization, and visual support", description: "Defend research claims in academic presentations." },
            { code: "D.3", name: "Use advanced syntax, rhetorical strategies, and discipline-specific vocabulary", description: "Deploy periodic sentences, polysyndeton, and asyndeton." },
            { code: "D.4", name: "Edit for conventions and style; analyze how language choices affect credibility and tone", description: "Ensure ethos through flawless style and grammar." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Grade 12",
      levelSlug: "grade-12",
      shortCode: "12",
      description: "Senior ELA: collegiate literary criticism, advanced research dissertation, and rhetoric for Grade 12.",
      categories: [
        {
          categoryName: "A. Reading Literature",
          topics: [
            { code: "A.1", name: "Interpret challenging texts independently, including ambiguity, irony, structure, and multiple meanings", description: "Engage with complex world literature, drama, and philosophical fiction." },
            { code: "A.2", name: "Evaluate how literary works engage with cultural, historical, and philosophical questions", description: "Existentialism, colonial/post-colonial literature, and modernism." },
            { code: "A.3", name: "Compare interpretations and construct defensible readings supported by close analysis", description: "Write scholarly literary critiques with theoretical frameworks." },
            { code: "A.4", name: "Analyze how form, voice, and stylistic choices influence audience and significance", description: "Deconstruct avant-garde narrative forms and poetic innovations." },
          ],
        },
        {
          categoryName: "B. Reading Informational Text",
          topics: [
            { code: "B.1", name: "Evaluate complex arguments, assumptions, evidence, and implications across disciplines", description: "Analyze multidisciplinary academic journals and legal arguments." },
            { code: "B.2", name: "Analyze primary sources, public discourse, journalism, and professional texts", description: "Evaluate global public policy papers and investigative journalism." },
            { code: "B.3", name: "Synthesize conflicting information and identify limitations or gaps in evidence", description: "Identify systemic gaps and blindspots in public discourse." },
            { code: "B.4", name: "Assess rhetoric and media techniques, including framing, visual design, and digital context", description: "Critical media literacy in contemporary digital ecosystems." },
          ],
        },
        {
          categoryName: "C. Writing and Research",
          topics: [
            { code: "C.1", name: "Produce polished analytical, argumentative, explanatory, and professional writing for authentic audiences", description: "College-ready academic papers and professional writing." },
            { code: "C.2", name: "Complete extended research with credible sources, synthesis, accurate citation, and ethical practice", description: "Conduct capstone senior thesis research projects." },
            { code: "C.3", name: "Revise through planning, feedback, editing, and reflection; make deliberate stylistic choices", description: "Peer editing and professional-standard proofreading." },
            { code: "C.4", name: "Adapt genre, tone, organization, and evidence to college, career, and civic purposes", description: "Personal statements, policy memos, and scholarly essays." },
          ],
        },
        {
          categoryName: "D. Speaking, Listening, and Language",
          topics: [
            { code: "D.1", name: "Lead seminars, interviews, collaborative problem-solving, and evidence-based discussions", description: "Lead panel discussions and academic defenses." },
            { code: "D.2", name: "Deliver formal presentations and respond to questions with clarity and flexibility", description: "Defend capstone findings in Q&A sessions." },
            { code: "D.3", name: "Demonstrate audience awareness, active listening, and appropriate digital communication", description: "Professional digital communication and symposium dialogue." },
            { code: "D.4", name: "Apply advanced language conventions and reflect on communication strengths and next steps", description: "Mastery of advanced rhetoric and prose styling." },
          ],
        },
      ],
    },
  ],
};

export const allUKSeedCurriculum: SubjectCurriculumSeed[] = [
  ukMathematicsData,
  ukEnglishData,
  ukGeneralScienceData,
  ukBiologyData,
  ukChemistryData,
  ukPhysicsData,
];

import {
  allUSASubjectsCurriculum,
  usaBiologyData,
  usaChemistryData,
  usaGeneralScienceData,
  usaMathematicsData,
  usaPhysicsData,
} from "./curriculumSeedDataUSA";

export {
  usaBiologyData,
  usaChemistryData,
  usaGeneralScienceData,
  usaMathematicsData,
  usaPhysicsData,
};

export const allSeedCurriculum: SubjectCurriculumSeed[] = [
  ...allUKSeedCurriculum,
  usaEnglishData,
  ...allUSASubjectsCurriculum,
];


