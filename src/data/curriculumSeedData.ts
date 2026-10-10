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
  "countryCode": "gb",
  "countryName": "United Kingdom",
  "subjectSlug": "mathematics",
  "subjectName": "Mathematics",
  "systemLabel": "Year",
  "description": "Comprehensive UK National Curriculum for Mathematics from Key Stage 1 to Key Stage 5 (A-Levels).",
  "levels": [
    {
      "levelNumber": "1",
      "levelLabel": "Year 1",
      "levelSlug": "year-1",
      "shortCode": "1",
      "description": "Foundational mathematics for pupils aged 5–6.",
      "categories": [
        {
          "categoryName": "A. Number and place value",
          "topics": [
            {
              "code": "A.1",
              "name": "Count forwards and backwards within 100, starting from different numbers."
            },
            {
              "code": "A.2",
              "name": "Read, write and represent numbers to 20 using objects, pictures, number lines and numerals."
            },
            {
              "code": "A.3",
              "name": "Identify one more and one less; compare and order numbers using greater than, less than and equal to."
            },
            {
              "code": "A.4",
              "name": "Recognise zero as a number and understand its role in counting and place value."
            },
            {
              "code": "A.5",
              "name": "Count in multiples of 2, 5 and 10; recognise odd and even numbers in practical contexts."
            }
          ]
        },
        {
          "categoryName": "B. Addition and subtraction",
          "topics": [
            {
              "code": "B.1",
              "name": "Represent addition and subtraction using objects, bar models, number tracks and number lines."
            },
            {
              "code": "B.2",
              "name": "Recall and use number bonds within 10 and begin bonds to 20."
            },
            {
              "code": "B.3",
              "name": "Add and subtract one-digit numbers and solve missing-number problems."
            },
            {
              "code": "B.4",
              "name": "Understand addition as combining and subtraction as taking away or finding a difference."
            },
            {
              "code": "B.5",
              "name": "Solve simple one-step problems in familiar contexts and explain methods."
            }
          ]
        },
        {
          "categoryName": "C. Multiplication, division and fractions",
          "topics": [
            {
              "code": "C.1",
              "name": "Count in twos, fives and tens; make equal groups and arrays."
            },
            {
              "code": "C.2",
              "name": "Recognise and find a half of a shape or quantity; explore sharing equally."
            },
            {
              "code": "C.3",
              "name": "Use practical language for equal groups, doubling and repeated addition."
            }
          ]
        },
        {
          "categoryName": "D. Measurement",
          "topics": [
            {
              "code": "D.1",
              "name": "Compare, describe and solve practical problems involving length, height, mass, capacity and time."
            },
            {
              "code": "D.2",
              "name": "Measure using non-standard and simple standard units; begin using centimetres."
            },
            {
              "code": "D.3",
              "name": "Recognise and know the value of common coins and notes; combine small amounts practically."
            },
            {
              "code": "D.4",
              "name": "Sequence events; use days of the week, months and language such as before, after, yesterday and tomorrow."
            },
            {
              "code": "D.5",
              "name": "Tell the time to the hour and half-hour; draw hands on a clock face."
            }
          ]
        },
        {
          "categoryName": "E. Geometry and data",
          "topics": [
            {
              "code": "E.1",
              "name": "Recognise and name common 2-D shapes and 3-D solids; describe simple properties."
            },
            {
              "code": "E.2",
              "name": "Describe position, direction and movement, including whole, half, quarter and three-quarter turns."
            },
            {
              "code": "E.3",
              "name": "Sort objects and shapes using one criterion; answer questions about simple lists and pictograms."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "2",
      "levelLabel": "Year 2",
      "levelSlug": "year-2",
      "shortCode": "2",
      "description": "Key Stage 1 mathematics for pupils aged 6–7.",
      "categories": [
        {
          "categoryName": "A. Number and place value",
          "topics": [
            {
              "code": "A.1",
              "name": "Read, write, partition and compare numbers to at least 100; understand tens and ones."
            },
            {
              "code": "A.2",
              "name": "Estimate numbers on a number line and use place-value knowledge to solve problems."
            },
            {
              "code": "A.3",
              "name": "Count in steps of 2, 3, 5 and 10; recognise patterns and odd/even numbers."
            },
            {
              "code": "A.4",
              "name": "Use ordinal numbers and place-value language accurately."
            }
          ]
        },
        {
          "categoryName": "B. Addition and subtraction",
          "topics": [
            {
              "code": "B.1",
              "name": "Recall and use addition and subtraction facts to 20; derive related facts to 100."
            },
            {
              "code": "B.2",
              "name": "Add and subtract two-digit numbers and ones, tens, and two two-digit numbers using efficient strategies."
            },
            {
              "code": "B.3",
              "name": "Understand exchange and regrouping with concrete and pictorial representations."
            },
            {
              "code": "B.4",
              "name": "Solve one- and two-step problems, including missing-number and comparison problems."
            }
          ]
        },
        {
          "categoryName": "C. Multiplication, division and fractions",
          "topics": [
            {
              "code": "C.1",
              "name": "Recall multiplication and division facts for 2, 5 and 10 times tables."
            },
            {
              "code": "C.2",
              "name": "Use arrays, equal groups, repeated addition and grouping to represent multiplication and division."
            },
            {
              "code": "C.3",
              "name": "Recognise, find, name and write 1/3, 1/4, 2/4 and 3/4 of shapes and quantities."
            },
            {
              "code": "C.4",
              "name": "Understand that two quarters make a half and three thirds make one whole; explore simple equivalence."
            }
          ]
        },
        {
          "categoryName": "D. Measurement",
          "topics": [
            {
              "code": "D.1",
              "name": "Choose and use appropriate units and tools for length, mass, temperature and capacity."
            },
            {
              "code": "D.2",
              "name": "Compare and calculate amounts of money; find change and solve practical money problems."
            },
            {
              "code": "D.3",
              "name": "Tell and write time to five minutes, including quarter past and quarter to; know minutes in an hour and hours in a day."
            },
            {
              "code": "D.4",
              "name": "Use calendars and solve simple duration problems."
            }
          ]
        },
        {
          "categoryName": "E. Geometry and data",
          "topics": [
            {
              "code": "E.1",
              "name": "Identify properties of 2-D shapes and 3-D solids, including sides, vertices, faces and edges."
            },
            {
              "code": "E.2",
              "name": "Describe movement, turns and position using mathematical vocabulary."
            },
            {
              "code": "E.3",
              "name": "Interpret and construct tally charts, tables, block diagrams and pictograms with simple scales."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "3",
      "levelLabel": "Year 3",
      "levelSlug": "year-3",
      "shortCode": "3",
      "description": "Lower Key Stage 2 mathematics for pupils aged 7–8.",
      "categories": [
        {
          "categoryName": "A. Number and place value",
          "topics": [
            {
              "code": "A.1",
              "name": "Read, write, compare and order numbers to 1,000; identify hundreds, tens and ones."
            },
            {
              "code": "A.2",
              "name": "Partition numbers in different ways and use number lines to estimate and locate values."
            },
            {
              "code": "A.3",
              "name": "Count in multiples of 4, 8, 50 and 100; recognise place-value patterns."
            },
            {
              "code": "A.4",
              "name": "Round two- and three-digit numbers to the nearest 10 or 100."
            }
          ]
        },
        {
          "categoryName": "B. Addition and subtraction",
          "topics": [
            {
              "code": "B.1",
              "name": "Add and subtract numbers mentally, including three-digit numbers and ones or tens."
            },
            {
              "code": "B.2",
              "name": "Use formal written column methods for three-digit addition and subtraction, including exchange."
            },
            {
              "code": "B.3",
              "name": "Estimate answers and use inverse operations to check calculations."
            },
            {
              "code": "B.4",
              "name": "Solve missing-number, comparison and multi-step problems."
            }
          ]
        },
        {
          "categoryName": "C. Multiplication and division",
          "topics": [
            {
              "code": "C.1",
              "name": "Recall and use 3, 4 and 8 multiplication tables and related division facts."
            },
            {
              "code": "C.2",
              "name": "Multiply two-digit numbers by one-digit numbers using partitioning and written layouts."
            },
            {
              "code": "C.3",
              "name": "Understand remainders in practical grouping problems; check with multiplication."
            },
            {
              "code": "C.4",
              "name": "Solve problems involving scaling, grouping, arrays and correspondence."
            }
          ]
        },
        {
          "categoryName": "D. Fractions",
          "topics": [
            {
              "code": "D.1",
              "name": "Recognise and use unit and non-unit fractions; place fractions on number lines."
            },
            {
              "code": "D.2",
              "name": "Find fractions of amounts and sets; compare and order unit fractions."
            },
            {
              "code": "D.3",
              "name": "Recognise simple equivalent fractions and add or subtract fractions with the same denominator."
            },
            {
              "code": "D.4",
              "name": "Connect tenths to dividing one whole into ten equal parts and to decimal notation."
            }
          ]
        },
        {
          "categoryName": "E. Measurement",
          "topics": [
            {
              "code": "E.1",
              "name": "Measure, compare, add and subtract lengths, mass and capacity using standard units."
            },
            {
              "code": "E.2",
              "name": "Measure perimeter of simple 2-D shapes; understand perimeter as distance around."
            },
            {
              "code": "E.3",
              "name": "Tell and write time to the nearest minute; use 12-hour and 24-hour clocks and calculate durations."
            },
            {
              "code": "E.4",
              "name": "Add and subtract money, convert pounds and pence, and solve practical problems."
            }
          ]
        },
        {
          "categoryName": "F. Geometry and statistics",
          "topics": [
            {
              "code": "F.1",
              "name": "Recognise angles as turns; identify right angles and compare other angles to a right angle."
            },
            {
              "code": "F.2",
              "name": "Identify horizontal, vertical, parallel and perpendicular lines; draw 2-D shapes."
            },
            {
              "code": "F.3",
              "name": "Recognise and describe 3-D shapes and their properties."
            },
            {
              "code": "F.4",
              "name": "Interpret and present data in bar charts, pictograms and tables; solve one- and two-step questions."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "4",
      "levelLabel": "Year 4",
      "levelSlug": "year-4",
      "shortCode": "4",
      "description": "Lower Key Stage 2 mathematics for pupils aged 8–9.",
      "categories": [
        {
          "categoryName": "A. Number and place value",
          "topics": [
            {
              "code": "A.1",
              "name": "Read, write, compare and order numbers beyond 10,000; understand each place value."
            },
            {
              "code": "A.2",
              "name": "Round to the nearest 10, 100 and 1,000; count in multiples of 6, 7, 9, 25 and 1,000."
            },
            {
              "code": "A.3",
              "name": "Recognise Roman numerals to 100 and understand the historical number system."
            },
            {
              "code": "A.4",
              "name": "Solve increasingly complex number and place-value problems."
            }
          ]
        },
        {
          "categoryName": "B. Addition and subtraction",
          "topics": [
            {
              "code": "B.1",
              "name": "Use efficient mental strategies and formal column addition and subtraction for numbers with up to four digits."
            },
            {
              "code": "B.2",
              "name": "Estimate and check calculations using inverse operations and reasonableness."
            }
          ]
        },
        {
          "categoryName": "C. Multiplication and division",
          "topics": [
            {
              "code": "C.1",
              "name": "Recall multiplication and division facts up to 12 × 12 and use related facts."
            },
            {
              "code": "C.2",
              "name": "Multiply two- and three-digit numbers by one-digit numbers using written methods."
            },
            {
              "code": "C.3",
              "name": "Divide up to three-digit numbers by one-digit numbers, interpreting remainders appropriately."
            },
            {
              "code": "C.4",
              "name": "Solve problems involving factors, multiples, scaling and integer correspondence."
            }
          ]
        },
        {
          "categoryName": "D. Fractions and decimals",
          "topics": [
            {
              "code": "D.1",
              "name": "Recognise families of equivalent fractions and simplify using common factors in practical examples."
            },
            {
              "code": "D.2",
              "name": "Count in hundredths; understand hundredths as dividing by 100 and as tenths divided by 10."
            },
            {
              "code": "D.3",
              "name": "Add and subtract fractions with the same denominator; find fractions of quantities."
            },
            {
              "code": "D.4",
              "name": "Recognise and write decimal equivalents of tenths and hundredths; divide one- and two-digit numbers by 10 and 100."
            },
            {
              "code": "D.5",
              "name": "Compare and round decimals to two decimal places; relate decimals to money and measurement."
            }
          ]
        },
        {
          "categoryName": "E. Measurement",
          "topics": [
            {
              "code": "E.1",
              "name": "Convert between units of length, mass, volume and time, including kilometres/metres and hours/minutes."
            },
            {
              "code": "E.2",
              "name": "Find area by counting squares; distinguish area from perimeter."
            },
            {
              "code": "E.3",
              "name": "Calculate perimeter of rectilinear figures; solve money and time problems."
            }
          ]
        },
        {
          "categoryName": "F. Geometry and statistics",
          "topics": [
            {
              "code": "F.1",
              "name": "Compare and classify acute, obtuse and right angles; identify symmetry in 2-D shapes."
            },
            {
              "code": "F.2",
              "name": "Identify lines of symmetry and complete symmetrical figures."
            },
            {
              "code": "F.3",
              "name": "Describe positions on a grid using coordinates in the first quadrant where appropriate."
            },
            {
              "code": "F.4",
              "name": "Interpret and present discrete and continuous data using appropriate charts; solve comparison and sum questions."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "5",
      "levelLabel": "Year 5",
      "levelSlug": "year-5",
      "shortCode": "5",
      "description": "Upper Key Stage 2 mathematics for pupils aged 9–10.",
      "categories": [
        {
          "categoryName": "A. Number and place value",
          "topics": [
            {
              "code": "A.1",
              "name": "Read, write, order and compare numbers to at least 1,000,000 and determine place value."
            },
            {
              "code": "A.2",
              "name": "Round to powers of 10; interpret negative numbers in context and count through zero."
            },
            {
              "code": "A.3",
              "name": "Read Roman numerals to 1,000 and recognise years written in Roman numerals."
            },
            {
              "code": "A.4",
              "name": "Solve multi-step problems involving number, estimation and place value."
            }
          ]
        },
        {
          "categoryName": "B. Four operations",
          "topics": [
            {
              "code": "B.1",
              "name": "Use formal written methods for addition and subtraction with large numbers and decimals."
            },
            {
              "code": "B.2",
              "name": "Multiply numbers up to four digits by one- or two-digit numbers using efficient written methods."
            },
            {
              "code": "B.3",
              "name": "Divide up to four-digit numbers by a one-digit number, interpreting remainders as fractions, decimals or rounded answers."
            },
            {
              "code": "B.4",
              "name": "Identify multiples, factors, prime numbers, square numbers and cube numbers; use factor pairs."
            },
            {
              "code": "B.5",
              "name": "Use order of operations in simple expressions; solve multi-step problems and check solutions."
            }
          ]
        },
        {
          "categoryName": "C. Fractions, decimals and percentages",
          "topics": [
            {
              "code": "C.1",
              "name": "Compare and order fractions whose denominators are multiples of the same number; recognise equivalent fractions."
            },
            {
              "code": "C.2",
              "name": "Convert improper fractions to mixed numbers and vice versa; add and subtract fractions with related denominators."
            },
            {
              "code": "C.3",
              "name": "Multiply proper fractions by whole numbers and find fractions of quantities."
            },
            {
              "code": "C.4",
              "name": "Read, write, order and compare decimals to three decimal places; round decimals and solve decimal problems."
            },
            {
              "code": "C.5",
              "name": "Recognise percentage as parts per hundred and link common fractions, decimals and percentages."
            }
          ]
        },
        {
          "categoryName": "D. Measurement",
          "topics": [
            {
              "code": "D.1",
              "name": "Convert between metric units and use approximate equivalences between metric and common imperial units."
            },
            {
              "code": "D.2",
              "name": "Calculate perimeter and area of rectangles and compound rectilinear shapes; estimate area of irregular shapes."
            },
            {
              "code": "D.3",
              "name": "Calculate volume by counting cubes and solve capacity and measurement problems."
            },
            {
              "code": "D.4",
              "name": "Solve problems involving timetables, 24-hour time, duration and money."
            }
          ]
        },
        {
          "categoryName": "E. Geometry and statistics",
          "topics": [
            {
              "code": "E.1",
              "name": "Identify and classify regular and irregular polygons; distinguish 2-D and 3-D properties."
            },
            {
              "code": "E.2",
              "name": "Measure and draw angles in degrees; estimate and compare angles, including reflex angles."
            },
            {
              "code": "E.3",
              "name": "Use reflection and translation on coordinate grids; describe positions in the first quadrant."
            },
            {
              "code": "E.4",
              "name": "Complete, read and interpret tables, line graphs and timetables; solve questions involving data."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "6",
      "levelLabel": "Year 6",
      "levelSlug": "year-6",
      "shortCode": "6",
      "description": "Upper Key Stage 2 mathematics for pupils aged 10–11 preparing for KS2 SATs.",
      "categories": [
        {
          "categoryName": "A. Number and calculation",
          "topics": [
            {
              "code": "A.1",
              "name": "Read, write, order and compare numbers up to 10,000,000; use negative numbers in context."
            },
            {
              "code": "A.2",
              "name": "Use the four operations with large numbers, decimals and multi-step problems; apply order of operations."
            },
            {
              "code": "A.3",
              "name": "Identify common factors, common multiples and prime numbers; use divisibility tests and prime factorisation informally."
            },
            {
              "code": "A.4",
              "name": "Use estimation, inverse operations and checking strategies to assess the reasonableness of answers."
            }
          ]
        },
        {
          "categoryName": "B. Fractions, decimals and percentages",
          "topics": [
            {
              "code": "B.1",
              "name": "Use common factors to simplify fractions and common multiples to express fractions with a common denominator."
            },
            {
              "code": "B.2",
              "name": "Compare and order fractions; add, subtract, multiply and divide fractions, including fractions by fractions."
            },
            {
              "code": "B.3",
              "name": "Associate fractions with division; calculate decimal fraction equivalents and solve problems involving three decimal places."
            },
            {
              "code": "B.4",
              "name": "Solve percentage problems, including finding percentages of amounts and using equivalences."
            },
            {
              "code": "B.5",
              "name": "Solve ratio and proportion problems using scaling, recipes and similar contexts."
            }
          ]
        },
        {
          "categoryName": "C. Algebra and sequences",
          "topics": [
            {
              "code": "C.1",
              "name": "Use simple formulae and express missing-number problems algebraically."
            },
            {
              "code": "C.2",
              "name": "Generate and describe linear number sequences; find term-to-term rules and simple nth-term patterns."
            },
            {
              "code": "C.3",
              "name": "Find pairs of values that satisfy equations with two unknowns in simple contexts."
            },
            {
              "code": "C.4",
              "name": "Use symbols and letters to represent unknowns and variables."
            }
          ]
        },
        {
          "categoryName": "D. Measurement",
          "topics": [
            {
              "code": "D.1",
              "name": "Convert between standard units, including miles/kilometres and pounds/kilograms; use decimal notation to record measures."
            },
            {
              "code": "D.2",
              "name": "Calculate area of triangles and parallelograms; calculate volume of cubes and cuboids."
            },
            {
              "code": "D.3",
              "name": "Recognise when to use perimeter, area or volume and solve problems involving each."
            },
            {
              "code": "D.4",
              "name": "Interpret timetables and solve complex time and money problems."
            }
          ]
        },
        {
          "categoryName": "E. Geometry and statistics",
          "topics": [
            {
              "code": "E.1",
              "name": "Draw and interpret coordinates in all four quadrants; translate and reflect shapes."
            },
            {
              "code": "E.2",
              "name": "Recognise, estimate, measure and draw angles; use angle facts at a point, on a straight line and in triangles."
            },
            {
              "code": "E.3",
              "name": "Classify 2-D and 3-D shapes using properties; recognise nets and construct 3-D models."
            },
            {
              "code": "E.4",
              "name": "Interpret and construct pie charts and line graphs; calculate and interpret the mean as an average."
            },
            {
              "code": "E.5",
              "name": "Develop mathematical reasoning, explain solutions and communicate methods clearly."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "7",
      "levelLabel": "Year 7",
      "levelSlug": "year-7",
      "shortCode": "7",
      "description": "Key Stage 3 mathematics for pupils aged 11–12.",
      "categories": [
        {
          "categoryName": "A. Number",
          "topics": [
            {
              "code": "A.1",
              "name": "Consolidate integers, place value, ordering, rounding and estimation; use negative numbers in calculations."
            },
            {
              "code": "A.2",
              "name": "Apply written and mental methods for all four operations, including decimals and directed numbers."
            },
            {
              "code": "A.3",
              "name": "Identify factors, multiples, primes, squares, cubes and roots; use prime factorisation and index notation."
            },
            {
              "code": "A.4",
              "name": "Understand and apply order of operations, including brackets and powers."
            }
          ]
        },
        {
          "categoryName": "B. Fractions, decimals, percentages and ratio",
          "topics": [
            {
              "code": "B.1",
              "name": "Simplify, compare and calculate with fractions, including mixed numbers and improper fractions."
            },
            {
              "code": "B.2",
              "name": "Convert fluently between fractions, decimals and percentages; calculate percentage of an amount."
            },
            {
              "code": "B.3",
              "name": "Use ratio notation, simplify ratios and divide quantities in a given ratio."
            },
            {
              "code": "B.4",
              "name": "Solve proportion problems involving recipes, scale, unitary method and best buys."
            }
          ]
        },
        {
          "categoryName": "C. Algebra",
          "topics": [
            {
              "code": "C.1",
              "name": "Use algebraic notation; substitute into expressions and formulae."
            },
            {
              "code": "C.2",
              "name": "Simplify expressions by collecting like terms; expand a single bracket and factorise simple expressions."
            },
            {
              "code": "C.3",
              "name": "Form and solve one-step and two-step linear equations; represent inequalities on number lines."
            },
            {
              "code": "C.4",
              "name": "Generate sequences from term-to-term and position-to-term rules; plot simple linear relationships."
            }
          ]
        },
        {
          "categoryName": "D. Geometry and measure",
          "topics": [
            {
              "code": "D.1",
              "name": "Use angle facts on a line, around a point and in triangles; classify polygons and quadrilaterals."
            },
            {
              "code": "D.2",
              "name": "Construct and measure angles; use ruler, compass and protractor accurately."
            },
            {
              "code": "D.3",
              "name": "Calculate perimeter and area of rectangles, triangles and parallelograms; introduce compound shapes."
            },
            {
              "code": "D.4",
              "name": "Convert metric units; calculate time, speed in simple contexts and volume of cuboids."
            },
            {
              "code": "D.5",
              "name": "Describe transformations: reflection, rotation and translation; use coordinates in four quadrants."
            }
          ]
        },
        {
          "categoryName": "E. Statistics and probability",
          "topics": [
            {
              "code": "E.1",
              "name": "Collect, organise and represent data using tables, bar charts, line graphs and pie charts."
            },
            {
              "code": "E.2",
              "name": "Calculate and interpret mean, median, mode and range; select appropriate averages."
            },
            {
              "code": "E.3",
              "name": "Understand probability scales from impossible to certain; list outcomes and conduct experiments."
            },
            {
              "code": "E.4",
              "name": "Compare experimental and theoretical probability; communicate conclusions from data."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "8",
      "levelLabel": "Year 8",
      "levelSlug": "year-8",
      "shortCode": "8",
      "description": "Key Stage 3 mathematics for pupils aged 12–13.",
      "categories": [
        {
          "categoryName": "A. Number and proportional reasoning",
          "topics": [
            {
              "code": "A.1",
              "name": "Calculate with positive and negative integers, decimals and fractions, including order of operations."
            },
            {
              "code": "A.2",
              "name": "Use powers, roots, standard form introduction and laws of indices for integer powers."
            },
            {
              "code": "A.3",
              "name": "Apply percentage change, reverse percentages in accessible contexts, repeated proportional change and financial mathematics."
            },
            {
              "code": "A.4",
              "name": "Solve direct proportion and unit-rate problems; use ratio in recipes, maps and scale drawings."
            }
          ]
        },
        {
          "categoryName": "B. Algebra and graphs",
          "topics": [
            {
              "code": "B.1",
              "name": "Expand and factorise expressions involving single brackets; simplify expressions with powers."
            },
            {
              "code": "B.2",
              "name": "Solve linear equations with brackets and unknowns on both sides; form equations from contexts."
            },
            {
              "code": "B.3",
              "name": "Rearrange simple formulae and use inequalities; represent solution sets on number lines."
            },
            {
              "code": "B.4",
              "name": "Plot and interpret linear graphs; understand gradient and intercept informally; explore real-life graphs."
            },
            {
              "code": "B.5",
              "name": "Generate and analyse sequences, including linear and simple quadratic patterns."
            }
          ]
        },
        {
          "categoryName": "C. Geometry and measure",
          "topics": [
            {
              "code": "C.1",
              "name": "Apply angle properties of parallel lines, polygons and triangles; use interior and exterior angle sums."
            },
            {
              "code": "C.2",
              "name": "Use Pythagoras’ theorem in right-angled triangles as an introduction or extension, depending on readiness."
            },
            {
              "code": "C.3",
              "name": "Calculate area and circumference of circles; find areas of compound shapes and surface area of prisms."
            },
            {
              "code": "C.4",
              "name": "Calculate volume of prisms and cuboids; solve problems involving units and compound measures."
            },
            {
              "code": "C.5",
              "name": "Apply congruence, similarity, enlargement and scale factors; use bearings and loci in practical contexts."
            }
          ]
        },
        {
          "categoryName": "D. Statistics and probability",
          "topics": [
            {
              "code": "D.1",
              "name": "Construct and interpret grouped frequency tables, scatter graphs and comparative charts."
            },
            {
              "code": "D.2",
              "name": "Use averages and spread to compare distributions and discuss data limitations."
            },
            {
              "code": "D.3",
              "name": "Use sample spaces, mutually exclusive events and experimental probability."
            },
            {
              "code": "D.4",
              "name": "Interpret misleading graphs and consider sampling, bias and reliability."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "9",
      "levelLabel": "Year 9",
      "levelSlug": "year-9",
      "shortCode": "9",
      "description": "Key Stage 3 mathematics for pupils aged 13–14 building foundations for GCSE.",
      "categories": [
        {
          "categoryName": "A. Number and proportion",
          "topics": [
            {
              "code": "A.1",
              "name": "Consolidate calculations with rational numbers, recurring decimals, bounds and standard form."
            },
            {
              "code": "A.2",
              "name": "Apply percentage multipliers, reverse percentages, compound interest and depreciation."
            },
            {
              "code": "A.3",
              "name": "Use ratio, rates and proportion in multi-step problems, including recipes, maps and best-value comparisons."
            },
            {
              "code": "A.4",
              "name": "Use surds and exact values as enrichment or preparation for advanced pathways."
            }
          ]
        },
        {
          "categoryName": "B. Algebra and functions",
          "topics": [
            {
              "code": "B.1",
              "name": "Expand and factorise double brackets; simplify algebraic fractions where appropriate."
            },
            {
              "code": "B.2",
              "name": "Solve linear equations and inequalities; form and solve simultaneous linear equations."
            },
            {
              "code": "B.3",
              "name": "Solve quadratic equations by factorisation and graphical methods as an introduction."
            },
            {
              "code": "B.4",
              "name": "Use sequences, nth-term rules and function notation; interpret and sketch linear and quadratic graphs."
            },
            {
              "code": "B.5",
              "name": "Rearrange formulae and model real-life situations algebraically."
            }
          ]
        },
        {
          "categoryName": "C. Geometry and measures",
          "topics": [
            {
              "code": "C.1",
              "name": "Apply angle theorems, circle terminology and geometric reasoning with clear written proofs."
            },
            {
              "code": "C.2",
              "name": "Use Pythagoras’ theorem and trigonometric ratios in right-angled triangles."
            },
            {
              "code": "C.3",
              "name": "Calculate arc length, sector area, surface area and volume of common solids."
            },
            {
              "code": "C.4",
              "name": "Apply similarity, congruence, transformations, vectors or bearings as appropriate to pathway."
            },
            {
              "code": "C.5",
              "name": "Use loci, constructions and coordinate geometry to solve problems."
            }
          ]
        },
        {
          "categoryName": "D. Statistics and probability",
          "topics": [
            {
              "code": "D.1",
              "name": "Construct and interpret cumulative frequency, box plots and histograms as preparation for GCSE-level work."
            },
            {
              "code": "D.2",
              "name": "Calculate averages from frequency tables and compare distributions using spread."
            },
            {
              "code": "D.3",
              "name": "Use tree diagrams, Venn diagrams and systematic listing for combined events."
            },
            {
              "code": "D.4",
              "name": "Interpret conditional probability informally and critique statistical claims."
            }
          ]
        },
        {
          "categoryName": "E. Transition to upper secondary",
          "topics": [
            {
              "code": "E.1",
              "name": "Practise multi-step reasoning, mathematical communication and non-calculator strategies."
            },
            {
              "code": "E.2",
              "name": "Identify strengths and gaps to support GCSE, National Qualifications or other national pathways."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "10",
      "levelLabel": "Year 10",
      "levelSlug": "year-10",
      "shortCode": "10",
      "description": "Key Stage 4 GCSE mathematics for pupils aged 14–15.",
      "categories": [
        {
          "categoryName": "A. Number and calculation",
          "topics": [
            {
              "code": "A.1",
              "name": "Use integers, decimals, fractions, recurring decimals, surds and standard form as required by specification."
            },
            {
              "code": "A.2",
              "name": "Apply bounds, error intervals, estimation and accuracy in measurement and calculation."
            },
            {
              "code": "A.3",
              "name": "Use prime factors, HCF, LCM, indices and laws of indices; solve problems involving powers and roots."
            },
            {
              "code": "A.4",
              "name": "Apply ratio, proportion, rates of change, direct and inverse proportion, and percentage change."
            }
          ]
        },
        {
          "categoryName": "B. Algebra",
          "topics": [
            {
              "code": "B.1",
              "name": "Manipulate expressions, including expanding and factorising single and double brackets and algebraic fractions."
            },
            {
              "code": "B.2",
              "name": "Solve linear, quadratic and simultaneous equations; solve inequalities and represent regions graphically."
            },
            {
              "code": "B.3",
              "name": "Use sequences, nth-term formulae, functions and iteration where specified."
            },
            {
              "code": "B.4",
              "name": "Interpret and sketch linear, quadratic, cubic and reciprocal graphs; use gradients and intercepts."
            },
            {
              "code": "B.5",
              "name": "Rearrange formulae and form mathematical models from contextual information."
            }
          ]
        },
        {
          "categoryName": "C. Geometry and measures",
          "topics": [
            {
              "code": "C.1",
              "name": "Apply angle rules, circle theorems, constructions, loci, congruence and similarity."
            },
            {
              "code": "C.2",
              "name": "Use Pythagoras’ theorem and trigonometry, including exact values and 3-D problems where specified."
            },
            {
              "code": "C.3",
              "name": "Calculate perimeter, area, surface area, volume, arc length and sector area."
            },
            {
              "code": "C.4",
              "name": "Use vectors and geometric proof; apply transformations and coordinate geometry."
            },
            {
              "code": "C.5",
              "name": "Work with units, compound measures, scale drawings, bearings and rates."
            }
          ]
        },
        {
          "categoryName": "D. Statistics and probability",
          "topics": [
            {
              "code": "D.1",
              "name": "Represent data using histograms, cumulative frequency, box plots, scatter graphs and time series as specified."
            },
            {
              "code": "D.2",
              "name": "Calculate and interpret averages, quartiles, interquartile range and other measures of spread."
            },
            {
              "code": "D.3",
              "name": "Use sample spaces, tree diagrams, Venn diagrams and conditional probability."
            },
            {
              "code": "D.4",
              "name": "Critically interpret statistical diagrams, sampling methods and claims."
            }
          ]
        },
        {
          "categoryName": "E. Assessment and mathematical practice",
          "topics": [
            {
              "code": "E.1",
              "name": "Develop written reasoning, proof, interpretation and multi-step problem solving."
            },
            {
              "code": "E.2",
              "name": "Practise calculator and non-calculator techniques aligned with the chosen qualification."
            },
            {
              "code": "E.3",
              "name": "Use feedback and specification checklists to plan revision and close learning gaps."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "11",
      "levelLabel": "Year 11",
      "levelSlug": "year-11",
      "shortCode": "11",
      "description": "Key Stage 4 GCSE mathematics for pupils aged 15–16.",
      "categories": [
        {
          "categoryName": "A. Consolidation and advanced application",
          "topics": [
            {
              "code": "A.1",
              "name": "Revisit number, algebra, ratio, geometry, measures, probability and statistics through mixed-topic problems."
            },
            {
              "code": "A.2",
              "name": "Apply multi-step reasoning and choose efficient strategies without prompts."
            },
            {
              "code": "A.3",
              "name": "Strengthen proof, exact calculation, bounds, proportional reasoning and interpretation."
            },
            {
              "code": "A.4",
              "name": "Practise higher-demand topics from the selected GCSE, National 5 or equivalent specification."
            }
          ]
        },
        {
          "categoryName": "B. Problem solving and modelling",
          "topics": [
            {
              "code": "B.1",
              "name": "Translate unfamiliar contexts into mathematical representations, equations, graphs or diagrams."
            },
            {
              "code": "B.2",
              "name": "Interpret solutions in context, state assumptions and evaluate whether answers are reasonable."
            },
            {
              "code": "B.3",
              "name": "Compare alternative methods and communicate concise, logically ordered reasoning."
            }
          ]
        },
        {
          "categoryName": "C. Examination readiness",
          "topics": [
            {
              "code": "C.1",
              "name": "Complete timed papers and topic-based retrieval practice for the relevant national qualification."
            },
            {
              "code": "C.2",
              "name": "Review errors by concept and method; maintain a personal revision and formula checklist."
            },
            {
              "code": "C.3",
              "name": "Practise calculator, non-calculator, data interpretation and extended-response questions."
            },
            {
              "code": "C.4",
              "name": "Develop time management and confidence with unfamiliar problem formats."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "12",
      "levelLabel": "Year 12",
      "levelSlug": "year-12",
      "shortCode": "12",
      "description": "Key Stage 5 / AS and A-Level mathematics for students aged 16–17.",
      "categories": [
        {
          "categoryName": "A. Pure mathematics",
          "topics": [
            {
              "code": "A.1",
              "name": "Develop algebraic fluency: indices, surds, polynomials, partial fractions and algebraic manipulation as specified."
            },
            {
              "code": "A.2",
              "name": "Study functions, composite and inverse functions, transformations and graphs."
            },
            {
              "code": "A.3",
              "name": "Develop coordinate geometry, straight lines, circles and proof."
            },
            {
              "code": "A.4",
              "name": "Study sequences and series, including arithmetic and geometric progressions."
            },
            {
              "code": "A.5",
              "name": "Develop trigonometric identities, equations, radians and graphs."
            },
            {
              "code": "A.6",
              "name": "Study differentiation and integration, including applications to gradients, rates of change, areas and motion."
            },
            {
              "code": "A.7",
              "name": "Explore exponentials, logarithms and numerical methods according to the chosen course."
            }
          ]
        },
        {
          "categoryName": "B. Applied mathematics: statistics",
          "topics": [
            {
              "code": "B.1",
              "name": "Plan data collection and sampling; understand populations, samples, bias and data presentation."
            },
            {
              "code": "B.2",
              "name": "Study measures of location and spread, distributions and correlation."
            },
            {
              "code": "B.3",
              "name": "Use probability rules, conditional probability and probability distributions, including the binomial distribution where specified."
            },
            {
              "code": "B.4",
              "name": "Apply hypothesis testing and interpret conclusions with appropriate limitations."
            }
          ]
        },
        {
          "categoryName": "C. Applied mathematics: mechanics",
          "topics": [
            {
              "code": "C.1",
              "name": "Use quantities, units, vectors and modelling assumptions in mechanics."
            },
            {
              "code": "C.2",
              "name": "Study kinematics: displacement, velocity, acceleration and motion graphs."
            },
            {
              "code": "C.3",
              "name": "Apply forces, Newton’s laws, equilibrium and connected-particle models as specified."
            },
            {
              "code": "C.4",
              "name": "Use constant-acceleration formulae and interpret mathematical models in physical contexts."
            }
          ]
        },
        {
          "categoryName": "D. Academic and independent mathematical practice",
          "topics": [
            {
              "code": "D.1",
              "name": "Construct clear mathematical arguments, proofs and multi-step solutions."
            },
            {
              "code": "D.2",
              "name": "Use technology and graphical tools critically to explore and check results."
            },
            {
              "code": "D.3",
              "name": "Connect pure and applied ideas; interpret results and state assumptions."
            },
            {
              "code": "D.4",
              "name": "Prepare for the selected A-level, Higher/Advanced Higher or other post-16 specification, recognising that course content and sequencing vary across UK nations."
            }
          ]
        }
      ]
    }
  ]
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
          categoryName: "Reading: word recognition and fluency",
          topics: [
            { code: "A.1", name: "Develop phonological awareness: rhyme, syllables, initial and final sounds." },
            { code: "A.2", name: "Apply systematic synthetic phonics to decode unfamiliar words; blend and segment phonemes." },
            { code: "A.3", name: "Read common exception words and age-appropriate decodable texts." },
            { code: "A.4", name: "Build accuracy, expression, rereading stamina and enjoyment of books." },
          ],
        },
        {
          categoryName: "Reading: comprehension",
          topics: [
            { code: "B.1", name: "Discuss characters, settings, events and personal responses to stories." },
            { code: "B.2", name: "Retell familiar stories in sequence; predict what might happen next." },
            { code: "B.3", name: "Recognise key information in simple non-fiction and captions." },
            { code: "B.4", name: "Learn and use new vocabulary through talk and shared reading." },
          ],
        },
        {
          categoryName: "Writing: transcription",
          topics: [
            { code: "C.1", name: "Form lower-case letters correctly; learn capital letters and digits." },
            { code: "C.2", name: "Use phoneme-grapheme knowledge to spell simple words and common exception words." },
            { code: "C.3", name: "Separate words with spaces; begin sentence punctuation with capital letters and full stops." },
          ],
        },
        {
          categoryName: "Writing: composition",
          topics: [
            { code: "D.1", name: "Say a sentence aloud before writing; sequence two or more sentences." },
            { code: "D.2", name: "Write simple narratives, recounts, labels, captions and instructions." },
            { code: "D.3", name: "Reread writing to check that it makes sense; make simple improvements." },
          ],
        },
        {
          categoryName: "Spoken language and language study",
          topics: [
            { code: "E.1", name: "Listen and respond; take turns in conversation and ask relevant questions." },
            { code: "E.2", name: "Rehearse ideas orally, perform rhymes and retell stories." },
            { code: "E.3", name: "Explore how words, sentences and punctuation communicate meaning." },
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
          categoryName: "Reading: word recognition and fluency",
          topics: [
            { code: "A.1", name: "Consolidate phonics and apply spelling patterns to increasingly unfamiliar words." },
            { code: "A.2", name: "Read common exception words and words with suffixes and contractions." },
            { code: "A.3", name: "Develop fluent reading with attention to punctuation and expression." },
          ],
        },
        {
          categoryName: "Reading: comprehension",
          topics: [
            { code: "B.1", name: "Discuss sequence, motives, feelings and causes in stories." },
            { code: "B.2", name: "Make simple inferences and justify them with details from the text." },
            { code: "B.3", name: "Compare versions of stories; identify information, headings and glossaries in non-fiction." },
            { code: "B.4", name: "Explain meanings of vocabulary and discuss favourite authors and books." },
          ],
        },
        {
          categoryName: "Writing: transcription",
          topics: [
            { code: "C.1", name: "Form letters consistently and develop joined handwriting where appropriate." },
            { code: "C.2", name: "Spell words using common prefixes, suffixes, homophones and spelling rules." },
            { code: "C.3", name: "Use apostrophes for contractions and singular possession; spell common exception words." },
          ],
        },
        {
          categoryName: "Writing: composition",
          topics: [
            { code: "D.1", name: "Write coherent narratives, recounts, poetry, explanations and instructions." },
            { code: "D.2", name: "Plan by talking and noting ideas; organise writing into linked sentences." },
            { code: "D.3", name: "Evaluate and edit for meaning, grammar, spelling and punctuation." },
            { code: "D.4", name: "Use expanded noun phrases, varied verbs and conjunctions to add detail." },
          ],
        },
        {
          categoryName: "Grammar and spoken language",
          topics: [
            { code: "E.1", name: "Use statements, questions, commands and exclamations appropriately." },
            { code: "E.2", name: "Use present and past tense consistently; understand nouns, verbs and adjectives." },
            { code: "E.3", name: "Participate in discussion, present ideas and explain opinions." },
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
          categoryName: "Reading",
          topics: [
            { code: "A.1", name: "Read a wider range of myths, fables, traditional tales, poetry and information texts." },
            { code: "A.2", name: "Retrieve and record information; infer characters’ thoughts and feelings using evidence." },
            { code: "A.3", name: "Identify themes, patterns, language choices and how illustrations contribute." },
            { code: "A.4", name: "Read independently with growing fluency and discuss books critically." },
          ],
        },
        {
          categoryName: "Writing and composition",
          topics: [
            { code: "B.1", name: "Plan stories with a clear beginning, build-up, problem and resolution." },
            { code: "B.2", name: "Write diaries, letters, reports, instructions, explanations and poems for a purpose." },
            { code: "B.3", name: "Use paragraphs to group related material; develop settings and characters." },
            { code: "B.4", name: "Draft, proofread and revise vocabulary, sentence structure and organisation." },
          ],
        },
        {
          categoryName: "Grammar, punctuation and spelling",
          topics: [
            { code: "C.1", name: "Use conjunctions, adverbs and prepositions to express time, place and cause." },
            { code: "C.2", name: "Use present perfect alongside past tense; maintain consistent tense." },
            { code: "C.3", name: "Use inverted commas to punctuate direct speech; introduce headings and subheadings." },
            { code: "C.4", name: "Apply prefixes, suffixes, word families, homophones and dictionary skills." },
          ],
        },
        {
          categoryName: "Spoken language",
          topics: [
            { code: "D.1", name: "Prepare and deliver short presentations; ask questions and build on others’ ideas." },
            { code: "D.2", name: "Use drama, role-play and performance to explore language and viewpoint." },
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
          categoryName: "Reading",
          topics: [
            { code: "A.1", name: "Read increasingly complex fiction, poetry, plays and non-fiction across subjects." },
            { code: "A.2", name: "Infer meaning and justify interpretations with precise textual evidence." },
            { code: "A.3", name: "Summarise paragraphs; identify main ideas, themes, structure and authorial choices." },
            { code: "A.4", name: "Compare texts and discuss how vocabulary and structure affect the reader." },
          ],
        },
        {
          categoryName: "Writing and composition",
          topics: [
            { code: "B.1", name: "Create settings, characters and plots with deliberate narrative choices." },
            { code: "B.2", name: "Write persuasive letters, balanced reports, recounts, explanations and poetry." },
            { code: "B.3", name: "Organise ideas into paragraphs around a theme and use a wider range of cohesive devices." },
            { code: "B.4", name: "Edit for clarity, audience, purpose, cohesion and effect." },
          ],
        },
        {
          categoryName: "Grammar, punctuation and spelling",
          topics: [
            { code: "C.1", name: "Use fronted adverbials and commas after fronted adverbials." },
            { code: "C.2", name: "Use noun phrases, pronouns and possessive pronouns accurately." },
            { code: "C.3", name: "Use apostrophes for plural possession; punctuate direct speech consistently." },
            { code: "C.4", name: "Explore standard English, word classes, prefixes, suffixes and spelling patterns." },
          ],
        },
        {
          categoryName: "Spoken language",
          topics: [
            { code: "D.1", name: "Present information in a structured way; adapt volume and vocabulary to audience." },
            { code: "D.2", name: "Take part in debates and collaborative problem-solving; listen and respond thoughtfully." },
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
          categoryName: "Reading",
          topics: [
            { code: "A.1", name: "Read challenging novels, historical fiction, poetry, plays and non-fiction." },
            { code: "A.2", name: "Make inferences about implicit meaning and support interpretations with quotations or precise references." },
            { code: "A.3", name: "Analyse structure, viewpoint, figurative language, vocabulary and author intent." },
            { code: "A.4", name: "Distinguish fact, opinion and evidence; compare how sources present information." },
          ],
        },
        {
          categoryName: "Writing and composition",
          topics: [
            { code: "B.1", name: "Write for varied audiences: narratives, arguments, formal letters, reports, biographies and explanations." },
            { code: "B.2", name: "Use dialogue, description, pacing and shifts in viewpoint to shape narratives." },
            { code: "B.3", name: "Use paragraphs, cohesive devices and deliberate sentence variation to guide readers." },
            { code: "B.4", name: "Plan, draft, evaluate, edit and publish; make purposeful vocabulary choices." },
          ],
        },
        {
          categoryName: "Grammar, punctuation and spelling",
          topics: [
            { code: "C.1", name: "Use relative clauses, modal verbs and adverbs to express possibility and certainty." },
            { code: "C.2", name: "Use brackets, dashes and commas to clarify parenthesis; use commas to avoid ambiguity." },
            { code: "C.3", name: "Apply prefixes, suffixes, silent letters, word roots and spelling conventions." },
            { code: "C.4", name: "Use dictionaries and thesauruses critically; distinguish formal and informal registers." },
          ],
        },
        {
          categoryName: "Spoken language",
          topics: [
            { code: "D.1", name: "Prepare speeches and presentations; summarise and evaluate contributions." },
            { code: "D.2", name: "Participate in structured discussion, debate and performance with clear reasoning." },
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
          categoryName: "Reading",
          topics: [
            { code: "A.1", name: "Read widely and independently, including literary heritage, contemporary writing and non-fiction." },
            { code: "A.2", name: "Analyse how language, structure and presentation create effects and shape viewpoint." },
            { code: "A.3", name: "Make reasoned inferences, summarise across a text and compare writers’ perspectives." },
            { code: "A.4", name: "Evaluate reliability, bias, evidence and purpose in age-appropriate sources." },
          ],
        },
        {
          categoryName: "Writing and composition",
          topics: [
            { code: "B.1", name: "Produce sustained narratives, balanced arguments, formal reports, explanations and reviews." },
            { code: "B.2", name: "Control cohesion within and across paragraphs; select vocabulary and sentence structures for effect." },
            { code: "B.3", name: "Use dialogue, description and organisational devices purposefully." },
            { code: "B.4", name: "Revise for precision, impact and consistency; proofread accurately for publication." },
          ],
        },
        {
          categoryName: "Grammar, punctuation and spelling",
          topics: [
            { code: "C.1", name: "Use a range of sentence structures, including passive voice and subjunctive forms where appropriate." },
            { code: "C.2", name: "Use colons, semi-colons, dashes and hyphens accurately and purposefully." },
            { code: "C.3", name: "Maintain consistent tense and person; use punctuation to clarify meaning." },
            { code: "C.4", name: "Consolidate spelling patterns, morphology, etymology and proofreading strategies." },
          ],
        },
        {
          categoryName: "Spoken language and transition",
          topics: [
            { code: "D.1", name: "Deliver presentations and arguments with evidence; respond to questions confidently." },
            { code: "D.2", name: "Prepare for secondary English through independent reading, annotation and extended writing." },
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
          categoryName: "Reading: literature",
          topics: [
            { code: "A.1", name: "Study a range of prose, poetry and drama from different periods, cultures and traditions." },
            { code: "A.2", name: "Explore characterisation, setting, plot, theme, conflict and narrative perspective." },
            { code: "A.3", name: "Analyse imagery, symbolism, sound, form, structure and writers’ language choices." },
            { code: "A.4", name: "Use relevant textual evidence to develop interpretations and compare texts." },
          ],
        },
        {
          categoryName: "Reading: non-fiction and media",
          topics: [
            { code: "B.1", name: "Analyse purpose, audience, form, viewpoint and rhetorical choices in non-fiction." },
            { code: "B.2", name: "Evaluate how headlines, images, layout and language influence readers." },
            { code: "B.3", name: "Distinguish fact, opinion, inference and persuasive technique." },
          ],
        },
        {
          categoryName: "Writing",
          topics: [
            { code: "C.1", name: "Craft descriptive and narrative writing using structure, imagery, sentence variety and deliberate viewpoint." },
            { code: "C.2", name: "Write explanations, articles, letters, reviews and persuasive pieces for specified audiences." },
            { code: "C.3", name: "Develop paragraphs with topic focus, evidence and links; edit for cohesion and register." },
            { code: "C.4", name: "Build accurate spelling, punctuation and grammar, including sentence boundaries and clauses." },
          ],
        },
        {
          categoryName: "Speaking and listening",
          topics: [
            { code: "D.1", name: "Participate in discussion, debate, role-play and presentations." },
            { code: "D.2", name: "Use evidence to support viewpoints; listen actively and respond constructively." },
          ],
        },
        {
          categoryName: "Language knowledge",
          topics: [
            { code: "E.1", name: "Explore word origins, register, dialect, standard English and how language varies by context." },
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
          categoryName: "Reading: literature",
          topics: [
            { code: "A.1", name: "Study increasingly challenging novels, short stories, plays and poetry, including Shakespeare and writers from varied backgrounds." },
            { code: "A.2", name: "Analyse how context, genre and form shape meaning and audience response." },
            { code: "A.3", name: "Compare themes, character arcs, narrative voices and dramatic techniques." },
            { code: "A.4", name: "Develop close-reading skills, selecting concise evidence and explaining effects." },
          ],
        },
        {
          categoryName: "Reading: non-fiction and media",
          topics: [
            { code: "B.1", name: "Analyse argument, rhetoric, bias, representation and reliability across sources." },
            { code: "B.2", name: "Explore how language, structure and visual choices position audiences." },
            { code: "B.3", name: "Compare viewpoints and assess how evidence is selected and presented." },
          ],
        },
        {
          categoryName: "Writing",
          topics: [
            { code: "C.1", name: "Write sustained fiction with controlled pace, characterisation, atmosphere and structure." },
            { code: "C.2", name: "Create discursive and persuasive texts using claims, evidence, counterargument and rhetorical devices." },
            { code: "C.3", name: "Use varied sentence forms, cohesive paragraphs and precise vocabulary." },
            { code: "C.4", name: "Redraft for impact, accuracy, audience and purpose; develop an individual writing voice." },
          ],
        },
        {
          categoryName: "Speaking and listening",
          topics: [
            { code: "D.1", name: "Deliver formal presentations; take part in debates and collaborative interpretation." },
            { code: "D.2", name: "Adapt register and rhetorical choices to context; evaluate spoken contributions." },
          ],
        },
        {
          categoryName: "Language knowledge",
          topics: [
            { code: "E.1", name: "Study grammar choices, semantic fields, connotation, figurative language and language change." },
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
          categoryName: "Reading: literature",
          topics: [
            { code: "A.1", name: "Study a broad range of challenging texts, including Shakespeare, pre-1914 literature, modern works and poetry." },
            { code: "A.2", name: "Analyse complex themes, ambiguity, structure, voice, form and contextual influences." },
            { code: "A.3", name: "Compare writers’ methods and develop coherent, evidence-led interpretations." },
            { code: "A.4", name: "Explore literary movements, genre conventions and different critical readings." },
          ],
        },
        {
          categoryName: "Reading: non-fiction and media",
          topics: [
            { code: "B.1", name: "Evaluate rhetoric, bias, misinformation, representation and source credibility." },
            { code: "B.2", name: "Analyse how audiences are positioned through language, structure and multimodal features." },
          ],
        },
        {
          categoryName: "Writing",
          topics: [
            { code: "C.1", name: "Produce crafted narratives, descriptive pieces, essays, articles, speeches and formal correspondence." },
            { code: "C.2", name: "Develop a clear line of argument, integrate evidence and address alternative interpretations." },
            { code: "C.3", name: "Control cohesion, paragraph sequencing, sentence variety and register." },
            { code: "C.4", name: "Edit independently for precision, technical accuracy and deliberate effect." },
          ],
        },
        {
          categoryName: "Speaking and listening",
          topics: [
            { code: "D.1", name: "Lead and contribute to seminars, debates and presentations with reasoned responses." },
            { code: "D.2", name: "Use listening, questioning and evidence to refine ideas." },
          ],
        },
        {
          categoryName: "Preparation for Key Stage 4 and equivalents",
          topics: [
            { code: "E.1", name: "Build analytical essay structure, quotation selection, planning and timed-writing strategies." },
            { code: "E.2", name: "Consolidate grammar, spelling, punctuation and independent reading habits." },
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
          categoryName: "Literature study",
          topics: [
            { code: "A.1", name: "Study set texts appropriate to the national qualification: Shakespeare, a 19th-century novel, modern drama/prose and poetry where required." },
            { code: "A.2", name: "Analyse character, theme, form, structure, language, context and writer’s purpose." },
            { code: "A.3", name: "Develop interpretations supported by concise textual references and relevant contextual understanding." },
            { code: "A.4", name: "Compare poems and texts, considering similarities, contrasts and alternative readings." },
          ],
        },
        {
          categoryName: "Language study",
          topics: [
            { code: "B.1", name: "Read and analyse fiction and non-fiction from different periods and contexts." },
            { code: "B.2", name: "Evaluate viewpoints, perspectives, methods and effects; synthesise information across sources." },
            { code: "B.3", name: "Write descriptive, narrative, transactional and persuasive responses for specified audiences." },
            { code: "B.4", name: "Develop accurate, purposeful control of vocabulary, grammar, sentence structure and paragraphing." },
          ],
        },
        {
          categoryName: "Assessment and study skills",
          topics: [
            { code: "C.1", name: "Practise close analysis, extended essays, source comparison and timed responses." },
            { code: "C.2", name: "Use assessment criteria to review work and set precise improvement targets." },
            { code: "C.3", name: "Build independent revision routines, quotation banks and reading fluency." },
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
          categoryName: "Literature and language consolidation",
          topics: [
            { code: "A.1", name: "Complete and revisit required qualification texts and literary forms." },
            { code: "A.2", name: "Refine analysis of language, structure, form, context and writer’s methods." },
            { code: "A.3", name: "Strengthen comparative responses, argument development and evidence selection." },
            { code: "A.4", name: "Practise the full range of required writing tasks, including audience, purpose and form." },
          ],
        },
        {
          categoryName: "Technical accuracy and independence",
          topics: [
            { code: "B.1", name: "Proofread for spelling, punctuation, grammar, cohesion and clarity under timed conditions." },
            { code: "B.2", name: "Select methods deliberately and sustain a consistent voice and register." },
            { code: "B.3", name: "Use feedback and self-assessment to address individual gaps." },
          ],
        },
        {
          categoryName: "Examination readiness",
          topics: [
            { code: "C.1", name: "Complete timed practice papers and review performance against the relevant awarding-body specification." },
            { code: "C.2", name: "Plan responses efficiently, manage time and adapt strategies to question demands." },
            { code: "C.3", name: "Consolidate independent reading, annotation and retrieval of key knowledge." },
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
          categoryName: "Advanced literary study",
          topics: [
            { code: "A.1", name: "Study challenging literary texts across periods, genres and contexts in line with the chosen A-level or equivalent specification." },
            { code: "A.2", name: "Develop informed personal interpretations and evaluate different critical perspectives." },
            { code: "A.3", name: "Analyse how form, structure, language and context interact to create meaning." },
            { code: "A.4", name: "Compare texts through conceptual connections, themes, genre and literary methods." },
          ],
        },
        {
          categoryName: "Advanced language study",
          topics: [
            { code: "B.1", name: "Explore language frameworks such as lexis, grammar, semantics, discourse, pragmatics and phonology where relevant." },
            { code: "B.2", name: "Investigate language variation, identity, power, gender, occupation, region and social context." },
            { code: "B.3", name: "Analyse spoken, written and multimodal data using appropriate terminology and evidence." },
            { code: "B.4", name: "Develop independent research questions and evaluate sources and methods." },
          ],
        },
        {
          categoryName: "Academic writing and independent study",
          topics: [
            { code: "C.1", name: "Construct sustained, coherent arguments with close textual analysis and precise terminology." },
            { code: "C.2", name: "Use wider reading and contextual research critically; reference sources appropriately." },
            { code: "C.3", name: "Plan, draft and redraft essays and coursework or equivalent independent projects." },
            { code: "C.4", name: "Prepare for post-16 assessment through seminar discussion, presentations and reflective learning." },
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
          categoryName: "Working scientifically",
          topics: [
            { code: "A.1", name: "Ask simple questions about the natural world and suggest ways to find answers." },
            { code: "A.2", name: "Observe closely using senses and simple equipment; describe and compare observations." },
            { code: "A.3", name: "Perform simple tests with adult support and communicate findings through talk, drawings and labels." },
          ],
        },
        {
          categoryName: "Plants",
          topics: [
            { code: "B.1", name: "Identify common wild and garden plants; name basic parts including roots, stem, leaves and flowers." },
            { code: "B.2", name: "Observe how plants change over time and identify what plants need to grow." },
          ],
        },
        {
          categoryName: "Animals, including humans",
          topics: [
            { code: "C.1", name: "Identify and group common animals as fish, amphibians, reptiles, birds and mammals." },
            { code: "C.2", name: "Recognise carnivores, herbivores and omnivores; compare animal features." },
            { code: "C.3", name: "Name basic human body parts and explore the five senses." },
          ],
        },
        {
          categoryName: "Everyday materials",
          topics: [
            { code: "D.1", name: "Distinguish objects from the materials they are made from." },
            { code: "D.2", name: "Describe and compare materials by properties such as hard, soft, rough, smooth, shiny, bendy and waterproof." },
            { code: "D.3", name: "Explore why materials are chosen for particular uses." },
          ],
        },
        {
          categoryName: "Seasonal change",
          topics: [
            { code: "E.1", name: "Observe changes across the four seasons and describe typical weather." },
            { code: "E.2", name: "Observe and record how day length and the natural environment change through the year." },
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
          categoryName: "Working scientifically",
          topics: [
            { code: "A.1", name: "Use observations and simple tests to answer questions; make predictions and explain them." },
            { code: "A.2", name: "Gather and record data in tables, charts and labelled diagrams; discuss what results show." },
            { code: "A.3", name: "Recognise that questions can be answered in different ways, including observation and research." },
          ],
        },
        {
          categoryName: "Living things and habitats",
          topics: [
            { code: "B.1", name: "Explore habitats and microhabitats; identify plants and animals found there." },
            { code: "B.2", name: "Explain how living things depend on their habitat for food, water and shelter." },
            { code: "B.3", name: "Construct simple food chains and identify sources of food." },
          ],
        },
        {
          categoryName: "Plants",
          topics: [
            { code: "C.1", name: "Observe seed and bulb growth and describe the conditions plants need." },
            { code: "C.2", name: "Describe how seeds and bulbs develop into mature plants; investigate plant growth." },
          ],
        },
        {
          categoryName: "Animals, including humans",
          topics: [
            { code: "D.1", name: "Understand that animals, including humans, have offspring that grow into adults." },
            { code: "D.2", name: "Describe basic needs for survival: water, food and air; relate exercise, diet and hygiene to health." },
            { code: "D.3", name: "Explore the importance of a balanced diet and personal hygiene." },
          ],
        },
        {
          categoryName: "Uses of everyday materials",
          topics: [
            { code: "E.1", name: "Identify suitability of materials for particular uses and compare their properties." },
            { code: "E.2", name: "Explore how the shapes of solid objects made from materials can be changed by squashing, bending, twisting and stretching." },
            { code: "E.3", name: "Explain choices of materials using evidence from simple tests." },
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
          categoryName: "Working scientifically",
          topics: [
            { code: "A.1", name: "Set up simple comparative tests; identify what to observe or measure and keep tests fair." },
            { code: "A.2", name: "Make systematic observations, take measurements using standard units and use equipment safely." },
            { code: "A.3", name: "Record findings in tables, diagrams and bar charts; report conclusions and identify improvements." },
          ],
        },
        {
          categoryName: "Plants",
          topics: [
            { code: "B.1", name: "Identify functions of roots, stem/trunk, leaves and flowers." },
            { code: "B.2", name: "Explore requirements for plant growth and how water is transported within plants." },
            { code: "B.3", name: "Understand the role of flowers in the life cycle, including pollination, seed formation and dispersal." },
          ],
        },
        {
          categoryName: "Animals, including humans",
          topics: [
            { code: "C.1", name: "Identify nutrition requirements and understand that animals cannot make their own food." },
            { code: "C.2", name: "Understand that humans and some animals have skeletons and muscles for support, protection and movement." },
            { code: "C.3", name: "Compare diets and explain the roles of bones, joints and muscles." },
          ],
        },
        {
          categoryName: "Rocks and soils",
          topics: [
            { code: "D.1", name: "Compare and group rocks by appearance and properties; relate fossils to rocks and past living things." },
            { code: "D.2", name: "Describe how fossils form and how soils are made from rocks and organic matter." },
            { code: "D.3", name: "Investigate permeability and other observable rock properties." },
          ],
        },
        {
          categoryName: "Light",
          topics: [
            { code: "E.1", name: "Recognise that we need light to see and that darkness is the absence of light." },
            { code: "E.2", name: "Understand that light is reflected from surfaces and that some surfaces reflect better than others." },
            { code: "E.3", name: "Explain how shadows form when light is blocked; explore how shadow size changes." },
          ],
        },
        {
          categoryName: "Forces and magnets",
          topics: [
            { code: "F.1", name: "Compare how objects move on different surfaces; identify friction as a force that can slow motion." },
            { code: "F.2", name: "Explore magnetic attraction and repulsion; identify magnetic materials." },
            { code: "F.3", name: "Describe how magnets have poles and compare strength through simple investigations." },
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
          categoryName: "Working scientifically",
          topics: [
            { code: "A.1", name: "Ask relevant questions, plan enquiries, control variables where possible and make predictions." },
            { code: "A.2", name: "Use thermometers and other equipment accurately; repeat observations and identify patterns." },
            { code: "A.3", name: "Present data in tables, bar charts and simple line graphs; draw evidence-based conclusions." },
          ],
        },
        {
          categoryName: "Living things and habitats",
          topics: [
            { code: "B.1", name: "Group living things using observable characteristics and simple classification keys." },
            { code: "B.2", name: "Recognise that environments can change and that changes may pose dangers to living things." },
            { code: "B.3", name: "Explore human impacts on habitats and ways to protect local biodiversity." },
          ],
        },
        {
          categoryName: "Animals, including humans: digestion and teeth",
          topics: [
            { code: "C.1", name: "Describe the main parts of the human digestive system and their functions." },
            { code: "C.2", name: "Identify types of teeth and explain their roles in eating; investigate tooth decay prevention." },
            { code: "C.3", name: "Construct and interpret food chains, identifying producers, predators and prey." },
          ],
        },
        {
          categoryName: "States of matter",
          topics: [
            { code: "D.1", name: "Compare solids, liquids and gases using observable properties and particle ideas at an introductory level." },
            { code: "D.2", name: "Investigate heating and cooling, including melting, freezing, evaporation and condensation." },
            { code: "D.3", name: "Use the water cycle to explain evaporation and condensation in the environment." },
          ],
        },
        {
          categoryName: "Sound",
          topics: [
            { code: "E.1", name: "Identify how sounds are made by vibrations and how they travel through a medium." },
            { code: "E.2", name: "Explore pitch and volume and how they change; investigate sound insulation." },
            { code: "E.3", name: "Recognise that vibrations from sounds can be detected by the ear." },
          ],
        },
        {
          categoryName: "Electricity",
          topics: [
            { code: "F.1", name: "Construct simple series circuits using cells, wires, bulbs, buzzers and switches." },
            { code: "F.2", name: "Identify common conductors and insulators; test materials safely." },
            { code: "F.3", name: "Recognise common electrical appliances and discuss safe use of electricity." },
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
          categoryName: "Working scientifically",
          topics: [
            { code: "A.1", name: "Plan different types of scientific enquiries, identify variables and choose suitable measuring equipment." },
            { code: "A.2", name: "Take repeat readings, record data systematically and use results to support explanations." },
            { code: "A.3", name: "Report findings using scientific vocabulary, diagrams, tables and graphs; evaluate methods." },
          ],
        },
        {
          categoryName: "Living things and their habitats",
          topics: [
            { code: "B.1", name: "Describe life cycles of mammals, birds, insects and amphibians; compare similarities and differences." },
            { code: "B.2", name: "Explore reproduction in plants and animals at an age-appropriate level." },
            { code: "B.3", name: "Study local life cycles and how environmental conditions affect living things." },
          ],
        },
        {
          categoryName: "Animals, including humans",
          topics: [
            { code: "C.1", name: "Describe changes in humans from birth to old age, including puberty in age-appropriate terms." },
            { code: "C.2", name: "Understand the growth and development stages of humans and compare with other animals." },
            { code: "C.3", name: "Use data and scientific explanations to discuss health and development." },
          ],
        },
        {
          categoryName: "Properties and changes of materials",
          topics: [
            { code: "D.1", name: "Compare materials by hardness, solubility, transparency, conductivity and response to magnets." },
            { code: "D.2", name: "Understand reversible changes such as dissolving, melting and changes of state." },
            { code: "D.3", name: "Identify irreversible changes, including burning and reactions such as vinegar and bicarbonate, with safe demonstrations." },
            { code: "D.4", name: "Separate mixtures using filtering, sieving and evaporation; select methods for a purpose." },
          ],
        },
        {
          categoryName: "Earth and space",
          topics: [
            { code: "E.1", name: "Describe the Sun, Earth and Moon as approximately spherical bodies." },
            { code: "E.2", name: "Use Earth’s rotation to explain day and night and apparent movement of the Sun across the sky." },
            { code: "E.3", name: "Understand the Moon’s orbit and explore the relative positions of Earth, Sun and Moon." },
          ],
        },
        {
          categoryName: "Forces",
          topics: [
            { code: "F.1", name: "Explain gravity as a force acting between masses; identify air resistance, water resistance and friction." },
            { code: "F.2", name: "Investigate how unsupported objects fall and how forces affect motion." },
            { code: "F.3", name: "Explore levers, pulleys and gears as mechanisms that can change the effect of a force." },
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
          categoryName: "Working scientifically",
          topics: [
            { code: "A.1", name: "Plan and carry out controlled investigations; recognise independent, dependent and control variables." },
            { code: "A.2", name: "Use a range of equipment, take accurate measurements and repeat readings where appropriate." },
            { code: "A.3", name: "Interpret data, identify patterns and anomalies, draw conclusions and evaluate reliability." },
          ],
        },
        {
          categoryName: "Living things and classification",
          topics: [
            { code: "B.1", name: "Classify living things into broad groups using observable characteristics and classification keys." },
            { code: "B.2", name: "Recognise the work of scientists who developed classification systems and explore microorganisms." },
            { code: "B.3", name: "Explain how environmental change can affect living things and biodiversity." },
          ],
        },
        {
          categoryName: "Animals, including humans",
          topics: [
            { code: "C.1", name: "Identify the main parts of the circulatory system and describe the functions of the heart, blood vessels and blood." },
            { code: "C.2", name: "Explain how diet, exercise, drugs and lifestyle choices can affect the body." },
            { code: "C.3", name: "Describe how nutrients and water are transported in humans and relate organ systems to survival." },
          ],
        },
        {
          categoryName: "Evolution and inheritance",
          topics: [
            { code: "D.1", name: "Recognise that living things produce offspring of the same kind but offspring vary." },
            { code: "D.2", name: "Explore how fossils provide evidence of life and environments from the past." },
            { code: "D.3", name: "Understand that adaptations can help organisms survive and that living things change over long periods." },
          ],
        },
        {
          categoryName: "Light",
          topics: [
            { code: "E.1", name: "Explain that light travels in straight lines and how this explains seeing objects." },
            { code: "E.2", name: "Use ray diagrams to explain reflection and how light enters the eye." },
            { code: "E.3", name: "Explain how shadows form and how the relative positions of light source, object and screen affect them." },
          ],
        },
        {
          categoryName: "Electricity",
          topics: [
            { code: "F.1", name: "Use recognised circuit symbols to draw and interpret circuit diagrams." },
            { code: "F.2", name: "Investigate how voltage, number of cells and components affect brightness or loudness in simple circuits." },
            { code: "F.3", name: "Compare series and parallel circuits at an introductory level; apply electrical safety." },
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
          categoryName: "Scientific skills and laboratory practice",
          topics: [
            { code: "A.1", name: "Develop testable questions, hypotheses and predictions using scientific ideas." },
            { code: "A.2", name: "Identify independent, dependent and control variables; plan fair tests and consider risk." },
            { code: "A.3", name: "Use SI units, appropriate measuring instruments, tables, graphs and scientific diagrams." },
            { code: "A.4", name: "Distinguish observations, measurements, inferences and explanations; evaluate evidence and uncertainty." },
          ],
        },
        {
          categoryName: "Cells and organisation",
          topics: [
            { code: "B.1", name: "Use microscopes and prepare simple slides; identify plant and animal cells and their structures." },
            { code: "B.2", name: "Compare specialised cells and explain how structure relates to function." },
            { code: "B.3", name: "Explore levels of organisation: cells, tissues, organs and organ systems." },
          ],
        },
        {
          categoryName: "Human biology and health",
          topics: [
            { code: "C.1", name: "Study digestion, nutrients, balanced diets and the role of enzymes at an introductory level." },
            { code: "C.2", name: "Explore breathing, gas exchange, circulation and the effects of exercise." },
            { code: "C.3", name: "Understand pathogens, hygiene, disease prevention and the body's basic defence mechanisms." },
          ],
        },
        {
          categoryName: "Particles and matter",
          topics: [
            { code: "D.1", name: "Use the particle model to explain solids, liquids and gases and changes of state." },
            { code: "D.2", name: "Investigate diffusion and density through practical demonstrations." },
            { code: "D.3", name: "Distinguish pure substances and mixtures; introduce solutions and separation techniques." },
          ],
        },
        {
          categoryName: "Atoms, elements and compounds",
          topics: [
            { code: "E.1", name: "Understand that matter is made of atoms; introduce elements, compounds and chemical symbols." },
            { code: "E.2", name: "Read the periodic table as an organised display of elements; identify metals and non-metals." },
            { code: "E.3", name: "Distinguish physical changes from chemical reactions using evidence." },
          ],
        },
        {
          categoryName: "Forces and motion",
          topics: [
            { code: "F.1", name: "Represent forces using arrows; explore balanced and unbalanced forces." },
            { code: "F.2", name: "Measure speed and investigate distance-time relationships in simple contexts." },
            { code: "F.3", name: "Study gravity, friction, air resistance and pressure through practical examples." },
          ],
        },
        {
          categoryName: "Energy",
          topics: [
            { code: "G.1", name: "Identify energy stores and transfer pathways in everyday systems." },
            { code: "G.2", name: "Explore heating, insulation and temperature; distinguish heat transfer from temperature." },
            { code: "G.3", name: "Investigate energy resources and discuss efficiency and conservation." },
          ],
        },
        {
          categoryName: "Earth and environment",
          topics: [
            { code: "H.1", name: "Study Earth's structure, rocks, weathering and the rock cycle." },
            { code: "H.2", name: "Explore ecosystems, food webs, adaptations and human impacts on habitats." },
            { code: "H.3", name: "Introduce the atmosphere, climate and responsible use of natural resources." },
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
          categoryName: "Scientific skills and enquiry",
          topics: [
            { code: "A.1", name: "Plan investigations with control variables, repeat measurements and suitable ranges." },
            { code: "A.2", name: "Use averages, graphs and patterns to support conclusions; identify anomalous data." },
            { code: "A.3", name: "Evaluate method limitations, measurement uncertainty and how evidence supports a claim." },
          ],
        },
        {
          categoryName: "Cells, reproduction and inheritance",
          topics: [
            { code: "B.1", name: "Explore cell division and growth conceptually; compare sexual and asexual reproduction." },
            { code: "B.2", name: "Study human reproductive systems, fertilisation and development in age-appropriate detail." },
            { code: "B.3", name: "Introduce DNA, genes, chromosomes and inherited variation; distinguish inherited and environmental factors." },
          ],
        },
        {
          categoryName: "Health, disease and ecosystems",
          topics: [
            { code: "C.1", name: "Investigate communicable and non-communicable diseases, transmission and prevention." },
            { code: "C.2", name: "Explore the role of microorganisms, vaccination and antibiotics, including responsible use." },
            { code: "C.3", name: "Study ecosystems, interdependence, cycles of materials and biodiversity conservation." },
          ],
        },
        {
          categoryName: "Chemical reactions and materials",
          topics: [
            { code: "D.1", name: "Use word equations to represent chemical reactions; identify reactants and products." },
            { code: "D.2", name: "Explore acids, alkalis, indicators and neutralisation through safe practical work." },
            { code: "D.3", name: "Study combustion, oxidation and reactions of metals; relate observations to chemical change." },
            { code: "D.4", name: "Investigate separation of mixtures, including filtration, crystallisation and chromatography." },
          ],
        },
        {
          categoryName: "Periodic table and atomic model",
          topics: [
            { code: "E.1", name: "Develop the model of atoms, including protons, neutrons and electrons at an introductory level." },
            { code: "E.2", name: "Explore groups and periods and link patterns to properties of elements." },
            { code: "E.3", name: "Compare metals and non-metals; investigate uses of materials based on properties." },
          ],
        },
        {
          categoryName: "Electricity and magnetism",
          topics: [
            { code: "F.1", name: "Compare series and parallel circuits; measure current and potential difference where equipment permits." },
            { code: "F.2", name: "Explore resistance and factors affecting current; use circuit symbols accurately." },
            { code: "F.3", name: "Investigate magnetic fields, electromagnets and applications of magnetism." },
          ],
        },
        {
          categoryName: "Energy, waves and light",
          topics: [
            { code: "G.1", name: "Study energy transfers, conservation, efficiency and renewable/non-renewable resources." },
            { code: "G.2", name: "Explore wave properties: amplitude, frequency, wavelength and speed using models." },
            { code: "G.3", name: "Investigate reflection, refraction, sound and the electromagnetic spectrum at an introductory level." },
          ],
        },
        {
          categoryName: "Earth and space",
          topics: [
            { code: "H.1", name: "Study the solar system, gravity, orbits and the scale of space." },
            { code: "H.2", name: "Explore seasons, lunar phases and eclipses using models." },
            { code: "H.3", name: "Investigate the carbon cycle, climate change evidence and human influences on Earth's systems." },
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
          categoryName: "Scientific enquiry and preparation for upper secondary",
          topics: [
            { code: "A.1", name: "Design investigations with clear hypotheses, variables, risk assessments and justified methods." },
            { code: "A.2", name: "Use quantitative data, graph skills, proportional reasoning and appropriate significant figures." },
            { code: "A.3", name: "Evaluate accuracy, precision, repeatability, reproducibility and sources of uncertainty." },
            { code: "A.4", name: "Communicate scientific arguments using evidence, scientific vocabulary and structured reports." },
          ],
        },
        {
          categoryName: "Biology foundations",
          topics: [
            { code: "B.1", name: "Consolidate cell structure, transport, organisation and microscopy." },
            { code: "B.2", name: "Study photosynthesis, respiration, diffusion and the links between organisms and their environments." },
            { code: "B.3", name: "Explore homeostasis, nervous and hormonal coordination at an introductory level." },
            { code: "B.4", name: "Develop understanding of genetics, variation, natural selection and evolution." },
          ],
        },
        {
          categoryName: "Chemistry foundations",
          topics: [
            { code: "C.1", name: "Consolidate atomic structure, elements, compounds, mixtures and the periodic table." },
            { code: "C.2", name: "Use formulae and balanced symbol equations at an introductory level; understand conservation of mass." },
            { code: "C.3", name: "Study acids, alkalis, salts, reactivity, metals and extraction concepts." },
            { code: "C.4", name: "Explore rates of reaction, energy changes and particle explanations through practical work." },
          ],
        },
        {
          categoryName: "Physics foundations",
          topics: [
            { code: "D.1", name: "Use equations and graphs for speed, distance, time and acceleration in suitable contexts." },
            { code: "D.2", name: "Study forces, motion, work, power, energy stores, transfers and efficiency." },
            { code: "D.3", name: "Explore electricity: current, potential difference, resistance, series/parallel circuits and safety." },
            { code: "D.4", name: "Study waves, sound, light, radiation, magnetism and electromagnets." },
          ],
        },
        {
          categoryName: "Earth, atmosphere and sustainability",
          topics: [
            { code: "E.1", name: "Explain the rock cycle, Earth's structure, resources and human extraction impacts." },
            { code: "E.2", name: "Study the atmosphere, greenhouse effect, climate evidence and mitigation/adaptation." },
            { code: "E.3", name: "Explore ecosystems, biodiversity, pollution and sustainable resource management." },
          ],
        },
        {
          categoryName: "Transition to GCSE and equivalent courses",
          topics: [
            { code: "F.1", name: "Practise required practical skills, data analysis, graphing, calculations and scientific explanations." },
            { code: "F.2", name: "Connect biology, chemistry and physics concepts and distinguish models from observations." },
            { code: "F.3", name: "Use diagnostic review to identify readiness and support transition to GCSE, National Qualifications or other national pathways." },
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
      levelNumber: "9",
      levelLabel: "Year 9",
      levelSlug: "year-9",
      shortCode: "9",
      description: "Build a bridge from lower-secondary science to more systematic study of biological systems, evidence and practical methods.",
      categories: [
        {
          categoryName: "A. Cells, microscopy and organisation",
          topics: [
            { code: "A.1", name: "Compare plant, animal and bacterial cells; identify major structures and explain their functions." },
            { code: "A.2", name: "Relate nucleus, cytoplasm, cell membrane, mitochondria, ribosomes, chloroplasts, cell wall and vacuole to cell activities." },
            { code: "A.3", name: "Use light microscopes safely; prepare temporary slides and draw biological specimens using scientific conventions." },
            { code: "A.4", name: "Calculate magnification and actual size; use scale bars and appropriate units." },
            { code: "A.5", name: "Explain how cells form tissues, organs and organ systems." },
            { code: "A.6", name: "Introduce specialised cells and relate adaptations to function." },
          ],
        },
        {
          categoryName: "B. Movement of substances",
          topics: [
            { code: "B.1", name: "Describe diffusion and explain how concentration gradients affect net movement." },
            { code: "B.2", name: "Introduce osmosis as movement of water across a partially permeable membrane." },
            { code: "B.3", name: "Explore active transport as movement requiring energy, using suitable examples." },
            { code: "B.4", name: "Investigate the effects of solutions of different concentrations on plant tissue." },
            { code: "B.5", name: "Relate surface area, distance and concentration difference to exchange efficiency." },
          ],
        },
        {
          categoryName: "C. Human body systems",
          topics: [
            { code: "C.1", name: "Describe the functions and interactions of the digestive, respiratory, circulatory and excretory systems." },
            { code: "C.2", name: "Identify major organs and trace the movement of food, air, blood and waste products." },
            { code: "C.3", name: "Explain digestion as mechanical and chemical breakdown; introduce enzymes and nutrient absorption." },
            { code: "C.4", name: "Describe gas exchange in the lungs and adaptations of alveoli." },
            { code: "C.5", name: "Compare arteries, veins and capillaries and relate their structures to function." },
            { code: "C.6", name: "Explain how lifestyle factors can affect body systems and health." },
          ],
        },
        {
          categoryName: "D. Reproduction and development",
          topics: [
            { code: "D.1", name: "Compare sexual and asexual reproduction and consider advantages and limitations in different contexts." },
            { code: "D.2", name: "Describe human reproductive organs and the roles of gametes." },
            { code: "D.3", name: "Explain fertilisation, implantation and stages of human development at an age-appropriate level." },
            { code: "D.4", name: "Describe reproductive strategies in flowering plants, including pollination, fertilisation, seed and fruit formation." },
            { code: "D.5", name: "Investigate seed dispersal and germination requirements." },
          ],
        },
        {
          categoryName: "E. Genes, variation and evolution",
          topics: [
            { code: "E.1", name: "Introduce DNA, genes, chromosomes and inherited characteristics." },
            { code: "E.2", name: "Distinguish inherited variation from variation influenced by environment." },
            { code: "E.3", name: "Use simple models to explore inheritance and family resemblance." },
            { code: "E.4", name: "Explain natural selection as differential survival and reproduction linked to inherited variation." },
            { code: "E.5", name: "Use fossils, comparative anatomy and molecular evidence as evidence for evolution." },
          ],
        },
        {
          categoryName: "F. Ecology and environmental change",
          topics: [
            { code: "F.1", name: "Define organism, population, community, habitat and ecosystem." },
            { code: "F.2", name: "Construct and interpret food chains, food webs and energy pyramids." },
            { code: "F.3", name: "Explain interdependence, competition and predator–prey relationships." },
            { code: "F.4", name: "Investigate biodiversity in a local habitat using sampling methods." },
            { code: "F.5", name: "Explore human impacts such as habitat loss, pollution, climate change and resource use." },
            { code: "F.6", name: "Describe conservation approaches and evaluate their intended outcomes." },
          ],
        },
        {
          categoryName: "G. Working scientifically in biology",
          topics: [
            { code: "G.1", name: "Formulate testable questions and hypotheses; identify variables and suitable controls." },
            { code: "G.2", name: "Use biological apparatus safely and accurately, including microscopes, balances, thermometers and data loggers." },
            { code: "G.3", name: "Record qualitative and quantitative observations in clear tables." },
            { code: "G.4", name: "Calculate means, construct graphs and identify patterns, anomalies and limitations." },
            { code: "G.5", name: "Write conclusions supported by evidence and suggest realistic methodological improvements." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Year 10",
      levelSlug: "year-10",
      shortCode: "10",
      description: "Develop core models and practical skills across cells, organisms, health, energy and ecosystems.",
      categories: [
        {
          categoryName: "A. Cell biology and transport",
          topics: [
            { code: "A.1", name: "Compare eukaryotic and prokaryotic cells and identify key structures." },
            { code: "A.2", name: "Explain the functions of subcellular structures and relate cell specialisation to function." },
            { code: "A.3", name: "Use microscopy calculations, magnification and scale bars accurately." },
            { code: "A.4", name: "Describe the cell cycle, mitosis and the role of cell division in growth and repair." },
            { code: "A.5", name: "Explain diffusion, osmosis and active transport, including factors affecting their rates." },
            { code: "A.6", name: "Investigate osmosis in plant tissue and evaluate method limitations." },
          ],
        },
        {
          categoryName: "B. Organisation and biological molecules",
          topics: [
            { code: "B.1", name: "Describe the organisation of cells, tissues, organs and organ systems." },
            { code: "B.2", name: "Explain the structure and function of the digestive system and the role of enzymes." },
            { code: "B.3", name: "Describe the action of amylase, protease and lipase; investigate effects of temperature and pH." },
            { code: "B.4", name: "Explain absorption in the small intestine and adaptations of villi." },
            { code: "B.5", name: "Describe blood components and the structure and function of the heart and blood vessels." },
            { code: "B.6", name: "Explain gas exchange, ventilation and adaptations of alveoli." },
            { code: "B.7", name: "Relate carbohydrates, proteins, lipids, nucleic acids, water and minerals to biological function." },
            { code: "B.8", name: "Investigate food tests for starch, reducing sugars, protein and lipids." },
          ],
        },
        {
          categoryName: "C. Infection and response",
          topics: [
            { code: "C.1", name: "Distinguish pathogens including bacteria, viruses, fungi and protists." },
            { code: "C.2", name: "Explain how communicable diseases spread and how transmission can be reduced." },
            { code: "C.3", name: "Describe physical and chemical barriers and the roles of white blood cells." },
            { code: "C.4", name: "Explain vaccination, immune memory and the development of herd protection." },
            { code: "C.5", name: "Compare antibiotics and painkillers; explain why antibiotics do not treat viral infections." },
            { code: "C.6", name: "Describe drug development, clinical trials, placebos, controls and ethical considerations." },
            { code: "C.7", name: "Explore examples of plant disease and plant defence mechanisms where included." },
          ],
        },
        {
          categoryName: "D. Bioenergetics",
          topics: [
            { code: "D.1", name: "Explain photosynthesis using word and symbol equations; identify limiting factors." },
            { code: "D.2", name: "Investigate the effect of light intensity, carbon dioxide concentration or temperature on photosynthesis." },
            { code: "D.3", name: "Relate leaf structure, chloroplasts and stomata to photosynthetic function." },
            { code: "D.4", name: "Explain aerobic respiration and compare it with anaerobic respiration." },
            { code: "D.5", name: "Describe fermentation in microorganisms and applications in food production." },
            { code: "D.6", name: "Relate respiration to energy demand in exercise, recovery and organism function." },
          ],
        },
        {
          categoryName: "E. Ecology and ecosystems",
          topics: [
            { code: "E.1", name: "Describe ecosystems, communities, populations and habitats; explain interdependence." },
            { code: "E.2", name: "Interpret food chains, food webs, trophic levels and energy transfer." },
            { code: "E.3", name: "Explain biomass transfer, inefficiencies and nutrient cycling." },
            { code: "E.4", name: "Describe adaptations and competition within ecosystems." },
            { code: "E.5", name: "Investigate distribution and abundance using quadrats, transects and sampling strategies." },
            { code: "E.6", name: "Explain decomposition and factors affecting decay." },
            { code: "E.7", name: "Evaluate biodiversity threats and conservation strategies." },
          ],
        },
        {
          categoryName: "F. Practical biology and data skills",
          topics: [
            { code: "F.1", name: "Practise microscopy, food tests, enzyme investigations, photosynthesis experiments and ecological sampling." },
            { code: "F.2", name: "Identify independent, dependent and control variables and justify apparatus choices." },
            { code: "F.3", name: "Use repeat measurements, calculate means and recognise anomalous results." },
            { code: "F.4", name: "Plot and interpret graphs, including rates and trends over time." },
            { code: "F.5", name: "Explain accuracy, precision, reliability and validity in practical contexts." },
            { code: "F.6", name: "Write clear methods, risk assessments, conclusions and evaluations." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Year 11",
      levelSlug: "year-11",
      shortCode: "11",
      description: "Deepen understanding of inheritance, control systems, evolution and sustainability while integrating prior learning.",
      categories: [
        {
          categoryName: "A. Inheritance, variation and evolution",
          topics: [
            { code: "A.1", name: "Describe DNA structure and explain the relationship between DNA, genes, chromosomes and proteins." },
            { code: "A.2", name: "Explain sexual reproduction, meiosis and the production of genetically varied gametes." },
            { code: "A.3", name: "Use genetic diagrams and probability to predict outcomes of monohybrid crosses where required." },
            { code: "A.4", name: "Distinguish dominant, recessive, homozygous, heterozygous, genotype and phenotype." },
            { code: "A.5", name: "Explain inherited and environmental variation and interpret continuous and discontinuous data." },
            { code: "A.6", name: "Describe mutation and its possible effects on proteins and phenotypes." },
            { code: "A.7", name: "Explain natural selection, evolution and selective breeding; evaluate benefits and risks." },
            { code: "A.8", name: "Describe genetic engineering and biotechnology applications, including ethical and environmental considerations." },
          ],
        },
        {
          categoryName: "B. Homeostasis and response",
          topics: [
            { code: "B.1", name: "Define homeostasis and explain the role of receptors, coordination centres and effectors." },
            { code: "B.2", name: "Describe the nervous system, reflex arcs and synaptic transmission at the required level." },
            { code: "B.3", name: "Compare nervous and hormonal communication." },
            { code: "B.4", name: "Explain control of blood glucose, including insulin and glucagon and the distinction between Type 1 and Type 2 diabetes." },
            { code: "B.5", name: "Describe thermoregulation and responses to changes in body temperature." },
            { code: "B.6", name: "Explain water balance and kidney function where specified." },
            { code: "B.7", name: "Describe plant responses to light, gravity and water; introduce plant hormones and their applications." },
          ],
        },
        {
          categoryName: "C. The human reproductive system",
          topics: [
            { code: "C.1", name: "Describe hormonal control of puberty and the menstrual cycle." },
            { code: "C.2", name: "Explain the roles of oestrogen, progesterone, FSH and LH at the course-appropriate depth." },
            { code: "C.3", name: "Compare hormonal and non-hormonal contraception and evaluate effectiveness and limitations." },
            { code: "C.4", name: "Describe fertility treatments and discuss associated ethical questions." },
            { code: "C.5", name: "Explain the role of hormones in pregnancy and development where included." },
          ],
        },
        {
          categoryName: "D. Evolution, classification and biotechnology",
          topics: [
            { code: "D.1", name: "Explain classification using shared characteristics and evolutionary relationships." },
            { code: "D.2", name: "Describe the three-domain system or other classification framework required by the course." },
            { code: "D.3", name: "Use evidence from fossils, anatomy and DNA to support explanations of evolutionary relationships." },
            { code: "D.4", name: "Explain selective breeding, genetic modification and cloning in plants and animals." },
            { code: "D.5", name: "Evaluate applications of biotechnology in medicine, agriculture, conservation and industry." },
            { code: "D.6", name: "Discuss biosafety, ethics, access and environmental considerations using evidence." },
          ],
        },
        {
          categoryName: "E. Human impacts and sustainability",
          topics: [
            { code: "E.1", name: "Explain how human population growth and resource use affect ecosystems." },
            { code: "E.2", name: "Describe pollution, deforestation, habitat fragmentation and climate change impacts." },
            { code: "E.3", name: "Explain carbon and water cycles and the role of organisms in nutrient cycling." },
            { code: "E.4", name: "Evaluate conservation, rewilding, sustainable agriculture and habitat restoration." },
            { code: "E.5", name: "Discuss food security, sustainable fisheries and resource management." },
            { code: "E.6", name: "Interpret environmental datasets and distinguish correlation from causation." },
          ],
        },
        {
          categoryName: "F. Consolidation and examination preparation",
          topics: [
            { code: "F.1", name: "Connect cell biology, transport, organisation, infection, bioenergetics, genetics and ecology." },
            { code: "F.2", name: "Practise extended explanations using accurate terminology and linked reasoning." },
            { code: "F.3", name: "Interpret unfamiliar experimental data, graphs, tables and diagrams." },
            { code: "F.4", name: "Apply mathematical skills including ratios, percentages, rates, means, magnification and sampling estimates." },
            { code: "F.5", name: "Review required practical methods, variables, hazards, uncertainties and improvements." },
            { code: "F.6", name: "Use retrieval practice and targeted feedback to address misconceptions and gaps." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Year 12",
      levelSlug: "year-12",
      shortCode: "12",
      description: "A flexible advanced framework. Select content and depth to match the learner’s actual post-16 qualification and specification.",
      categories: [
        {
          categoryName: "A. Biological molecules and molecular biology",
          topics: [
            { code: "A.1", name: "Develop the structures and properties of carbohydrates, lipids, proteins, nucleic acids, water and inorganic ions." },
            { code: "A.2", name: "Explain condensation and hydrolysis reactions and relate molecular structure to biological function." },
            { code: "A.3", name: "Explore protein structure, enzymes, active sites, specificity and factors affecting enzyme activity." },
            { code: "A.4", name: "Interpret enzyme kinetics data and evaluate experimental methods." },
            { code: "A.5", name: "Describe DNA and RNA structure, replication, transcription and translation at the course-appropriate depth." },
            { code: "A.6", name: "Explain ATP as an energy currency and its role in cellular processes." },
          ],
        },
        {
          categoryName: "B. Cells, membranes and transport",
          topics: [
            { code: "B.1", name: "Compare prokaryotic and eukaryotic cells and examine organelle structure and function." },
            { code: "B.2", name: "Use microscopy, cell fractionation and staining methods to investigate cell organisation." },
            { code: "B.3", name: "Explain membrane structure using the fluid mosaic model where required." },
            { code: "B.4", name: "Develop diffusion, facilitated diffusion, osmosis and active transport." },
            { code: "B.5", name: "Describe cell signalling, receptors and intracellular responses where included." },
            { code: "B.6", name: "Explain mitosis, meiosis, cell-cycle control and the biological significance of genetic variation." },
          ],
        },
        {
          categoryName: "C. Exchange surface and transport in organisms",
          topics: [
            { code: "C.1", name: "Relate exchange surface structure to surface area, diffusion distance and concentration gradients." },
            { code: "C.2", name: "Explore gas exchange in mammals, fish, insects and plants as appropriate." },
            { code: "C.3", name: "Explain ventilation, lung volumes and gas transport in blood." },
            { code: "C.4", name: "Develop mass transport in mammals, including heart function, cardiac cycle and vascular organisation." },
            { code: "C.5", name: "Describe transport in plants through xylem and phloem; explain transpiration and translocation." },
            { code: "C.6", name: "Plan investigations into exchange, transport or environmental effects and analyse resulting data." },
          ],
        },
        {
          categoryName: "D. Energy transfers and metabolism",
          topics: [
            { code: "D.1", name: "Develop photosynthesis, including light-dependent and light-independent stages where required." },
            { code: "D.2", name: "Interpret absorption spectra, action spectra and limiting-factor data." },
            { code: "D.3", name: "Explain aerobic respiration, glycolysis, link reaction, Krebs cycle and oxidative phosphorylation at the required depth." },
            { code: "D.4", name: "Compare anaerobic pathways and explain the role of fermentation." },
            { code: "D.5", name: "Relate ATP production to muscle contraction, active transport, biosynthesis and other cellular work." },
            { code: "D.6", name: "Evaluate experimental evidence about metabolic rates and energy transfers." },
          ],
        },
        {
          categoryName: "E. Genetics, gene expression and evolution",
          topics: [
            { code: "E.1", name: "Develop Mendelian inheritance, linkage, sex linkage, epistasis and chi-squared analysis where specified." },
            { code: "E.2", name: "Explain mutation, gene expression, regulation and epigenetic effects at course-appropriate depth." },
            { code: "E.3", name: "Explore genetic diversity, population genetics and mechanisms of evolution." },
            { code: "E.4", name: "Describe natural selection, genetic drift, gene flow and speciation." },
            { code: "E.5", name: "Interpret phylogenetic trees and use molecular evidence to infer relationships." },
            { code: "E.6", name: "Evaluate genetic technologies, including sequencing, PCR, electrophoresis and gene editing where included." },
          ],
        },
        {
          categoryName: "F. Homeostasis, coordination and response",
          topics: [
            { code: "F.1", name: "Explain negative feedback and control systems using physiological examples." },
            { code: "F.2", name: "Develop nervous coordination, action potentials, synapses and sensory transduction where required." },
            { code: "F.3", name: "Explore endocrine signalling and hormonal regulation of blood glucose, water balance and reproduction." },
            { code: "F.4", name: "Describe kidney structure and function, filtration, selective reabsorption and hormonal control where included." },
            { code: "F.5", name: "Explain immune responses, antibodies, cell-mediated immunity and immunological memory." },
            { code: "F.6", name: "Analyse physiological data and evaluate interventions or treatments using evidence." },
          ],
        },
        {
          categoryName: "G. Ecology, populations and ecosystems",
          topics: [
            { code: "G.1", name: "Develop population growth models, carrying capacity and limiting factors." },
            { code: "G.2", name: "Use sampling methods and statistical tests appropriate to the course." },
            { code: "G.3", name: "Explain succession, nutrient cycling, energy flow and ecosystem stability." },
            { code: "G.4", name: "Evaluate biodiversity measures and conservation approaches." },
            { code: "G.5", name: "Analyse human impacts, climate change, habitat change and ecosystem services." },
            { code: "G.6", name: "Design fieldwork or data-based investigations and assess sampling limitations." },
          ],
        },
        {
          categoryName: "H. Practical skills and independent investigation",
          topics: [
            { code: "H.1", name: "Demonstrate competence in practical techniques required by the actual qualification." },
            { code: "H.2", name: "Plan investigations with clear hypotheses, variables, controls, repeats and justified measurement ranges." },
            { code: "H.3", name: "Use microscopes, colorimeters, respirometers, sensors and other relevant equipment safely." },
            { code: "H.4", name: "Process data using graphs, statistical summaries and uncertainty estimates." },
            { code: "H.5", name: "Evaluate reliability, validity, precision, accuracy and sources of systematic or random error." },
            { code: "H.6", name: "Communicate scientific findings in structured reports and presentations, using evidence and appropriate referencing." },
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
  description: "UK National Curriculum for Chemistry covering Key Stage 3, GCSE, and A-Level Chemistry (Years 9 to 12).",
  levels: [
{
      levelNumber: "9",
      levelLabel: "Year 9",
      levelSlug: "year-9",
      shortCode: "9",
      description: "Build the foundations for GCSE-level study through core concepts, scientific vocabulary, practical skills and links to everyday contexts.",
      categories: [
{
          categoryName: "A. Matter, mixtures and separation",
              topics: [
                { code: "A.1", name: "Distinguish elements, compounds and mixtures using particle diagrams and examples." },
                { code: "A.2", name: "Describe solids, liquids and gases and explain changes of state using the particle model." },
                { code: "A.3", name: "Identify pure substances and mixtures; relate purity to melting and boiling points." },
                { code: "A.4", name: "Select and explain filtration, evaporation, crystallisation, distillation and chromatography for separating mixtures." },
                { code: "A.5", name: "Interpret simple chromatograms and calculate retention factors if appropriate." },
              ],
        },
{
          categoryName: "B. Atoms, elements and the periodic table",
              topics: [
                { code: "B.1", name: "Describe atoms as containing protons, neutrons and electrons and identify their relative charges and locations." },
                { code: "B.2", name: "Use atomic number and mass number to determine numbers of subatomic particles in simple atoms and ions." },
                { code: "B.3", name: "Recognise chemical symbols and use the periodic table to find element names and properties." },
                { code: "B.4", name: "Explain the organisation of groups and periods at an introductory level." },
                { code: "B.5", name: "Compare metals and non-metals and relate broad properties to their uses." },
              ],
        },
{
          categoryName: "C. Chemical reactions and equations",
              topics: [
                { code: "C.1", name: "Recognise evidence of chemical reactions, including gas production, colour change, precipitate formation and temperature change." },
                { code: "C.2", name: "Distinguish reactants and products and represent reactions with word equations." },
                { code: "C.3", name: "Introduce conservation of mass and explain why atoms are rearranged rather than created or destroyed." },
                { code: "C.4", name: "Balance simple symbol equations using atom counting." },
                { code: "C.5", name: "Compare exothermic and endothermic changes through observed temperature changes." },
              ],
        },
{
          categoryName: "D. Acids, alkalis and salts",
              topics: [
                { code: "D.1", name: "Identify acids and alkalis using indicators and the pH scale." },
                { code: "D.2", name: "Describe neutralisation and write word equations for acid–alkali reactions." },
                { code: "D.3", name: "Investigate reactions of acids with selected metals and carbonates." },
                { code: "D.4", name: "Describe safe handling of corrosive substances and appropriate disposal." },
                { code: "D.5", name: "Relate neutralisation to everyday contexts such as soil treatment and indigestion remedies." },
              ],
        },
{
          categoryName: "E. Materials and the environment",
              topics: [
                { code: "E.1", name: "Compare properties and uses of common metals, polymers, ceramics and composites." },
                { code: "E.2", name: "Introduce corrosion and methods of preventing rusting." },
                { code: "E.3", name: "Discuss recycling, finite resources, waste reduction and sustainable material choices." },
                { code: "E.4", name: "Describe the composition of air and the role of oxygen, nitrogen and carbon dioxide." },
                { code: "E.5", name: "Explore combustion, air pollution and the environmental effects of burning fuels." },
              ],
        },
{
          categoryName: "F. Chemical skills and practical work",
              topics: [
                { code: "F.1", name: "Use balances, measuring cylinders, thermometers and other basic apparatus accurately." },
                { code: "F.2", name: "Write clear methods and identify variables and safety precautions." },
                { code: "F.3", name: "Record results in tables with headings and units; draw simple graphs." },
                { code: "F.4", name: "Use particle diagrams to explain observations and communicate scientific ideas." },
                { code: "F.5", name: "Evaluate reliability, identify anomalies and suggest improvements to investigations." },
              ],
        },
      ],
    },
{
      levelNumber: "10",
      levelLabel: "Year 10",
      levelSlug: "year-10",
      shortCode: "10",
      description: "Establish the central models of chemistry and develop safe, accurate laboratory habits.",
      categories: [
{
          categoryName: "A. Principles of chemistry and laboratory practice",
              topics: [
                { code: "A.1", name: "Use laboratory apparatus safely; identify hazards, assess risks and follow control measures." },
                { code: "A.2", name: "Distinguish observations, measurements, inferences and explanations." },
                { code: "A.3", name: "Record results with units and appropriate precision; use tables, graphs and scientific vocabulary." },
                { code: "A.4", name: "Understand physical and chemical changes; identify evidence of reaction such as gas formation, colour change, precipitate or temperature change." },
                { code: "A.5", name: "Use particle diagrams to represent substances, mixtures and changes." },
              ],
        },
{
          categoryName: "B. Atomic structure and the periodic table",
              topics: [
                { code: "B.1", name: "Describe atoms in terms of protons, neutrons and electrons; relate atomic number and mass number to subatomic particles." },
                { code: "B.2", name: "Interpret isotopes and explain why atoms of an element share proton number but may differ in neutron number." },
                { code: "B.3", name: "Describe the development of atomic models and the role of experimental evidence." },
                { code: "B.4", name: "Understand electronic structure at the level required by the course; relate outer electrons to chemical behaviour." },
                { code: "B.5", name: "Explain the organisation of the periodic table into groups and periods." },
                { code: "B.6", name: "Relate group position to properties and trends, including Group 1, Group 7 and noble gases." },
              ],
        },
{
          categoryName: "C. Bonding, structure and properties",
              topics: [
                { code: "C.1", name: "Explain ionic bonding through electron transfer and electrostatic attraction between oppositely charged ions." },
                { code: "C.2", name: "Explain covalent bonding through shared pairs of electrons; represent molecules with dot-and-cross diagrams where appropriate." },
                { code: "C.3", name: "Describe metallic bonding and the role of delocalised electrons." },
                { code: "C.4", name: "Compare simple molecular, giant covalent, ionic and metallic structures." },
                { code: "C.5", name: "Relate bonding and structure to melting point, boiling point, conductivity, hardness, solubility and uses." },
                { code: "C.6", name: "Explore graphite, diamond, graphene and fullerenes as examples of structure–property relationships." },
              ],
        },
{
          categoryName: "D. Chemical formulae, equations and calculations",
              topics: [
                { code: "D.1", name: "Write chemical symbols, formulae and word equations accurately." },
                { code: "D.2", name: "Construct and balance symbol equations using conservation of atoms." },
                { code: "D.3", name: "Use state symbols where required and distinguish reactants from products." },
                { code: "D.4", name: "Calculate relative formula mass and use conservation of mass in closed systems." },
                { code: "D.5", name: "Introduce the mole as a counting unit and use simple mass–mole relationships where appropriate." },
                { code: "D.6", name: "Interpret concentration in g/dm³ and carry out basic solution calculations." },
              ],
        },
{
          categoryName: "E. Acids, alkalis and salts",
              topics: [
                { code: "E.1", name: "Describe acids and alkalis; use the pH scale and indicators to classify solutions." },
                { code: "E.2", name: "Explain neutralisation and write word and symbol equations for acid reactions." },
                { code: "E.3", name: "Investigate reactions of acids with metals, bases, metal oxides and carbonates." },
                { code: "E.4", name: "Prepare soluble salts by suitable methods, including acid–alkali titration where relevant." },
                { code: "E.5", name: "Describe strong and weak acids qualitatively if included in the specification." },
                { code: "E.6", name: "Apply safe handling and disposal practices for corrosive substances." },
              ],
        },
{
          categoryName: "F. Chemical changes and reactivity",
              topics: [
                { code: "F.1", name: "Use the reactivity series to predict displacement reactions and compare metals." },
                { code: "F.2", name: "Explain oxidation and reduction in terms of oxygen transfer and, where appropriate, electron transfer." },
                { code: "F.3", name: "Describe extraction of metals from ores using carbon or electrolysis as appropriate." },
                { code: "F.4", name: "Investigate metal reactions with water and dilute acids." },
                { code: "F.5", name: "Explain corrosion and methods of prevention, including barriers, sacrificial protection and alloying." },
                { code: "F.6", name: "Relate the properties of metals and alloys to practical applications." },
              ],
        },
{
          categoryName: "G. Rates of reaction",
              topics: [
                { code: "G.1", name: "Define rate of reaction and identify factors affecting it: concentration, pressure for gases, surface area, temperature and catalysts." },
                { code: "G.2", name: "Use collision theory to explain how changes in conditions affect successful collision frequency." },
                { code: "G.3", name: "Interpret graphs of reactant use or product formation over time." },
                { code: "G.4", name: "Investigate reaction rates using gas collection, mass loss, colour change or precipitate formation." },
                { code: "G.5", name: "Explain activation energy and the role of catalysts in providing an alternative pathway." },
                { code: "G.6", name: "Evaluate experimental methods, variables, reliability and sources of uncertainty." },
              ],
        },
{
          categoryName: "H. Energy changes",
              topics: [
                { code: "H.1", name: "Distinguish exothermic and endothermic reactions using energy transfer and temperature change." },
                { code: "H.2", name: "Interpret reaction profile diagrams and identify activation energy." },
                { code: "H.3", name: "Investigate temperature changes in reactions and dissolving processes." },
                { code: "H.4", name: "Introduce bond breaking and bond making as energy transfers where required." },
                { code: "H.5", name: "Evaluate uses of fuels and chemical processes in terms of energy output, efficiency and environmental impact." },
              ],
        },
{
          categoryName: "I. Required practical and investigation skills",
              topics: [
                { code: "I.1", name: "Develop methods for preparing salts, investigating rates and measuring temperature changes as relevant to the qualification." },
                { code: "I.2", name: "Practise filtration, crystallisation, evaporation, distillation and chromatography." },
                { code: "I.3", name: "Select suitable apparatus and justify ranges, repeats and control variables." },
                { code: "I.4", name: "Construct data tables and graphs; identify anomalies and calculate means." },
                { code: "I.5", name: "Write evidence-based conclusions and evaluate methods with realistic improvements." },
              ],
        },
      ],
    },
{
      levelNumber: "11",
      levelLabel: "Year 11",
      levelSlug: "year-11",
      shortCode: "11",
      description: "Apply chemical ideas to quantitative problems, industrial processes, environmental contexts and qualification assessment.",
      categories: [
{
          categoryName: "A. Quantitative chemistry",
              topics: [
                { code: "A.1", name: "Apply the mole concept to mass, number of particles and chemical equations." },
                { code: "A.2", name: "Calculate reacting masses using balanced equations and relative formula masses." },
                { code: "A.3", name: "Determine empirical formulae from experimental or supplied data." },
                { code: "A.4", name: "Calculate percentage composition and percentage yield where required." },
                { code: "A.5", name: "Calculate atom economy and interpret its significance for sustainable manufacturing." },
                { code: "A.6", name: "Use concentration and volume relationships in solution calculations and titration problems." },
                { code: "A.7", name: "Explain conservation of mass and account for apparent mass changes in open systems." },
              ],
        },
{
          categoryName: "B. Electrolysis and redox",
              topics: [
                { code: "B.1", name: "Explain electrolysis as decomposition of an ionic substance using electrical energy." },
                { code: "B.2", name: "Identify anode, cathode, electrolyte and the direction of ion movement." },
                { code: "B.3", name: "Predict products of electrolysis for molten salts and aqueous solutions at the level specified." },
                { code: "B.4", name: "Write half-equations and identify oxidation and reduction at electrodes." },
                { code: "B.5", name: "Explain industrial applications such as extraction, purification and electroplating." },
                { code: "B.6", name: "Evaluate energy use, product value, environmental effects and safety in electrolytic processes." },
              ],
        },
{
          categoryName: "C. Organic chemistry and fuels",
              topics: [
                { code: "C.1", name: "Describe crude oil as a finite resource and a mixture of hydrocarbons." },
                { code: "C.2", name: "Explain fractional distillation and relate fractions to chain length, boiling point, viscosity and flammability." },
                { code: "C.3", name: "Compare complete and incomplete combustion; write balanced equations for hydrocarbon combustion." },
                { code: "C.4", name: "Describe cracking and explain why it increases the supply of shorter-chain molecules and alkenes." },
                { code: "C.5", name: "Identify alkanes and alkenes; represent structures and use appropriate naming conventions." },
                { code: "C.6", name: "Investigate tests for unsaturation and explain addition reactions where included." },
                { code: "C.7", name: "Discuss biofuels, alternative feedstocks, life-cycle impacts and energy security." },
              ],
        },
{
          categoryName: "D. Chemical analysis",
              topics: [
                { code: "D.1", name: "Use chromatography to separate mixtures and calculate or interpret retention factors where required." },
                { code: "D.2", name: "Explain how pure substances and mixtures can be distinguished using melting and boiling points." },
                { code: "D.3", name: "Identify common gases using appropriate tests, including hydrogen, oxygen, carbon dioxide and chlorine where taught." },
                { code: "D.4", name: "Use flame tests to identify selected metal ions and explain limitations of the method." },
                { code: "D.5", name: "Interpret instrumental data such as infrared spectra or other analytical evidence if included in the course." },
                { code: "D.6", name: "Assess the reliability and limitations of qualitative and quantitative analytical techniques." },
              ],
        },
{
          categoryName: "E. The atmosphere and climate",
              topics: [
                { code: "E.1", name: "Describe the composition of the atmosphere and evidence for changes over geological time." },
                { code: "E.2", name: "Explain the greenhouse effect and distinguish it from ozone depletion." },
                { code: "E.3", name: "Discuss carbon dioxide, methane and other greenhouse gases, their sources and impacts." },
                { code: "E.4", name: "Evaluate evidence about climate change and distinguish measured data from projections or interpretations." },
                { code: "E.5", name: "Compare strategies for reducing emissions, including efficiency, renewable energy, carbon capture and changes in land use." },
                { code: "E.6", name: "Consider trade-offs, uncertainty, equity and sustainability in environmental decisions." },
              ],
        },
{
          categoryName: "F. Resources, materials and sustainability",
              topics: [
                { code: "F.1", name: "Explain the importance of finite and renewable resources and the concept of sustainable development." },
                { code: "F.2", name: "Describe potable water production, treatment and desalination where relevant." },
                { code: "F.3", name: "Compare life-cycle impacts of extracting, processing, using and disposing of materials." },
                { code: "F.4", name: "Explain recycling of metals, polymers, glass and paper and evaluate practical constraints." },
                { code: "F.5", name: "Relate polymers and composite materials to structure, properties and applications." },
                { code: "F.6", name: "Use atom economy, yield, energy use and waste production to compare industrial processes." },
              ],
        },
{
          categoryName: "G. Equilibrium and industrial chemistry",
              topics: [
                { code: "G.1", name: "Describe reversible reactions and dynamic equilibrium in closed systems." },
                { code: "G.2", name: "Explain how concentration, pressure and temperature changes may affect equilibrium position." },
                { code: "G.3", name: "Apply Le Chatelier’s principle qualitatively where required." },
                { code: "G.4", name: "Explore the Haber process or other industrial examples, including conditions, catalysts, yield and rate." },
                { code: "G.5", name: "Evaluate compromises between economic efficiency, energy demand, safety and environmental impact." },
              ],
        },
{
          categoryName: "H. Practical consolidation and assessment",
              topics: [
                { code: "H.1", name: "Review core practical techniques: titration, chromatography, separation, gas tests, electrolysis and rate experiments." },
                { code: "H.2", name: "Practise interpreting unfamiliar data, experimental diagrams and practical-method questions." },
                { code: "H.3", name: "Use equations and units consistently; show working and check significant figures." },
                { code: "H.4", name: "Write extended explanations linking observations to particle, bonding and energy models." },
                { code: "H.5", name: "Identify common misconceptions and revise using retrieval practice and targeted feedback." },
              ],
        },
      ],
    },
{
      levelNumber: "12",
      levelLabel: "Year 12",
      levelSlug: "year-12",
      shortCode: "12",
      description: "A flexible advanced framework. Select content and depth to match the learner’s actual post-16 specification.",
      categories: [
{
          categoryName: "A. Quantitative chemistry and analytical methods",
              topics: [
                { code: "A.1", name: "Use the mole, Avogadro constant, molar mass and balanced equations in multi-step calculations." },
                { code: "A.2", name: "Calculate reacting masses, limiting reactants, percentage yield and atom economy." },
                { code: "A.3", name: "Determine empirical and molecular formulae from composition data." },
                { code: "A.4", name: "Use concentration, dilution and titration calculations, including uncertainty where required." },
                { code: "A.5", name: "Interpret gas volumes and apply the ideal gas equation if included." },
                { code: "A.6", name: "Use significant figures, standard form, unit conversions and dimensional checks." },
                { code: "A.7", name: "Plan quantitative experiments and evaluate measurement uncertainty and sources of error." },
              ],
        },
{
          categoryName: "B. Atomic structure and periodicity",
              topics: [
                { code: "B.1", name: "Develop the nuclear model, isotopes, relative atomic mass and mass spectrometry." },
                { code: "B.2", name: "Describe electron configurations and orbital models at the depth required by the course." },
                { code: "B.3", name: "Explain ionisation energy and periodic trends using nuclear charge, shielding and distance." },
                { code: "B.4", name: "Relate periodic trends to atomic and ionic radii, electronegativity and chemical reactivity." },
                { code: "B.5", name: "Explain successive ionisation energies and use data to infer electronic structure." },
                { code: "B.6", name: "Connect experimental evidence to the development and limitations of atomic models." },
              ],
        },
{
          categoryName: "C. Bonding, structure and intermolecular forces",
              topics: [
                { code: "C.1", name: "Develop ionic, covalent, dative covalent and metallic bonding models." },
                { code: "C.2", name: "Use electronegativity and bond polarity to explain molecular polarity." },
                { code: "C.3", name: "Compare London dispersion forces, permanent dipole–dipole interactions and hydrogen bonding." },
                { code: "C.4", name: "Relate intermolecular forces to boiling points, viscosity, solubility and physical properties." },
                { code: "C.5", name: "Explore molecular shapes using electron-pair repulsion models where required." },
                { code: "C.6", name: "Analyse giant ionic, metallic, covalent and molecular structures and their properties." },
              ],
        },
{
          categoryName: "D. Energetics and thermodynamics",
              topics: [
                { code: "D.1", name: "Define enthalpy change and interpret exothermic and endothermic profiles." },
                { code: "D.2", name: "Use calorimetry data to calculate energy changes and evaluate heat loss." },
                { code: "D.3", name: "Apply Hess’s law and enthalpy cycles where required." },
                { code: "D.4", name: "Use mean bond enthalpies to estimate reaction enthalpy and discuss limitations." },
                { code: "D.5", name: "Develop entropy and Gibbs free energy concepts where included in the chosen course." },
                { code: "D.6", name: "Relate energetic feasibility to temperature, equilibrium and industrial process design." },
              ],
        },
{
          categoryName: "E. Kinetics and reaction mechanisms",
              topics: [
                { code: "E.1", name: "Use initial-rate data and concentration–time graphs to investigate reaction rates." },
                { code: "E.2", name: "Explain rate equations, orders of reaction and rate constants where required." },
                { code: "E.3", name: "Interpret half-life relationships and determine reaction order from data." },
                { code: "E.4", name: "Use collision theory and activation energy to explain temperature and catalyst effects." },
                { code: "E.5", name: "Explore Maxwell–Boltzmann distributions and the effect of changing conditions where included." },
                { code: "E.6", name: "Connect reaction mechanisms and rate-determining steps to observed kinetics." },
              ],
        },
{
          categoryName: "F. Chemical equilibria and acid–base chemistry",
              topics: [
                { code: "F.1", name: "Explain dynamic equilibrium and derive or use equilibrium constants as specified." },
                { code: "F.2", name: "Calculate equilibrium quantities and interpret the effect of changing conditions." },
                { code: "F.3", name: "Develop Brønsted–Lowry acid–base theory and conjugate acid–base pairs." },
                { code: "F.4", name: "Use pH, Ka, pKa and equilibrium expressions where required." },
                { code: "F.5", name: "Explain buffer action and calculate buffer pH at the depth of the qualification." },
                { code: "F.6", name: "Study titration curves, indicators and selection of suitable indicators." },
                { code: "F.7", name: "Explore solubility equilibria and Ksp where included." },
              ],
        },
{
          categoryName: "G. Redox, electrochemistry and inorganic chemistry",
              topics: [
                { code: "G.1", name: "Assign oxidation states and balance redox equations using half-equations." },
                { code: "G.2", name: "Describe standard electrode potentials and construct electrochemical cells where required." },
                { code: "G.3", name: "Use cell potentials to predict feasibility and explain limitations of predictions." },
                { code: "G.4", name: "Study electrolysis quantitatively, including Faraday relationships where specified." },
                { code: "G.5", name: "Explore transition-metal chemistry, variable oxidation states, complex ions and ligand exchange." },
                { code: "G.6", name: "Explain colour, catalysis and magnetic properties of transition-metal compounds where required." },
                { code: "G.7", name: "Relate inorganic reactions to industrial, environmental and analytical applications." },
              ],
        },
{
          categoryName: "H. Organic chemistry and synthesis",
              topics: [
                { code: "H.1", name: "Use systematic nomenclature, structural formulae, displayed formulae and stereochemical representations." },
                { code: "H.2", name: "Study functional groups and reaction families, including alkanes, alkenes, haloalkanes, alcohols, aldehydes, ketones, carboxylic acids, esters and amines as specified." },
                { code: "H.3", name: "Explain nucleophilic substitution, electrophilic addition, elimination and oxidation/reduction mechanisms where required." },
                { code: "H.4", name: "Interpret reaction conditions, reagents, products and mechanisms using curly-arrow conventions where taught." },
                { code: "H.5", name: "Plan multi-step synthesis routes and evaluate yield, selectivity, safety and waste." },
                { code: "H.6", name: "Explore isomerism, including structural, geometric and optical isomerism at the course-appropriate depth." },
              ],
        },
{
          categoryName: "I. Spectroscopy and instrumental analysis",
              topics: [
                { code: "I.1", name: "Interpret mass spectra, molecular ion peaks and fragmentation patterns." },
                { code: "I.2", name: "Use infrared spectra to identify functional groups and compare spectral evidence." },
                { code: "I.3", name: "Interpret proton and carbon-13 NMR spectra where required, including chemical shifts and splitting patterns." },
                { code: "I.4", name: "Use chromatography and instrumental methods to assess purity and identify components." },
                { code: "I.5", name: "Combine evidence from multiple techniques to determine or support a molecular structure." },
                { code: "I.6", name: "Evaluate sensitivity, selectivity, sample preparation and limitations of analytical methods." },
              ],
        },
{
          categoryName: "J. Practical endorsement and independent investigation",
              topics: [
                { code: "J.1", name: "Demonstrate safe and competent use of standard laboratory apparatus and techniques." },
                { code: "J.2", name: "Plan investigations with justified variables, controls, repeats and suitable measurement ranges." },
                { code: "J.3", name: "Prepare solutions accurately; carry out titrations, recrystallisation, distillation and other specified techniques." },
                { code: "J.4", name: "Collect, process and present data with appropriate units, graphs and uncertainty treatment." },
                { code: "J.5", name: "Evaluate methods and propose improvements linked to specific limitations." },
                { code: "J.6", name: "Maintain a clear laboratory record and communicate findings through structured scientific writing." },
              ],
        },
      ],
    },
  ],
};

export const ukPhysicsData: SubjectCurriculumSeed = {
  "countryCode": "gb",
  "countryName": "United Kingdom",
  "subjectSlug": "physics",
  "subjectName": "Physics",
  "systemLabel": "Year",
  "description": "UK Physics Curriculum covering Mechanics, Waves, Electricity, Magnetism, and Astrophysics.",
  "levels": [
    {
      "levelNumber": "9",
      "levelLabel": "Year 9",
      "levelSlug": "year-9",
      "shortCode": "9",
      "description": "Build the foundations for GCSE-level study through core concepts, scientific vocabulary, practical skills and links to everyday contexts.",
      "categories": [
        {
          "categoryName": "A. Energy and everyday systems",
          "topics": [
            {
              "code": "A.1",
              "name": "Identify common energy stores and pathways of transfer in familiar situations."
            },
            {
              "code": "A.2",
              "name": "Describe conservation of energy and explain why useful energy transfers are not always 100% efficient."
            },
            {
              "code": "A.3",
              "name": "Compare renewable and non-renewable energy resources and discuss environmental trade-offs."
            },
            {
              "code": "A.4",
              "name": "Calculate simple energy costs and interpret power ratings on household devices."
            },
            {
              "code": "A.5",
              "name": "Explain conduction, convection and radiation using particle or wave models."
            }
          ]
        },
        {
          "categoryName": "B. Forces and motion",
          "topics": [
            {
              "code": "B.1",
              "name": "Identify contact and non-contact forces, including friction, air resistance, tension, gravity and magnetic forces."
            },
            {
              "code": "B.2",
              "name": "Draw force diagrams and distinguish balanced from unbalanced forces."
            },
            {
              "code": "B.3",
              "name": "Describe speed and calculate speed from distance and time."
            },
            {
              "code": "B.4",
              "name": "Interpret simple distance–time graphs and describe changes in motion."
            },
            {
              "code": "B.5",
              "name": "Explain mass and weight and use the relationship between them in straightforward calculations."
            },
            {
              "code": "B.6",
              "name": "Investigate friction, streamlining and how forces affect movement."
            }
          ]
        },
        {
          "categoryName": "C. Electricity and magnetism",
          "topics": [
            {
              "code": "C.1",
              "name": "Construct and draw simple series circuits using standard symbols."
            },
            {
              "code": "C.2",
              "name": "Describe current as flow of charge and potential difference as energy transferred per unit charge at an introductory level."
            },
            {
              "code": "C.3",
              "name": "Use ammeters and voltmeters correctly and safely."
            },
            {
              "code": "C.4",
              "name": "Compare conductors and insulators and investigate how circuit components affect current."
            },
            {
              "code": "C.5",
              "name": "Describe permanent magnets, magnetic poles and magnetic field patterns."
            },
            {
              "code": "C.6",
              "name": "Explore electromagnets and factors that affect their strength."
            }
          ]
        },
        {
          "categoryName": "D. Matter and particles",
          "topics": [
            {
              "code": "D.1",
              "name": "Describe solids, liquids and gases using particle arrangement and motion."
            },
            {
              "code": "D.2",
              "name": "Explain melting, freezing, evaporation, condensation and sublimation using the particle model."
            },
            {
              "code": "D.3",
              "name": "Distinguish physical changes from chemical changes."
            },
            {
              "code": "D.4",
              "name": "Measure mass, volume and temperature accurately; calculate density for simple examples."
            },
            {
              "code": "D.5",
              "name": "Explain diffusion and gas pressure qualitatively through particle movement and collisions."
            }
          ]
        },
        {
          "categoryName": "E. Waves, sound and light",
          "topics": [
            {
              "code": "E.1",
              "name": "Describe waves as transfers of energy and distinguish transverse and longitudinal waves."
            },
            {
              "code": "E.2",
              "name": "Identify amplitude, wavelength and frequency in simple diagrams."
            },
            {
              "code": "E.3",
              "name": "Explain reflection and refraction of light using ray models."
            },
            {
              "code": "E.4",
              "name": "Describe sound as vibrations travelling through a medium and relate pitch and loudness to wave properties."
            },
            {
              "code": "E.5",
              "name": "Investigate shadows, mirrors, lenses or sound insulation using controlled methods."
            }
          ]
        },
        {
          "categoryName": "F. Earth, space and the environment",
          "topics": [
            {
              "code": "F.1",
              "name": "Describe the Solar System and compare planets, moons, stars and galaxies."
            },
            {
              "code": "F.2",
              "name": "Explain day and night and the apparent movement of the Sun through Earth’s rotation."
            },
            {
              "code": "F.3",
              "name": "Describe seasons in terms of Earth’s axial tilt and orbit."
            },
            {
              "code": "F.4",
              "name": "Explore gravity in the context of orbits and the motion of celestial bodies."
            },
            {
              "code": "F.5",
              "name": "Discuss human impacts on the environment and the role of evidence in evaluating energy choices."
            }
          ]
        },
        {
          "categoryName": "G. Scientific and mathematical skills",
          "topics": [
            {
              "code": "G.1",
              "name": "Use SI units and convert between common units; present results with suitable precision."
            },
            {
              "code": "G.2",
              "name": "Identify independent, dependent and control variables in investigations."
            },
            {
              "code": "G.3",
              "name": "Construct tables and simple graphs; identify patterns and anomalies."
            },
            {
              "code": "G.4",
              "name": "Use proportional reasoning and rearrange simple equations."
            },
            {
              "code": "G.5",
              "name": "Plan safe investigations, record observations and evaluate how methods could be improved."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "10",
      "levelLabel": "Year 10",
      "levelSlug": "year-10",
      "shortCode": "10",
      "description": "Build secure conceptual foundations while introducing the mathematical and practical habits needed for successful physics study.",
      "categories": [
        {
          "categoryName": "A. Working scientifically and mathematical foundations",
          "topics": [
            {
              "code": "A.1",
              "name": "Use SI base and derived units; convert between prefixes, standard form and common units."
            },
            {
              "code": "A.2",
              "name": "Distinguish scalar and vector quantities; represent vectors with direction and magnitude."
            },
            {
              "code": "A.3",
              "name": "Read, draw and interpret tables, line graphs, gradients and areas under graphs where appropriate."
            },
            {
              "code": "A.4",
              "name": "Use significant figures, decimal places, ratios, proportional reasoning and rearrangement of equations."
            },
            {
              "code": "A.5",
              "name": "Plan fair tests; identify independent, dependent and control variables; assess hazards and reduce risk."
            },
            {
              "code": "A.6",
              "name": "Record observations with suitable precision; distinguish accuracy, precision, repeatability and reproducibility."
            }
          ]
        },
        {
          "categoryName": "B. Energy",
          "topics": [
            {
              "code": "B.1",
              "name": "Energy stores: thermal, kinetic, gravitational potential, elastic, chemical, magnetic, electrostatic and nuclear."
            },
            {
              "code": "B.2",
              "name": "Energy transfer pathways: mechanically, electrically, by heating and by radiation."
            },
            {
              "code": "B.3",
              "name": "Conservation of energy; useful and wasted transfers; Sankey diagrams and efficiency."
            },
            {
              "code": "B.4",
              "name": "Calculate kinetic energy, gravitational potential energy, work done and power using appropriate equations."
            },
            {
              "code": "B.5",
              "name": "Compare energy resources: fossil fuels, nuclear, wind, solar, hydroelectric, tidal, wave, geothermal and biofuels."
            },
            {
              "code": "B.6",
              "name": "Evaluate reliability, intermittency, environmental impact, cost, storage and energy security."
            }
          ]
        },
        {
          "categoryName": "C. Electricity and circuits",
          "topics": [
            {
              "code": "C.1",
              "name": "Electric charge, current, potential difference and resistance; conventional current and electron flow."
            },
            {
              "code": "C.2",
              "name": "Series and parallel circuits; current and potential difference rules; circuit symbols and diagrams."
            },
            {
              "code": "C.3",
              "name": "Measure current and potential difference using ammeters and voltmeters correctly."
            },
            {
              "code": "C.4",
              "name": "Investigate resistance; interpret current–potential difference graphs for ohmic and non-ohmic components."
            },
            {
              "code": "C.5",
              "name": "Apply the relationships linking charge, current and time; potential difference, current and resistance; and electrical power and energy."
            },
            {
              "code": "C.6",
              "name": "Explain resistance in terms of charge-carrier collisions; explore factors affecting resistance in wires and components."
            },
            {
              "code": "C.7",
              "name": "Static electricity: charging by friction, electron transfer, attraction, repulsion, electric fields and everyday applications."
            }
          ]
        },
        {
          "categoryName": "D. Particle model of matter",
          "topics": [
            {
              "code": "D.1",
              "name": "Describe solids, liquids and gases using particle arrangement, motion and energy."
            },
            {
              "code": "D.2",
              "name": "Explain changes of state, internal energy, latent heat and temperature–time graphs."
            },
            {
              "code": "D.3",
              "name": "Distinguish temperature from thermal energy; explain heating and cooling at particle level."
            },
            {
              "code": "D.4",
              "name": "Apply density calculations; investigate density of regular and irregular objects and liquids."
            },
            {
              "code": "D.5",
              "name": "Explain gas pressure and temperature through particle collisions; use pressure–volume relationships qualitatively or quantitatively where specified."
            },
            {
              "code": "D.6",
              "name": "Compare conduction, convection and infrared radiation; apply ideas to insulation and thermal design."
            }
          ]
        },
        {
          "categoryName": "E. Atomic structure and radiation",
          "topics": [
            {
              "code": "E.1",
              "name": "Describe the development of the atomic model: early ideas, nuclear model, proton, neutron and electron."
            },
            {
              "code": "E.2",
              "name": "Compare atomic number, mass number, isotopes and relative atomic mass at an introductory level."
            },
            {
              "code": "E.3",
              "name": "Explain alpha, beta and gamma radiation; compare ionising ability, penetration and range."
            },
            {
              "code": "E.4",
              "name": "Interpret and balance simple nuclear equations; understand radioactive decay as random and spontaneous."
            },
            {
              "code": "E.5",
              "name": "Use half-life to interpret decay curves and solve simple numerical problems."
            },
            {
              "code": "E.6",
              "name": "Discuss background radiation, sources of exposure, monitoring, safety and medical or industrial applications."
            },
            {
              "code": "E.7",
              "name": "Compare nuclear fission and fusion conceptually; introduce chain reactions and the role of control systems."
            }
          ]
        },
        {
          "categoryName": "F. Forces and motion",
          "topics": [
            {
              "code": "F.1",
              "name": "Identify contact and non-contact forces; draw and interpret force diagrams."
            },
            {
              "code": "F.2",
              "name": "Distinguish balanced and unbalanced forces; relate resultant force to changes in motion."
            },
            {
              "code": "F.3",
              "name": "Describe distance, displacement, speed, velocity and acceleration."
            },
            {
              "code": "F.4",
              "name": "Interpret distance–time and velocity–time graphs; calculate gradients and areas where appropriate."
            },
            {
              "code": "F.5",
              "name": "Use equations linking speed, distance and time; acceleration, change in velocity and time; and resultant force, mass and acceleration."
            },
            {
              "code": "F.6",
              "name": "Investigate motion using timing gates, ticker timers, video analysis or simple measurement methods."
            },
            {
              "code": "F.7",
              "name": "Explain mass and weight; gravitational field strength; resultant forces and terminal velocity."
            },
            {
              "code": "F.8",
              "name": "Explore stopping distance, thinking distance, braking distance and factors affecting road safety."
            }
          ]
        },
        {
          "categoryName": "G. Waves",
          "topics": [
            {
              "code": "G.1",
              "name": "Describe transverse and longitudinal waves; identify amplitude, wavelength, frequency and period."
            },
            {
              "code": "G.2",
              "name": "Use the wave-speed relationship and connect frequency with period."
            },
            {
              "code": "G.3",
              "name": "Explain reflection, refraction, transmission, absorption and diffraction using wave models."
            },
            {
              "code": "G.4",
              "name": "Investigate reflection and refraction of light; use ray diagrams and the law of reflection."
            },
            {
              "code": "G.5",
              "name": "Describe sound as a longitudinal wave; relate pitch to frequency and loudness to amplitude."
            },
            {
              "code": "G.6",
              "name": "Explain ultrasound and infrasound and identify applications in medicine, industry and communication."
            }
          ]
        },
        {
          "categoryName": "H. Magnetism and electromagnetism",
          "topics": [
            {
              "code": "H.1",
              "name": "Describe magnetic fields and field-line conventions; compare permanent and induced magnets."
            },
            {
              "code": "H.2",
              "name": "Explain magnetic forces, attraction and repulsion, and the Earth’s magnetic field."
            },
            {
              "code": "H.3",
              "name": "Investigate magnetic fields around current-carrying wires and solenoids."
            },
            {
              "code": "H.4",
              "name": "Explain the motor effect qualitatively; identify factors that affect force on a current-carrying conductor."
            },
            {
              "code": "H.5",
              "name": "Describe how electromagnets are used in relays, bells, motors and lifting devices."
            },
            {
              "code": "H.6",
              "name": "Introduce electromagnetic induction and the basic principles of generators and transformers where appropriate."
            }
          ]
        },
        {
          "categoryName": "I. Required practical and investigation programme",
          "topics": [
            {
              "code": "I.1",
              "name": "Measure specific heat capacity or investigate heating and cooling, as required by the course specification."
            },
            {
              "code": "I.2",
              "name": "Investigate resistance of a wire or components and produce a suitable graph."
            },
            {
              "code": "I.3",
              "name": "Determine density of solids and liquids using appropriate apparatus."
            },
            {
              "code": "I.4",
              "name": "Investigate force, extension and the behaviour of springs where included."
            },
            {
              "code": "I.5",
              "name": "Investigate wave properties, such as reflection, refraction or wave speed."
            },
            {
              "code": "I.6",
              "name": "Practise method writing, apparatus selection, risk assessment, data tables, graphing, evaluation and improvement."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "11",
      "levelLabel": "Year 11",
      "levelSlug": "year-11",
      "shortCode": "11",
      "description": "Connect topics, apply models to unfamiliar situations and strengthen independent problem-solving and assessment skills.",
      "categories": [
        {
          "categoryName": "A. Consolidating mechanics",
          "topics": [
            {
              "code": "A.1",
              "name": "Revisit scalar and vector quantities, resultant forces, free-body diagrams and Newton’s laws."
            },
            {
              "code": "A.2",
              "name": "Apply motion equations to multi-stage journeys and interpret unfamiliar motion graphs."
            },
            {
              "code": "A.3",
              "name": "Explore momentum, impulse and conservation of momentum where required by the chosen specification."
            },
            {
              "code": "A.4",
              "name": "Analyse collisions, safety features and the relationship between force, change in momentum and contact time."
            },
            {
              "code": "A.5",
              "name": "Investigate springs, elastic behaviour, force–extension graphs and energy stored elastically where specified."
            },
            {
              "code": "A.6",
              "name": "Apply moments, levers and equilibrium to practical and everyday contexts where included."
            }
          ]
        },
        {
          "categoryName": "B. Energy systems and thermal physics",
          "topics": [
            {
              "code": "B.1",
              "name": "Compare energy pathways in appliances, transport and power generation."
            },
            {
              "code": "B.2",
              "name": "Calculate efficiency, power, energy transferred and cost of electrical energy."
            },
            {
              "code": "B.3",
              "name": "Evaluate insulation strategies and thermal transfer in buildings."
            },
            {
              "code": "B.4",
              "name": "Apply specific heat capacity and specific latent heat relationships where required."
            },
            {
              "code": "B.5",
              "name": "Use energy conservation to solve multi-step problems and explain apparent energy losses as transfers to the surroundings."
            },
            {
              "code": "B.6",
              "name": "Evaluate energy generation choices using evidence, constraints and competing criteria."
            }
          ]
        },
        {
          "categoryName": "C. Electricity in depth",
          "topics": [
            {
              "code": "C.1",
              "name": "Apply circuit laws to series and parallel networks, including combinations of resistors where specified."
            },
            {
              "code": "C.2",
              "name": "Use charge, current, potential difference, resistance, power and energy equations in multi-step contexts."
            },
            {
              "code": "C.3",
              "name": "Explain domestic electricity: mains supply, alternating current, live, neutral and earth wires, fuses and circuit breakers."
            },
            {
              "code": "C.4",
              "name": "Explain electrical safety, earthing, double insulation and the risks of overloads and damaged cables."
            },
            {
              "code": "C.5",
              "name": "Interpret the behaviour and uses of diodes, thermistors, light-dependent resistors and other components."
            },
            {
              "code": "C.6",
              "name": "Investigate how resistance changes with temperature, light or other variables."
            }
          ]
        },
        {
          "categoryName": "D. Waves and the electromagnetic spectrum",
          "topics": [
            {
              "code": "D.1",
              "name": "Compare radio, microwave, infrared, visible, ultraviolet, X-ray and gamma radiation by wavelength, frequency and energy."
            },
            {
              "code": "D.2",
              "name": "Explain transmission, reflection, absorption and refraction across the spectrum."
            },
            {
              "code": "D.3",
              "name": "Relate each region of the electromagnetic spectrum to communication, imaging, heating or treatment applications."
            },
            {
              "code": "D.4",
              "name": "Evaluate risks of ionising and non-ionising radiation and explain suitable protection measures."
            },
            {
              "code": "D.5",
              "name": "Explain the Doppler effect qualitatively where included; connect wave observations to motion of sources or observers."
            },
            {
              "code": "D.6",
              "name": "Apply wave equations and interpret experimental data involving frequency, wavelength and speed."
            }
          ]
        },
        {
          "categoryName": "E. Atomic and nuclear physics",
          "topics": [
            {
              "code": "E.1",
              "name": "Use isotopic notation and nuclear equations to describe radioactive transformations."
            },
            {
              "code": "E.2",
              "name": "Interpret decay curves, calculate half-life and explain the limitations of measurement."
            },
            {
              "code": "E.3",
              "name": "Compare nuclear radiation detectors and discuss background correction."
            },
            {
              "code": "E.4",
              "name": "Explain nuclear fission, chain reactions, reactor components and energy transfer in a power station."
            },
            {
              "code": "E.5",
              "name": "Describe nuclear fusion and the conditions required for sustained fusion; compare its potential and technical challenges with fission."
            },
            {
              "code": "E.6",
              "name": "Discuss applications and risks of radiation in medicine, industry, archaeology and energy production."
            }
          ]
        },
        {
          "categoryName": "F. Space physics (where included)",
          "topics": [
            {
              "code": "F.1",
              "name": "Describe the Solar System, natural satellites, planets, stars and galaxies."
            },
            {
              "code": "F.2",
              "name": "Explain the life cycle of stars in relation to mass; identify nebulae, main-sequence stars, red giants or supergiants, white dwarfs, neutron stars and black holes as appropriate."
            },
            {
              "code": "F.3",
              "name": "Interpret red-shift evidence and explain how observations support an expanding universe."
            },
            {
              "code": "F.4",
              "name": "Describe the Big Bang model and evidence such as cosmic microwave background radiation."
            },
            {
              "code": "F.5",
              "name": "Relate orbital motion to gravity and distinguish geocentric and heliocentric models historically."
            }
          ]
        },
        {
          "categoryName": "G. Practical, data and mathematical consolidation",
          "topics": [
            {
              "code": "G.1",
              "name": "Plan investigations independently and justify choices of range, interval, repeats and control variables."
            },
            {
              "code": "G.2",
              "name": "Identify anomalous results; calculate means; estimate uncertainty and distinguish random from systematic error."
            },
            {
              "code": "G.3",
              "name": "Use gradients, intercepts and areas to extract physical meaning from graphs."
            },
            {
              "code": "G.4",
              "name": "Rearrange equations, substitute values with units and check the plausibility of answers."
            },
            {
              "code": "G.5",
              "name": "Communicate conclusions using evidence, scientific reasoning and appropriate limitations."
            },
            {
              "code": "G.6",
              "name": "Complete required practicals and prepare for written, practical or coursework assessment according to the qualification."
            }
          ]
        },
        {
          "categoryName": "H. Examination and transfer skills",
          "topics": [
            {
              "code": "H.1",
              "name": "Answer structured questions using clear definitions, labelled diagrams and logical working."
            },
            {
              "code": "H.2",
              "name": "Translate unfamiliar contexts into known physical models and identify assumptions."
            },
            {
              "code": "H.3",
              "name": "Compare models and explain where each model is useful or limited."
            },
            {
              "code": "H.4",
              "name": "Practise extended responses that weigh evidence, uncertainty, advantages and disadvantages."
            },
            {
              "code": "H.5",
              "name": "Use a personal equation and misconception checklist to target revision."
            }
          ]
        }
      ]
    },
    {
      "levelNumber": "12",
      "levelLabel": "Year 12",
      "levelSlug": "year-12",
      "shortCode": "12",
      "description": "Use this broad framework to plan advanced study. Select content and depth according to the learner’s actual post-16 qualification and specification.",
      "categories": [
        {
          "categoryName": "A. Mathematical and experimental methods",
          "topics": [
            {
              "code": "A.1",
              "name": "Use algebra, powers, logarithms where appropriate, trigonometry and proportional reasoning in physical contexts."
            },
            {
              "code": "A.2",
              "name": "Resolve vectors into components; add vectors and distinguish vector and scalar equations."
            },
            {
              "code": "A.3",
              "name": "Use standard form, significant figures, units and dimensional checks consistently."
            },
            {
              "code": "A.4",
              "name": "Interpret gradients, intercepts, areas, logarithmic plots and linearised relationships where required."
            },
            {
              "code": "A.5",
              "name": "Understand measurement uncertainty, percentage uncertainty, error propagation and the distinction between precision and accuracy."
            },
            {
              "code": "A.6",
              "name": "Design investigations, select sensors and instruments, evaluate limitations and communicate results in a scientific report."
            }
          ]
        },
        {
          "categoryName": "B. Mechanics and materials",
          "topics": [
            {
              "code": "B.1",
              "name": "Develop kinematics in one and two dimensions; use displacement, velocity and acceleration vectors."
            },
            {
              "code": "B.2",
              "name": "Apply Newton’s laws to connected bodies, inclined planes and systems with multiple forces."
            },
            {
              "code": "B.3",
              "name": "Explore momentum, impulse, conservation laws and elastic or inelastic collisions."
            },
            {
              "code": "B.4",
              "name": "Study work, energy, power and efficiency in more complex systems."
            },
            {
              "code": "B.5",
              "name": "Investigate moments, couples, equilibrium and centre of mass."
            },
            {
              "code": "B.6",
              "name": "Explore stress, strain, Young modulus, elastic and plastic deformation, and force–extension behaviour where required."
            },
            {
              "code": "B.7",
              "name": "Analyse circular motion, centripetal acceleration and centripetal force in suitable contexts."
            }
          ]
        },
        {
          "categoryName": "C. Electricity and circuits",
          "topics": [
            {
              "code": "C.1",
              "name": "Develop charge, current, potential difference, resistance and resistivity."
            },
            {
              "code": "C.2",
              "name": "Analyse series and parallel circuits and apply Kirchhoff’s laws where required."
            },
            {
              "code": "C.3",
              "name": "Study electromotive force, internal resistance and terminal potential difference."
            },
            {
              "code": "C.4",
              "name": "Investigate current–voltage characteristics of resistors, filament lamps, diodes and other components."
            },
            {
              "code": "C.5",
              "name": "Apply electrical power and energy relationships to complex circuits."
            },
            {
              "code": "C.6",
              "name": "Use potential dividers and sensor circuits in measurement and control applications."
            }
          ]
        },
        {
          "categoryName": "D. Waves and oscillations",
          "topics": [
            {
              "code": "D.1",
              "name": "Develop phase, path difference, coherence, superposition and interference."
            },
            {
              "code": "D.2",
              "name": "Study stationary waves, nodes, antinodes, resonance and harmonics."
            },
            {
              "code": "D.3",
              "name": "Explore diffraction and interference of light; apply appropriate conditions and equations."
            },
            {
              "code": "D.4",
              "name": "Investigate refraction, refractive index, critical angle and total internal reflection."
            },
            {
              "code": "D.5",
              "name": "Study polarisation where included and connect it to transverse wave behaviour."
            },
            {
              "code": "D.6",
              "name": "Analyse simple harmonic motion, displacement, velocity, acceleration, period and energy transfer where required."
            },
            {
              "code": "D.7",
              "name": "Connect wave behaviour to sound, communication, imaging and measurement technologies."
            }
          ]
        },
        {
          "categoryName": "E. Quantum physics and photons",
          "topics": [
            {
              "code": "E.1",
              "name": "Introduce the limitations of classical models at atomic scales."
            },
            {
              "code": "E.2",
              "name": "Study photons, energy quantisation and the photoelectric effect where included."
            },
            {
              "code": "E.3",
              "name": "Interpret threshold frequency, work function and stopping potential."
            },
            {
              "code": "E.4",
              "name": "Explore wave–particle duality and evidence from electron diffraction or other experiments."
            },
            {
              "code": "E.5",
              "name": "Describe energy levels in atoms, emission and absorption spectra, and transitions between levels."
            },
            {
              "code": "E.6",
              "name": "Evaluate the role of models and experimental evidence in the development of quantum theory."
            }
          ]
        },
        {
          "categoryName": "F. Fields and electromagnetism",
          "topics": [
            {
              "code": "F.1",
              "name": "Compare gravitational, electric and magnetic fields; represent fields with diagrams and define field strength."
            },
            {
              "code": "F.2",
              "name": "Apply inverse-square relationships and superposition where required."
            },
            {
              "code": "F.3",
              "name": "Study electric potential, potential difference and energy changes in fields."
            },
            {
              "code": "F.4",
              "name": "Analyse the motion of charged particles in electric and magnetic fields."
            },
            {
              "code": "F.5",
              "name": "Develop electromagnetic induction, magnetic flux and Faraday’s and Lenz’s laws where included."
            },
            {
              "code": "F.6",
              "name": "Explain generators, transformers, motors and transmission of electrical power using field concepts."
            },
            {
              "code": "F.7",
              "name": "Investigate applications such as particle accelerators, sensors and medical technologies."
            }
          ]
        },
        {
          "categoryName": "G. Thermal physics and gases",
          "topics": [
            {
              "code": "G.1",
              "name": "Develop internal energy, temperature, heat transfer and the first law of thermodynamics where required."
            },
            {
              "code": "G.2",
              "name": "Study specific heat capacity, latent heat and energy balance in physical systems."
            },
            {
              "code": "G.3",
              "name": "Use the kinetic theory model to explain pressure, temperature and molecular motion."
            },
            {
              "code": "G.4",
              "name": "Apply gas laws and the ideal gas equation where included."
            },
            {
              "code": "G.5",
              "name": "Explore energy efficiency, thermal processes and limitations of idealised models."
            }
          ]
        },
        {
          "categoryName": "H. Nuclear and particle physics",
          "topics": [
            {
              "code": "H.1",
              "name": "Study nuclear structure, isotopes, mass defect and binding energy."
            },
            {
              "code": "H.2",
              "name": "Explain radioactive decay using suitable equations and statistical interpretation."
            },
            {
              "code": "H.3",
              "name": "Compare fission, fusion and nuclear stability; interpret binding-energy curves where required."
            },
            {
              "code": "H.4",
              "name": "Introduce fundamental particles, antiparticles, quarks, leptons, bosons and conservation laws according to course depth."
            },
            {
              "code": "H.5",
              "name": "Interpret particle interaction diagrams or classification schemes where included."
            },
            {
              "code": "H.6",
              "name": "Evaluate radiation applications, shielding, dose and safety using evidence and context."
            }
          ]
        },
        {
          "categoryName": "I. Astrophysics and cosmology (course-dependent options)",
          "topics": [
            {
              "code": "I.1",
              "name": "Analyse stellar spectra, luminosity, temperature, black-body radiation and classification."
            },
            {
              "code": "I.2",
              "name": "Use parallax, standard candles and red-shift to estimate astronomical distances or infer motion where required."
            },
            {
              "code": "I.3",
              "name": "Explore stellar evolution, compact objects and the evidence for black holes."
            },
            {
              "code": "I.4",
              "name": "Describe evidence for an expanding universe and the Big Bang model, including cosmic microwave background radiation."
            },
            {
              "code": "I.5",
              "name": "Discuss observational limits, uncertainty and the role of technology in astronomical discovery."
            }
          ]
        },
        {
          "categoryName": "J. Practical endorsement, investigation and independent learning",
          "topics": [
            {
              "code": "J.1",
              "name": "Maintain a laboratory record with aims, hypotheses, methods, raw data, processing, conclusions and evaluation."
            },
            {
              "code": "J.2",
              "name": "Use appropriate measuring instruments and digital data-logging equipment safely."
            },
            {
              "code": "J.3",
              "name": "Plan and conduct investigations that demonstrate practical competencies required by the chosen course."
            },
            {
              "code": "J.4",
              "name": "Assess uncertainty, repeatability, reproducibility, resolution and systematic limitations."
            },
            {
              "code": "J.5",
              "name": "Use research sources critically, reference information and distinguish evidence from unsupported claims."
            },
            {
              "code": "J.6",
              "name": "Present findings through scientific writing, oral explanation, diagrams and data visualisation."
            }
          ]
        }
      ]
    }
  ]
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

import { allCASubjectsCurriculum, caBiologyData, caChemistryData, caEnglishData, caGeneralScienceData, caMathematicsData, caPhysicsData } from "./curriculumSeedDataCA";

export { caBiologyData, caChemistryData, caEnglishData, caGeneralScienceData, caMathematicsData, caPhysicsData };


import { allAESubjectsCurriculum, aeBiologyData, aeChemistryData, aeEnglishData, aeGeneralScienceData, aeMathematicsData, aePhysicsData } from "./curriculumSeedDataAE";
export { aeBiologyData, aeChemistryData, aeEnglishData, aeGeneralScienceData, aeMathematicsData, aePhysicsData };


import { allIESubjectsCurriculum, ieBiologyData, ieChemistryData, ieEnglishData, ieGeneralScienceData, ieMathematicsData, iePhysicsData } from "./curriculumSeedDataIE";
export { ieBiologyData, ieChemistryData, ieEnglishData, ieGeneralScienceData, ieMathematicsData, iePhysicsData };

import { allSASubjectsCurriculum, saBiologyData, saChemistryData, saEnglishData, saGeneralScienceData, saMathematicsData, saPhysicsData } from "./curriculumSeedDataSA";
export { saBiologyData, saChemistryData, saEnglishData, saGeneralScienceData, saMathematicsData, saPhysicsData };


export const allSeedCurriculum: SubjectCurriculumSeed[] = [
  ...allSASubjectsCurriculum,
  ...allIESubjectsCurriculum,
  ...allAESubjectsCurriculum,
  ...allCASubjectsCurriculum,
  ...allUKSeedCurriculum,
  usaEnglishData,
  ...allUSASubjectsCurriculum,
];



