var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "intro",
  "level": "1",
  "url": "intro.html",
  "type": "Preface",
  "number": "",
  "title": "Preface",
  "body": " Preface  This book covers the same mathematics as a traditional printed text for the third quarter of calculus hyperbolic functions, sequences, series and Taylor approximation, vectors and the geometry of three-dimensional space, and the differential calculus of functions of several variables up to Lagrange multipliers but it was written from the start as an interactive, accessible web book rather than a printed page. It grew out of a project at Santa Clara University with two aims: to strengthen conceptual understanding of these ideas through explicit connections to physical phenomena, and to build materials that support diverse learners, including readers who use screen readers or tactile graphics. This preface points out what that makes possible, and what you will find here that a conventional textbook cannot offer.   Special features of this book      Mathematics tied to the physical world. The ideas are introduced through the things they describe: the catenary of a hanging chain and the Gateway Arch, whispering galleries, the LORAN navigation system and the orbit of an interstellar comet, parabolic antennas and the Hubble mirror, cooling towers, projectile motion and collisions, the torque on a wrench, the electric field of a dipole, the isobars around a low-pressure system, the drainage of a field. The applications are not decoration at the end of a section; they are where the mathematics is worked out.     Figures you can move. More than thirty figures are live, three-dimensional interactives: you can slice a quadric surface with your own hands and watch the cross-sections change, swing a vertical plane through a surface to see a directional derivative appear as a slope, tilt a tangent plane against its surface, or walk a point along a level curve while a barometer or a voltmeter reads out what the function is doing instead of staring at one frozen perspective drawing.     Ideas that move. Nearly sixty short animations run through the book: a curve tracing itself out as its parameter runs, Taylor polynomials converging on a function, a plane slicing a cone into every conic section, a saddle surface being cut along two directions, a marble finding stable and unstable equilibria. Each shows a construction the way an instructor would build it up at the board.     A Socratic tutor that will not tell you the answer. Every assignment page carries a tutor button in the corner. It knows the problems on that page and coaches you the way a good office hour does with questions and small hints, never with the answer handed over. It stays docked as you scroll, so you can read a problem and talk about it at the same time. See Using the AI Tutor , at the top of the Assignments and Review Problems chapter, for how to set it up. The review sets deliberately do not have it: those are rehearsal for exams, where you are on your own.     Solutions that arrive where you need them. The ten assignments and the four review problem sets are gathered in the Assignments and Review Problems chapter. After an assignment's due date, a complete worked solution appears directly beneath every one of its problems on the same page where you worked them rather than in a separate solutions manual. The review problem sets get their solutions the same way, and several of their problems check your answer the moment you enter it.     Nothing is a page-flip away. Every reference to a definition, theorem, equation, or figure opens where you are standing, so checking what a symbol meant never costs you your place. A search box on every page finds any word in the book.     Free, current, and everywhere. The book costs nothing, opens on a phone, a tablet, or a laptop, and can be corrected and improved continuously a fixed typo or a clearer example reaches every reader the same day, with no second edition to buy.       Accessibility  Accessibility is a design goal of this book, not an afterthought. The book is built with PreTeXt, which produces web pages designed to support diverse learners, including readers who use assistive technology:      Mathematics a screen reader can speak. Every formula is real mathematical notation, not a picture of one. Screen readers can read expressions aloud piece by piece, and readers can magnify or explore any formula without it turning into a blur.     Figures built to be described, explored, and touched. Most diagrams are generated from descriptions of their mathematical content, so the same figure carries a spoken description of each of its parts, can be explored piece by piece from the keyboard, and can be produced as tactile graphics for readers who are blind or have low vision. A number of graphs can also be heard, their curves traced out as sound.     Navigation without a mouse. The book has a consistent structure chapters, sections, and a table of contents on every page that can be traversed entirely from the keyboard.     Type and layout that adapt to the reader. Text reflows to fit any screen and any zoom level, so enlarging the type never forces sideways scrolling, and the reading experience is the same on a phone as on a desktop monitor.     If any part of this book does not work well with the tools you use to read it, please let the author know, so it can be fixed for you and for every reader after you.   "
},
{
  "id": "sec-hyp-definitions",
  "level": "1",
  "url": "sec-hyp-definitions.html",
  "type": "Section",
  "number": "1.1",
  "title": "Definitions and Derivatives",
  "body": " Definitions and Derivatives  The hyperbolic cosine is defined as   and the hyperbolic sine is defined as   The derivatives are given as follows.   Both formulas follow directly from the definitions, since and .  "
},
{
  "id": "sec-hyp-definitions-2",
  "level": "2",
  "url": "sec-hyp-definitions.html#sec-hyp-definitions-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic cosine "
},
{
  "id": "sec-hyp-definitions-3",
  "level": "2",
  "url": "sec-hyp-definitions.html#sec-hyp-definitions-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic sine "
},
{
  "id": "sec-hyp-graphs",
  "level": "1",
  "url": "sec-hyp-graphs.html",
  "type": "Section",
  "number": "1.2",
  "title": "Graph, Domain, and Range of <span class=\"process-math\">\\(\\cosh x\\)<\/span> and <span class=\"process-math\">\\(\\sinh x\\)<\/span>",
  "body": " Graph, Domain, and Range of and  Since and are built from the two exponentials and , their graphs are easiest to understand by sketching those exponentials first. See and .   The graph of . The curve is squeezed between the two exponentials and , approaching the first as and the second as .     s(t) = (t, (exp(t) - exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, -exp(-t)\/2)        y=\\sinh x    y=\\frac12 e^{x}    y=-\\frac12 e^{-x}                The graph of . The curve is the sum of the two exponentials and , so it lies above both and has its minimum value at .     c(t) = (t, (exp(t) + exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, exp(-t)\/2)         y=\\cosh x    y=\\frac12 e^{x}    y=\\frac12 e^{-x}    1                From the graphs we can read off the following facts.     The domain of and is .    The range of is , whereas the range of is .    Notice that is an odd function, i.e. , whereas is an even function, i.e. .     "
},
{
  "id": "fig-hyp-sinh-graph",
  "level": "2",
  "url": "sec-hyp-graphs.html#fig-hyp-sinh-graph",
  "type": "Figure",
  "number": "1.2.1",
  "title": "",
  "body": " The graph of . The curve is squeezed between the two exponentials and , approaching the first as and the second as .     s(t) = (t, (exp(t) - exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, -exp(-t)\/2)        y=\\sinh x    y=\\frac12 e^{x}    y=-\\frac12 e^{-x}              "
},
{
  "id": "fig-hyp-cosh-graph",
  "level": "2",
  "url": "sec-hyp-graphs.html#fig-hyp-cosh-graph",
  "type": "Figure",
  "number": "1.2.2",
  "title": "",
  "body": " The graph of . The curve is the sum of the two exponentials and , so it lies above both and has its minimum value at .     c(t) = (t, (exp(t) + exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, exp(-t)\/2)         y=\\cosh x    y=\\frac12 e^{x}    y=\\frac12 e^{-x}    1               "
},
{
  "id": "sec-hyp-identities",
  "level": "1",
  "url": "sec-hyp-identities.html",
  "type": "Section",
  "number": "1.3",
  "title": "Identities and Other Hyperbolic Functions",
  "body": " Identities and Other Hyperbolic Functions  A similar identity to the trigonometric identity holds for the hyperbolic functions:   As you already know, any point on the circumference of the unit circle can be described in terms of sine and cosine of an angle , i.e. and , which results in the trigonometric identity . See .   Any point on the unit circle can be written as .     circ(t) = (cos(t), sin(t))           P(\\cos t, \\sin t)    x    y    1    O    x^2+y^2=1               Similarly, any point on the right branch of the hyperbola can be represented as and , where . This follows directly from identity , i.e. . See .   Any point on the right branch of the hyperbola can be written as .     hr(t) = ((exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)  hl(t) = (-(exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)          P(\\cosh t, \\sinh t)    0    x^2-y^2=1               Parametrizing the Left Branch   Both branches of are drawn in , but the parametrization traces only the right one, since for every . How would you parametrize the left branch, where ?    The identity is unaffected if you change the sign of the first coordinate.     for .    Every point of the hyperbola satisfies , so ; the left branch is the part where .  Start with a point on that branch. Since is one-to-one and onto, there is exactly one with . For that , so , and forces . Hence every point of the left branch has the form .  Conversely, each such point does lie on the left branch: and . Therefore parametrizes the left branch exactly once, and geometrically it is the mirror image across the -axis of the parametrization of the right branch.     True or False   The parametrization , , , also traces the left branch of .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Every such point lies on the hyperbola, since and on its left branch, since . As runs over , so does , so the whole branch is covered. It sweeps out the same branch as , only downward instead of upward as increases.    As you might have guessed, the rest of the hyperbolic functions are defined as follows.   "
},
{
  "id": "fig-hyp-circle",
  "level": "2",
  "url": "sec-hyp-identities.html#fig-hyp-circle",
  "type": "Figure",
  "number": "1.3.1",
  "title": "",
  "body": " Any point on the unit circle can be written as .     circ(t) = (cos(t), sin(t))           P(\\cos t, \\sin t)    x    y    1    O    x^2+y^2=1              "
},
{
  "id": "fig-hyp-hyperbola",
  "level": "2",
  "url": "sec-hyp-identities.html#fig-hyp-hyperbola",
  "type": "Figure",
  "number": "1.3.2",
  "title": "",
  "body": " Any point on the right branch of the hyperbola can be written as .     hr(t) = ((exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)  hl(t) = (-(exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)          P(\\cosh t, \\sinh t)    0    x^2-y^2=1             "
},
{
  "id": "checkpoint-hyp-left-branch",
  "level": "2",
  "url": "sec-hyp-identities.html#checkpoint-hyp-left-branch",
  "type": "Checkpoint",
  "number": "1.3.3",
  "title": "Parametrizing the Left Branch.",
  "body": " Parametrizing the Left Branch   Both branches of are drawn in , but the parametrization traces only the right one, since for every . How would you parametrize the left branch, where ?    The identity is unaffected if you change the sign of the first coordinate.     for .    Every point of the hyperbola satisfies , so ; the left branch is the part where .  Start with a point on that branch. Since is one-to-one and onto, there is exactly one with . For that , so , and forces . Hence every point of the left branch has the form .  Conversely, each such point does lie on the left branch: and . Therefore parametrizes the left branch exactly once, and geometrically it is the mirror image across the -axis of the parametrization of the right branch.   "
},
{
  "id": "checkpoint-hyp-left-branch-downward",
  "level": "2",
  "url": "sec-hyp-identities.html#checkpoint-hyp-left-branch-downward",
  "type": "Checkpoint",
  "number": "1.3.4",
  "title": "True or False.",
  "body": " True or False   The parametrization , , , also traces the left branch of .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Every such point lies on the hyperbola, since and on its left branch, since . As runs over , so does , so the whole branch is covered. It sweeps out the same branch as , only downward instead of upward as increases.   "
},
{
  "id": "sec-hyp-identity-list",
  "level": "1",
  "url": "sec-hyp-identity-list.html",
  "type": "Section",
  "number": "1.4",
  "title": "Hyperbolic Identities",
  "body": " Hyperbolic Identities  Below are some identities that you may find useful in some problems, however, you are not expected to memorize them. We will prove some of them as an exercise later. Each hyperbolic identity is listed next to the trigonometric identity it resembles.   Hyperbolic identities and their trigonometric counterparts.    Hyperbolic  Trigonometric                             Notice the pattern: each hyperbolic identity is its trigonometric counterpart with the sign changed wherever two sines (or two tangents) are multiplied together.   Computing   Show that the inverse hyperbolic cosine can be written in terms of the natural logarithm as     Since is even, it becomes one-to-one only after we restrict it to , where it increases from to . Set and solve for . Multiplying the numerator and the denominator by gives   Clearing the denominator gives , and the substitution turns this into a quadratic equation in :   By the quadratic formula, that is, . Interchanging the names of the two variables, so that is the inverse function, we get   It remains to decide which sign to take, and the convention is to choose , matching the restriction made above. Note that so the minus sign would give . Since we are looking for , we choose the plus sign:      An integral via a hyperbolic substitution   Use hyperbolic functions to calculate the integral  Hint: Similar to , we have .    We substitute , :   The last line uses from , which lets us state the answer without any inverse hyperbolic function.  Along the way, we have also used the following:     "
},
{
  "id": "table-hyp-trig-identities",
  "level": "2",
  "url": "sec-hyp-identity-list.html#table-hyp-trig-identities",
  "type": "Table",
  "number": "1.4.1",
  "title": "Hyperbolic identities and their trigonometric counterparts.",
  "body": " Hyperbolic identities and their trigonometric counterparts.    Hyperbolic  Trigonometric                            "
},
{
  "id": "example-hyp-arccosh",
  "level": "2",
  "url": "sec-hyp-identity-list.html#example-hyp-arccosh",
  "type": "Example",
  "number": "1.4.2",
  "title": "Computing <span class=\"process-math\">\\(\\cosh^{-1}(x)\\)<\/span>.",
  "body": " Computing   Show that the inverse hyperbolic cosine can be written in terms of the natural logarithm as     Since is even, it becomes one-to-one only after we restrict it to , where it increases from to . Set and solve for . Multiplying the numerator and the denominator by gives   Clearing the denominator gives , and the substitution turns this into a quadratic equation in :   By the quadratic formula, that is, . Interchanging the names of the two variables, so that is the inverse function, we get   It remains to decide which sign to take, and the convention is to choose , matching the restriction made above. Note that so the minus sign would give . Since we are looking for , we choose the plus sign:    "
},
{
  "id": "example-hyp-integral",
  "level": "2",
  "url": "sec-hyp-identity-list.html#example-hyp-integral",
  "type": "Example",
  "number": "1.4.3",
  "title": "An integral via a hyperbolic substitution.",
  "body": " An integral via a hyperbolic substitution   Use hyperbolic functions to calculate the integral  Hint: Similar to , we have .    We substitute , :   The last line uses from , which lets us state the answer without any inverse hyperbolic function.  Along the way, we have also used the following:    "
},
{
  "id": "subsec-hyp-catenary",
  "level": "1",
  "url": "subsec-hyp-catenary.html",
  "type": "Subsection",
  "number": "1.5.1",
  "title": "*Hanging Cables and the Catenary",
  "body": " *Hanging Cables and the Catenary   Starred section. This one is for the interested reader. It will not be examined.  If a heavy flexible cable (such as a telephone line, a power line, or a chain) hangs freely from two supports, it settles into a curve called a catenary . Contrary to a common guess, this curve is not a parabola; it is the graph of a hyperbolic cosine, where is measured horizontally from the lowest point of the cable, so that the -axis is the axis of symmetry and the lowest point sits at height . Sliding the curve up or down, as in , only changes where we draw the -axis.  The shape comes out of a balance of forces. Look at the piece of cable running from the lowest point to a point where the cable makes an angle with the horizontal, and let be the arc length of that piece. Three forces act on it: the tension at the lowest point, which is horizontal; the tension along the cable at the other end; and the weight of the piece, where is the mass per unit length; see . Balancing the horizontal and the vertical components gives    The three forces on the piece of cable of arc length running from the lowest point of the cable to a point where the cable makes an angle with the horizontal. The lowest point sits at height , and the supports are a distance apart. (After Fig. 1 of Behroozi, cited below.)     c(x) = (exp(x) + exp(-x))\/2  P = (1.1, 1.6685)        \\theta   T  \\lambda g s  T_0     a   s    b                 The quantity has units of length, and dividing the second equation by the first eliminates and leaves . Since the cable makes the angle with the horizontal, is its slope, so Now use the arc length element and separate the variables: where the constant of integration vanishes because at .  Solving for gives , and therefore One last integration, together with , produces the catenary equation .  Two things are worth noticing. First, is a pure scale factor: written as , the equation shows that every catenary is a scaled copy of the single curve , in exactly the same way that every circle is a scaled copy of the unit circle; shows four of them. Second, is fixed by the cable itself. If the cable has half-length and its two supports are a distance apart, then putting at in gives which determines (numerically) from the two lengths. Since , a cable pulled tight has a large and hangs almost flat, while a slack one has a small and sags sharply.   The catenaries for . Each curve meets the -axis at its own value of , and all four are scaled copies of the single curve . (After Fig. 2 of Behroozi, cited below.)     ca(x) = 0.5*(exp(x\/0.5) + exp(-x\/0.5))\/2  cb(x) = (exp(x) + exp(-x))\/2  cc(x) = 2*(exp(x\/2) + exp(-x\/2))\/2  cd(x) = 4*(exp(x\/4) + exp(-x\/4))\/2             a=0.5    a=1    a=2    a=4                A worked example of a hanging cable, in which we find the slope of the cable and the angle at which it meets its pole, appears in .  The derivation above follows F. Behroozi, In Praise of the Catenary , The Physics Teacher  56 , 214 217 (2018), which also discusses the sense in which all catenaries are similar to one another and suggests simple classroom demonstrations.  "
},
{
  "id": "subsec-hyp-catenary-3",
  "level": "2",
  "url": "subsec-hyp-catenary.html#subsec-hyp-catenary-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "catenary "
},
{
  "id": "fig-hyp-catenary-forces",
  "level": "2",
  "url": "subsec-hyp-catenary.html#fig-hyp-catenary-forces",
  "type": "Figure",
  "number": "1.5.1",
  "title": "",
  "body": " The three forces on the piece of cable of arc length running from the lowest point of the cable to a point where the cable makes an angle with the horizontal. The lowest point sits at height , and the supports are a distance apart. (After Fig. 1 of Behroozi, cited below.)     c(x) = (exp(x) + exp(-x))\/2  P = (1.1, 1.6685)        \\theta   T  \\lambda g s  T_0     a   s    b                "
},
{
  "id": "fig-hyp-catenary-family",
  "level": "2",
  "url": "subsec-hyp-catenary.html#fig-hyp-catenary-family",
  "type": "Figure",
  "number": "1.5.2",
  "title": "",
  "body": " The catenaries for . Each curve meets the -axis at its own value of , and all four are scaled copies of the single curve . (After Fig. 2 of Behroozi, cited below.)     ca(x) = 0.5*(exp(x\/0.5) + exp(-x\/0.5))\/2  cb(x) = (exp(x) + exp(-x))\/2  cc(x) = 2*(exp(x\/2) + exp(-x\/2))\/2  cd(x) = 4*(exp(x\/4) + exp(-x\/4))\/2             a=0.5    a=1    a=2    a=4               "
},
{
  "id": "subsec-hyp-catenary-11",
  "level": "2",
  "url": "subsec-hyp-catenary.html#subsec-hyp-catenary-11",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "56 "
},
{
  "id": "subsec-hyp-celestial",
  "level": "1",
  "url": "subsec-hyp-celestial.html",
  "type": "Subsection",
  "number": "1.5.2",
  "title": "Celestial Mechanics",
  "body": " Celestial Mechanics  If a comet has enough speed, it can escape the gravitational pull of the sun, in which case one possible trajectory is a hyperbolic trajectory. The comet 2I\/Borisov , discovered in 2019, is the first comet known to have come from outside our solar system. It was moving too fast for the sun to capture it, so its path is a hyperbola rather than an ellipse: it swung around the sun once and is now on its way back out. See .   The interstellar comet 2I\/Borisov, photographed by the Hubble Space Telescope in 2019. Because its speed exceeds the escape speed of the sun, its trajectory is a hyperbola and it passes through the solar system only once. (Image: NASA, ESA and D. Jewitt (UCLA).)   A fuzzy blue comet with a bright core and a broad tail sweeping to the upper right, against a black background.    "
},
{
  "id": "fig-hyp-comet-borisov",
  "level": "2",
  "url": "subsec-hyp-celestial.html#fig-hyp-comet-borisov",
  "type": "Figure",
  "number": "1.5.3",
  "title": "",
  "body": " The interstellar comet 2I\/Borisov, photographed by the Hubble Space Telescope in 2019. Because its speed exceeds the escape speed of the sun, its trajectory is a hyperbola and it passes through the solar system only once. (Image: NASA, ESA and D. Jewitt (UCLA).)   A fuzzy blue comet with a bright core and a broad tail sweeping to the upper right, against a black background.   "
},
{
  "id": "subsec-hyp-gateway-arch",
  "level": "1",
  "url": "subsec-hyp-gateway-arch.html",
  "type": "Subsection",
  "number": "1.5.3",
  "title": "The Gateway Arch",
  "body": " The Gateway Arch   The Gateway Arch in St. Louis, Missouri (designed in 1963 and completed in 1965) is a catenary turned upside down: flipping the curve converts the tension carried by a hanging chain into pure compression, which is what masonry and steel carry best. The geometric form of the gateway was set by Hannskari Bandel (structural engineer) and was expressed in the blueprints by the equation where , , and are constants. The arch is slightly flattened compared with a uniform hanging chain, because it is thicker at the base than at the top. It stands 630 feet tall and 630 feet wide at the base; the National Park Service describes its construction and its geometry at Gateway Arch National Park . See .   The Gateway Arch in St. Louis, Missouri. Its centerline follows the curve , an upside-down catenary. (Photograph by John Margolies, 1988; John Margolies Roadside America photograph archive, Library of Congress, Prints and Photographs Division.)   The stainless steel Gateway Arch rising from a line of trees against a clear blue sky, curving up to a rounded peak and back down.    "
},
{
  "id": "subsec-hyp-gateway-arch-2",
  "level": "2",
  "url": "subsec-hyp-gateway-arch.html#subsec-hyp-gateway-arch-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "The Gateway Arch in St. Louis, Missouri "
},
{
  "id": "fig-hyp-gateway-arch",
  "level": "2",
  "url": "subsec-hyp-gateway-arch.html#fig-hyp-gateway-arch",
  "type": "Figure",
  "number": "1.5.4",
  "title": "",
  "body": " The Gateway Arch in St. Louis, Missouri. Its centerline follows the curve , an upside-down catenary. (Photograph by John Margolies, 1988; John Margolies Roadside America photograph archive, Library of Congress, Prints and Photographs Division.)   The stainless steel Gateway Arch rising from a line of trees against a clear blue sky, curving up to a rounded peak and back down.   "
},
{
  "id": "sec-hyp-more-examples",
  "level": "1",
  "url": "sec-hyp-more-examples.html",
  "type": "Section",
  "number": "1.6",
  "title": "Further Examples",
  "body": " Further Examples   A hanging telephone line   A telephone line hangs between two poles m apart in the shape of the catenary , where and are measured in meters.   Find the slope of this curve where it meets the right pole.    Find the angle between the line and the pole.          The function is plotted in . To find the slope at the right pole, we differentiate the function with respect to and evaluate it at :     We know that and hence radians.      The telephone line between the two poles at and . The angle is measured between the line and the right pole.     cat(t) = (t, 20*(exp(t\/20) + exp(-t\/20))\/2 - 15)         \\theta    5    -7    7                  Rewriting   Consider the function .   Express as a fraction of two polynomials.    Calculate .          We note that and and hence      First Method: We can use the fraction derived in part A together with the quotient rule as follows.    Second Method: We can use the chain rule as follows.         A double-angle identity   Prove that .    Starting from the definition,   For the last equality, we have used and .     Solving a hyperbolic equation   Consider the equation and solve for .    We begin by substituting the definitions of hyperbolic functions. so that or .  Since the exponential function can only be positive, the only solution is     "
},
{
  "id": "example-hyp-catenary",
  "level": "2",
  "url": "sec-hyp-more-examples.html#example-hyp-catenary",
  "type": "Example",
  "number": "1.6.1",
  "title": "A hanging telephone line.",
  "body": " A hanging telephone line   A telephone line hangs between two poles m apart in the shape of the catenary , where and are measured in meters.   Find the slope of this curve where it meets the right pole.    Find the angle between the line and the pole.          The function is plotted in . To find the slope at the right pole, we differentiate the function with respect to and evaluate it at :     We know that and hence radians.      The telephone line between the two poles at and . The angle is measured between the line and the right pole.     cat(t) = (t, 20*(exp(t\/20) + exp(-t\/20))\/2 - 15)         \\theta    5    -7    7                "
},
{
  "id": "example-hyp-sinh-ln",
  "level": "2",
  "url": "sec-hyp-more-examples.html#example-hyp-sinh-ln",
  "type": "Example",
  "number": "1.6.3",
  "title": "Rewriting <span class=\"process-math\">\\(\\sinh(\\ln(x))\\)<\/span>.",
  "body": " Rewriting   Consider the function .   Express as a fraction of two polynomials.    Calculate .          We note that and and hence      First Method: We can use the fraction derived in part A together with the quotient rule as follows.    Second Method: We can use the chain rule as follows.       "
},
{
  "id": "example-hyp-double-angle",
  "level": "2",
  "url": "sec-hyp-more-examples.html#example-hyp-double-angle",
  "type": "Example",
  "number": "1.6.4",
  "title": "A double-angle identity.",
  "body": " A double-angle identity   Prove that .    Starting from the definition,   For the last equality, we have used and .   "
},
{
  "id": "example-hyp-equation",
  "level": "2",
  "url": "sec-hyp-more-examples.html#example-hyp-equation",
  "type": "Example",
  "number": "1.6.5",
  "title": "Solving a hyperbolic equation.",
  "body": " Solving a hyperbolic equation   Consider the equation and solve for .    We begin by substituting the definitions of hyperbolic functions. so that or .  Since the exponential function can only be positive, the only solution is    "
},
{
  "id": "sec-series-definitions",
  "level": "1",
  "url": "sec-series-definitions.html",
  "type": "Subsection",
  "number": "2.1.1",
  "title": "Definitions",
  "body": " Definitions   Sequence   A sequence is a list of numbers, . An infinite sequence of numbers is a function whose domain is the set of positive integers.     A Sequence of Halves   The numbers form an infinite sequence; its th term is .     Infinite Series   The sum of the numbers in an infinite sequence , i.e. , is called an infinite series . Here is the th term of the series.     An Infinite Series with a Finite Sum   Infinite sequences can have finite sums. Consider the sum of the sequence from , i.e. .  It is most convenient to evaluate the result of this sum geometrically. The above sum corresponds to the area of a square of side one. See .     The sum fills up a square of side one, so the sum is .               1\/2    1\/4    1\/8    1\/16                "
},
{
  "id": "def-sequence",
  "level": "2",
  "url": "sec-series-definitions.html#def-sequence",
  "type": "Definition",
  "number": "2.1.1",
  "title": "Sequence.",
  "body": " Sequence   A sequence is a list of numbers, . An infinite sequence of numbers is a function whose domain is the set of positive integers.   "
},
{
  "id": "ex-halving-sequence",
  "level": "2",
  "url": "sec-series-definitions.html#ex-halving-sequence",
  "type": "Example",
  "number": "2.1.2",
  "title": "A Sequence of Halves.",
  "body": " A Sequence of Halves   The numbers form an infinite sequence; its th term is .   "
},
{
  "id": "def-infinite-series",
  "level": "2",
  "url": "sec-series-definitions.html#def-infinite-series",
  "type": "Definition",
  "number": "2.1.3",
  "title": "Infinite Series.",
  "body": " Infinite Series   The sum of the numbers in an infinite sequence , i.e. , is called an infinite series . Here is the th term of the series.   "
},
{
  "id": "ex-halving-series",
  "level": "2",
  "url": "sec-series-definitions.html#ex-halving-series",
  "type": "Example",
  "number": "2.1.4",
  "title": "An Infinite Series with a Finite Sum.",
  "body": " An Infinite Series with a Finite Sum   Infinite sequences can have finite sums. Consider the sum of the sequence from , i.e. .  It is most convenient to evaluate the result of this sum geometrically. The above sum corresponds to the area of a square of side one. See .   "
},
{
  "id": "fig-series-square",
  "level": "2",
  "url": "sec-series-definitions.html#fig-series-square",
  "type": "Figure",
  "number": "2.1.5",
  "title": "",
  "body": " The sum fills up a square of side one, so the sum is .               1\/2    1\/4    1\/8    1\/16               "
},
{
  "id": "sec-series-partial-sums",
  "level": "1",
  "url": "sec-series-partial-sums.html",
  "type": "Subsection",
  "number": "2.1.2",
  "title": "Partial Sums",
  "body": " Partial Sums  Consider the infinite sequence . Let us denote the sum of the first terms in this sequence by , which are known as partial sums . Can we find a pattern in the sequence of partial sums?   From the pattern in , we can compute the result of the infinite series by taking the limit of the partial sum as .   Note that this is the same answer that we found using our geometric analysis (using the square).  Note that in the above example, the sequence of the partial sums converged to . In general, if the sequence of the partial sums converges to a number, we say that the series converges , otherwise we say that the series diverges .  "
},
{
  "id": "sec-series-partial-sums-2",
  "level": "2",
  "url": "sec-series-partial-sums.html#sec-series-partial-sums-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "partial sums "
},
{
  "id": "sec-series-partial-sums-5",
  "level": "2",
  "url": "sec-series-partial-sums.html#sec-series-partial-sums-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "converges diverges "
},
{
  "id": "sec-series-geometric",
  "level": "1",
  "url": "sec-series-geometric.html",
  "type": "Subsection",
  "number": "2.1.3",
  "title": "Geometric Series",
  "body": " Geometric Series  An important example of infinite series is the geometric series. The geometric series is of the form where are real numbers and . Note that we can re-write the series as .  Let us compute the partial sum for the geometric series. The partial sum is   If we multiply equation by , we get a similar expression.   Then deducting from we get   Next, to compute the result of the geometric series, we take the limit of the partial sum as in the previous example.   Note that if , we have and hence , whereas if , diverges and therefore the geometric series diverges. That leaves the two cases with . When , the partial sum is   limit of which diverges.   What Happens When ?   We have now handled , , and , but one case is still missing: . Write out the partial sums of the series for . Does the sequence of partial sums approach a single number as ? What does that tell you about the series?    The partial sums do not grow without bound here, the way they do when . Look instead at whether they settle down to one value.    Putting all of the cases together, we can say that if , the geometric series is divergent.   Summary  The geometric series converges to if , i.e. and diverges if .   Next, as an application of the geometric series, we will go through the following example, which is from our textbook.   A bouncing ball   You drop a ball from meters above a flat surface. Each time the ball hits the surface after falling a distance , it rebounds a distance , where is positive but less than 1. Find the total distance the ball travels up and down.    As can be seen in , the total vertical distance travelled by the ball can be written as the infinite series   which can be re-written and then summed with , since here.    The ball falls a distance , then rises and falls a distance , then , and so on, so the total distance travelled is .     b0(t) = (0.55 + 0.55*t, 4.0*(1 - t^2))  b1(t) = (1.10 + 0.9*t, 2.4*(4*t*(1 - t)))  b2(t) = (2.00 + 0.7*t, 1.44*(4*t*(1 - t)))  b3(t) = (2.70 + 0.55*t, 0.864*(4*t*(1 - t)))  b4(t) = (3.25 + 0.42*t, 0.5184*(4*t*(1 - t)))               a    ar    ar^2    ar^3                  "
},
{
  "id": "sec-series-geometric-2",
  "level": "2",
  "url": "sec-series-geometric.html#sec-series-geometric-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "geometric series "
},
{
  "id": "exercise-geometric-r-negative-one",
  "level": "2",
  "url": "sec-series-geometric.html#exercise-geometric-r-negative-one",
  "type": "Checkpoint",
  "number": "2.1.6",
  "title": "What Happens When <span class=\"process-math\">\\(r = -1\\text{?}\\)<\/span>",
  "body": " What Happens When ?   We have now handled , , and , but one case is still missing: . Write out the partial sums of the series for . Does the sequence of partial sums approach a single number as ? What does that tell you about the series?    The partial sums do not grow without bound here, the way they do when . Look instead at whether they settle down to one value.   "
},
{
  "id": "example-series-ball",
  "level": "2",
  "url": "sec-series-geometric.html#example-series-ball",
  "type": "Example",
  "number": "2.1.7",
  "title": "A bouncing ball.",
  "body": " A bouncing ball   You drop a ball from meters above a flat surface. Each time the ball hits the surface after falling a distance , it rebounds a distance , where is positive but less than 1. Find the total distance the ball travels up and down.    As can be seen in , the total vertical distance travelled by the ball can be written as the infinite series   which can be re-written and then summed with , since here.    The ball falls a distance , then rises and falls a distance , then , and so on, so the total distance travelled is .     b0(t) = (0.55 + 0.55*t, 4.0*(1 - t^2))  b1(t) = (1.10 + 0.9*t, 2.4*(4*t*(1 - t)))  b2(t) = (2.00 + 0.7*t, 1.44*(4*t*(1 - t)))  b3(t) = (2.70 + 0.55*t, 0.864*(4*t*(1 - t)))  b4(t) = (3.25 + 0.42*t, 0.5184*(4*t*(1 - t)))               a    ar    ar^2    ar^3                 "
},
{
  "id": "sec-series-nth-term",
  "level": "1",
  "url": "sec-series-nth-term.html",
  "type": "Subsection",
  "number": "2.1.4",
  "title": "The <span class=\"process-math\">\\(n\\)<\/span>th Term Test",
  "body": " The th Term Test    If converges, then .     Important note: If , we cannot conclude that converges. See parts D and E in the example below. Also see .  The following test is a consequence of the above theorem.   The th Term Test  If does not exist or , then diverges.    Testing series for convergence   Determine whether the series is convergent or divergent. If it is convergent, find its sum.                                   , so by the th Term Test, is divergent.     does not exist, so by the th Term Test, is divergent.     , so by the th Term Test, is divergent.    Note that in this case , which means we cannot use the th term test . Instead let us write the partial sum.      We begin by writing the infinite series in the sigma notation. Note that the th Term Test is not conclusive for this one, since . However, this is a geometric series with and , so and applies.        "
},
{
  "id": "thm-series-nth-term",
  "level": "2",
  "url": "sec-series-nth-term.html#thm-series-nth-term",
  "type": "Theorem",
  "number": "2.1.9",
  "title": "",
  "body": "  If converges, then .   "
},
{
  "id": "sec-series-nth-term-3",
  "level": "2",
  "url": "sec-series-nth-term.html#sec-series-nth-term-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Important note: "
},
{
  "id": "example-series-convergence",
  "level": "2",
  "url": "sec-series-nth-term.html#example-series-convergence",
  "type": "Example",
  "number": "2.1.10",
  "title": "Testing series for convergence.",
  "body": " Testing series for convergence   Determine whether the series is convergent or divergent. If it is convergent, find its sum.                                   , so by the th Term Test, is divergent.     does not exist, so by the th Term Test, is divergent.     , so by the th Term Test, is divergent.    Note that in this case , which means we cannot use the th term test . Instead let us write the partial sum.      We begin by writing the infinite series in the sigma notation. Note that the th Term Test is not conclusive for this one, since . However, this is a geometric series with and , so and applies.       "
},
{
  "id": "sec-series-combining",
  "level": "1",
  "url": "sec-series-combining.html",
  "type": "Subsection",
  "number": "2.1.5",
  "title": "Combining Series",
  "body": " Combining Series    If and are convergent series, then    Sum Rule:       Difference Rule:       Constant Multiple Rule:  (Any number ).        Using the difference rule   Evaluate .    Note that in and we already found that   Hence, we can simply use the difference rule to conclude that      A telescoping series with logarithms   Evaluate , if it converges and if it diverges, show that it does.    We begin by writing the partial sum .   Note that , and hence the series diverges.    "
},
{
  "id": "thm-series-combining",
  "level": "2",
  "url": "sec-series-combining.html#thm-series-combining",
  "type": "Theorem",
  "number": "2.1.11",
  "title": "",
  "body": "  If and are convergent series, then    Sum Rule:       Difference Rule:       Constant Multiple Rule:  (Any number ).      "
},
{
  "id": "example-series-difference",
  "level": "2",
  "url": "sec-series-combining.html#example-series-difference",
  "type": "Example",
  "number": "2.1.12",
  "title": "Using the difference rule.",
  "body": " Using the difference rule   Evaluate .    Note that in and we already found that   Hence, we can simply use the difference rule to conclude that    "
},
{
  "id": "example-series-telescoping-ln",
  "level": "2",
  "url": "sec-series-combining.html#example-series-telescoping-ln",
  "type": "Example",
  "number": "2.1.13",
  "title": "A telescoping series with logarithms.",
  "body": " A telescoping series with logarithms   Evaluate , if it converges and if it diverges, show that it does.    We begin by writing the partial sum .   Note that , and hence the series diverges.   "
},
{
  "id": "sec-taylor-definitions",
  "level": "1",
  "url": "sec-taylor-definitions.html",
  "type": "Subsection",
  "number": "2.2.1",
  "title": "Definitions of Taylor Series, Maclaurin Series, and Taylor Polynomials",
  "body": " Definitions of Taylor Series, Maclaurin Series, and Taylor Polynomials  In this section we will answer the following question:    If all we know about a function is information at , i.e. , how can we approximate with a polynomial ?    Throughout, let be a function with derivatives of all orders throughout some interval containing as an interior point.  Before stating the definitions, let us see where the coefficients of such a polynomial have to come from. Suppose the only things we know about are its readings at : the value , the slope , the second derivative , and so on. We look for a polynomial written in terms of , and we pin down the unknown coefficients by requiring to agree with at in as many derivatives as it has coefficients. Writing it in terms of rather than is what makes this manageable: every term after the first vanishes at .   Start with a line. Take . It has two coefficients, so we may impose two conditions: that it pass through the right point and leave it with the right slope. Differentiating and evaluating at , which gives , the tangent line to at .   Then a parabola. Allow one more coefficient, , and impose one more condition: that the second derivative match too. Differentiating twice, and evaluating each line at gives , , and , so that .  Notice what did not happen: and came out exactly as before. Each new condition is the first one in which the next coefficient appears, so it determines that coefficient and leaves the earlier ones untouched. That is why is the tangent line with a single new term added to it, rather than a fresh approximation built from scratch.   Then a cubic. With , the third derivative is the constant , so matching it against gives . The pattern in the denominators is now visible:   One computation settles every coefficient at once. Differentiate exactly times and evaluate at . Each term of degree below has been differentiated away to zero; each term of degree above still carries a factor of and so vanishes at ; and the one surviving term has become the constant . Hence and requiring forces   So there is nothing to choose. Once we ask a polynomial to match and its first derivatives at , its coefficients are determined, and they are the numbers . Reading as and as , the first coefficient fits the same formula. Letting grow without bound leads to the following definitions.   Taylor Series   The Taylor series generated by at is      Taylor Polynomial of Order   The Taylor polynomial of order generated by at is the polynomial      Maclaurin Series  The centre is common enough to have its own name. The Taylor series generated by at is known as the Maclaurin series generated by , which is     Approximating near   Write down the Taylor polynomials of orders , , and generated by at .    Every derivative of is again, so , and the coefficients of are just . With this gives   The first of these is the tangent line to at . As shows, each additional term keeps the polynomial close to the curve over a wider stretch.   The function together with the Taylor polynomials , , and at . Near each polynomial hugs the curve more closely than the one before it.     f(t) = (t, exp(t))  p1(t) = (t, 1 + t)  p2(t) = (t, 1 + t + t^2\/2)  p3(t) = (t, 1 + t + t^2\/2 + t^3\/6)         f(x)=e^{x}    p_1(x)=1+x    p_2(x)=1+x+\\frac{x^2}{2!}    p_3(x)=1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}                   The same idea, animated. Each new term of the Taylor polynomial is grown in one at a time, so you can watch peel away from the previous approximation and settle closer to .     puts all three of these on one screen for . The centre slider is the of the definitions: left at it builds the Maclaurin polynomials, and moved anywhere else it rebuilds the same construction at a new point, where again touches the curve. The order slider is the of , and stepping it up adds exactly one term, . That term vanishes at , which is why raising the order changes the shape of the polynomial everywhere else but never moves it off the point .  The green band in the figure is worth watching on its own. It marks the interval on which stays within of , and it widens with every term: about for , about for , and wider than the picture by . So the Taylor polynomials do not merely improve at the centre; the region where they are usable grows. Whether that region eventually covers everything, and how large the error is at a given , are the questions of the next section.  "
},
{
  "id": "def-taylor-series",
  "level": "2",
  "url": "sec-taylor-definitions.html#def-taylor-series",
  "type": "Definition",
  "number": "2.2.1",
  "title": "Taylor Series.",
  "body": " Taylor Series   The Taylor series generated by at is    "
},
{
  "id": "def-taylor-polynomial",
  "level": "2",
  "url": "sec-taylor-definitions.html#def-taylor-polynomial",
  "type": "Definition",
  "number": "2.2.2",
  "title": "Taylor Polynomial of Order <span class=\"process-math\">\\(n\\)<\/span>.",
  "body": " Taylor Polynomial of Order   The Taylor polynomial of order generated by at is the polynomial    "
},
{
  "id": "remark-maclaurin-series",
  "level": "2",
  "url": "sec-taylor-definitions.html#remark-maclaurin-series",
  "type": "Remark",
  "number": "2.2.3",
  "title": "Maclaurin Series.",
  "body": " Maclaurin Series  The centre is common enough to have its own name. The Taylor series generated by at is known as the Maclaurin series generated by , which is   "
},
{
  "id": "example-taylor-exp",
  "level": "2",
  "url": "sec-taylor-definitions.html#example-taylor-exp",
  "type": "Example",
  "number": "2.2.4",
  "title": "Approximating <span class=\"process-math\">\\(e^x\\)<\/span> near <span class=\"process-math\">\\(x = 0\\)<\/span>.",
  "body": " Approximating near   Write down the Taylor polynomials of orders , , and generated by at .    Every derivative of is again, so , and the coefficients of are just . With this gives   The first of these is the tangent line to at . As shows, each additional term keeps the polynomial close to the curve over a wider stretch.   The function together with the Taylor polynomials , , and at . Near each polynomial hugs the curve more closely than the one before it.     f(t) = (t, exp(t))  p1(t) = (t, 1 + t)  p2(t) = (t, 1 + t + t^2\/2)  p3(t) = (t, 1 + t + t^2\/2 + t^3\/6)         f(x)=e^{x}    p_1(x)=1+x    p_2(x)=1+x+\\frac{x^2}{2!}    p_3(x)=1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}                 "
},
{
  "id": "fig-taylor-order-animation",
  "level": "2",
  "url": "sec-taylor-definitions.html#fig-taylor-order-animation",
  "type": "Figure",
  "number": "2.2.6",
  "title": "",
  "body": " The same idea, animated. Each new term of the Taylor polynomial is grown in one at a time, so you can watch peel away from the previous approximation and settle closer to .   "
},
{
  "id": "sec-taylor-example",
  "level": "1",
  "url": "sec-taylor-example.html",
  "type": "Subsection",
  "number": "2.2.2",
  "title": "More Examples",
  "body": " More Examples   The Maclaurin series of   Consider the function .   Find the Taylor series generated by at . Note that this is the same as the Maclaurin series generated by .    Calculate the first four Taylor polynomials .    Plot the original function and the Taylor polynomials obtained in part B to confirm that the higher order polynomials provide a better approximation.          Let us begin by calculating the derivatives . Evaluating at : We can summarize as , for . Hence, for the Taylor series at , we have     The first four non-zero Taylor polynomials are     The function and the four polynomials are plotted in . As the order increases, the polynomial follows the sine curve over a wider interval.      The function together with the Taylor polynomials , , , and at .     f(t) = (t, sin(t))  p1(t) = (t, t)  p3(t) = (t, t - t^3\/6)  p5(t) = (t, t - t^3\/6 + t^5\/120)  p7(t) = (t, t - t^3\/6 + t^5\/120 - t^7\/5040)          f(x)=\\sin x    p_1(x)=x    p_3(x)=x-\\frac{x^3}{3!}    p_5(x)=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}    p_7(x)=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\frac{x^7}{7!}                     Consider the function .   Compute the Maclaurin series generated by . Express the result in sigma notation.    Find the interval of convergence for this series.        A. Write , so that , and build the Maclaurin series of straight from . Differentiating repeatedly, and in general . Each differentiation brings down one more factor of from the chain rule and one more factor from the exponent, which is exactly the that the definition divides by. Evaluating at gives , so the coefficients are and therefore   The same series comes out with no differentiation at all, because is the sum of a geometric series. Taking and in , which agrees term by term with what the derivatives gave. The shortcut is worth noticing: whenever a function can be recognised as the sum of a geometric series, its Maclaurin series can be read off without computing a single derivative.  Multiplying by the factor of in front of now answers the question,    B. The geometric series above converges exactly when , that is . At either endpoint the terms do not shrink to zero: at every term equals , and at the terms alternate between and . By the th Term Test ( ) the series diverges at both endpoints, so the interval of convergence is       Compute the Taylor series of at .     Method 1: from the definition. The series is centred at , so what we need are the derivatives . Differentiating a few times, and leaving the factors of that the chain rule produces on display rather than multiplying them out,   The pattern is now readable. Each differentiation flips the sign, brings down one more factor of from the chain rule, raises the power in the denominator by one, and multiplies the factorial up by one. So for the th derivative,   At the centre, , so The from the derivative cancels the that divides by, which is what makes the coefficients so simple here. Substituting them in,    Method 2: as a geometric series. Rewrite the denominator in terms of : . Factoring out the ,   The last expression is the sum of a geometric series with and , so by ,   This is the same series as Method 1, reached without differentiating anything. It also comes with its interval for free: a geometric series converges exactly when , which here says , that is .     A list of Taylor series  The Maclaurin series below are derived or used throughout this book, and the first four are the ones on the formula sheet of the exams. Each of them is a Taylor series centered at , so each can be obtained from by computing derivatives, as we did for and . Most of the time, though, it is faster to start from one of these and substitute, differentiate, integrate, or multiply: that is how the series for , , , and are found in this book.   A list of Taylor series: the Maclaurin series derived or used in this book.    Series  Interval of convergence  Where in the book          The geometric series, .  Replacing by , , or gives the series of , , and ; see .           Derived in .  Convergence proved in .           Derived in .  Divided by in .           The derivative of the series of .  Used, with and in place of , in Assignments 2 and 3 and in Review Problems #1.           Derived in Sample Past Exam 1; it is the odd part of the series of .           The derivative of the series of ; it is the even part of the series of .           Its Taylor polynomials, for and , are the subject of problems in Assignment 3 and Review Problems #1.           Obtained by integrating the series of in .  Evaluated at to approximate in .      Two more series in this book come from the table by substitution, and both converge on : , used in to approximate an integral, and , used in to evaluate one exactly.   "
},
{
  "id": "example-taylor-sin",
  "level": "2",
  "url": "sec-taylor-example.html#example-taylor-sin",
  "type": "Example",
  "number": "2.2.7",
  "title": "The Maclaurin series of <span class=\"process-math\">\\(\\sin(x)\\)<\/span>.",
  "body": " The Maclaurin series of   Consider the function .   Find the Taylor series generated by at . Note that this is the same as the Maclaurin series generated by .    Calculate the first four Taylor polynomials .    Plot the original function and the Taylor polynomials obtained in part B to confirm that the higher order polynomials provide a better approximation.          Let us begin by calculating the derivatives . Evaluating at : We can summarize as , for . Hence, for the Taylor series at , we have     The first four non-zero Taylor polynomials are     The function and the four polynomials are plotted in . As the order increases, the polynomial follows the sine curve over a wider interval.      The function together with the Taylor polynomials , , , and at .     f(t) = (t, sin(t))  p1(t) = (t, t)  p3(t) = (t, t - t^3\/6)  p5(t) = (t, t - t^3\/6 + t^5\/120)  p7(t) = (t, t - t^3\/6 + t^5\/120 - t^7\/5040)          f(x)=\\sin x    p_1(x)=x    p_3(x)=x-\\frac{x^3}{3!}    p_5(x)=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}    p_7(x)=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\frac{x^7}{7!}                  "
},
{
  "id": "exercise-taylor-geometric",
  "level": "2",
  "url": "sec-taylor-example.html#exercise-taylor-geometric",
  "type": "Checkpoint",
  "number": "2.2.9",
  "title": "",
  "body": "  Consider the function .   Compute the Maclaurin series generated by . Express the result in sigma notation.    Find the interval of convergence for this series.        A. Write , so that , and build the Maclaurin series of straight from . Differentiating repeatedly, and in general . Each differentiation brings down one more factor of from the chain rule and one more factor from the exponent, which is exactly the that the definition divides by. Evaluating at gives , so the coefficients are and therefore   The same series comes out with no differentiation at all, because is the sum of a geometric series. Taking and in , which agrees term by term with what the derivatives gave. The shortcut is worth noticing: whenever a function can be recognised as the sum of a geometric series, its Maclaurin series can be read off without computing a single derivative.  Multiplying by the factor of in front of now answers the question,    B. The geometric series above converges exactly when , that is . At either endpoint the terms do not shrink to zero: at every term equals , and at the terms alternate between and . By the th Term Test ( ) the series diverges at both endpoints, so the interval of convergence is    "
},
{
  "id": "exercise-taylor-shifted",
  "level": "2",
  "url": "sec-taylor-example.html#exercise-taylor-shifted",
  "type": "Checkpoint",
  "number": "2.2.10",
  "title": "",
  "body": "  Compute the Taylor series of at .     Method 1: from the definition. The series is centred at , so what we need are the derivatives . Differentiating a few times, and leaving the factors of that the chain rule produces on display rather than multiplying them out,   The pattern is now readable. Each differentiation flips the sign, brings down one more factor of from the chain rule, raises the power in the denominator by one, and multiplies the factorial up by one. So for the th derivative,   At the centre, , so The from the derivative cancels the that divides by, which is what makes the coefficients so simple here. Substituting them in,    Method 2: as a geometric series. Rewrite the denominator in terms of : . Factoring out the ,   The last expression is the sum of a geometric series with and , so by ,   This is the same series as Method 1, reached without differentiating anything. It also comes with its interval for free: a geometric series converges exactly when , which here says , that is .   "
},
{
  "id": "table-taylor-series-list",
  "level": "2",
  "url": "sec-taylor-example.html#table-taylor-series-list",
  "type": "Table",
  "number": "2.2.11",
  "title": "A list of Taylor series: the Maclaurin series derived or used in this book.",
  "body": " A list of Taylor series: the Maclaurin series derived or used in this book.    Series  Interval of convergence  Where in the book          The geometric series, .  Replacing by , , or gives the series of , , and ; see .           Derived in .  Convergence proved in .           Derived in .  Divided by in .           The derivative of the series of .  Used, with and in place of , in Assignments 2 and 3 and in Review Problems #1.           Derived in Sample Past Exam 1; it is the odd part of the series of .           The derivative of the series of ; it is the even part of the series of .           Its Taylor polynomials, for and , are the subject of problems in Assignment 3 and Review Problems #1.           Obtained by integrating the series of in .  Evaluated at to approximate in .     "
},
{
  "id": "subsection-1",
  "level": "1",
  "url": "subsection-1.html",
  "type": "Subsection",
  "number": "2.3.1",
  "title": "Taylor’s Formula and The Remainder Estimation Theorem",
  "body": " Taylor's Formula and The Remainder Estimation Theorem   Taylor's Formula   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where and     To see a visual representation of Taylor's formula, watch the following animation.   Taylor's Formula Animation     Taylor's Formula: . The Taylor polynomial agrees with at ; away from , the vertical gap between them is the remainder .      a = 1  f(x) = 0.9 + 0.55*sin(1.15*(x - 0.4)) + 0.09*x  pn(x) = f(a) + 0.5778*(x - a) - 0.379*(x - a)^2  xt = 3.1         a     x      R_n(x)     f(x)    p_n(x)                 The proof of the remainder theorem is based on the mean value theorem and Taylor's theorem and we have included the proof in . The proof is postponed to the end of this section because it requires some technical details that are not necessary for understanding the main ideas of this section. The students are not expected to know the proof, however, they should understand the statement and its implications. Interested students are encouraged to read the proof.     Finding an upper bound for the error term without knowing the value of  Usually the value of is not explicitly known. However, we may manage to find an upper bound for the error term without knowing the exact value of . This is achieved by finding an upper bound for , where is between and , and then using this upper bound to estimate the error term.  This is the idea behind every error estimate in this section. It is used in to bound the error in approximating and , in to show that the Newtonian kinetic energy formula is accurate for everyday speeds, in to justify the small-angle approximation , and in to control the error in approximating . It is also used in to prove that the Taylor series of converges to for every .    The Remainder Estimation Theorem   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where is an upper bound for on the interval between and .     The proof of the remainder estimation theorem is based on the Taylor's formula . Suppose that we can find an upper bound for on the interval between and , i.e., . Taking absolute values in then gives:    "
},
{
  "id": "Taylor-Formula",
  "level": "2",
  "url": "subsection-1.html#Taylor-Formula",
  "type": "Theorem",
  "number": "2.3.1",
  "title": "Taylor’s Formula.",
  "body": " Taylor's Formula   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where and    "
},
{
  "id": "vid-taylor-formula",
  "level": "2",
  "url": "subsection-1.html#vid-taylor-formula",
  "type": "Figure",
  "number": "2.3.2",
  "title": "",
  "body": " Taylor's Formula Animation   "
},
{
  "id": "fig-taylor-formula",
  "level": "2",
  "url": "subsection-1.html#fig-taylor-formula",
  "type": "Figure",
  "number": "2.3.3",
  "title": "",
  "body": " Taylor's Formula: . The Taylor polynomial agrees with at ; away from , the vertical gap between them is the remainder .      a = 1  f(x) = 0.9 + 0.55*sin(1.15*(x - 0.4)) + 0.09*x  pn(x) = f(a) + 0.5778*(x - a) - 0.379*(x - a)^2  xt = 3.1         a     x      R_n(x)     f(x)    p_n(x)               "
},
{
  "id": "subsection-1-6",
  "level": "2",
  "url": "subsection-1.html#subsection-1-6",
  "type": "Proof",
  "number": "2.3.1.1",
  "title": "",
  "body": " The proof of the remainder theorem is based on the mean value theorem and Taylor's theorem and we have included the proof in . The proof is postponed to the end of this section because it requires some technical details that are not necessary for understanding the main ideas of this section. The students are not expected to know the proof, however, they should understand the statement and its implications. Interested students are encouraged to read the proof.   "
},
{
  "id": "rmk-error-upper-bound",
  "level": "2",
  "url": "subsection-1.html#rmk-error-upper-bound",
  "type": "Remark",
  "number": "2.3.4",
  "title": "Finding an upper bound for the error term without knowing the value of <span class=\"process-math\">\\(c\\)<\/span>.",
  "body": " Finding an upper bound for the error term without knowing the value of  Usually the value of is not explicitly known. However, we may manage to find an upper bound for the error term without knowing the exact value of . This is achieved by finding an upper bound for , where is between and , and then using this upper bound to estimate the error term.  This is the idea behind every error estimate in this section. It is used in to bound the error in approximating and , in to show that the Newtonian kinetic energy formula is accurate for everyday speeds, in to justify the small-angle approximation , and in to control the error in approximating . It is also used in to prove that the Taylor series of converges to for every .  "
},
{
  "id": "thm-remainder-theorem",
  "level": "2",
  "url": "subsection-1.html#thm-remainder-theorem",
  "type": "Theorem",
  "number": "2.3.5",
  "title": "The Remainder Estimation Theorem.",
  "body": " The Remainder Estimation Theorem   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where is an upper bound for on the interval between and .   "
},
{
  "id": "subsection-1-9",
  "level": "2",
  "url": "subsection-1.html#subsection-1-9",
  "type": "Proof",
  "number": "2.3.1.2",
  "title": "",
  "body": " The proof of the remainder estimation theorem is based on the Taylor's formula . Suppose that we can find an upper bound for on the interval between and , i.e., . Taking absolute values in then gives:   "
},
{
  "id": "subsection-2",
  "level": "1",
  "url": "subsection-2.html",
  "type": "Subsection",
  "number": "2.3.2",
  "title": "An example of a Taylor series that converges",
  "body": " An example of a Taylor series that converges  Consider the function . We know that for all . Therefore, the Taylor series generated by at is given by:   We will show that this series converges to for all . To do this, we will use the remainder theorem. Putting and into , we have:   First, we consider the case when . As in , we do not need the exact value of , only an upper bound for . Since is between and , we have , so works; see . Therefore, we can bound the remainder term as follows:   Now we can compute the limit of the remainder term as , keeping in mind that is fixed and only is changing Why is for every fixed ? Write the quotient as a product of factors, . The numerators never change, but the denominators keep growing, so eventually every new factor is small. Precisely, fix an integer with . The first factors contribute the fixed number , and each factor after that satisfies for . Hence for we get , and the right-hand side tends to as , so the squeeze theorem gives the limit . In short, the factorial in the denominator eventually outgrows any fixed power in the numerator, no matter how large is. :   This shows that the Taylor series converges to for all .   Schematic graph of and its Taylor polynomials about . For a positive the remainder uses some with , giving ; for a negative it uses some with , giving .      f(x) = exp(x)  p1(x) = 1 + x  p2(x) = 1 + x + x^2\/2  p3(x) = 1 + x + x^2\/2 + x^3\/6  p4(x) = 1 + x + x^2\/2 + x^3\/6 + x^4\/24          f(x) = e^x      x \\gt 0     c    e^c \\mathrel{\\unicode{x3C}} e^x      x \\mathrel{\\unicode{x3C}} 0     c    e^c \\mathrel{\\unicode{x3C}} 1     e^x  p_4  p_3  p_2  p_1                      The second case is when . In this case, since is between and , we have , so this time is an upper bound for ; see again. Hence, we can bound the remainder term as follows:   Now we can compute the limit of the remainder term as :   This shows that the Taylor series converges to for all . Therefore, we conclude that the Taylor series converges to for all .  The animation below illustrates this convergence geometrically. As the degree increases, the Taylor polynomials hug the graph of over a wider and wider interval, matching the fact that the remainder for every .   The Taylor polynomials of about converging to , followed by the remainder-theorem argument.    "
},
{
  "id": "fig-exp-taylor",
  "level": "2",
  "url": "subsection-2.html#fig-exp-taylor",
  "type": "Figure",
  "number": "2.3.6",
  "title": "",
  "body": " Schematic graph of and its Taylor polynomials about . For a positive the remainder uses some with , giving ; for a negative it uses some with , giving .      f(x) = exp(x)  p1(x) = 1 + x  p2(x) = 1 + x + x^2\/2  p3(x) = 1 + x + x^2\/2 + x^3\/6  p4(x) = 1 + x + x^2\/2 + x^3\/6 + x^4\/24          f(x) = e^x      x \\gt 0     c    e^c \\mathrel{\\unicode{x3C}} e^x      x \\mathrel{\\unicode{x3C}} 0     c    e^c \\mathrel{\\unicode{x3C}} 1     e^x  p_4  p_3  p_2  p_1                     "
},
{
  "id": "fig-exp-taylor-video",
  "level": "2",
  "url": "subsection-2.html#fig-exp-taylor-video",
  "type": "Figure",
  "number": "2.3.7",
  "title": "",
  "body": " The Taylor polynomials of about converging to , followed by the remainder-theorem argument.   "
},
{
  "id": "subsection-3",
  "level": "1",
  "url": "subsection-3.html",
  "type": "Subsection",
  "number": "2.3.3",
  "title": "The error in using a Taylor polynomial",
  "body": " The error in using a Taylor polynomial  In this subsection, we will discuss how to estimate the error in using a Taylor polynomial to approximate a function. We will use the remainder theorem to bound the error term .  Suppose we want to approximate using the Taylor polynomial of degree at . The error in this approximation is given by , which is rearranged. By the remainder theorem , we have:   To bound the error term, we need to find an upper bound for on the interval between and , as explained in . The examples below carry out this step in several different settings.   Approximating using a Taylor polynomial   Approximate using the Taylor polynomial of degree 2 at . Find an upper bound for the error in this approximation.    We will approximate using the Taylor polynomial of degree 2 at :   We want to approximate . The error term is given by:   We do not know the value of , so we use the idea of and bound instead. Since is increasing and lies between and , we may take , and therefore:   Therefore, the error in approximating using the Taylor polynomial of degree 2 is bounded by:   In fact, if we compute the actual value of and compare it with the approximation given by , we find that the actual error is , which is indeed less than the upper bound we calculated.   The red curve is the graph of and the blue curve is the graph of the Taylor polynomial . The exact value of is represented by the red point and the approximation given by is represented by the blue point. The vertical distance between the two points represents the error in the approximation. Note that the error is less than the upper bound we calculated, i.e., .     Given a desired error bound, find values of for which the approximation is guaranteed to be valid   Assume that we use the Taylor polynomial of degree 3 at to approximate . For approximately what values of can you replace by such a Taylor polynomial with an error of magnitude no greater than ?    The Taylor polynomial of degree 3 at for is given by:   Since , the error term is given by:   Again the value of is unknown, so we follow : since , we have for every , so we may take and obtain:   We want to find the values of such that:   This gives us:   Taking the fifth root, we get:   Therefore, we can safely replace by the Taylor polynomial of degree 3 at with an error of magnitude no greater than for .       Finding the value of such that the error is less than a given tolerance   Find the smallest value of for which the polynomial approximation for is accurate to for values of in the interval .    The Taylor polynomial of degree at for is given by:   The error term is given by:   As in , we bound the unknown derivative rather than locating . Since is either or , up to a sign, we have for every , so works and:   We want to find the smallest value of such that:   Since for , and approximating , we have:   Therefore, we want to find the smallest value of such that:   We can check the values of starting from until we find the smallest value of that satisfies the inequality. After checking, we find that the smallest value of that satisfies the inequality is .     "
},
{
  "id": "ex-error-bound-exp",
  "level": "2",
  "url": "subsection-3.html#ex-error-bound-exp",
  "type": "Example",
  "number": "2.3.8",
  "title": "Approximating <span class=\"process-math\">\\(e^x\\)<\/span> using a Taylor polynomial.",
  "body": " Approximating using a Taylor polynomial   Approximate using the Taylor polynomial of degree 2 at . Find an upper bound for the error in this approximation.    We will approximate using the Taylor polynomial of degree 2 at :   We want to approximate . The error term is given by:   We do not know the value of , so we use the idea of and bound instead. Since is increasing and lies between and , we may take , and therefore:   Therefore, the error in approximating using the Taylor polynomial of degree 2 is bounded by:   In fact, if we compute the actual value of and compare it with the approximation given by , we find that the actual error is , which is indeed less than the upper bound we calculated.   The red curve is the graph of and the blue curve is the graph of the Taylor polynomial . The exact value of is represented by the red point and the approximation given by is represented by the blue point. The vertical distance between the two points represents the error in the approximation. Note that the error is less than the upper bound we calculated, i.e., .   "
},
{
  "id": "ex-error-bound-sin-range",
  "level": "2",
  "url": "subsection-3.html#ex-error-bound-sin-range",
  "type": "Example",
  "number": "2.3.9",
  "title": "Given a desired error bound, find values of <span class=\"process-math\">\\(x\\)<\/span> for which the approximation is guaranteed to be valid.",
  "body": " Given a desired error bound, find values of for which the approximation is guaranteed to be valid   Assume that we use the Taylor polynomial of degree 3 at to approximate . For approximately what values of can you replace by such a Taylor polynomial with an error of magnitude no greater than ?    The Taylor polynomial of degree 3 at for is given by:   Since , the error term is given by:   Again the value of is unknown, so we follow : since , we have for every , so we may take and obtain:   We want to find the values of such that:   This gives us:   Taking the fifth root, we get:   Therefore, we can safely replace by the Taylor polynomial of degree 3 at with an error of magnitude no greater than for .     "
},
{
  "id": "ex-error-bound-sin-degree",
  "level": "2",
  "url": "subsection-3.html#ex-error-bound-sin-degree",
  "type": "Example",
  "number": "2.3.10",
  "title": "Finding the value of <span class=\"process-math\">\\(n\\)<\/span> such that the error is less than a given tolerance.",
  "body": " Finding the value of such that the error is less than a given tolerance   Find the smallest value of for which the polynomial approximation for is accurate to for values of in the interval .    The Taylor polynomial of degree at for is given by:   The error term is given by:   As in , we bound the unknown derivative rather than locating . Since is either or , up to a sign, we have for every , so works and:   We want to find the smallest value of such that:   Since for , and approximating , we have:   Therefore, we want to find the smallest value of such that:   We can check the values of starting from until we find the smallest value of that satisfies the inequality. After checking, we find that the smallest value of that satisfies the inequality is .    "
},
{
  "id": "section-taylor-7",
  "level": "1",
  "url": "section-taylor-7.html",
  "type": "Subsection",
  "number": "2.3.4",
  "title": "Applications of Taylor Series and Remainder Theorem",
  "body": " Applications of Taylor Series and Remainder Theorem   We begin with two uses of Taylor series that belong to single-variable calculus: computing limits of the indeterminate form , which along the way gives a proof of L'Hôpital's rule, and approximating definite integrals whose integrands have no elementary antiderivative.  The remaining three parts of this subsection are starred. Physicists often use Taylor series to approximate functions in order to simplify calculations. The first example is the kinetic energy of an object in relativistic mechanics. The second example is the approximation of the period of a pendulum. We will discuss the error in using these approximations and when it is valid to use them. Additionally, we will discuss how to use the taylor series to estimate value of in the last example.    Computing Limits and Integrals with Taylor Series  Taylor's formula replaces a function near a point by a polynomial plus a remainder whose size the Remainder Estimation Theorem controls. That is exactly what two problems from single-variable calculus call for: a limit of the indeterminate form , where numerator and denominator both vanish and the question is how fast , and a definite integral whose integrand has no elementary antiderivative.  We will use two Maclaurin series. The series of was found in : The series of is it comes from the geometric series : since , and for , integrating this from to term by term gives .   A limit by Taylor series   Compute     Both the numerator and the denominator tend to , so the limit has the form . L'Hôpital's rule applies, but it would have to be used three times, and the derivatives of get messy quickly. Taylor series give the answer in one line, because they show exactly how fast each side goes to zero.  Subtracting from and from , Both differences vanish like , and that is the information the limit needs. Factor out of each, and cancel it: As every term after the first in each bracket tends to , so   Why may the dots be ignored? This is where the Remainder Theorem enters. Taylor's formula with and gives with , because every derivative of is bounded by ; hence . Likewise with , where is a bound for the fifth derivative of on , so as well. The two brackets above are exactly and .     Proving L'Hôpital's rule with Taylor's formula   Let and have continuous second derivatives on an open interval containing , with and . Use Taylor's formula to prove L'Hôpital's rule:     Apply Taylor's formula with to each function. For every in the interval there are numbers and between and with Since , each right-hand side has the common factor . For we cancel it:   Now let . As in , we do not need to know and : since and are continuous, on a closed interval they are bounded by some constant , and then The numerator therefore tends to and the denominator to . (In particular the denominator, and with it , is nonzero for close to , so the quotient makes sense there.) This proves the first equality in : Finally, and are continuous and , so , which is the second equality.     Why the rule sometimes has to be applied several times  If as well, the quotient is again of the form and L'Hôpital's rule has to be applied again. Taylor's formula explains what is going on. Suppose and have continuous derivatives near , their first derivatives vanish at , and . Then Taylor's formula with gives because each remainder is at most a constant times . The limit is the ratio of the first nonzero Taylor coefficients, which is exactly what applications of L'Hôpital's rule compute. In the first nonzero coefficients were those of : with and we have and , and indeed .    A definite integral with no elementary antiderivative   The function has no elementary antiderivative, so the integral cannot be evaluated with the fundamental theorem of calculus. Use the Taylor polynomial of order of to approximate , bound the error with the Remainder Estimation Theorem, and find a value of that guarantees an error of at most .    By Taylor's formula for at (see ), for some between and . Put with . Then , so and : as in we may take , and   Now integrate from to . The polynomial part is a finite sum, so it can be integrated term by term: where the error satisfies   With , For an error of at most we need . With , falls just short; with , . So has error at most . (The true value is .)     A non-elementary integral computed exactly   In , term-by-term integration produced a series that we could only estimate . Sometimes, however, the series produced by term-by-term integration is one we already recognize, and then the integral can be evaluated exactly , even though the integrand has no elementary antiderivative. Show that     Each power of has to be integrated against on . Use the following fact from Calculus II, proved by integration by parts Let . Then . For , integration by parts with and gives , since as . By induction, . : for every integer ,     The function has no elementary antiderivative, so we replace by its Maclaurin series and integrate term by term.   Step 1: A series for the integrand. Dividing the Maclaurin series of by gives, for all ,    Step 2: Integrate term by term. Multiplying by and integrating each term with , , Integrating an infinite series term by term over the unbounded interval needs a justification, and the Remainder Estimation Theorem supplies one. Let be the partial sum of the series for , a polynomial of degree . For every derivative satisfies . The Taylor polynomial of of degree has no term, so it equals , and the Remainder Estimation Theorem gives . Dividing by , . Multiplying by , integrating, and using with , the integral differs from the partial sum by at most . This bound tends to as , so the partial sums of the Leibniz series converge to the integral. Since they also converge to , the integral equals . A numerical evaluation of the integral gives , which agrees with . The bound also shows why the Leibniz series converges slowly: to guarantee an error below we need roughly terms.  The factorials cancel because .   Step 3: Recognize the series. The Maclaurin series of the arctangent, , at becomes the Leibniz series used in to approximate : Therefore       *Approximating Relativistic Kinetic Energy   Starred section. This one is for the interested reader. It will not be examined.  In relativistic mechanics, the mass of an object moving with velocity is given by: where is the rest mass of the object and is the speed of light. Then the kinetic energy of an object of mass moving with velocity is:   In the case when , we can use the Taylor series to approximate the kinetic energy. In example we will show that the kinetic energy can be approximated by the formula when . See for a comparison of the relativistic kinetic energy and its Newtonian approximation.   Relativistic versus Newtonian kinetic energy. The relativistic energy races toward a wall at the speed of light , while the Newtonian energy follows a gentle parabola; the two are approximately in agreement only when .      Krel(v) = 1\/sqrt(1 - v^2) - 1  Knewt(v) = v^2\/2               c  0    \\text{Relativistic}\\, K    \\text{Newtonian} \\,K     \\text{For}\\, v \\ll c: K_{\\text{rel}} \\approx K_{\\text{new}}                  Newtonian kinetic energy as an approximation to relativistic kinetic energy when   Show that the kinetic energy of an object moving with velocity can be approximated by the formula when .    We can use the Taylor series for at to approximate . Use .    Substituting into , we can rewrite the kinetic energy as follows:   Let . Then we have:   Now we can use the Taylor series for at to approximate . The Taylor series for at is given by:   Subtracting the from , we have:   Substituting , we get:   When , the higher order terms in the series become negligible, and we can approximate the kinetic energy as:      Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy   Assume that a car a moving with a velocity of ( miles per hour). Use the remainder's theorem to estimate the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy of the car. The speed of light is .    Note that when using the Newtonian kinetic energy formula, we are keeping only the degree- term of , i.e. we are using the Taylor polynomial of degree at to approximate . Therefore, by the error term is given by:   Following , we bound the second derivative on the interval between and instead of trying to find the unknown intermediate point. Since is increasing on that interval, its largest value there is at the right endpoint, so we have:   Since , we have:   Substituting and , we get:   This shows that the error is extremely small, and the Newtonian kinetic energy formula is a very good approximation to the relativistic kinetic energy for a car moving at .      *Small-Angle Approximation for a Pendulum   Starred section. This one is for the interested reader. It will not be examined.  We begin this section by briefly reviewing the forces acting on a simple pendulum and how the small-angle approximation allows us to treat its motion as simple harmonic motion.  The bob moves along the arc, so only the component of gravity tangent to that arc drives the motion. Resolving the weight into a component along the string ( , balanced by the string tension ) and a component tangent to the arc, as shown in , gives the restoring force   The minus sign indicates that the force always points back toward the equilibrium (straight-down) position. This is not Hooke's law: the force is proportional to , not to the displacement itself, so the motion is not exactly simple harmonic. Writing the arc displacement as , we would need to be proportional to that is, to for the motion to be simple harmonic.  The small-angle approximation bridges this gap. From the Taylor series when is small (in radians) the higher-order terms are negligible and . The restoring force then becomes which is Hooke's law with effective spring constant .  This is exactly what fixes the period. Newton's second law turns Hooke's law into the equation of motion Notice that the mass cancels. The equation says that is a function whose second derivative is a negative multiple of itself, and the functions with that property are the sines and cosines: writing , every solution has the form which you can verify by differentiating twice. The number is the angular frequency, and and repeat when increases by . So the motion repeats after a time with , giving   Thus, for small swings the pendulum behaves as a simple harmonic oscillator, with the period , which is independent of both the amplitude and the mass. Taylor's Remainder Theorem (see ) enables us to quantify how small must be for this approximation .   Forces on a simple pendulum. The weight resolves into a component along the string (balanced by the tension ) and a component tangent to the arc, which acts as the restoring force.     theta = radians(33)  fscale = 0.6  ft = 0.62  pivot = (0, 0)  bob = (sin(theta), -cos(theta))  mgEnd = (sin(theta), -cos(theta) - fscale)  ftEnd = (sin(theta) - ft*sin(theta), -cos(theta) + ft*cos(theta))  sinEnd = (sin(theta) - fscale*sin(theta)*cos(theta), -cos(theta) - fscale*sin(theta)*sin(theta))  cosEnd = (sin(theta) + fscale*cos(theta)*sin(theta), -cos(theta) - fscale*cos(theta)*cos(theta))          \\ell  \\theta   \\ell\\sin\\theta  x   \\overrightarrow{\\mathbf{F}}_T   m\\overrightarrow{\\mathbf{g}}   mg\\sin\\theta   mg\\cos\\theta   m                 Forces on a simple pendulum. The weight resolves into a radial component along the string, balanced by the tension , and a tangential component directed toward equilibrium, which acts as the restoring force. For small angles, gives .     Simple Harmonic Motion of a Pendulum as an Approximation   Use the remainder theorem to analyze the claim made in Giancoli's textbook that for small angles, . Specifically, show that the error is less than for angles below .  Here is the exact quote from Giancoli's textbook:    For angles less than , the difference between (in radians) and is less than .       In deriving simple harmonic motion for a pendulum, the restoring force is , which is proportional to rather than to the angular displacement itself. The motion is therefore not exactly simple harmonic. Giancoli resolves this by appealing to the smallness of the angle: for angles below , he states that the difference between (in radians) and is less than  He notes that this can be seen by looking at the series expansion of , which is , carried one term further:   We can turn this observation into a quantitative statement using Taylor's Remainder Theorem. Let , expanded about . Replacing by amounts to using the first-degree Taylor polynomial . Since the coefficient of in the series above is zero, we have , so the error is controlled by the third derivative. By , for some with ,   The point is not known, but as in we do not need it: because , we may take , and the absolute error satisfies and dividing by bounds the relative error:   This confirms Giancoli's claim and even sharpens it. The relative error stays below precisely when , that is, when radians, or about . At Giancoli's stated cutoff of radians, the bound gives i.e. about . So is exactly the round-number boundary of the less than regime, and Taylor's Remainder Theorem locates the true threshold at . This is precisely the range in which the pendulum behaves as a simple harmonic oscillator with the period .   The relative error rises above the threshold at radians (about ), the root of .      g(t) = (t - sin(t))\/sin(t)  tstar = 0.244097      y = 0.01\\ (1\\%)     \\dfrac{|\\theta - \\sin\\theta|}{\\sin\\theta}      \\theta^* \\approx 0.244                A pendulum swinging through decreasing amplitudes while the relative error of the approximation is computed at each angle, followed by the Taylor remainder bound and the graph locating the threshold at .        *Approximating the value of using Taylor series   Starred section. This one is for the interested reader. It will not be examined.  In this subsection, we will discuss how to approximate the value of using Taylor series. We will use the Taylor series for arctan(x) to approximate .   Approximating using the Taylor series for   Use the Taylor series for to approximate the value of . Use Taylor's Remainder Theorem to find an upper bound for the error in this approximation, and show that the error decreases as the order of the Taylor polynomial increases.    The Taylor series for centered at is Since , evaluating the series at gives Therefore, if denotes the Taylor polynomial of order for centered at , we obtain the approximation   To bound the error, we apply : if for all between and , then For , the derivatives satisfy the closed form which can be verified by induction on . As in , the bound is found without locating the intermediate point: since and , it follows that so we may take . With , Taylor's Remainder Theorem gives   Multiplying by , the error in the approximation of satisfies Since as , the error decreases to zero as the order of the Taylor polynomial increases. However, the convergence is very slow. For instance, with we get with guaranteed error at most , and to guarantee an error of at most one needs to take .   The approximation converging to , and the error decreasing below the upper bound from Taylor's Remainder Theorem as increases.        As we saw in the previous example, Taylor series approached very slowly. In the project below, we will see how to use the so-called Euler's formula to approximate much faster. As you may know, there are many other methods to approximate , which we will not cover here.   Computing with Euler's identity   In we approximated by evaluating the Taylor series at , and Taylor's Remainder Theorem gave the error bound , which decreases very slowly. In this guided problem we compute far more efficiently using Euler's identity  which lets us evaluate the Taylor series at the small arguments and , where it converges much faster.    Proving Euler's identity   Let and . Use the addition formula to prove that .    Compute first. Then explain why must lie in the interval , and why this pins down its value.    Since and , Moreover implies , so . The only angle in this interval whose tangent equals is , so . (Without the interval check we could only conclude for some integer .)     The approximation   Let be the Taylor polynomial of order for centered at . Use Euler's identity to explain why Write out this approximation explicitly for .    Multiply by and replace each arctangent by its Taylor polynomial.    By , . Replacing by at and gives the stated approximation. For , , so      Bounding the error with the Remainder Theorem   In we showed that the derivatives of satisfy . Use to show that for  and conclude that     Apply with exactly as in , but keep the factor . Then use the triangle inequality on the two remainders.     with gives Writing by and using the triangle inequality, Unlike the bound at , this bound decays geometrically : each increase of by one cuts it by better than half.     How much better is it?   Evaluate the error bound for and compare it with the bound obtained in for the same order. Then find the smallest for which the bound guarantees an error of at most .    For the second part, the term dominates; try increasing odd values of .    For , roughly a thousand times smaller than the bound at ; the approximation itself is . For an error of at most , testing odd values gives, at , a bound of about , while at  so suffices. By contrast, the bound from would require for the same guarantee.     The video below shows the approximation converging to , and compares its error, together with the Remainder-Theorem bound, against the much slower method at .   The error of Euler's-identity approximation (with its bound ) decreasing geometrically as increases, compared with the series at .        "
},
{
  "id": "ex-taylor-limit-arctan-sin",
  "level": "2",
  "url": "section-taylor-7.html#ex-taylor-limit-arctan-sin",
  "type": "Example",
  "number": "2.3.11",
  "title": "A <span class=\"process-math\">\\(\\frac{0}{0}\\)<\/span> limit by Taylor series.",
  "body": " A limit by Taylor series   Compute     Both the numerator and the denominator tend to , so the limit has the form . L'Hôpital's rule applies, but it would have to be used three times, and the derivatives of get messy quickly. Taylor series give the answer in one line, because they show exactly how fast each side goes to zero.  Subtracting from and from , Both differences vanish like , and that is the information the limit needs. Factor out of each, and cancel it: As every term after the first in each bracket tends to , so   Why may the dots be ignored? This is where the Remainder Theorem enters. Taylor's formula with and gives with , because every derivative of is bounded by ; hence . Likewise with , where is a bound for the fifth derivative of on , so as well. The two brackets above are exactly and .   "
},
{
  "id": "ex-taylor-lhopital",
  "level": "2",
  "url": "section-taylor-7.html#ex-taylor-lhopital",
  "type": "Example",
  "number": "2.3.12",
  "title": "Proving L’Hôpital’s rule with Taylor’s formula.",
  "body": " Proving L'Hôpital's rule with Taylor's formula   Let and have continuous second derivatives on an open interval containing , with and . Use Taylor's formula to prove L'Hôpital's rule:     Apply Taylor's formula with to each function. For every in the interval there are numbers and between and with Since , each right-hand side has the common factor . For we cancel it:   Now let . As in , we do not need to know and : since and are continuous, on a closed interval they are bounded by some constant , and then The numerator therefore tends to and the denominator to . (In particular the denominator, and with it , is nonzero for close to , so the quotient makes sense there.) This proves the first equality in : Finally, and are continuous and , so , which is the second equality.   "
},
{
  "id": "rmk-lhopital-higher-order",
  "level": "2",
  "url": "section-taylor-7.html#rmk-lhopital-higher-order",
  "type": "Remark",
  "number": "2.3.13",
  "title": "Why the rule sometimes has to be applied several times.",
  "body": " Why the rule sometimes has to be applied several times  If as well, the quotient is again of the form and L'Hôpital's rule has to be applied again. Taylor's formula explains what is going on. Suppose and have continuous derivatives near , their first derivatives vanish at , and . Then Taylor's formula with gives because each remainder is at most a constant times . The limit is the ratio of the first nonzero Taylor coefficients, which is exactly what applications of L'Hôpital's rule compute. In the first nonzero coefficients were those of : with and we have and , and indeed .  "
},
{
  "id": "ex-taylor-integral-exp",
  "level": "2",
  "url": "section-taylor-7.html#ex-taylor-integral-exp",
  "type": "Example",
  "number": "2.3.14",
  "title": "A definite integral with no elementary antiderivative.",
  "body": " A definite integral with no elementary antiderivative   The function has no elementary antiderivative, so the integral cannot be evaluated with the fundamental theorem of calculus. Use the Taylor polynomial of order of to approximate , bound the error with the Remainder Estimation Theorem, and find a value of that guarantees an error of at most .    By Taylor's formula for at (see ), for some between and . Put with . Then , so and : as in we may take , and   Now integrate from to . The polynomial part is a finite sum, so it can be integrated term by term: where the error satisfies   With , For an error of at most we need . With , falls just short; with , . So has error at most . (The true value is .)   "
},
{
  "id": "ex-taylor-integral-exp-sin",
  "level": "2",
  "url": "section-taylor-7.html#ex-taylor-integral-exp-sin",
  "type": "Example",
  "number": "2.3.15",
  "title": "A non-elementary integral computed exactly.",
  "body": " A non-elementary integral computed exactly   In , term-by-term integration produced a series that we could only estimate . Sometimes, however, the series produced by term-by-term integration is one we already recognize, and then the integral can be evaluated exactly , even though the integrand has no elementary antiderivative. Show that     Each power of has to be integrated against on . Use the following fact from Calculus II, proved by integration by parts Let . Then . For , integration by parts with and gives , since as . By induction, . : for every integer ,     The function has no elementary antiderivative, so we replace by its Maclaurin series and integrate term by term.   Step 1: A series for the integrand. Dividing the Maclaurin series of by gives, for all ,    Step 2: Integrate term by term. Multiplying by and integrating each term with , , Integrating an infinite series term by term over the unbounded interval needs a justification, and the Remainder Estimation Theorem supplies one. Let be the partial sum of the series for , a polynomial of degree . For every derivative satisfies . The Taylor polynomial of of degree has no term, so it equals , and the Remainder Estimation Theorem gives . Dividing by , . Multiplying by , integrating, and using with , the integral differs from the partial sum by at most . This bound tends to as , so the partial sums of the Leibniz series converge to the integral. Since they also converge to , the integral equals . A numerical evaluation of the integral gives , which agrees with . The bound also shows why the Leibniz series converges slowly: to guarantee an error below we need roughly terms.  The factorials cancel because .   Step 3: Recognize the series. The Maclaurin series of the arctangent, , at becomes the Leibniz series used in to approximate : Therefore    "
},
{
  "id": "fig-ke-cartoon",
  "level": "2",
  "url": "section-taylor-7.html#fig-ke-cartoon",
  "type": "Figure",
  "number": "2.3.16",
  "title": "",
  "body": " Relativistic versus Newtonian kinetic energy. The relativistic energy races toward a wall at the speed of light , while the Newtonian energy follows a gentle parabola; the two are approximately in agreement only when .      Krel(v) = 1\/sqrt(1 - v^2) - 1  Knewt(v) = v^2\/2               c  0    \\text{Relativistic}\\, K    \\text{Newtonian} \\,K     \\text{For}\\, v \\ll c: K_{\\text{rel}} \\approx K_{\\text{new}}               "
},
{
  "id": "example-1",
  "level": "2",
  "url": "section-taylor-7.html#example-1",
  "type": "Example",
  "number": "2.3.17",
  "title": "Newtonian kinetic energy as an approximation to relativistic kinetic energy when <span class=\"process-math\">\\(v \\ll c\\)<\/span>.",
  "body": " Newtonian kinetic energy as an approximation to relativistic kinetic energy when   Show that the kinetic energy of an object moving with velocity can be approximated by the formula when .    We can use the Taylor series for at to approximate . Use .    Substituting into , we can rewrite the kinetic energy as follows:   Let . Then we have:   Now we can use the Taylor series for at to approximate . The Taylor series for at is given by:   Subtracting the from , we have:   Substituting , we get:   When , the higher order terms in the series become negligible, and we can approximate the kinetic energy as:    "
},
{
  "id": "ex-error-newtonian-ke",
  "level": "2",
  "url": "section-taylor-7.html#ex-error-newtonian-ke",
  "type": "Example",
  "number": "2.3.18",
  "title": "Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy.",
  "body": " Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy   Assume that a car a moving with a velocity of ( miles per hour). Use the remainder's theorem to estimate the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy of the car. The speed of light is .    Note that when using the Newtonian kinetic energy formula, we are keeping only the degree- term of , i.e. we are using the Taylor polynomial of degree at to approximate . Therefore, by the error term is given by:   Following , we bound the second derivative on the interval between and instead of trying to find the unknown intermediate point. Since is increasing on that interval, its largest value there is at the right endpoint, so we have:   Since , we have:   Substituting and , we get:   This shows that the error is extremely small, and the Newtonian kinetic energy formula is a very good approximation to the relativistic kinetic energy for a car moving at .   "
},
{
  "id": "fig-pendulum-forces",
  "level": "2",
  "url": "section-taylor-7.html#fig-pendulum-forces",
  "type": "Figure",
  "number": "2.3.19",
  "title": "",
  "body": " Forces on a simple pendulum. The weight resolves into a component along the string (balanced by the tension ) and a component tangent to the arc, which acts as the restoring force.     theta = radians(33)  fscale = 0.6  ft = 0.62  pivot = (0, 0)  bob = (sin(theta), -cos(theta))  mgEnd = (sin(theta), -cos(theta) - fscale)  ftEnd = (sin(theta) - ft*sin(theta), -cos(theta) + ft*cos(theta))  sinEnd = (sin(theta) - fscale*sin(theta)*cos(theta), -cos(theta) - fscale*sin(theta)*sin(theta))  cosEnd = (sin(theta) + fscale*cos(theta)*sin(theta), -cos(theta) - fscale*cos(theta)*cos(theta))          \\ell  \\theta   \\ell\\sin\\theta  x   \\overrightarrow{\\mathbf{F}}_T   m\\overrightarrow{\\mathbf{g}}   mg\\sin\\theta   mg\\cos\\theta   m               "
},
{
  "id": "fig-pendulum-forces-video",
  "level": "2",
  "url": "section-taylor-7.html#fig-pendulum-forces-video",
  "type": "Figure",
  "number": "2.3.20",
  "title": "",
  "body": " Forces on a simple pendulum. The weight resolves into a radial component along the string, balanced by the tension , and a tangential component directed toward equilibrium, which acts as the restoring force. For small angles, gives .   "
},
{
  "id": "ex-small-angle-pendulum",
  "level": "2",
  "url": "section-taylor-7.html#ex-small-angle-pendulum",
  "type": "Example",
  "number": "2.3.21",
  "title": "Simple Harmonic Motion of a Pendulum as an Approximation.",
  "body": " Simple Harmonic Motion of a Pendulum as an Approximation   Use the remainder theorem to analyze the claim made in Giancoli's textbook that for small angles, . Specifically, show that the error is less than for angles below .  Here is the exact quote from Giancoli's textbook:    For angles less than , the difference between (in radians) and is less than .       In deriving simple harmonic motion for a pendulum, the restoring force is , which is proportional to rather than to the angular displacement itself. The motion is therefore not exactly simple harmonic. Giancoli resolves this by appealing to the smallness of the angle: for angles below , he states that the difference between (in radians) and is less than  He notes that this can be seen by looking at the series expansion of , which is , carried one term further:   We can turn this observation into a quantitative statement using Taylor's Remainder Theorem. Let , expanded about . Replacing by amounts to using the first-degree Taylor polynomial . Since the coefficient of in the series above is zero, we have , so the error is controlled by the third derivative. By , for some with ,   The point is not known, but as in we do not need it: because , we may take , and the absolute error satisfies and dividing by bounds the relative error:   This confirms Giancoli's claim and even sharpens it. The relative error stays below precisely when , that is, when radians, or about . At Giancoli's stated cutoff of radians, the bound gives i.e. about . So is exactly the round-number boundary of the less than regime, and Taylor's Remainder Theorem locates the true threshold at . This is precisely the range in which the pendulum behaves as a simple harmonic oscillator with the period .   The relative error rises above the threshold at radians (about ), the root of .      g(t) = (t - sin(t))\/sin(t)  tstar = 0.244097      y = 0.01\\ (1\\%)     \\dfrac{|\\theta - \\sin\\theta|}{\\sin\\theta}      \\theta^* \\approx 0.244                A pendulum swinging through decreasing amplitudes while the relative error of the approximation is computed at each angle, followed by the Taylor remainder bound and the graph locating the threshold at .     "
},
{
  "id": "ex-approx-pi-arctan",
  "level": "2",
  "url": "section-taylor-7.html#ex-approx-pi-arctan",
  "type": "Example",
  "number": "2.3.24",
  "title": "Approximating <span class=\"process-math\">\\(\\pi\\)<\/span> using the Taylor series for <span class=\"process-math\">\\(\\arctan(x)\\)<\/span>.",
  "body": " Approximating using the Taylor series for   Use the Taylor series for to approximate the value of . Use Taylor's Remainder Theorem to find an upper bound for the error in this approximation, and show that the error decreases as the order of the Taylor polynomial increases.    The Taylor series for centered at is Since , evaluating the series at gives Therefore, if denotes the Taylor polynomial of order for centered at , we obtain the approximation   To bound the error, we apply : if for all between and , then For , the derivatives satisfy the closed form which can be verified by induction on . As in , the bound is found without locating the intermediate point: since and , it follows that so we may take . With , Taylor's Remainder Theorem gives   Multiplying by , the error in the approximation of satisfies Since as , the error decreases to zero as the order of the Taylor polynomial increases. However, the convergence is very slow. For instance, with we get with guaranteed error at most , and to guarantee an error of at most one needs to take .   The approximation converging to , and the error decreasing below the upper bound from Taylor's Remainder Theorem as increases.     "
},
{
  "id": "proj-euler-pi",
  "level": "2",
  "url": "section-taylor-7.html#proj-euler-pi",
  "type": "Project",
  "number": "2.3.4.1",
  "title": "Computing <span class=\"process-math\">\\(\\pi\\)<\/span> with Euler’s identity.",
  "body": " Computing with Euler's identity   In we approximated by evaluating the Taylor series at , and Taylor's Remainder Theorem gave the error bound , which decreases very slowly. In this guided problem we compute far more efficiently using Euler's identity  which lets us evaluate the Taylor series at the small arguments and , where it converges much faster.    Proving Euler's identity   Let and . Use the addition formula to prove that .    Compute first. Then explain why must lie in the interval , and why this pins down its value.    Since and , Moreover implies , so . The only angle in this interval whose tangent equals is , so . (Without the interval check we could only conclude for some integer .)     The approximation   Let be the Taylor polynomial of order for centered at . Use Euler's identity to explain why Write out this approximation explicitly for .    Multiply by and replace each arctangent by its Taylor polynomial.    By , . Replacing by at and gives the stated approximation. For , , so      Bounding the error with the Remainder Theorem   In we showed that the derivatives of satisfy . Use to show that for  and conclude that     Apply with exactly as in , but keep the factor . Then use the triangle inequality on the two remainders.     with gives Writing by and using the triangle inequality, Unlike the bound at , this bound decays geometrically : each increase of by one cuts it by better than half.     How much better is it?   Evaluate the error bound for and compare it with the bound obtained in for the same order. Then find the smallest for which the bound guarantees an error of at most .    For the second part, the term dominates; try increasing odd values of .    For , roughly a thousand times smaller than the bound at ; the approximation itself is . For an error of at most , testing odd values gives, at , a bound of about , while at  so suffices. By contrast, the bound from would require for the same guarantee.     The video below shows the approximation converging to , and compares its error, together with the Remainder-Theorem bound, against the much slower method at .   The error of Euler's-identity approximation (with its bound ) decreasing geometrically as increases, compared with the series at .     "
},
{
  "id": "subsection-5",
  "level": "1",
  "url": "subsection-5.html",
  "type": "Subsection",
  "number": "2.3.5",
  "title": "*Proof of the remainder theorem",
  "body": " *Proof of the remainder theorem   Starred section. This one is for the interested reader. It will not be examined.  In this subsection, we will provide a proof of the remainder theorem.  Let be a function that has continuous derivatives on an open interval containing . We want to show that for each and for each positive integer , there exists a number between and such that where and   To prove this, we will first prove the following lemma:    Let be a function that is -times differentiable. Also, suppose that and , where . Then there exists a number between and such that .     The proof of this lemma is based on the mean value theorem. Since , we can apply the mean value theorem repeatedly to show that there exists a number between and such that . Below we will do so step by step.  First, since , by the mean value theorem, there exists a number between and such that   Second, since , by the mean value theorem, there exists a number between and such that   Then by continuing this process, we can show that there exists a number between and such that   Since , by the mean value theorem, there exists a number between and such that   Therefore, we have shown that there exists a number between and such that .    The error function and its derivatives are zero at the point of expansion  Note that for the error function , we have .   Now, assume that . We can construct the function such that and for . Therefore, by the lemma and considering , there exists a number between and such that . After computing , we have . Since , we have . This completes the proof of the remainder theorem.  "
},
{
  "id": "lemma-1",
  "level": "2",
  "url": "subsection-5.html#lemma-1",
  "type": "Lemma",
  "number": "2.3.27",
  "title": "",
  "body": "  Let be a function that is -times differentiable. Also, suppose that and , where . Then there exists a number between and such that .   "
},
{
  "id": "subsection-5-7",
  "level": "2",
  "url": "subsection-5.html#subsection-5-7",
  "type": "Proof",
  "number": "2.3.5.1",
  "title": "",
  "body": " The proof of this lemma is based on the mean value theorem. Since , we can apply the mean value theorem repeatedly to show that there exists a number between and such that . Below we will do so step by step.  First, since , by the mean value theorem, there exists a number between and such that   Second, since , by the mean value theorem, there exists a number between and such that   Then by continuing this process, we can show that there exists a number between and such that   Since , by the mean value theorem, there exists a number between and such that   Therefore, we have shown that there exists a number between and such that .  "
},
{
  "id": "rmk-zero-error-function",
  "level": "2",
  "url": "subsection-5.html#rmk-zero-error-function",
  "type": "Remark",
  "number": "2.3.28",
  "title": "The error function and its derivatives are zero at the point of expansion.",
  "body": " The error function and its derivatives are zero at the point of expansion  Note that for the error function , we have .  "
},
{
  "id": "sec-3d-coordinate-system",
  "level": "1",
  "url": "sec-3d-coordinate-system.html",
  "type": "Subsection",
  "number": "3.1.1",
  "title": "The Rectangular Coordinate System",
  "body": " The Rectangular Coordinate System  To locate a point in the plane we need two numbers; to locate a point in space we need three. In this section we set up the rectangular coordinate system in space, which is the setting for everything that follows. We then measure distance, describe spheres, and practice translating between an equation and the surface or region it represents.  We will study the Cartesian coordinate system, which is also known as the rectangular coordinate system . We choose a point in space, called the origin , and three mutually perpendicular lines through it, called the coordinate axes and labelled the -, -, and -axis. A point in space is then described by an ordered triple , where , , and are the signed distances from the origin along the three axes, as in .   The point in the rectangular coordinate system. Starting at the origin, we move units along the -axis, then units parallel to the -axis, then units parallel to the -axis.    Three mutually perpendicular axes labelled x, y, and z meet at the origin O. A path drawn in magenta goes from the origin a units along the x axis, then b units parallel to the y axis, then c units straight up parallel to the z axis, ending at the point P with coordinates a, b, c.      The three axes must follow the right-hand rule : if the index finger of the right hand points along the positive -axis and the middle finger points along the positive -axis, then the thumb points along the positive -axis. illustrates this convention; the square corner marks in that figure are a reminder that the three axes are mutually orthogonal, so each pair of axes meets at a right angle. Every coordinate system in this course is arranged this way.  The right-hand rule will return in , where we use it in a second form to determine the direction of the cross product of two vectors.   The right-hand rule. With the index finger of the right hand along the positive -axis and the middle finger along the positive -axis, the thumb points along the positive -axis. The square corner marks record that the three axes are mutually orthogonal: each pair of axes meets at a right angle, even though the drawing on the page must distort those angles.    A right hand with the index finger extended along the positive x axis, the middle finger bent to point along the positive y axis, and the thumb extended upward along the positive z axis. A small arc marks the angle between the index and middle fingers. Three magenta square corner marks at the origin, one for each pair of axes, indicate that the x, y, and z axes are mutually perpendicular.      As an example, shows the point . Because the first coordinate is negative we move in the direction opposite the positive -axis, and because the third coordinate is negative the point lies below the -plane.   The point . The box drawn with dashed edges shows how the three coordinates locate the point relative to the origin.    The coordinate axes with a rectangular box whose top back corner is at the origin. Edges of length 4 along the negative x direction, 3 along the positive y direction, and 5 straight down locate the point with coordinates negative 4, 3, negative 5 at the far bottom corner of the box.      "
},
{
  "id": "sec-3d-coordinate-system-3",
  "level": "2",
  "url": "sec-3d-coordinate-system.html#sec-3d-coordinate-system-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "rectangular coordinate system origin coordinate axes "
},
{
  "id": "fig-3d-point-abc",
  "level": "2",
  "url": "sec-3d-coordinate-system.html#fig-3d-point-abc",
  "type": "Figure",
  "number": "3.1.1",
  "title": "",
  "body": " The point in the rectangular coordinate system. Starting at the origin, we move units along the -axis, then units parallel to the -axis, then units parallel to the -axis.    Three mutually perpendicular axes labelled x, y, and z meet at the origin O. A path drawn in magenta goes from the origin a units along the x axis, then b units parallel to the y axis, then c units straight up parallel to the z axis, ending at the point P with coordinates a, b, c.     "
},
{
  "id": "sec-3d-coordinate-system-5",
  "level": "2",
  "url": "sec-3d-coordinate-system.html#sec-3d-coordinate-system-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "right-hand rule "
},
{
  "id": "fig-3d-right-hand",
  "level": "2",
  "url": "sec-3d-coordinate-system.html#fig-3d-right-hand",
  "type": "Figure",
  "number": "3.1.2",
  "title": "",
  "body": " The right-hand rule. With the index finger of the right hand along the positive -axis and the middle finger along the positive -axis, the thumb points along the positive -axis. The square corner marks record that the three axes are mutually orthogonal: each pair of axes meets at a right angle, even though the drawing on the page must distort those angles.    A right hand with the index finger extended along the positive x axis, the middle finger bent to point along the positive y axis, and the thumb extended upward along the positive z axis. A small arc marks the angle between the index and middle fingers. Three magenta square corner marks at the origin, one for each pair of axes, indicate that the x, y, and z axes are mutually perpendicular.     "
},
{
  "id": "fig-3d-point-example",
  "level": "2",
  "url": "sec-3d-coordinate-system.html#fig-3d-point-example",
  "type": "Figure",
  "number": "3.1.3",
  "title": "",
  "body": " The point . The box drawn with dashed edges shows how the three coordinates locate the point relative to the origin.    The coordinate axes with a rectangular box whose top back corner is at the origin. Edges of length 4 along the negative x direction, 3 along the positive y direction, and 5 straight down locate the point with coordinates negative 4, 3, negative 5 at the far bottom corner of the box.     "
},
{
  "id": "sec-3d-planes-octants",
  "level": "1",
  "url": "sec-3d-planes-octants.html",
  "type": "Subsection",
  "number": "3.1.2",
  "title": "Coordinate Planes and Octants",
  "body": " Coordinate Planes and Octants  The three coordinate axes determine three coordinate planes . The -plane is the plane containing the - and -axes, and it is described by the single equation ; similarly the -plane is and the -plane is . These three planes are shown in .   The three coordinate planes: the -plane , the -plane , and the -plane . They divide space into eight octants.    Three shaded rectangles meeting at the origin at right angles represent the three coordinate planes. The horizontal one is the x y plane where z equals zero, and the two vertical ones are the x z plane where y equals zero and the y z plane where x equals zero.      In the plane the two axes create four quadrants; in space the three coordinate planes create eight octants . The first octant is the one in which , , and are all positive.  More generally, equations such as , , and represent planes parallel to the -, -, and -planes respectively. Each of these equations places one restriction on a point of space and leaves the other two coordinates free, so each describes a plane. Consequently a point can be thought of as the intersection of three such planes: the point of is the intersection of the planes , , and .   A point as the intersection of three planes. The planes , , and meet pairwise in three lines, and all three lines meet in the single point .    Three shaded planes, one for x equals 1, one for y equals 1, and one for z equals 1, intersect one another at right angles. Each pair of planes meets in a red line: the planes x equals 1 and y equals 1 meet in a vertical line, the planes x equals 1 and z equals 1 meet in a line running in the y direction, and the planes y equals 1 and z equals 1 meet in a line running in the x direction. All three red lines cross at the single common point, marked in green and labelled P with coordinates 1, 1, 1.      "
},
{
  "id": "sec-3d-planes-octants-2",
  "level": "2",
  "url": "sec-3d-planes-octants.html#sec-3d-planes-octants-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "coordinate planes "
},
{
  "id": "fig-3d-coordinate-planes",
  "level": "2",
  "url": "sec-3d-planes-octants.html#fig-3d-coordinate-planes",
  "type": "Figure",
  "number": "3.1.4",
  "title": "",
  "body": " The three coordinate planes: the -plane , the -plane , and the -plane . They divide space into eight octants.    Three shaded rectangles meeting at the origin at right angles represent the three coordinate planes. The horizontal one is the x y plane where z equals zero, and the two vertical ones are the x z plane where y equals zero and the y z plane where x equals zero.     "
},
{
  "id": "sec-3d-planes-octants-4",
  "level": "2",
  "url": "sec-3d-planes-octants.html#sec-3d-planes-octants-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "octants first octant "
},
{
  "id": "fig-3d-three-planes",
  "level": "2",
  "url": "sec-3d-planes-octants.html#fig-3d-three-planes",
  "type": "Figure",
  "number": "3.1.5",
  "title": "",
  "body": " A point as the intersection of three planes. The planes , , and meet pairwise in three lines, and all three lines meet in the single point .    Three shaded planes, one for x equals 1, one for y equals 1, and one for z equals 1, intersect one another at right angles. Each pair of planes meets in a red line: the planes x equals 1 and y equals 1 meet in a vertical line, the planes x equals 1 and z equals 1 meet in a line running in the y direction, and the planes y equals 1 and z equals 1 meet in a line running in the x direction. All three red lines cross at the single common point, marked in green and labelled P with coordinates 1, 1, 1.     "
},
{
  "id": "sec-3d-distance",
  "level": "1",
  "url": "sec-3d-distance.html",
  "type": "Subsection",
  "number": "3.1.3",
  "title": "Distance Between Two Points",
  "body": " Distance Between Two Points  The distance between two points and is denoted by and can be computed with the Pythagorean theorem. As shows, the segment is the diagonal of a rectangular box whose edges are parallel to the coordinate axes, and applying the Pythagorean theorem twice gives    The distance between and is the length of the diagonal of a box with edges parallel to the axes. The helper corners are and ; applying the Pythagorean theorem first in the triangle , with its right angle at , and then in the vertical triangle , with its right angle at , gives .    A rectangular box with edges parallel to the coordinate axes. The point P one sits at the near lower corner and P two at the opposite upper corner, joined by a violet diagonal. Two intermediate corners are marked: A, reached from P one along a blue edge of length the absolute value of x two minus x one, and B, reached from A along an orange edge of length the absolute value of y two minus y one. A green vertical edge of length the absolute value of z two minus z one rises from B to P two. A red segment joins P one to B across the base, and small squares mark the right angles at A and at B.      The video in builds this box one edge at a time and applies the Pythagorean theorem twice, in the same two steps and with the same colors as . Step 1 works in the base, where the right angle at gives ; step 2 goes up the vertical edge, where the right angle at gives . Substituting the first equation into the second gives .   Deriving the distance formula in space by applying the Pythagorean theorem twice: first in the base triangle , then in the vertical triangle .    "
},
{
  "id": "fig-3d-distance",
  "level": "2",
  "url": "sec-3d-distance.html#fig-3d-distance",
  "type": "Figure",
  "number": "3.1.6",
  "title": "",
  "body": " The distance between and is the length of the diagonal of a box with edges parallel to the axes. The helper corners are and ; applying the Pythagorean theorem first in the triangle , with its right angle at , and then in the vertical triangle , with its right angle at , gives .    A rectangular box with edges parallel to the coordinate axes. The point P one sits at the near lower corner and P two at the opposite upper corner, joined by a violet diagonal. Two intermediate corners are marked: A, reached from P one along a blue edge of length the absolute value of x two minus x one, and B, reached from A along an orange edge of length the absolute value of y two minus y one. A green vertical edge of length the absolute value of z two minus z one rises from B to P two. A red segment joins P one to B across the base, and small squares mark the right angles at A and at B.     "
},
{
  "id": "fig-video-distance-formula",
  "level": "2",
  "url": "sec-3d-distance.html#fig-video-distance-formula",
  "type": "Figure",
  "number": "3.1.7",
  "title": "",
  "body": " Deriving the distance formula in space by applying the Pythagorean theorem twice: first in the base triangle , then in the vertical triangle .   "
},
{
  "id": "sec-3d-spheres",
  "level": "1",
  "url": "sec-3d-spheres.html",
  "type": "Subsection",
  "number": "3.1.4",
  "title": "Spheres",
  "body": " Spheres  A sphere of radius is the set of all points whose distance from a fixed center equals . Writing that condition with the distance formula and squaring both sides gives the equation of the sphere,    A sphere of radius centered at : the set of all points at distance from the center.    A shaded sphere with its center marked and a segment of length a drawn from the center to a point P on the surface, illustrating that every point of the sphere is the same distance a from the center.       Recognizing a Sphere by Completing the Square   Describe the geometric surface represented by the following equation.     We begin by completing the squares in and in : Comparing with , this is the equation of a sphere with center and radius .    "
},
{
  "id": "sec-3d-spheres-2",
  "level": "2",
  "url": "sec-3d-spheres.html#sec-3d-spheres-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "sphere "
},
{
  "id": "fig-3d-sphere",
  "level": "2",
  "url": "sec-3d-spheres.html#fig-3d-sphere",
  "type": "Figure",
  "number": "3.1.8",
  "title": "",
  "body": " A sphere of radius centered at : the set of all points at distance from the center.    A shaded sphere with its center marked and a segment of length a drawn from the center to a point P on the surface, illustrating that every point of the sphere is the same distance a from the center.     "
},
{
  "id": "example-3d-complete-square",
  "level": "2",
  "url": "sec-3d-spheres.html#example-3d-complete-square",
  "type": "Example",
  "number": "3.1.9",
  "title": "Recognizing a Sphere by Completing the Square.",
  "body": " Recognizing a Sphere by Completing the Square   Describe the geometric surface represented by the following equation.     We begin by completing the squares in and in : Comparing with , this is the equation of a sphere with center and radius .   "
},
{
  "id": "sec-3d-describing-regions",
  "level": "1",
  "url": "sec-3d-describing-regions.html",
  "type": "Subsection",
  "number": "3.1.5",
  "title": "Describing Regions in Space",
  "body": " Describing Regions in Space  A single equation in , , and normally describes a surface, two simultaneous equations describe the curve where two surfaces meet, and inequalities describe solid regions. The next example collects several of these situations.   Describing Equations and Inequalities Geometrically   Describe the geometrical meaning of the following equalities and inequalities.              A. This is the equation of the set of all points whose -coordinate equals , that is . Geometrically it is a plane parallel to the -plane, shown in .   Part A : the plane , parallel to the -plane.    A shaded rectangle parallel to the y z plane, offset from it in the positive x direction, representing the plane x equals 1.       B. This is the intersection of the two planes and , which is a line. The line is parallel to the -axis, since is unrestricted, as shown in .   Part B : the planes and meet in a line parallel to the -axis, highlighted in red.    Two shaded planes, one for x equals 1 and one for y equals 2, crossing each other. Their intersection is a vertical red line parallel to the z axis.       C. By this is a sphere of radius one centered at the origin , shown in .   Part C : the sphere , of radius one centered at the origin.    A shaded sphere of radius one centered at the origin, with a dashed ellipse marking its equator.       D. You can think of as the set of all points whose distance from the origin is at least and at most . Therefore it represents the region trapped between the two spheres centered at the origin with radii and . Then there is the extra constraint , which restricts us to the region below the -plane. The result, shown in , is a half of a thick spherical shell.   Part D : the region between the spheres of radius and , cut by the condition to leave only the half below the -plane.    A hemispherical shell sitting below the x y plane. Its outer surface is the sphere of radius two and its inner surface, visible as a smaller hemisphere hollowed out of it, is the sphere of radius one.       E. In the plane, is a circle. In space the variable is unrestricted, so the equation represents an infinitely long cylinder of radius one whose axis is the -axis, as in .   Part E : the infinite cylinder . The dashed lines indicate that it extends without bound in both directions along the -axis.    A cylinder of radius one centered on the z axis, with dashed lines extending past its top and bottom rims to indicate it continues indefinitely in both directions.       F. This is the intersection of the plane and the cylinder , which is a circle of radius one lying in the plane and centered at .   G. The difference between this part and part E is that , which means the cylinder is cut down to a piece of height two. shows the surfaces of parts F and G together.   Parts F and G . On the left, the finite cylinder with . On the right, the same cylinder extended, cut by the plane ; the solution to part F , the circle where they meet, is highlighted in red.    Two pictures side by side. On the left a short cylinder of radius one standing on the z axis between z equals negative one and z equals one. On the right a taller cylinder crossed by a horizontal plane at height three, meeting it in a circle.        "
},
{
  "id": "example-3d-describe",
  "level": "2",
  "url": "sec-3d-describing-regions.html#example-3d-describe",
  "type": "Example",
  "number": "3.1.10",
  "title": "Describing Equations and Inequalities Geometrically.",
  "body": " Describing Equations and Inequalities Geometrically   Describe the geometrical meaning of the following equalities and inequalities.              A. This is the equation of the set of all points whose -coordinate equals , that is . Geometrically it is a plane parallel to the -plane, shown in .   Part A : the plane , parallel to the -plane.    A shaded rectangle parallel to the y z plane, offset from it in the positive x direction, representing the plane x equals 1.       B. This is the intersection of the two planes and , which is a line. The line is parallel to the -axis, since is unrestricted, as shown in .   Part B : the planes and meet in a line parallel to the -axis, highlighted in red.    Two shaded planes, one for x equals 1 and one for y equals 2, crossing each other. Their intersection is a vertical red line parallel to the z axis.       C. By this is a sphere of radius one centered at the origin , shown in .   Part C : the sphere , of radius one centered at the origin.    A shaded sphere of radius one centered at the origin, with a dashed ellipse marking its equator.       D. You can think of as the set of all points whose distance from the origin is at least and at most . Therefore it represents the region trapped between the two spheres centered at the origin with radii and . Then there is the extra constraint , which restricts us to the region below the -plane. The result, shown in , is a half of a thick spherical shell.   Part D : the region between the spheres of radius and , cut by the condition to leave only the half below the -plane.    A hemispherical shell sitting below the x y plane. Its outer surface is the sphere of radius two and its inner surface, visible as a smaller hemisphere hollowed out of it, is the sphere of radius one.       E. In the plane, is a circle. In space the variable is unrestricted, so the equation represents an infinitely long cylinder of radius one whose axis is the -axis, as in .   Part E : the infinite cylinder . The dashed lines indicate that it extends without bound in both directions along the -axis.    A cylinder of radius one centered on the z axis, with dashed lines extending past its top and bottom rims to indicate it continues indefinitely in both directions.       F. This is the intersection of the plane and the cylinder , which is a circle of radius one lying in the plane and centered at .   G. The difference between this part and part E is that , which means the cylinder is cut down to a piece of height two. shows the surfaces of parts F and G together.   Parts F and G . On the left, the finite cylinder with . On the right, the same cylinder extended, cut by the plane ; the solution to part F , the circle where they meet, is highlighted in red.    Two pictures side by side. On the left a short cylinder of radius one standing on the z axis between z equals negative one and z equals one. On the right a taller cylinder crossed by a horizontal plane at height three, meeting it in a circle.       "
},
{
  "id": "sec-vec-definitions",
  "level": "1",
  "url": "sec-vec-definitions.html",
  "type": "Subsection",
  "number": "3.2.1",
  "title": "Definitions, Terminology, and Notation",
  "body": " Definitions, Terminology, and Notation  Some quantities can be described using real numbers alone, such as time or temperature. To describe other quantities we need a direction as well as a magnitude. Consider the velocity of a car: we need to know both the speed of the car and its direction of motion to specify its velocity completely. For instance, we might say that the car is moving with speed miles per hour in the direction of north. Such quantities are referred to as vector quantities , and they are the subject of this section.  A vector is a directed line segment from an initial point  to a terminal point  , and is denoted by . We denote the length of a vector by . See .   A vector is a directed line segment. It carries two pieces of information: a direction, shown by the arrowhead, and a magnitude, which is its length .          A    B    \\text{initial point}    \\text{terminal point}    \\overrightarrow{AB}               Two vectors are equal if they have the same direction and the same magnitude. Notice that this definition says nothing about where a vector is located: a vector may be moved around the plane freely, and as long as its direction and length are unchanged it is the same vector. The vectors shown in are all equal to each other, .   Four equal vectors. They have different initial points, but the same direction and the same length, so . Only begins at the origin.            A    B    C    D    O    P    E    F                Only one of the vectors in starts from the origin. We say that is in standard position , and we denote it by a bold letter such as , which is also referred to as the standard position vector .  In 2D, if the initial point of a vector is the origin, i.e. , and its final point is , then the component form of the vector is . In 3D, if the initial point of a vector is the origin, i.e. , and its final point is , then the component form of the vector is .  In we have . Also , , and . This means we have    The vector and its standard position vector . The two arrows are equal as vectors; only the second one begins at the origin.    A three dimensional coordinate system. A blue arrow runs from the point P to the point Q. A second arrow of the same length and direction, drawn in magenta, runs from the origin to the point with coordinates v one, v two, v three. Dashed lines drop from the tip of the magenta arrow to show its three components along the axes.      The magnitude of is the same as the distance between the two points and , that is    Length and Standard Position Vector      Compute the length of the vector with the initial point and the final point .    Find the standard position vector corresponding to this vector.        A. By , the length of the vector is    B. By , the standard position vector is As a check, , which agrees with part A , as it must, since and are the same vector.    "
},
{
  "id": "sec-vec-definitions-2",
  "level": "2",
  "url": "sec-vec-definitions.html#sec-vec-definitions-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector quantities "
},
{
  "id": "sec-vec-definitions-3",
  "level": "2",
  "url": "sec-vec-definitions.html#sec-vec-definitions-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector initial point terminal point "
},
{
  "id": "fig-vec-directed-segment",
  "level": "2",
  "url": "sec-vec-definitions.html#fig-vec-directed-segment",
  "type": "Figure",
  "number": "3.2.1",
  "title": "",
  "body": " A vector is a directed line segment. It carries two pieces of information: a direction, shown by the arrowhead, and a magnitude, which is its length .          A    B    \\text{initial point}    \\text{terminal point}    \\overrightarrow{AB}              "
},
{
  "id": "sec-vec-definitions-5",
  "level": "2",
  "url": "sec-vec-definitions.html#sec-vec-definitions-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "equal "
},
{
  "id": "fig-vec-equal",
  "level": "2",
  "url": "sec-vec-definitions.html#fig-vec-equal",
  "type": "Figure",
  "number": "3.2.2",
  "title": "",
  "body": " Four equal vectors. They have different initial points, but the same direction and the same length, so . Only begins at the origin.            A    B    C    D    O    P    E    F               "
},
{
  "id": "sec-vec-definitions-7",
  "level": "2",
  "url": "sec-vec-definitions.html#sec-vec-definitions-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "standard position standard position vector "
},
{
  "id": "sec-vec-definitions-8",
  "level": "2",
  "url": "sec-vec-definitions.html#sec-vec-definitions-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "component form "
},
{
  "id": "fig-vec-components",
  "level": "2",
  "url": "sec-vec-definitions.html#fig-vec-components",
  "type": "Figure",
  "number": "3.2.3",
  "title": "",
  "body": " The vector and its standard position vector . The two arrows are equal as vectors; only the second one begins at the origin.    A three dimensional coordinate system. A blue arrow runs from the point P to the point Q. A second arrow of the same length and direction, drawn in magenta, runs from the origin to the point with coordinates v one, v two, v three. Dashed lines drop from the tip of the magenta arrow to show its three components along the axes.     "
},
{
  "id": "example-vec-length",
  "level": "2",
  "url": "sec-vec-definitions.html#example-vec-length",
  "type": "Example",
  "number": "3.2.4",
  "title": "Length and Standard Position Vector.",
  "body": " Length and Standard Position Vector      Compute the length of the vector with the initial point and the final point .    Find the standard position vector corresponding to this vector.        A. By , the length of the vector is    B. By , the standard position vector is As a check, , which agrees with part A , as it must, since and are the same vector.   "
},
{
  "id": "sec-vec-algebra",
  "level": "1",
  "url": "sec-vec-algebra.html",
  "type": "Subsection",
  "number": "3.2.2",
  "title": "Vector Algebra Operations",
  "body": " Vector Algebra Operations   Vector Addition   Let and . The sum of and is the vector      Parallelogram law. The parallelogram law tells us how to add two vectors geometrically, and is described in . Placing the tail of at the head of produces the sum as the third side of a triangle; equivalently, drawing both vectors from a common initial point makes the sum the diagonal of the parallelogram they span.   The parallelogram law. On the left, the components add head to tail. On the right, is the diagonal of the parallelogram spanned by and .               x  y   \\mathbf u    \\mathbf v    \\mathbf u+\\mathbf v   u_1  u_2  v_1  v_2   \\langle u_1+v_1,\\; u_2+v_2\\rangle           x  y   \\mathbf u    \\mathbf v    \\mathbf u+\\mathbf v                    Adding Two Vectors   Add the following two vectors geometrically and algebraically.     Algebraically, by we have For the geometrical part we use the parallelogram law, as shown in .   Adding and with the parallelogram law. The diagonal of the parallelogram is .             \\mathbf u=\\langle 1,1\\rangle    \\mathbf v=\\langle -2,1\\rangle    \\mathbf u+\\mathbf v=\\langle -1,2\\rangle                    Scalar Multiplication   Let and let be a scalar. The scalar multiple  is the vector     Note that both definitions can be reduced to the 2D case simply by removing the last components of the vectors.  Let and . Then the length of the vector is , where is the absolute value of and is the length of . It is easy to see why this is the case:   The vector has the same length as ; however, the two vectors point in opposite directions. In general the length of is times the length of , and if the two vectors point in the same direction, whereas if they point in opposite directions. shows several examples.   Scalar multiples of . Multiplying by or stretches the vector without turning it; multiplying by stretches it and reverses its direction.           \\mathbf u    1.5\\,\\mathbf u    2\\,\\mathbf u    -2\\,\\mathbf u                 Vector Subtraction   Subtraction is handled with the same idea: the difference  means so we reverse and then add. Geometrically, is the vector that points from the head of to the head of when both are drawn from a common initial point.     Adding and Subtracting Geometrically   Given the two vectors and , find and geometrically.    For the sum we complete the parallelogram spanned by and . For the difference we use : we first draw and then add it to , which gives . Both constructions are shown in .   The sum is the diagonal of the parallelogram spanned by and . The difference is obtained by adding to ; equivalently, it points from the head of to the head of .                 \\mathbf u    \\mathbf v    -\\mathbf v    \\mathbf u+\\mathbf v    \\mathbf u-\\mathbf v                   The operations satisfy the familiar algebraic rules collected in .   Properties of Vector Operations   Let , , be vectors and , be scalars. Then     "
},
{
  "id": "def-vec-addition",
  "level": "2",
  "url": "sec-vec-algebra.html#def-vec-addition",
  "type": "Definition",
  "number": "3.2.5",
  "title": "Vector Addition.",
  "body": " Vector Addition   Let and . The sum of and is the vector    "
},
{
  "id": "sec-vec-algebra-3",
  "level": "2",
  "url": "sec-vec-algebra.html#sec-vec-algebra-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Parallelogram law. "
},
{
  "id": "fig-vec-parallelogram",
  "level": "2",
  "url": "sec-vec-algebra.html#fig-vec-parallelogram",
  "type": "Figure",
  "number": "3.2.6",
  "title": "",
  "body": " The parallelogram law. On the left, the components add head to tail. On the right, is the diagonal of the parallelogram spanned by and .               x  y   \\mathbf u    \\mathbf v    \\mathbf u+\\mathbf v   u_1  u_2  v_1  v_2   \\langle u_1+v_1,\\; u_2+v_2\\rangle           x  y   \\mathbf u    \\mathbf v    \\mathbf u+\\mathbf v                  "
},
{
  "id": "example-vec-add",
  "level": "2",
  "url": "sec-vec-algebra.html#example-vec-add",
  "type": "Example",
  "number": "3.2.7",
  "title": "Adding Two Vectors.",
  "body": " Adding Two Vectors   Add the following two vectors geometrically and algebraically.     Algebraically, by we have For the geometrical part we use the parallelogram law, as shown in .   Adding and with the parallelogram law. The diagonal of the parallelogram is .             \\mathbf u=\\langle 1,1\\rangle    \\mathbf v=\\langle -2,1\\rangle    \\mathbf u+\\mathbf v=\\langle -1,2\\rangle                  "
},
{
  "id": "def-vec-scalar",
  "level": "2",
  "url": "sec-vec-algebra.html#def-vec-scalar",
  "type": "Definition",
  "number": "3.2.9",
  "title": "Scalar Multiplication.",
  "body": " Scalar Multiplication   Let and let be a scalar. The scalar multiple  is the vector    "
},
{
  "id": "fig-vec-scalar",
  "level": "2",
  "url": "sec-vec-algebra.html#fig-vec-scalar",
  "type": "Figure",
  "number": "3.2.10",
  "title": "",
  "body": " Scalar multiples of . Multiplying by or stretches the vector without turning it; multiplying by stretches it and reverses its direction.           \\mathbf u    1.5\\,\\mathbf u    2\\,\\mathbf u    -2\\,\\mathbf u               "
},
{
  "id": "def-vec-subtraction",
  "level": "2",
  "url": "sec-vec-algebra.html#def-vec-subtraction",
  "type": "Definition",
  "number": "3.2.11",
  "title": "Vector Subtraction.",
  "body": " Vector Subtraction   Subtraction is handled with the same idea: the difference  means so we reverse and then add. Geometrically, is the vector that points from the head of to the head of when both are drawn from a common initial point.   "
},
{
  "id": "example-vec-add-subtract",
  "level": "2",
  "url": "sec-vec-algebra.html#example-vec-add-subtract",
  "type": "Example",
  "number": "3.2.12",
  "title": "Adding and Subtracting Geometrically.",
  "body": " Adding and Subtracting Geometrically   Given the two vectors and , find and geometrically.    For the sum we complete the parallelogram spanned by and . For the difference we use : we first draw and then add it to , which gives . Both constructions are shown in .   The sum is the diagonal of the parallelogram spanned by and . The difference is obtained by adding to ; equivalently, it points from the head of to the head of .                 \\mathbf u    \\mathbf v    -\\mathbf v    \\mathbf u+\\mathbf v    \\mathbf u-\\mathbf v                  "
},
{
  "id": "thm-vec-properties",
  "level": "2",
  "url": "sec-vec-algebra.html#thm-vec-properties",
  "type": "Theorem",
  "number": "3.2.14",
  "title": "Properties of Vector Operations.",
  "body": " Properties of Vector Operations   Let , , be vectors and , be scalars. Then    "
},
{
  "id": "sec-vec-unit",
  "level": "1",
  "url": "sec-vec-unit.html",
  "type": "Subsection",
  "number": "3.2.3",
  "title": "Unit Vectors",
  "body": " Unit Vectors  Vectors of length one are referred to as unit vectors . The standard unit vectors are the ones pointing in the positive direction of , , and , and they are denoted by , , and respectively, as in .   The standard unit vectors , , and , and the decomposition of a vector into components along the axes.    A three dimensional coordinate system showing three short magenta arrows of length one along the positive x, y and z axes, labelled i, j and k. A longer magenta arrow a runs from the origin to the point with coordinates a one, a two, a three, and blue arrows along the axes show its three components a one i, a two j and a three k.      Combining and , any vector can be written as a linear combination of , , and as   To find a unit vector pointing in the same direction as a nonzero vector , we divide by its own length. We write , read a hat , for the resulting unit vector: By this vector has length , as required. From now on a hat always marks a vector of length one, as it does for the standard unit vectors , , and .   Standard Unit Vectors and a Unit Direction   Consider the two vectors and .   Express in terms of the standard unit vectors.    Find the unit vector in the direction of .        A. We have and , and hence, using and ,    B. The length of is , and hence by we find the unit vector by dividing by its length:     "
},
{
  "id": "sec-vec-unit-2",
  "level": "2",
  "url": "sec-vec-unit.html#sec-vec-unit-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "unit vectors standard unit vectors "
},
{
  "id": "fig-vec-ijk",
  "level": "2",
  "url": "sec-vec-unit.html#fig-vec-ijk",
  "type": "Figure",
  "number": "3.2.15",
  "title": "",
  "body": " The standard unit vectors , , and , and the decomposition of a vector into components along the axes.    A three dimensional coordinate system showing three short magenta arrows of length one along the positive x, y and z axes, labelled i, j and k. A longer magenta arrow a runs from the origin to the point with coordinates a one, a two, a three, and blue arrows along the axes show its three components a one i, a two j and a three k.     "
},
{
  "id": "example-vec-unit",
  "level": "2",
  "url": "sec-vec-unit.html#example-vec-unit",
  "type": "Example",
  "number": "3.2.16",
  "title": "Standard Unit Vectors and a Unit Direction.",
  "body": " Standard Unit Vectors and a Unit Direction   Consider the two vectors and .   Express in terms of the standard unit vectors.    Find the unit vector in the direction of .        A. We have and , and hence, using and ,    B. The length of is , and hence by we find the unit vector by dividing by its length:    "
},
{
  "id": "sec-dot-product",
  "level": "1",
  "url": "sec-dot-product.html",
  "type": "Subsection",
  "number": "3.3.1",
  "title": "The Dot Product and the Angle between Two Vectors",
  "body": " The Dot Product and the Angle between Two Vectors  Consider two vectors and , and let , as shown in . By the law of cosines,    The vectors , , and , together with the angle between and .     u=(1.5,4)  v=(4,1)  w=u-v       \\mathbf u    \\mathbf v    \\mathbf w    \\theta                 Watch the video below for a proof of the law of cosines using vectors.   Proving the law of cosines: drop a perpendicular from the tip of and apply the Pythagorean theorem to the right triangle whose hypotenuse is .     Writing and , note that , and hence   Also, from the law of cosines in we have   From and , it follows that , and therefore the angle between the two vectors and can be evaluated using the following equation.   Angle between Two Vectors   Let and be two nonzero vectors, and let , with , be the angle between them. Then      Dot Product   The term in the numerator of is known as the dot product of the two vectors and , and is denoted .        Computing a dot product   Let and . Compute , and use it to find the angle between and .    Multiply the corresponding components and add:   Since the dot product is positive, the angle between the two vectors is acute. To find it, use :      Orthogonal vectors  If the two vectors and are orthogonal, then , which means . Conversely, if and are two vectors such that , then and are orthogonal.       A right triangle detected with the dot product   Consider the triangle with vertices , , and . Show that this is a right triangle using the dot product and the orthogonality criterion .        The triangle with vertices , , , together with the vectors and meeting at a right angle at .     A=(1,-1)  B=(1,1)  C=(2,0)      \\overrightarrow{CA}    \\overrightarrow{CB}                     The remaining angles of the triangle   For the triangle of (shown again in ), calculate the remaining angles.    For the angle between the sides and , we have      Properties of the Dot Product    If , , and are any vectors and is a scalar, then             Write , , and . Each property follows from together with the corresponding property of real numbers.    Multiplication of real numbers is commutative, so     Since , and the same computation applied to gives .    Adding componentwise and then distributing,     Taking in , and recalling that ,     Every component of is zero, so .       "
},
{
  "id": "fig-law-of-cosines",
  "level": "2",
  "url": "sec-dot-product.html#fig-law-of-cosines",
  "type": "Figure",
  "number": "3.3.1",
  "title": "",
  "body": " The vectors , , and , together with the angle between and .     u=(1.5,4)  v=(4,1)  w=u-v       \\mathbf u    \\mathbf v    \\mathbf w    \\theta               "
},
{
  "id": "sec-dot-product-4",
  "level": "2",
  "url": "sec-dot-product.html#sec-dot-product-4",
  "type": "Proof",
  "number": "3.3.1.1",
  "title": "",
  "body": " Watch the video below for a proof of the law of cosines using vectors.   Proving the law of cosines: drop a perpendicular from the tip of and apply the Pythagorean theorem to the right triangle whose hypotenuse is .    "
},
{
  "id": "thm-angle-formula",
  "level": "2",
  "url": "sec-dot-product.html#thm-angle-formula",
  "type": "Theorem",
  "number": "3.3.3",
  "title": "Angle between Two Vectors.",
  "body": " Angle between Two Vectors   Let and be two nonzero vectors, and let , with , be the angle between them. Then    "
},
{
  "id": "def-dot-product",
  "level": "2",
  "url": "sec-dot-product.html#def-dot-product",
  "type": "Definition",
  "number": "3.3.4",
  "title": "Dot Product.",
  "body": " Dot Product   The term in the numerator of is known as the dot product of the two vectors and , and is denoted .      "
},
{
  "id": "example-dot-product-compute",
  "level": "2",
  "url": "sec-dot-product.html#example-dot-product-compute",
  "type": "Example",
  "number": "3.3.5",
  "title": "Computing a dot product.",
  "body": " Computing a dot product   Let and . Compute , and use it to find the angle between and .    Multiply the corresponding components and add:   Since the dot product is positive, the angle between the two vectors is acute. To find it, use :    "
},
{
  "id": "remark-orthogonal",
  "level": "2",
  "url": "sec-dot-product.html#remark-orthogonal",
  "type": "Remark",
  "number": "3.3.6",
  "title": "Orthogonal vectors.",
  "body": " Orthogonal vectors  If the two vectors and are orthogonal, then , which means . Conversely, if and are two vectors such that , then and are orthogonal.     "
},
{
  "id": "example-right-triangle",
  "level": "2",
  "url": "sec-dot-product.html#example-right-triangle",
  "type": "Example",
  "number": "3.3.7",
  "title": "A right triangle detected with the dot product.",
  "body": " A right triangle detected with the dot product   Consider the triangle with vertices , , and . Show that this is a right triangle using the dot product and the orthogonality criterion .        The triangle with vertices , , , together with the vectors and meeting at a right angle at .     A=(1,-1)  B=(1,1)  C=(2,0)      \\overrightarrow{CA}    \\overrightarrow{CB}                   "
},
{
  "id": "example-remaining-angles",
  "level": "2",
  "url": "sec-dot-product.html#example-remaining-angles",
  "type": "Example",
  "number": "3.3.9",
  "title": "The remaining angles of the triangle.",
  "body": " The remaining angles of the triangle   For the triangle of (shown again in ), calculate the remaining angles.    For the angle between the sides and , we have    "
},
{
  "id": "fact-properties",
  "level": "2",
  "url": "sec-dot-product.html#fact-properties",
  "type": "Fact",
  "number": "3.3.10",
  "title": "",
  "body": "  If , , and are any vectors and is a scalar, then             Write , , and . Each property follows from together with the corresponding property of real numbers.    Multiplication of real numbers is commutative, so     Since , and the same computation applied to gives .    Adding componentwise and then distributing,     Taking in , and recalling that ,     Every component of is zero, so .     "
},
{
  "id": "sec-projection",
  "level": "1",
  "url": "sec-projection.html",
  "type": "Subsection",
  "number": "3.3.2",
  "title": "Projection of <span class=\"process-math\">\\(\\mathbf u\\)<\/span> in the Direction of <span class=\"process-math\">\\(\\mathbf v\\)<\/span>",
  "body": " Projection of in the Direction of  The dot product measures how much two vectors point in the same direction. This section turns that measurement into a vector: given and , we ask how much of lies along . The answer is the projection of onto , and it lets us split any vector into a part that points along and a part perpendicular to it. That decomposition is what makes the dot product useful in practice—it is how we find the component of a force along a direction of motion, as in , or the component of gravity down a slope.  The projection of in the direction of is denoted , and is shown in .   The projection of in the direction of , together with the perpendicular component .           \\mathbf v    \\mathbf u    \\mathbf u_{\\parallel} = \\text{proj}_{\\mathbf v}\\mathbf u    \\mathbf u_{\\perp} = \\mathbf u - \\mathbf u_{\\parallel}    \\theta                   The length of is , and since its direction is the same as , we have    Projection Formula         Writing as Two Vectors, One Parallel and One Perpendicular to  As can be seen in , is parallel to , and the vector is perpendicular to it. Also, the sum of these two vectors equals . This means we can write as    The projection of onto as a shadow cast by light from above.     Decomposing a vector into parallel and perpendicular parts   Consider the two vectors and . Write as a sum of two vectors, one of which is parallel to and the other perpendicular to it.    Since the projection of in the direction of is parallel to , we have   For the perpendicular component of to , we have   To achieve a visual understanding of this decomposition, watch the video below.   Decomposing into , lying in the -plane along , and , pointing straight up.       Concept Check   Everything in rests on the claim read off from : that is parallel to , and that is perpendicular to . A picture is not a proof. Explain why each half of the claim is true.     For the parallel half, look at the formula for in and say what kind of expression it is. Why does that observation alone settle the question?    For the perpendicular half, compute . Justify each step by naming the property of the dot product from that you used, and then say what the value you obtain tells you about the two vectors.       In (b), write where is a scalar. In that form properties 2 and 3 of apply directly, and property 4 will simplify .    (a) By , so the projection is simply a number times . A scalar multiple of points along when and opposite to when ; either way it is parallel to . Nothing further needs to be checked.  (b) With as above,   The first line distributes the dot product over the difference, which is properties 1 and 3 of ; the second pulls the scalar out, which is property 2; the third replaces by , which is property 4. The last line just substitutes the value of .  So the dot product is zero, and by that is exactly what it means for to be perpendicular to .      The Big Picture  The map below gathers the ideas of this section so far on one page: the dot product and the angle between two vectors, and the projection of one vector onto another. An arrow between two topics means the second builds on the first, and the gold arrows mark a derivation, where a formula follows from the topic behind it. Every topic on the map is a link to the part of the section where it is covered. For comfortable reading, open the map full size in a new tab .    "
},
{
  "id": "sec-projection-2",
  "level": "2",
  "url": "sec-projection.html#sec-projection-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "projection "
},
{
  "id": "fig-projection",
  "level": "2",
  "url": "sec-projection.html#fig-projection",
  "type": "Figure",
  "number": "3.3.11",
  "title": "",
  "body": " The projection of in the direction of , together with the perpendicular component .           \\mathbf v    \\mathbf u    \\mathbf u_{\\parallel} = \\text{proj}_{\\mathbf v}\\mathbf u    \\mathbf u_{\\perp} = \\mathbf u - \\mathbf u_{\\parallel}    \\theta                  "
},
{
  "id": "fact-projection-formula",
  "level": "2",
  "url": "sec-projection.html#fact-projection-formula",
  "type": "Fact",
  "number": "3.3.12",
  "title": "Projection Formula.",
  "body": " Projection Formula       "
},
{
  "id": "fig-projection-shadow",
  "level": "2",
  "url": "sec-projection.html#fig-projection-shadow",
  "type": "Figure",
  "number": "3.3.13",
  "title": "",
  "body": " The projection of onto as a shadow cast by light from above.   "
},
{
  "id": "example-decomposition",
  "level": "2",
  "url": "sec-projection.html#example-decomposition",
  "type": "Example",
  "number": "3.3.14",
  "title": "Decomposing a vector into parallel and perpendicular parts.",
  "body": " Decomposing a vector into parallel and perpendicular parts   Consider the two vectors and . Write as a sum of two vectors, one of which is parallel to and the other perpendicular to it.    Since the projection of in the direction of is parallel to , we have   For the perpendicular component of to , we have   To achieve a visual understanding of this decomposition, watch the video below.   Decomposing into , lying in the -plane along , and , pointing straight up.     "
},
{
  "id": "check-projection-decomposition",
  "level": "2",
  "url": "sec-projection.html#check-projection-decomposition",
  "type": "Checkpoint",
  "number": "3.3.16",
  "title": "Concept Check.",
  "body": " Concept Check   Everything in rests on the claim read off from : that is parallel to , and that is perpendicular to . A picture is not a proof. Explain why each half of the claim is true.     For the parallel half, look at the formula for in and say what kind of expression it is. Why does that observation alone settle the question?    For the perpendicular half, compute . Justify each step by naming the property of the dot product from that you used, and then say what the value you obtain tells you about the two vectors.       In (b), write where is a scalar. In that form properties 2 and 3 of apply directly, and property 4 will simplify .    (a) By , so the projection is simply a number times . A scalar multiple of points along when and opposite to when ; either way it is parallel to . Nothing further needs to be checked.  (b) With as above,   The first line distributes the dot product over the difference, which is properties 1 and 3 of ; the second pulls the scalar out, which is property 2; the third replaces by , which is property 4. The last line just substitutes the value of .  So the dot product is zero, and by that is exactly what it means for to be perpendicular to .   "
},
{
  "id": "sec-work",
  "level": "1",
  "url": "sec-work.html",
  "type": "Subsection",
  "number": "3.3.3",
  "title": "Application in Physics: Work",
  "body": " Application in Physics: Work  Consider the scenario in which a constant force causes an object to move from point to point , as shown in . The vector is often denoted and is referred to as the displacement vector . The work done by the force is then   Work    where is the magnitude of the force in the direction of motion, as computed in .     A constant force acting on an object causing a displacement from to .     A force displaces an object from to along the displacement vector . The reference segment shows the magnitude of the force in the direction of motion, .     P=(0,0)  Q=(4,0)  Fv=(2,1.5)  R=(6,0)   P  Q   \\mathbf D    \\mathbf F     \\theta    \\|\\mathbf F\\|\\cos\\theta                    Computing work done by a force   A force is given by the vector and moves a particle from the point to the point . Find the work done.    Consider using , evaluating with the component formula . For more help, watch the video below.   Set up the work computation: build the displacement vector first, then take the dot product. What do you get?      The displacement vector is , so by , evaluated with , the work done is       Suppose a mass of is resting on an inclined plane. Gravity exerts a force equivalent to on the object, where is the gravitational acceleration. Suppose the incline is tilted at a angle. Compute the components of the force that are parallel and perpendicular to the inclined plane.     Decomposing gravity on a incline: the parallel component pulls the mass down the slope, and the perpendicular component presses it into the surface.    First, we determine the total gravitational force vector acting on the mass. Using : Acting entirely in the negative vertical direction, this gives:     Forces acting on a mass on a incline: the weight resolves into a component down the slope and a component into the surface, with .          30^{\\circ}      \\overrightarrow{F}   \\overrightarrow{F}_{\\parallel}   \\overrightarrow{F}_{\\perp}                Next, we define a unit vector pointing down the surface of the inclined plane. Since the plane is tilted at (or radians), a unit vector pointing down the slope is directed at an angle of relative to the horizontal: where .  The component of the force parallel to the incline, , is the projection of onto , given by : Computing the dot product with : Thus, the parallel force vector is:   Since by , the perpendicular force component is found by subtraction:     "
},
{
  "id": "sec-work-2",
  "level": "2",
  "url": "sec-work.html#sec-work-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "displacement vector "
},
{
  "id": "def-work",
  "level": "2",
  "url": "sec-work.html#def-work",
  "type": "Definition",
  "number": "3.3.17",
  "title": "Work.",
  "body": " Work    where is the magnitude of the force in the direction of motion, as computed in .   "
},
{
  "id": "fig-work-force",
  "level": "2",
  "url": "sec-work.html#fig-work-force",
  "type": "Figure",
  "number": "3.3.18",
  "title": "",
  "body": " A constant force acting on an object causing a displacement from to .   "
},
{
  "id": "fig-work",
  "level": "2",
  "url": "sec-work.html#fig-work",
  "type": "Figure",
  "number": "3.3.19",
  "title": "",
  "body": " A force displaces an object from to along the displacement vector . The reference segment shows the magnitude of the force in the direction of motion, .     P=(0,0)  Q=(4,0)  Fv=(2,1.5)  R=(6,0)   P  Q   \\mathbf D    \\mathbf F     \\theta    \\|\\mathbf F\\|\\cos\\theta                  "
},
{
  "id": "example-work",
  "level": "2",
  "url": "sec-work.html#example-work",
  "type": "Example",
  "number": "3.3.20",
  "title": "Computing work done by a force.",
  "body": " Computing work done by a force   A force is given by the vector and moves a particle from the point to the point . Find the work done.    Consider using , evaluating with the component formula . For more help, watch the video below.   Set up the work computation: build the displacement vector first, then take the dot product. What do you get?      The displacement vector is , so by , evaluated with , the work done is    "
},
{
  "id": "ex-inclined-plane",
  "level": "2",
  "url": "sec-work.html#ex-inclined-plane",
  "type": "Example",
  "number": "3.3.22",
  "title": "",
  "body": "  Suppose a mass of is resting on an inclined plane. Gravity exerts a force equivalent to on the object, where is the gravitational acceleration. Suppose the incline is tilted at a angle. Compute the components of the force that are parallel and perpendicular to the inclined plane.     Decomposing gravity on a incline: the parallel component pulls the mass down the slope, and the perpendicular component presses it into the surface.    First, we determine the total gravitational force vector acting on the mass. Using : Acting entirely in the negative vertical direction, this gives:     Forces acting on a mass on a incline: the weight resolves into a component down the slope and a component into the surface, with .          30^{\\circ}      \\overrightarrow{F}   \\overrightarrow{F}_{\\parallel}   \\overrightarrow{F}_{\\perp}                Next, we define a unit vector pointing down the surface of the inclined plane. Since the plane is tilted at (or radians), a unit vector pointing down the slope is directed at an angle of relative to the horizontal: where .  The component of the force parallel to the incline, , is the projection of onto , given by : Computing the dot product with : Thus, the parallel force vector is:   Since by , the perpendicular force component is found by subtraction:    "
},
{
  "id": "sec-data-science",
  "level": "1",
  "url": "sec-data-science.html",
  "type": "Subsection",
  "number": "3.3.4",
  "title": "*Application in Data Science: Measuring Similarity in Tastes",
  "body": " *Application in Data Science: Measuring Similarity in Tastes   Starred section. This one is for the interested reader. It will not be examined.  Every time a streaming service tells you because you watched Sinners … , some piece of software has decided that your taste resembles the taste of other people in its database. Deciding whose taste resembles whose can be framed as a geometry problem, and one tool that can help us decide is the dot product.  The first step is to turn taste into a vector. Fix a list of movies and ask each person to rate every one of them on a scale from to , where means loved it , means I want those two hours back , and means indifference. Reading the ratings off in the same order for everybody turns each person into a vector, and the question do these two people have similar taste? becomes a question about the angle between two vectors, which by is exactly what the dot product measures.   Angular Distance and Cosine Similarity   Let and be two nonzero vectors. Their angular distance is the angle between them, obtained from , The quantity appearing inside is called the cosine similarity of and . The smaller the angular distance, the more similar the two vectors.    Angular distance asks how nearly do these two vectors point the same way? Notice that it is completely blind to the lengths of and : multiplying either vector by a positive number leaves untouched. We will come back to what that means for moviegoers.   Two Movies at a Time  Two movies give vectors in , which we can draw. Take two of the ten films nominated for Best Picture at the 2026 Academy Awards, Sinners and Hamnet , and record each person's rating of Sinners as the first component and of Hamnet as the second. Mehdi, Norm, and Popcorn rate them as follows: Mehdi and Norm both enjoyed the two films; Popcorn sat through both of them and regretted it. shows the three taste vectors.   The taste vectors (Mehdi), (Norm), and (Popcorn). The angle is the angular distance between and .     m=(4,5)  n=(5,3)  d=(-4,-2)        \\theta   🤓  😎  🤪  Mehdi  Norm  Popcorn                 Who should watch a movie together?   Using the taste vectors above, rank the three pairs by angular distance.    The three dot products are and the lengths are , , and . Then, by , Taking of each of these gives the three angular distances.   Angular distance between the three taste vectors.    Pair     Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn    Mehdi and Norm are the movie buddies. The sign of the dot product already told us most of the story: means an acute angle and broadly shared taste, while means an obtuse angle, and here an angle of nearly — Norm and Popcorn are as close to being opposites as two moviegoers can be.      Angular Distance Ignores Enthusiasm  Suppose Ray, Vera, and Gus rate the same two films as in . Since , the vectors and point in exactly the same direction, so : as far as angular distance is concerned, Ray and Gus have identical taste. Vera sits about away from that shared direction, since    Ray, Vera, and Gus. Ray's vector lies along Gus's vector , so their angular distance is , even though Gus handed out far more generous ratings.     r=(2,2)  v=(5,4)  g=(5,5)       😐  🤩  🥳  Ray  Vera  Gus               This is the scale invariance noted after , seen from the moviegoers' side. Ray is a cautious rater and Gus is an enthusiastic one, but they ranked the two films the same way and in the same proportion, and angular distance sees only that shared direction. If you regard a lukewarm reviewer and a euphoric one who agree about every film as having the same taste, this is exactly the behavior you want.    More Movies, More Dimensions  Nothing above depended on there being exactly two movies. With movies, a person's taste vector is in , the dot product of becomes a sum of products, , and the length of a vector becomes . The angular distance of carries over verbatim:   We can no longer draw the picture, but every formula still applies, and the language of still means something: two taste vectors with are orthogonal, an angular distance of , which here says that knowing one person's ratings tells you nothing about the other's. This is what makes the dot product useful in practice. A streaming service with titles works in , and finding the users nearest to you is still nothing more than the arithmetic in .   All ten nominees   List the ten 2026 Best Picture nominees alphabetically— Bugonia , F1 , Frankenstein , Hamnet , Marty Supreme , One Battle After Another , The Secret Agent , Sentimental Value , Sinners , Train Dreams —and suppose Mehdi, Norm, and Popcorn rate all ten: (The fourth and ninth entries are the Hamnet and Sinners ratings from before.) Which pair has the most similar taste?    The dot products are , , and , and the lengths are , , and . Applying to each pair gives the following.   Angular distance across all ten nominees.    Pair     Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn    Mehdi and Norm are again the closest pair, though the extra eight films have pulled them apart: their angular distance grew from to once we stopped judging them on Sinners and Hamnet alone. Norm and Popcorn are nearly orthogonal, with an angle of ; their tastes are essentially unrelated rather than opposed, which is precisely the distinction the two-movie picture was too small to make.    Ten components are a lot to handle by hand, and a real recommender system deals with thousands. The cell below carries out the computation of . Press Evaluate to run it, then edit the ratings and run it again to see whose taste your own vector is closest to.    "
},
{
  "id": "def-angular-distance",
  "level": "2",
  "url": "sec-data-science.html#def-angular-distance",
  "type": "Definition",
  "number": "3.3.25",
  "title": "Angular Distance and Cosine Similarity.",
  "body": " Angular Distance and Cosine Similarity   Let and be two nonzero vectors. Their angular distance is the angle between them, obtained from , The quantity appearing inside is called the cosine similarity of and . The smaller the angular distance, the more similar the two vectors.   "
},
{
  "id": "fig-taste-vectors-2d",
  "level": "2",
  "url": "sec-data-science.html#fig-taste-vectors-2d",
  "type": "Figure",
  "number": "3.3.26",
  "title": "",
  "body": " The taste vectors (Mehdi), (Norm), and (Popcorn). The angle is the angular distance between and .     m=(4,5)  n=(5,3)  d=(-4,-2)        \\theta   🤓  😎  🤪  Mehdi  Norm  Popcorn               "
},
{
  "id": "example-taste-2d",
  "level": "2",
  "url": "sec-data-science.html#example-taste-2d",
  "type": "Example",
  "number": "3.3.27",
  "title": "Who should watch a movie together?",
  "body": " Who should watch a movie together?   Using the taste vectors above, rank the three pairs by angular distance.    The three dot products are and the lengths are , , and . Then, by , Taking of each of these gives the three angular distances.   Angular distance between the three taste vectors.    Pair     Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn    Mehdi and Norm are the movie buddies. The sign of the dot product already told us most of the story: means an acute angle and broadly shared taste, while means an obtuse angle, and here an angle of nearly — Norm and Popcorn are as close to being opposites as two moviegoers can be.   "
},
{
  "id": "fig-taste-disagree",
  "level": "2",
  "url": "sec-data-science.html#fig-taste-disagree",
  "type": "Figure",
  "number": "3.3.29",
  "title": "",
  "body": " Ray, Vera, and Gus. Ray's vector lies along Gus's vector , so their angular distance is , even though Gus handed out far more generous ratings.     r=(2,2)  v=(5,4)  g=(5,5)       😐  🤩  🥳  Ray  Vera  Gus              "
},
{
  "id": "example-taste-10d",
  "level": "2",
  "url": "sec-data-science.html#example-taste-10d",
  "type": "Example",
  "number": "3.3.30",
  "title": "All ten nominees.",
  "body": " All ten nominees   List the ten 2026 Best Picture nominees alphabetically— Bugonia , F1 , Frankenstein , Hamnet , Marty Supreme , One Battle After Another , The Secret Agent , Sentimental Value , Sinners , Train Dreams —and suppose Mehdi, Norm, and Popcorn rate all ten: (The fourth and ninth entries are the Hamnet and Sinners ratings from before.) Which pair has the most similar taste?    The dot products are , , and , and the lengths are , , and . Applying to each pair gives the following.   Angular distance across all ten nominees.    Pair     Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn    Mehdi and Norm are again the closest pair, though the extra eight films have pulled them apart: their angular distance grew from to once we stopped judging them on Sinners and Hamnet alone. Norm and Popcorn are nearly orthogonal, with an angle of ; their tastes are essentially unrelated rather than opposed, which is precisely the distinction the two-movie picture was too small to make.   "
},
{
  "id": "sec-cross-definition",
  "level": "1",
  "url": "sec-cross-definition.html",
  "type": "Subsection",
  "number": "3.4.1",
  "title": "Definition and Properties of the Cross Product",
  "body": " Definition and Properties of the Cross Product   The Cross Product (First Definition)   Given two vectors and in , the cross product  is the vector defined by where , with , is the angle between and , and is the unit vector orthogonal to both and whose direction is given by the right-hand rule.    The magnitude of is equal to the area of the parallelogram built on the two vectors and , as shown in .   The parallelogram built on the vectors and , with base and height .     u=(2,3)  v=(5,0)         \\mathbf u    \\mathbf v    \\|\\mathbf u\\|\\sin(\\theta)    \\theta                 Area of the Parallelogram        Note that is the length of the cross product . Since can be negative, we need to include its absolute value.  The vector is the unit vector that determines the direction of using the right-hand rule. Note that is orthogonal (perpendicular) to both vectors, as shown in .   The cross product points in the direction of the unit vector , given by the right-hand rule, and is orthogonal to both and ; its length is .     Two equivalent right-hand rules for .    Index–Middle–Thumb method.   Index finger along u, middle finger along v, thumb along u cross v.     Rotating-fingers method.   Fingers curl from u toward v, thumb points along u cross v.       Parallel Vectors   From , it follows that the cross product of two parallel vectors is zero.        Properties of the Cross Product   If , , and are any vectors and , are scalars, then              Although the cross product was defined geometrically above, all five properties are most easily checked using the equivalent component formula established in the next section: if and , then . Write , , and .   (1) Each component of has the form , which is times the corresponding component of . Hence .   (2) The first component of is which is the sum of the first components of and . The same holds for the other two components, so .   (3) By the same computation with the roles of the two factors exchanged, the first component of is , the sum of the first components of and ; likewise for the other two components, so .   (4) The first component of is , the negative of the first component of ; likewise for the other two components, so .   (5) Since , every component of is a difference of products each containing a factor of , so .     Show that .    Using the distributive properties of the cross product from , Since a vector is parallel to itself, and by . Also by , so      Computing a cross product using the first definition   Use to compute    , and also ;    , where and is a vector of length lying in the -plane, making an angle of with measured counterclockwise.        Part 1. The vectors and are unit vectors, so , and they are perpendicular, so and . Both lie in the -plane, so the unit vector orthogonal to both is either or ; curling the fingers of the right hand from toward points the thumb along ( ), so and For the two lengths and the angle are unchanged, but the right-hand rule now runs from toward , which points the thumb along . Hence , in agreement with property 4 of .   Part 2. Here , , and , so the length of the cross product is Both vectors lie in the -plane, and turning from to is counterclockwise, so the right-hand rule again gives and   As a check on the magnitude, says is the area of the parallelogram built on and : its base is and its height is , giving an area of ( ).   The two cross products of , computed from the first definition: the length comes from , the direction from the right-hand rule.    Curling from toward gives ; curling the other way gives .    Two copies of the coordinate axes with the unit square in the xy-plane shaded. In the first, a curved arrow turns from i toward j and the cross product k points up the z-axis. In the second, the arrow turns from j toward i and the cross product minus k points down.     The parallelogram on and has base and height , so .    The vector u of length 4 along the x-axis and the vector v of length 3 at 30 degrees from it in the xy-plane, with the parallelogram they span shaded, its height 1.5 marked by a dashed segment, and the cross product u cross v of length 6 pointing up the z-axis.        "
},
{
  "id": "def-cross-product",
  "level": "2",
  "url": "sec-cross-definition.html#def-cross-product",
  "type": "Definition",
  "number": "3.4.1",
  "title": "The Cross Product (First Definition).",
  "body": " The Cross Product (First Definition)   Given two vectors and in , the cross product  is the vector defined by where , with , is the angle between and , and is the unit vector orthogonal to both and whose direction is given by the right-hand rule.   "
},
{
  "id": "fig-parallelogram-area",
  "level": "2",
  "url": "sec-cross-definition.html#fig-parallelogram-area",
  "type": "Figure",
  "number": "3.4.2",
  "title": "",
  "body": " The parallelogram built on the vectors and , with base and height .     u=(2,3)  v=(5,0)         \\mathbf u    \\mathbf v    \\|\\mathbf u\\|\\sin(\\theta)    \\theta               "
},
{
  "id": "fact-parallelogram-area",
  "level": "2",
  "url": "sec-cross-definition.html#fact-parallelogram-area",
  "type": "Fact",
  "number": "3.4.3",
  "title": "Area of the Parallelogram.",
  "body": " Area of the Parallelogram       "
},
{
  "id": "fig-cross-product-video",
  "level": "2",
  "url": "sec-cross-definition.html#fig-cross-product-video",
  "type": "Figure",
  "number": "3.4.4",
  "title": "",
  "body": " The cross product points in the direction of the unit vector , given by the right-hand rule, and is orthogonal to both and ; its length is .   "
},
{
  "id": "fig-right-hand-rule-illustration",
  "level": "2",
  "url": "sec-cross-definition.html#fig-right-hand-rule-illustration",
  "type": "Figure",
  "number": "3.4.5",
  "title": "",
  "body": " Two equivalent right-hand rules for .    Index–Middle–Thumb method.   Index finger along u, middle finger along v, thumb along u cross v.     Rotating-fingers method.   Fingers curl from u toward v, thumb points along u cross v.     "
},
{
  "id": "fact-parallel-vectors",
  "level": "2",
  "url": "sec-cross-definition.html#fact-parallel-vectors",
  "type": "Fact",
  "number": "3.4.6",
  "title": "Parallel Vectors.",
  "body": " Parallel Vectors   From , it follows that the cross product of two parallel vectors is zero.      "
},
{
  "id": "thm-cross-properties",
  "level": "2",
  "url": "sec-cross-definition.html#thm-cross-properties",
  "type": "Theorem",
  "number": "3.4.7",
  "title": "Properties of the Cross Product.",
  "body": " Properties of the Cross Product   If , , and are any vectors and , are scalars, then            "
},
{
  "id": "sec-cross-definition-12",
  "level": "2",
  "url": "sec-cross-definition.html#sec-cross-definition-12",
  "type": "Proof",
  "number": "3.4.1.1",
  "title": "",
  "body": " Although the cross product was defined geometrically above, all five properties are most easily checked using the equivalent component formula established in the next section: if and , then . Write , , and .   (1) Each component of has the form , which is times the corresponding component of . Hence .   (2) The first component of is which is the sum of the first components of and . The same holds for the other two components, so .   (3) By the same computation with the roles of the two factors exchanged, the first component of is , the sum of the first components of and ; likewise for the other two components, so .   (4) The first component of is , the negative of the first component of ; likewise for the other two components, so .   (5) Since , every component of is a difference of products each containing a factor of , so .  "
},
{
  "id": "exercise-cross-identity",
  "level": "2",
  "url": "sec-cross-definition.html#exercise-cross-identity",
  "type": "Checkpoint",
  "number": "3.4.8",
  "title": "",
  "body": "  Show that .    Using the distributive properties of the cross product from , Since a vector is parallel to itself, and by . Also by , so    "
},
{
  "id": "example-cross-geometric",
  "level": "2",
  "url": "sec-cross-definition.html#example-cross-geometric",
  "type": "Example",
  "number": "3.4.9",
  "title": "Computing a cross product using the first definition.",
  "body": " Computing a cross product using the first definition   Use to compute    , and also ;    , where and is a vector of length lying in the -plane, making an angle of with measured counterclockwise.        Part 1. The vectors and are unit vectors, so , and they are perpendicular, so and . Both lie in the -plane, so the unit vector orthogonal to both is either or ; curling the fingers of the right hand from toward points the thumb along ( ), so and For the two lengths and the angle are unchanged, but the right-hand rule now runs from toward , which points the thumb along . Hence , in agreement with property 4 of .   Part 2. Here , , and , so the length of the cross product is Both vectors lie in the -plane, and turning from to is counterclockwise, so the right-hand rule again gives and   As a check on the magnitude, says is the area of the parallelogram built on and : its base is and its height is , giving an area of ( ).   The two cross products of , computed from the first definition: the length comes from , the direction from the right-hand rule.    Curling from toward gives ; curling the other way gives .    Two copies of the coordinate axes with the unit square in the xy-plane shaded. In the first, a curved arrow turns from i toward j and the cross product k points up the z-axis. In the second, the arrow turns from j toward i and the cross product minus k points down.     The parallelogram on and has base and height , so .    The vector u of length 4 along the x-axis and the vector v of length 3 at 30 degrees from it in the xy-plane, with the parallelogram they span shaded, its height 1.5 marked by a dashed segment, and the cross product u cross v of length 6 pointing up the z-axis.       "
},
{
  "id": "sec-cross-components",
  "level": "1",
  "url": "sec-cross-components.html",
  "type": "Subsection",
  "number": "3.4.2",
  "title": "Second Definition of the Cross Product",
  "body": " Second Definition of the Cross Product  Writing the vectors in components gives another definition for the cross product.   The Cross Product (Second Definition)   If and , then     One way to remember the second definition of the cross product is to write it as a determinant: where    Computing a cross product   Calculate the cross product if and .    By and ,      Computing a vector perpendicular to two other vectors   Consider the points , , and . Find a unit vector which is orthogonal to both and .    We first compute the two vectors:   The cross product is orthogonal to both vectors and :   The unit vector in question is then computed as follows:    The unit vector is orthogonal to both and , and hence to the plane through the points , , and .       Computing the area of a triangle   Find the area of the triangle with the vertices , , and . Note that these are the same points that we had in the previous example.    To find the area of the triangle, we first compute the area of the parallelogram built on and , shown in , and then divide by . By ,    The triangle built on the vectors and is half of the corresponding parallelogram.     b=(4,0)  c=(1.5,3)         \\overrightarrow{AC}    \\overrightarrow{AB}                  The Big Picture  The map below gathers the ideas of this section so far on one page: the two definitions of the cross product and what each one tells us. An arrow between two topics means the second builds on the first, and the gold arrows mark a derivation, where a formula follows from the topic behind it. Every topic on the map is a link to the part of the section where it is covered. For comfortable reading, open the map full size in a new tab .    "
},
{
  "id": "def-cross-components",
  "level": "2",
  "url": "sec-cross-components.html#def-cross-components",
  "type": "Definition",
  "number": "3.4.11",
  "title": "The Cross Product (Second Definition).",
  "body": " The Cross Product (Second Definition)   If and , then    "
},
{
  "id": "example-cross-compute",
  "level": "2",
  "url": "sec-cross-components.html#example-cross-compute",
  "type": "Example",
  "number": "3.4.12",
  "title": "Computing a cross product.",
  "body": " Computing a cross product   Calculate the cross product if and .    By and ,    "
},
{
  "id": "example-perpendicular-vector",
  "level": "2",
  "url": "sec-cross-components.html#example-perpendicular-vector",
  "type": "Example",
  "number": "3.4.13",
  "title": "Computing a vector perpendicular to two other vectors.",
  "body": " Computing a vector perpendicular to two other vectors   Consider the points , , and . Find a unit vector which is orthogonal to both and .    We first compute the two vectors:   The cross product is orthogonal to both vectors and :   The unit vector in question is then computed as follows:    The unit vector is orthogonal to both and , and hence to the plane through the points , , and .     "
},
{
  "id": "example-triangle-area",
  "level": "2",
  "url": "sec-cross-components.html#example-triangle-area",
  "type": "Example",
  "number": "3.4.15",
  "title": "Computing the area of a triangle.",
  "body": " Computing the area of a triangle   Find the area of the triangle with the vertices , , and . Note that these are the same points that we had in the previous example.    To find the area of the triangle, we first compute the area of the parallelogram built on and , shown in , and then divide by . By ,    The triangle built on the vectors and is half of the corresponding parallelogram.     b=(4,0)  c=(1.5,3)         \\overrightarrow{AC}    \\overrightarrow{AB}                "
},
{
  "id": "sec-true-false",
  "level": "1",
  "url": "sec-true-false.html",
  "type": "Subsection",
  "number": "3.4.3",
  "title": "True or False?",
  "body": " True or False?   True or False   Let and be two vectors in . Then, is perpendicular to .    Note that is perpendicular to both and , which gives: and therefore is perpendicular to .     True or False   Let and be two standard unit vectors in . Then, .    Note that:   Now, since and are standard unit vectors, we have , which means:     "
},
{
  "id": "exercise-true-false-1",
  "level": "2",
  "url": "sec-true-false.html#exercise-true-false-1",
  "type": "Checkpoint",
  "number": "3.4.17",
  "title": "True or False.",
  "body": " True or False   Let and be two vectors in . Then, is perpendicular to .    Note that is perpendicular to both and , which gives: and therefore is perpendicular to .   "
},
{
  "id": "exercise-true-false-2",
  "level": "2",
  "url": "sec-true-false.html#exercise-true-false-2",
  "type": "Checkpoint",
  "number": "3.4.18",
  "title": "True or False.",
  "body": " True or False   Let and be two standard unit vectors in . Then, .    Note that:   Now, since and are standard unit vectors, we have , which means:    "
},
{
  "id": "sec-torque",
  "level": "1",
  "url": "sec-torque.html",
  "type": "Subsection",
  "number": "3.4.4",
  "title": "*Application: Torque",
  "body": " *Application: Torque   Starred section. This one is for the interested reader. It will not be examined.  One of the well known physical applications of the cross product is torque , the rotational analog of force. A force makes an object accelerate; a torque makes it rotate . How effective a force is at producing rotation depends not only on its magnitude, but also on where it is applied and in what direction . Think of pushing a door: pushing hard near the hinge barely moves it, while a light push at the doorknob swings it open easily. Pushing at the doorknob but toward the hinge does nothing at all. The cross product captures all three scenarios and more.   Torque   Suppose a force is applied at a point whose position vector relative to the axis of rotation is . The torque produced by is the vector      Interactive view of . The force is applied at the head of , and the torque points along the axis of rotation.    Everything we know about the cross product now translates into physics. By , the magnitude of the torque is where is the angle between and , and the direction of is given by the right-hand rule: points along the axis of rotation, and curling the fingers of the right hand from toward gives the sense of the rotation. Torque has units of meter-newtons ( ) in SI.  The quantity in can be grouped in two useful ways:    The two groupings of . In both pictures the axis of rotation passes through , perpendicular to the page, the force is applied at , and is the angle between and ; the two products are equal because each is .    Force times lever arm: .           \\theta      O  P   \\overrightarrow{r}    \\overrightarrow{F}    r_\\perp    r_\\perp = \\|\\overrightarrow{r}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = r_\\perp\\|\\overrightarrow{F}\\|                   Distance times perpendicular force: .            \\theta     O  P   \\overrightarrow{r}    \\overrightarrow{F}    F_\\perp    F_\\parallel    F_\\parallel \\text{ produces no rotation}    F_\\perp = \\|\\overrightarrow{F}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = \\|\\overrightarrow{r}\\|F_\\perp                    The first grouping, shown in , says the torque is the force times the lever arm  , the perpendicular distance from the axis to the line along which the force acts. The second, shown in , says it is the distance times , the component of the force perpendicular to ; the parallel component points straight at the axis and produces no rotation.   Zero Torque   By , if is parallel to then : a force directed straight at (or away from) the axis produces no rotation. This is why you cannot open a door by pushing toward its hinge.     Biceps torque   The biceps muscle exerts a vertical force of N on the lower arm, attached at a point cm from the elbow joint (the axis of rotation). Calculate the torque about the elbow when    the forearm is horizontal, and  the forearm makes a angle below the horizontal.      The biceps exerts a 700 N force on the forearm: (a) forearm horizontal, with the muscle attached 5.0 cm from the elbow axis; (b) forearm at 30° below horizontal, with lever arm .    Side-by-side diagrams of an arm. In (a), the forearm is horizontal and a 700 N biceps force acts 5.0 cm from the elbow axis. In (b), the forearm is angled 30 degrees below horizontal, making a 60 degree angle with the vertical, with lever arm R.       Place the elbow at the origin and let the force act in the plane , with pointing straight up.   Part 1. The forearm is horizontal, so and the angle between and is . Then so . Equivalently, . The torque points in the direction (out of the page), which by the right-hand rule corresponds to a counterclockwise rotation of the forearm about the elbow.   Part 2. Now the forearm points below the horizontal, so while is unchanged. The cross product gives   So , again counterclockwise. To check with : the vector sits at and at , so the angle between them is , and   Note that , so this agrees with the lever-arm point of view: the lever arm has shortened to m. The arm exerts less torque at this angle than when the forearm is horizontal — weight machines at gyms are often designed to account for exactly this variation.    "
},
{
  "id": "sec-torque-3",
  "level": "2",
  "url": "sec-torque.html#sec-torque-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "torque "
},
{
  "id": "def-torque",
  "level": "2",
  "url": "sec-torque.html#def-torque",
  "type": "Definition",
  "number": "3.4.19",
  "title": "Torque.",
  "body": " Torque   Suppose a force is applied at a point whose position vector relative to the axis of rotation is . The torque produced by is the vector    "
},
{
  "id": "fig-int-torque",
  "level": "2",
  "url": "sec-torque.html#fig-int-torque",
  "type": "Figure",
  "number": "3.4.20",
  "title": "",
  "body": " Interactive view of . The force is applied at the head of , and the torque points along the axis of rotation.   "
},
{
  "id": "fig-torque-two-groupings",
  "level": "2",
  "url": "sec-torque.html#fig-torque-two-groupings",
  "type": "Figure",
  "number": "3.4.21",
  "title": "",
  "body": " The two groupings of . In both pictures the axis of rotation passes through , perpendicular to the page, the force is applied at , and is the angle between and ; the two products are equal because each is .    Force times lever arm: .           \\theta      O  P   \\overrightarrow{r}    \\overrightarrow{F}    r_\\perp    r_\\perp = \\|\\overrightarrow{r}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = r_\\perp\\|\\overrightarrow{F}\\|                   Distance times perpendicular force: .            \\theta     O  P   \\overrightarrow{r}    \\overrightarrow{F}    F_\\perp    F_\\parallel    F_\\parallel \\text{ produces no rotation}    F_\\perp = \\|\\overrightarrow{F}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = \\|\\overrightarrow{r}\\|F_\\perp                   "
},
{
  "id": "sec-torque-9",
  "level": "2",
  "url": "sec-torque.html#sec-torque-9",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "lever arm "
},
{
  "id": "fact-zero-torque",
  "level": "2",
  "url": "sec-torque.html#fact-zero-torque",
  "type": "Fact",
  "number": "3.4.22",
  "title": "Zero Torque.",
  "body": " Zero Torque   By , if is parallel to then : a force directed straight at (or away from) the axis produces no rotation. This is why you cannot open a door by pushing toward its hinge.   "
},
{
  "id": "example-biceps-torque",
  "level": "2",
  "url": "sec-torque.html#example-biceps-torque",
  "type": "Example",
  "number": "3.4.23",
  "title": "Biceps torque.",
  "body": " Biceps torque   The biceps muscle exerts a vertical force of N on the lower arm, attached at a point cm from the elbow joint (the axis of rotation). Calculate the torque about the elbow when    the forearm is horizontal, and  the forearm makes a angle below the horizontal.      The biceps exerts a 700 N force on the forearm: (a) forearm horizontal, with the muscle attached 5.0 cm from the elbow axis; (b) forearm at 30° below horizontal, with lever arm .    Side-by-side diagrams of an arm. In (a), the forearm is horizontal and a 700 N biceps force acts 5.0 cm from the elbow axis. In (b), the forearm is angled 30 degrees below horizontal, making a 60 degree angle with the vertical, with lever arm R.       Place the elbow at the origin and let the force act in the plane , with pointing straight up.   Part 1. The forearm is horizontal, so and the angle between and is . Then so . Equivalently, . The torque points in the direction (out of the page), which by the right-hand rule corresponds to a counterclockwise rotation of the forearm about the elbow.   Part 2. Now the forearm points below the horizontal, so while is unchanged. The cross product gives   So , again counterclockwise. To check with : the vector sits at and at , so the angle between them is , and   Note that , so this agrees with the lever-arm point of view: the lever arm has shortened to m. The arm exerts less torque at this angle than when the forearm is horizontal — weight machines at gyms are often designed to account for exactly this variation.   "
},
{
  "id": "sec-circular-motion",
  "level": "1",
  "url": "sec-circular-motion.html",
  "type": "Subsection",
  "number": "3.4.5",
  "title": "*Application: Circular Motion: Velocity and Angular Velocity",
  "body": " *Application: Circular Motion: Velocity and Angular Velocity    Starred section. This one is for the interested reader. It will not be examined.  A second physical application of the cross product describes the motion of an object travelling in a circle: a rider on a circular track, a ball whirled on a string, a point on a spinning wheel, or the moon on its (nearly circular) orbit. In each case the object turns about a fixed centre, and the natural way to keep track of where it is at time is not by its coordinates and but by the single angle it has swung through. Our goal is to study how the velocity and the rate of change of that angle are related.  Throughout this section we write unit vectors with hats, so that , and are the usual fixed unit vectors , and along the coordinate axes.    A Frame that Turns with the Particle  Let an object move on a circle of radius centred at the origin of the -plane, and let be the angle its position makes with the positive -axis at time , as in . At the point where the particle sits we attach two unit vectors:    , pointing radially outward, away from the centre, and     , perpendicular to and tangent to the circle, pointing in the direction of increasing .   Reading their components off the figure, The position of the particle is then simply   The pair , is fixed once and for all, while the pair , rides along with the particle and turns as it goes; this is exactly what makes the second pair convenient. Note that together with the moving pair forms a right-handed frame, since    The moving frame at the point : points radially outward and is tangent to the circle. The fixed vectors and are drawn at for comparison; unlike and , they do not turn as the particle moves.    A circle of radius r centred at the origin. A particle sits at a point P on the circle, its position vector making an angle theta of t with the positive x-axis. At P the unit vector r hat points radially outward along the position vector, and the unit vector theta hat is perpendicular to it, tangent to the circle in the counterclockwise direction. The fixed unit vectors i and j are also drawn at P for comparison.              \\theta(t)    P  r   \\hat r(t)    \\hat\\theta(t)   \\hat{\\imath}  \\hat{\\jmath}  +x  +y                  The Velocity in Circular Motion  Because the particle moves, the angle depends on , and so do the two moving unit vectors. Differentiating and with the chain rule gives Each unit vector has constant length, so it can only turn; and turning a unit vector moves its tip perpendicular to itself, which is exactly what and say.  Now differentiate the position . The radius is constant on a circle, so only the unit vector needs differentiating: The velocity has no -component at all: it points purely along , tangent to the circle. Its -component is called the tangential component of the velocity . It is positive when the particle turns counterclockwise and negative when it turns clockwise.   Angular Speed   The angular speed of the particle is the magnitude of the rate of change of its angle, measured in radians per second. By , the speed of the particle and its angular speed are related by     It is worth seeing where comes from geometrically, without any differentiation of unit vectors. In a short time interval the particle moves from to , turning through a small angle , as in . The two position vectors have the same length , so they form an isosceles triangle whose third side is the displacement . Splitting that triangle down the middle gives   For a small angle the power series is dominated by its first term, so and the chord is very nearly the arc it cuts off: . Dividing by and letting , which is again. The direction comes out of the same picture: as the chord lines up with the tangent line to the circle, so is perpendicular to , in agreement with .   The displacement is the chord subtending the angle . For small the chord is nearly the arc, , and its direction approaches that of the tangent line, along which points.    Two position vectors of equal length r are drawn from the centre of a dashed circle, separated by a small angle delta theta. The chord delta r joins the tip of the first to the tip of the second. A dashed tangent line touches the circle at the first point, and the velocity arrow at that point lies along it.            \\Delta\\theta      \\overrightarrow{r}(t)    \\overrightarrow{r}(t+\\Delta t)    \\Delta\\overrightarrow{r}    \\overrightarrow{v}(t)    \\text{tangent line}     \\|\\Delta\\overrightarrow{r}\\| = 2r\\sin\\tfrac{\\Delta\\theta}{2} \\approx r\\,\\Delta\\theta    \\Rightarrow\\;\\; v = \\lim\\limits_{\\Delta t\\to 0}\\dfrac{\\|\\Delta\\overrightarrow{r}\\|}{\\Delta t} = r\\,\\omega                    Angular Velocity as a Vector  So far the rate of turning has been a number, . But a rotation has a direction as well as a rate: the plane of the circle can be tilted any which way, and the particle can go around it either way. Both pieces of information can be carried by a single vector, provided we point it along the axis of rotation rather than along the motion.  We always choose a right-handed coordinate system, with increasing in the counterclockwise direction when viewed from the positive -axis.   Angular Velocity Vector   For an object moving in a circle in the -plane about the origin, the angular velocity vector is directed along the axis of rotation. Its SI units are , and the angular speed of is its magnitude, .    The sign of records which way the object goes around, and the right-hand rule turns that sign into a direction in space: curl the fingers of your right hand in the direction of the motion and your thumb points along . If the particle circulates counterclockwise as seen from above, then and points in the -direction; if it circulates clockwise, then and points in the -direction. The two cases are shown in .   The angular velocity vector points along the axis of rotation, in the direction given by the right-hand rule: up the -axis for counterclockwise motion (left), down it for clockwise motion (right). Note that is not tangent to the orbit — the velocity is.    Two panels showing a particle on a circular orbit in the horizontal plane, drawn in an oblique view with the z-axis vertical. In the left panel the particle circulates counterclockwise as seen from above and the angular velocity vector points up along the positive z-direction. In the right panel the particle circulates clockwise and the angular velocity vector points down along the negative z-direction. In both panels the velocity is tangent to the orbit.     orbA(t) = (2.2*cos(t), 0.75*sin(t))  orbB(t) = (7.4 + 2.2*cos(t), 0.75*sin(t))             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} > 0    \\text{counterclockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } +\\hat{k}             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} < 0    \\text{clockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } -\\hat{k}                      Velocity as a Cross Product  We now have two vectors attached to the motion: the angular velocity , along the axis, and the position , in the plane of the circle. The velocity is perpendicular to both, which is precisely the job of the cross product.   Velocity and Angular Velocity   For an object in circular motion about the origin,     To verify this, first compute using : Therefore, using and , by . See .  The geometry of the cross product delivers all three features of the velocity at once, with no computation:    Magnitude. Since is perpendicular to the plane of the circle, it is perpendicular to , so , recovering .     Direction. The cross product is perpendicular to , so the velocity is tangent to the circle; and it is perpendicular to , so the motion stays in the plane of the orbit.     Sense. The right-hand rule applied to automatically sends the particle counterclockwise when and clockwise when , since reversing reverses the cross product.     There is a bonus. A piece of running along the axis is parallel to and so contributes nothing to the cross product, since . Consequently remains true when is measured from any point on the axis of rotation, not just from the centre of the circle.   The velocity of a particle in circular motion is . Because and are perpendicular, the speed is , and the right-hand rule places tangent to the orbit in the direction of travel.    A circular orbit in the horizontal plane drawn in an oblique view, with the z-axis vertical. The angular velocity vector points straight up along the z-axis from the centre O. The position vector runs from O out to the particle on the orbit, and the velocity vector at the particle is tangent to the orbit, equal to the cross product of the angular velocity with the position vector.     orb(t) = (2.6*cos(t), 0.9*sin(t))            \\overrightarrow{\\omega} = \\dfrac{d\\theta}{dt}\\,\\hat{k}   +z  O   \\overrightarrow{r} = r\\,\\hat r    \\overrightarrow{v} = \\overrightarrow{\\omega}\\times\\overrightarrow{r}    \\overrightarrow{v} = \\overrightarrow{\\omega}\\times\\overrightarrow{r} = \\dfrac{d\\theta}{dt}\\,\\hat{k} \\times r\\,\\hat r = r\\dfrac{d\\theta}{dt}\\,\\hat\\theta     \\|\\overrightarrow{v}\\| = \\omega r \\sin 90^\\circ = \\omega r                   Examples   Angular velocity from an angle function   A particle moves in a circle of radius centred at the origin of the -plane; at it is on the positive -axis. The angle it makes with the positive -axis is , where and are positive constants.    Find the angular velocity vector.  Find the velocity vector, in polar coordinates.  At what time is the angular velocity zero?   In which direction does the angular velocity point for , and for ?       The rate of change of the angle is    Part 1. By ,    Part 2. By , Equivalently, one can obtain this from : , using .   Part 3. The angular velocity vanishes when At that instant the particle is momentarily at rest.   Part 4. For we have , so points in the -direction and the particle travels counterclockwise. For we have , so points in the -direction and the particle has reversed and travels clockwise.     A turntable   A record turntable spins at revolutions per minute, counterclockwise when viewed from above. Take the axis of rotation to be the -axis, with the turntable lying in the -plane, distances in meters.    Find the angular velocity vector .   Find the velocity of the point of the record at , and its speed.        Part 1. One revolution is radians, so the frequency rev\/min rev\/s corresponds to an angular speed The rotation is counterclockwise seen from the -axis, so and (For comparison, the period of one revolution is s.)   Part 2. By , The point in question is on the positive -axis, and its velocity points in the -direction — tangent to its circle and consistent with counterclockwise motion, as it should be. Its speed is , which agrees with : .     A carousel   A carousel turns clockwise when viewed from above, making one complete turn every seconds. Taking the axis of rotation as the -axis, find the angular velocity vector, and the velocity of a horse located at meters.    The angular speed is . The motion is clockwise as seen from above, so and the angular velocity points along : Then The horse is on the positive -axis and moves in the -direction, which is indeed clockwise seen from above. Its speed is .     "
},
{
  "id": "fig-polar-frame",
  "level": "2",
  "url": "sec-circular-motion.html#fig-polar-frame",
  "type": "Figure",
  "number": "3.4.25",
  "title": "",
  "body": " The moving frame at the point : points radially outward and is tangent to the circle. The fixed vectors and are drawn at for comparison; unlike and , they do not turn as the particle moves.    A circle of radius r centred at the origin. A particle sits at a point P on the circle, its position vector making an angle theta of t with the positive x-axis. At P the unit vector r hat points radially outward along the position vector, and the unit vector theta hat is perpendicular to it, tangent to the circle in the counterclockwise direction. The fixed unit vectors i and j are also drawn at P for comparison.              \\theta(t)    P  r   \\hat r(t)    \\hat\\theta(t)   \\hat{\\imath}  \\hat{\\jmath}  +x  +y               "
},
{
  "id": "subsec-circular-velocity-3",
  "level": "2",
  "url": "sec-circular-motion.html#subsec-circular-velocity-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangential component of the velocity "
},
{
  "id": "def-angular-speed",
  "level": "2",
  "url": "sec-circular-motion.html#def-angular-speed",
  "type": "Definition",
  "number": "3.4.26",
  "title": "Angular Speed.",
  "body": " Angular Speed   The angular speed of the particle is the magnitude of the rate of change of its angle, measured in radians per second. By , the speed of the particle and its angular speed are related by    "
},
{
  "id": "fig-circular-chord",
  "level": "2",
  "url": "sec-circular-motion.html#fig-circular-chord",
  "type": "Figure",
  "number": "3.4.27",
  "title": "",
  "body": " The displacement is the chord subtending the angle . For small the chord is nearly the arc, , and its direction approaches that of the tangent line, along which points.    Two position vectors of equal length r are drawn from the centre of a dashed circle, separated by a small angle delta theta. The chord delta r joins the tip of the first to the tip of the second. A dashed tangent line touches the circle at the first point, and the velocity arrow at that point lies along it.            \\Delta\\theta      \\overrightarrow{r}(t)    \\overrightarrow{r}(t+\\Delta t)    \\Delta\\overrightarrow{r}    \\overrightarrow{v}(t)    \\text{tangent line}     \\|\\Delta\\overrightarrow{r}\\| = 2r\\sin\\tfrac{\\Delta\\theta}{2} \\approx r\\,\\Delta\\theta    \\Rightarrow\\;\\; v = \\lim\\limits_{\\Delta t\\to 0}\\dfrac{\\|\\Delta\\overrightarrow{r}\\|}{\\Delta t} = r\\,\\omega                 "
},
{
  "id": "def-angular-velocity",
  "level": "2",
  "url": "sec-circular-motion.html#def-angular-velocity",
  "type": "Definition",
  "number": "3.4.28",
  "title": "Angular Velocity Vector.",
  "body": " Angular Velocity Vector   For an object moving in a circle in the -plane about the origin, the angular velocity vector is directed along the axis of rotation. Its SI units are , and the angular speed of is its magnitude, .   "
},
{
  "id": "fig-angular-velocity-sign",
  "level": "2",
  "url": "sec-circular-motion.html#fig-angular-velocity-sign",
  "type": "Figure",
  "number": "3.4.29",
  "title": "",
  "body": " The angular velocity vector points along the axis of rotation, in the direction given by the right-hand rule: up the -axis for counterclockwise motion (left), down it for clockwise motion (right). Note that is not tangent to the orbit — the velocity is.    Two panels showing a particle on a circular orbit in the horizontal plane, drawn in an oblique view with the z-axis vertical. In the left panel the particle circulates counterclockwise as seen from above and the angular velocity vector points up along the positive z-direction. In the right panel the particle circulates clockwise and the angular velocity vector points down along the negative z-direction. In both panels the velocity is tangent to the orbit.     orbA(t) = (2.2*cos(t), 0.75*sin(t))  orbB(t) = (7.4 + 2.2*cos(t), 0.75*sin(t))             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} > 0    \\text{counterclockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } +\\hat{k}             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} < 0    \\text{clockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } -\\hat{k}                   "
},
{
  "id": "fact-velocity-cross-product",
  "level": "2",
  "url": "sec-circular-motion.html#fact-velocity-cross-product",
  "type": "Fact",
  "number": "3.4.30",
  "title": "Velocity and Angular Velocity.",
  "body": " Velocity and Angular Velocity   For an object in circular motion about the origin,    "
},
{
  "id": "fig-omega-cross-r",
  "level": "2",
  "url": "sec-circular-motion.html#fig-omega-cross-r",
  "type": "Figure",
  "number": "3.4.31",
  "title": "",
  "body": " The velocity of a particle in circular motion is . Because and are perpendicular, the speed is , and the right-hand rule places tangent to the orbit in the direction of travel.    A circular orbit in the horizontal plane drawn in an oblique view, with the z-axis vertical. The angular velocity vector points straight up along the z-axis from the centre O. The position vector runs from O out to the particle on the orbit, and the velocity vector at the particle is tangent to the orbit, equal to the cross product of the angular velocity with the position vector.     orb(t) = (2.6*cos(t), 0.9*sin(t))            \\overrightarrow{\\omega} = \\dfrac{d\\theta}{dt}\\,\\hat{k}   +z  O   \\overrightarrow{r} = r\\,\\hat r    \\overrightarrow{v} = \\overrightarrow{\\omega}\\times\\overrightarrow{r}    \\overrightarrow{v} = \\overrightarrow{\\omega}\\times\\overrightarrow{r} = \\dfrac{d\\theta}{dt}\\,\\hat{k} \\times r\\,\\hat r = r\\dfrac{d\\theta}{dt}\\,\\hat\\theta     \\|\\overrightarrow{v}\\| = \\omega r \\sin 90^\\circ = \\omega r                "
},
{
  "id": "example-angular-velocity",
  "level": "2",
  "url": "sec-circular-motion.html#example-angular-velocity",
  "type": "Example",
  "number": "3.4.32",
  "title": "Angular velocity from an angle function.",
  "body": " Angular velocity from an angle function   A particle moves in a circle of radius centred at the origin of the -plane; at it is on the positive -axis. The angle it makes with the positive -axis is , where and are positive constants.    Find the angular velocity vector.  Find the velocity vector, in polar coordinates.  At what time is the angular velocity zero?   In which direction does the angular velocity point for , and for ?       The rate of change of the angle is    Part 1. By ,    Part 2. By , Equivalently, one can obtain this from : , using .   Part 3. The angular velocity vanishes when At that instant the particle is momentarily at rest.   Part 4. For we have , so points in the -direction and the particle travels counterclockwise. For we have , so points in the -direction and the particle has reversed and travels clockwise.   "
},
{
  "id": "example-turntable",
  "level": "2",
  "url": "sec-circular-motion.html#example-turntable",
  "type": "Example",
  "number": "3.4.33",
  "title": "A turntable.",
  "body": " A turntable   A record turntable spins at revolutions per minute, counterclockwise when viewed from above. Take the axis of rotation to be the -axis, with the turntable lying in the -plane, distances in meters.    Find the angular velocity vector .   Find the velocity of the point of the record at , and its speed.        Part 1. One revolution is radians, so the frequency rev\/min rev\/s corresponds to an angular speed The rotation is counterclockwise seen from the -axis, so and (For comparison, the period of one revolution is s.)   Part 2. By , The point in question is on the positive -axis, and its velocity points in the -direction — tangent to its circle and consistent with counterclockwise motion, as it should be. Its speed is , which agrees with : .   "
},
{
  "id": "exercise-carousel-velocity",
  "level": "2",
  "url": "sec-circular-motion.html#exercise-carousel-velocity",
  "type": "Checkpoint",
  "number": "3.4.34",
  "title": "A carousel.",
  "body": " A carousel   A carousel turns clockwise when viewed from above, making one complete turn every seconds. Taking the axis of rotation as the -axis, find the angular velocity vector, and the velocity of a horse located at meters.    The angular speed is . The motion is clockwise as seen from above, so and the angular velocity points along : Then The horse is on the positive -axis and moves in the -direction, which is indeed clockwise seen from above. Its speed is .   "
},
{
  "id": "sec-parametric-equations",
  "level": "1",
  "url": "sec-parametric-equations.html",
  "type": "Subsection",
  "number": "3.5.1",
  "title": "Parametric Equations",
  "body": " Parametric Equations  Imagine that you would like to describe the motion of an object whose motion is confined to a plane. If you know how its Cartesian coordinates, and , change as time passes, you will be able to draw a curve that represents the trajectory of its motion, as shown in . Mathematically, we will need two equations to demonstrate how the - and -coordinates evolve in time , which are known as the parametric equations .   Parametric Equations   If and are given as functions of a third variable , called a parameter , by then the points trace out a curve in the plane, called a parametric curve . The equations and are the parametric equations of the curve.     A point moves in the plane. As time passes, its coordinates and change, and the point traces out the trajectory of the motion.     The trajectory of a moving point whose coordinates are given by the parametric equations , .     f(t)=(0.62*t*cos(t), 0.62*t*sin(t))        (x,y)=(f(t),\\,g(t))                 As an example, consider and . Let us calculate some of the points .   Points on the curve ,                 Plotting these points and connecting them, we recognize the parabola , traced from left to right as increases from to . See and .   The parametric curve , : the points from the table appear first, and then the moving point traces out the parabola in the direction of increasing .     The curve , is the parabola . The marked points correspond to the integer values from the table, and the arrows show the direction of increasing .     g(t)=(t, t^2)               t=-3    t=3                       As our second example, consider the equation of the circle centered at with unit radius,   Here, we would like to parametrize and in terms of a single parameter , as in , in such a way that by varying the value of we can reconstruct the circle . Remember that , so one way to achieve our goal is to write where . The parametrization is illustrated in and .   Parametrizing the unit circle: as increases from to , the point travels counterclockwise around the circle, passing through the marked points at , , , and .     Parametrizing the unit circle by , , . A generic point of the circle corresponds to the parameter value .     c(t)=(cos(t), sin(t))            t=0    t=\\frac{\\pi}{2}    t=\\pi    t=\\frac{3\\pi}{2}    (x,y)=(\\cos(t_0),\\,\\sin(t_0))    t_0                      Question   Can you think of another way to write a parametric form of the circle ?    "
},
{
  "id": "sec-parametric-equations-2",
  "level": "2",
  "url": "sec-parametric-equations.html#sec-parametric-equations-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "parametric equations "
},
{
  "id": "def-parametric-equations",
  "level": "2",
  "url": "sec-parametric-equations.html#def-parametric-equations",
  "type": "Definition",
  "number": "3.5.1",
  "title": "Parametric Equations.",
  "body": " Parametric Equations   If and are given as functions of a third variable , called a parameter , by then the points trace out a curve in the plane, called a parametric curve . The equations and are the parametric equations of the curve.   "
},
{
  "id": "fig-parametric-motion-video",
  "level": "2",
  "url": "sec-parametric-equations.html#fig-parametric-motion-video",
  "type": "Figure",
  "number": "3.5.2",
  "title": "",
  "body": " A point moves in the plane. As time passes, its coordinates and change, and the point traces out the trajectory of the motion.   "
},
{
  "id": "fig-parametric-motion",
  "level": "2",
  "url": "sec-parametric-equations.html#fig-parametric-motion",
  "type": "Figure",
  "number": "3.5.3",
  "title": "",
  "body": " The trajectory of a moving point whose coordinates are given by the parametric equations , .     f(t)=(0.62*t*cos(t), 0.62*t*sin(t))        (x,y)=(f(t),\\,g(t))                "
},
{
  "id": "table-parabola-points",
  "level": "2",
  "url": "sec-parametric-equations.html#table-parabola-points",
  "type": "Table",
  "number": "3.5.4",
  "title": "Points on the curve <span class=\"process-math\">\\(x=t\\text{,}\\)<\/span> <span class=\"process-math\">\\(y=t^2\\)<\/span>",
  "body": " Points on the curve ,                "
},
{
  "id": "fig-parabola-param-video",
  "level": "2",
  "url": "sec-parametric-equations.html#fig-parabola-param-video",
  "type": "Figure",
  "number": "3.5.5",
  "title": "",
  "body": " The parametric curve , : the points from the table appear first, and then the moving point traces out the parabola in the direction of increasing .   "
},
{
  "id": "fig-parabola-param",
  "level": "2",
  "url": "sec-parametric-equations.html#fig-parabola-param",
  "type": "Figure",
  "number": "3.5.6",
  "title": "",
  "body": " The curve , is the parabola . The marked points correspond to the integer values from the table, and the arrows show the direction of increasing .     g(t)=(t, t^2)               t=-3    t=3                      "
},
{
  "id": "fig-unit-circle-param-video",
  "level": "2",
  "url": "sec-parametric-equations.html#fig-unit-circle-param-video",
  "type": "Figure",
  "number": "3.5.7",
  "title": "",
  "body": " Parametrizing the unit circle: as increases from to , the point travels counterclockwise around the circle, passing through the marked points at , , , and .   "
},
{
  "id": "fig-unit-circle-param",
  "level": "2",
  "url": "sec-parametric-equations.html#fig-unit-circle-param",
  "type": "Figure",
  "number": "3.5.8",
  "title": "",
  "body": " Parametrizing the unit circle by , , . A generic point of the circle corresponds to the parameter value .     c(t)=(cos(t), sin(t))            t=0    t=\\frac{\\pi}{2}    t=\\pi    t=\\frac{3\\pi}{2}    (x,y)=(\\cos(t_0),\\,\\sin(t_0))    t_0                    "
},
{
  "id": "question-another-parametrization",
  "level": "2",
  "url": "sec-parametric-equations.html#question-another-parametrization",
  "type": "Checkpoint",
  "number": "3.5.9",
  "title": "Question.",
  "body": " Question   Can you think of another way to write a parametric form of the circle ?   "
},
{
  "id": "sec-parametrizing-examples",
  "level": "1",
  "url": "sec-parametrizing-examples.html",
  "type": "Subsection",
  "number": "3.5.2",
  "title": "Some Examples of Parametrizing Curves",
  "body": " Some Examples of Parametrizing Curves   Parametrizing Curves   Find the parametric equations corresponding to the following curves.    The line segment connecting the two points and .  The ellipse .  The circle of radius centered at .       Solution   Part A. The segment lies on the line , so we may take   At we are at the point , and at we arrive at the point . See and .   The line segment from to , traced by , as increases from to .     Part A: the segment , , , which starts at when and ends at when .           t=0    t=1                 Part B. Guided by the unit circle, we take   To verify, note that   See and .   The ellipse , traced counterclockwise by , , with the points at , , , and marked.     Part B: the ellipse , , .     e(t)=(2*cos(t), 3*sin(t))          t=0    t=\\frac{\\pi}{2}    t=\\pi    t=\\frac{3\\pi}{2}                   Part C. The equation of such a circle in Cartesian coordinates is , so we shift the standard parametrization of a circle of radius by units in the -direction:   To verify, note that   See and .   The circle of radius centered at , traced by , .     Part C: the circle , , , of radius centered at .     s(t)=(2*cos(t)+2, 2*sin(t))           (2,0)                    "
},
{
  "id": "ex-parametrizing-curves",
  "level": "2",
  "url": "sec-parametrizing-examples.html#ex-parametrizing-curves",
  "type": "Example",
  "number": "3.5.10",
  "title": "Parametrizing Curves.",
  "body": " Parametrizing Curves   Find the parametric equations corresponding to the following curves.    The line segment connecting the two points and .  The ellipse .  The circle of radius centered at .     "
},
{
  "id": "fig-segment-param-video",
  "level": "2",
  "url": "sec-parametrizing-examples.html#fig-segment-param-video",
  "type": "Figure",
  "number": "3.5.11",
  "title": "",
  "body": " The line segment from to , traced by , as increases from to .   "
},
{
  "id": "fig-segment-param",
  "level": "2",
  "url": "sec-parametrizing-examples.html#fig-segment-param",
  "type": "Figure",
  "number": "3.5.12",
  "title": "",
  "body": " Part A: the segment , , , which starts at when and ends at when .           t=0    t=1               "
},
{
  "id": "fig-ellipse-param-video",
  "level": "2",
  "url": "sec-parametrizing-examples.html#fig-ellipse-param-video",
  "type": "Figure",
  "number": "3.5.13",
  "title": "",
  "body": " The ellipse , traced counterclockwise by , , with the points at , , , and marked.   "
},
{
  "id": "fig-ellipse-param",
  "level": "2",
  "url": "sec-parametrizing-examples.html#fig-ellipse-param",
  "type": "Figure",
  "number": "3.5.14",
  "title": "",
  "body": " Part B: the ellipse , , .     e(t)=(2*cos(t), 3*sin(t))          t=0    t=\\frac{\\pi}{2}    t=\\pi    t=\\frac{3\\pi}{2}                 "
},
{
  "id": "fig-shifted-circle-param-video",
  "level": "2",
  "url": "sec-parametrizing-examples.html#fig-shifted-circle-param-video",
  "type": "Figure",
  "number": "3.5.15",
  "title": "",
  "body": " The circle of radius centered at , traced by , .   "
},
{
  "id": "fig-shifted-circle-param",
  "level": "2",
  "url": "sec-parametrizing-examples.html#fig-shifted-circle-param",
  "type": "Figure",
  "number": "3.5.16",
  "title": "",
  "body": " Part C: the circle , , , of radius centered at .     s(t)=(2*cos(t)+2, 2*sin(t))           (2,0)                  "
},
{
  "id": "sec-projectile-motion",
  "level": "1",
  "url": "sec-projectile-motion.html",
  "type": "Subsection",
  "number": "3.5.3",
  "title": "*Projectile Motion",
  "body": " *Projectile Motion   Starred section. This one is for the interested reader. It will not be examined.  A type of parametric equation you may have already seen is the equation of motion for a projectile. Here the parameter is time, and gives the position of the projectile at time .  Recall two basic facts about motion in one dimension from your introductory physics course. For motion along a straight line at constant speed , the position is For motion with uniform acceleration , the position is   Now consider an object moving under the influence of gravity alone, ignoring air resistance. No horizontal force acts on it, so it moves at constant speed in the -direction; in the -direction it moves with constant acceleration , directed downward. Resolving the initial velocity into its horizontal component and vertical component , and applying and , gives the equations of motion for a projectile: where is the initial speed, is the launch angle, and is the acceleration due to gravity. For simplicity, we take the initial position to be the origin .  To find the trajectory of the projectile, we can solve for and substitute into the equation . Solving for in the equation gives   Substituting into the equation gives   As expected, the trajectory equation shows that the trajectory of a projectile is a parabola. Also, note that differentiating the equations of motion gives the velocity of the projectile: the horizontal component stays constant, since nothing accelerates the projectile horizontally, while the vertical component decreases steadily under gravity, so it is positive while the projectile rises, zero at the apex, and negative as it falls. shows these components at five instants along the path.   The velocity of a projectile at five instants along its parabolic path. The horizontal component stays constant while the vertical component changes under the constant downward acceleration ; at the apex the vertical component is zero.     f(x) = 0.14*x*(10 - x)    0      \\overrightarrow{a} = \\overrightarrow{g} = -g\\hat{\\jmath}        \\theta  \\overrightarrow{v}_0  \\overrightarrow{v}_{x0}  \\overrightarrow{v}_{y0}      \\overrightarrow{v}  \\overrightarrow{v}_x  \\overrightarrow{v}_y    \\overrightarrow{v}   \\overrightarrow{v}_y = 0 \\text{ at this point}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}                              animates this motion: the projectile follows the parabolic path while its horizontal velocity stays constant and its vertical velocity is steadily turned around by gravity.   A projectile launched from the origin traces out its parabolic trajectory. The horizontal velocity component is constant, while the vertical component shrinks to zero at the apex and then grows in the downward direction as the projectile falls.     Projectiles on an Inclined Plane   A particle is launched from a point on an inclined plane and travels in the vertical plane that contains the line of greatest slope through . The plane makes an angle with the horizontal, and the particle leaves with initial speed at an elevation to the horizontal. Taking the origin at with horizontal and vertical axes and neglecting air resistance, the trajectory is the projectile parabola Let be the point where the particle meets the plane again, and let be the range measured along the plane , so that . Work through the tasks below to find the range on the plane, the maximum range for a given , and the time of flight, and then to read off the corresponding results when the particle is fired down the plane.   A particle projected up the plane with speed at elevation , striking the incline (angle ) at after travelling a range along the slope.      f(x) = 1.2*x - 0.1*x^2               \\beta  \\theta     O  P  M  v_0  R  R\\sin\\beta  R\\cos\\beta  \\text{inclined plane}                        Since lies on the trajectory, substitute these coordinates into the parabola and cancel a factor of to show that     Putting and into gives Dividing through by (the particle is not at ) yields the stated relation.      Rearrange the relation from the previous task to isolate , and use to obtain the range up the plane      Collect the -term: Solving for ,       Using the identity , rewrite the range as For a fixed launch speed , deduce the elevation that maximizes , and show that the maximum range up the plane is     With , , and held constant, only varies, and it is largest when it equals . Afterwards use .     is greatest when , i.e. when , giving the optimal elevation At this value,       The horizontal distance to the foot of is covered at the constant horizontal speed . Using , show that the time of flight is     From ,       When the particle is projected down the plane, the geometry is the same with replaced by . Write down the range, maximum range, and time of flight down the inclined plane.    Replacing :       The maximum range up the plane occurs when , which rearranges to . The left side is the angle the launch direction makes above the incline , and the right side is the angle it makes below the vertical . Since they are equal, the direction of projection for maximum range up an inclined plane bisects the angle between the upward vertical through and the line of greatest slope.    "
},
{
  "id": "fig-projectile-velocity",
  "level": "2",
  "url": "sec-projectile-motion.html#fig-projectile-velocity",
  "type": "Figure",
  "number": "3.5.17",
  "title": "",
  "body": " The velocity of a projectile at five instants along its parabolic path. The horizontal component stays constant while the vertical component changes under the constant downward acceleration ; at the apex the vertical component is zero.     f(x) = 0.14*x*(10 - x)    0      \\overrightarrow{a} = \\overrightarrow{g} = -g\\hat{\\jmath}        \\theta  \\overrightarrow{v}_0  \\overrightarrow{v}_{x0}  \\overrightarrow{v}_{y0}      \\overrightarrow{v}  \\overrightarrow{v}_x  \\overrightarrow{v}_y    \\overrightarrow{v}   \\overrightarrow{v}_y = 0 \\text{ at this point}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}                            "
},
{
  "id": "fig-projectile-motion-video",
  "level": "2",
  "url": "sec-projectile-motion.html#fig-projectile-motion-video",
  "type": "Figure",
  "number": "3.5.18",
  "title": "",
  "body": " A projectile launched from the origin traces out its parabolic trajectory. The horizontal velocity component is constant, while the vertical component shrinks to zero at the apex and then grows in the downward direction as the projectile falls.   "
},
{
  "id": "activity-projectile-incline",
  "level": "2",
  "url": "sec-projectile-motion.html#activity-projectile-incline",
  "type": "Activity",
  "number": "3.5.3.1",
  "title": "Projectiles on an Inclined Plane.",
  "body": " Projectiles on an Inclined Plane   A particle is launched from a point on an inclined plane and travels in the vertical plane that contains the line of greatest slope through . The plane makes an angle with the horizontal, and the particle leaves with initial speed at an elevation to the horizontal. Taking the origin at with horizontal and vertical axes and neglecting air resistance, the trajectory is the projectile parabola Let be the point where the particle meets the plane again, and let be the range measured along the plane , so that . Work through the tasks below to find the range on the plane, the maximum range for a given , and the time of flight, and then to read off the corresponding results when the particle is fired down the plane.   A particle projected up the plane with speed at elevation , striking the incline (angle ) at after travelling a range along the slope.      f(x) = 1.2*x - 0.1*x^2               \\beta  \\theta     O  P  M  v_0  R  R\\sin\\beta  R\\cos\\beta  \\text{inclined plane}                        Since lies on the trajectory, substitute these coordinates into the parabola and cancel a factor of to show that     Putting and into gives Dividing through by (the particle is not at ) yields the stated relation.      Rearrange the relation from the previous task to isolate , and use to obtain the range up the plane      Collect the -term: Solving for ,       Using the identity , rewrite the range as For a fixed launch speed , deduce the elevation that maximizes , and show that the maximum range up the plane is     With , , and held constant, only varies, and it is largest when it equals . Afterwards use .     is greatest when , i.e. when , giving the optimal elevation At this value,       The horizontal distance to the foot of is covered at the constant horizontal speed . Using , show that the time of flight is     From ,       When the particle is projected down the plane, the geometry is the same with replaced by . Write down the range, maximum range, and time of flight down the inclined plane.    Replacing :       The maximum range up the plane occurs when , which rearranges to . The left side is the angle the launch direction makes above the incline , and the right side is the angle it makes below the vertical . Since they are equal, the direction of projection for maximum range up an inclined plane bisects the angle between the upward vertical through and the line of greatest slope.   "
},
{
  "id": "sec-intersection-collision",
  "level": "1",
  "url": "sec-intersection-collision.html",
  "type": "Subsection",
  "number": "3.5.4",
  "title": "*Intersection Points versus Collision Points",
  "body": " *Intersection Points versus Collision Points   Starred section. This one is for the interested reader. It will not be examined.  A parametrization carries more information than the curve it traces: it also records when the moving point visits each place on the curve. Because of this, there are two different questions we can ask about two parametric curves thought of as the trajectories of two particles.   Intersection Points and Collision Points   A point is an intersection point of the two curves if lies on both curves; that is, if there are parameter values and , not necessarily equal , with   A point is a collision point of the two particles if both particles are at at the same time; that is, if there is a single value of with     An intersection point is a statement about the two paths : they cross, like two roads on a map. A collision point is a statement about the two motions : the cars are at the crossroads at the same instant. Every collision point is automatically an intersection point, but, as the next two examples show, an intersection point need not be a collision point.  In practice this dictates how we set up the equations.   To find intersection points, give the two curves different parameter names, as in , and solve , for the pair . Equivalently, eliminate the parameters and intersect the two Cartesian curves.    To find collision points, use the same parameter in both curves and solve , for .     In the next two examples the two paths are always the same: the parabola and the line . Setting gives , so the paths meet at the two points Only the schedule of the second particle will change.   The paths cross, but the particles never meet   Two particles move in the plane with position vectors Find all intersection points of their paths, and all collision points of the particles.     Paths. Eliminating the parameter, the first particle traces the parabola . For the second, and , so it traces the line . As computed above, the two paths intersect at and .   Collisions. By , a collision requires a single with The first equation forces , but then while . There is no solution, so the particles never collide .  We can see exactly how they miss each other. The first particle is at when , while the second particle arrives there only at . Similarly, the first particle reaches at , long after the second particle passed through it at . Each intersection point is visited twice, but never simultaneously. See and .     The particles and move simultaneously. Their paths cross at and , but the clock shows that the two particles are never at either crossing at the same time.     The parabola and the line intersect at and . At each of these points the two particles arrive at different times, so neither point is a collision point.    The parabola and the line drawn on the same axes, crossing at the points and . Each crossing is labeled with the two different parameter values at which the two particles pass through it.     r1(t) = (t, t^2)  r2(t) = (-t, 2 - t)       C_1    C_2      (-1,1)        (2,4)                     The same paths, a different schedule now they collide   Keep the first particle, but re-schedule the second one: Find the intersection points of the paths and the collision points of the particles.     Paths. For the second particle, and , so it travels along the very same line as before, only faster and in the opposite direction. The paths are therefore unchanged, and they still intersect at and .   Collisions. Now requires a single with The first equation gives , and this value does satisfy the second equation, since . Hence the particles do collide, at   The other intersection point is not a collision point: the first particle passes through at , while the second particle passes through it at . Two intersection points, but only one collision. See and .     With the second particle follows the same line as before, but on a different schedule. It misses the first particle at and collides with it at when .     The same two paths as in . The point is now a collision point, reached by both particles at , while remains an intersection point that is not a collision point.    The parabola and the line crossing at and . The point is highlighted as a collision point, reached by both particles at time , while the particles pass through at the different times and .     r1(t) = (t, t^2)  r2(t) = (2*t - 2, 2*t)       C_1    C_2      (-1,1)        (2,4)   collision at  t=2                    Every Collision Is an Intersection, but Not Conversely  If two particles collide at , then certainly lies on both paths, so every collision point is an intersection point. The converse fails: the paths may cross at a point that the two particles visit at different times. Changing the parametrization of a curve does not move the curve, but it can create or destroy collisions.     Keep . Find a parametrization of the line for which the two particles collide at both intersection points.    Try to arrange that the second particle has the same -coordinate as the first one at every time .     .    With the collision equations become and , i.e. . Thus gives the collision at and gives the collision at : both intersection points are now collision points.    "
},
{
  "id": "def-intersection-collision",
  "level": "2",
  "url": "sec-intersection-collision.html#def-intersection-collision",
  "type": "Definition",
  "number": "3.5.20",
  "title": "Intersection Points and Collision Points.",
  "body": " Intersection Points and Collision Points   A point is an intersection point of the two curves if lies on both curves; that is, if there are parameter values and , not necessarily equal , with   A point is a collision point of the two particles if both particles are at at the same time; that is, if there is a single value of with    "
},
{
  "id": "ex-no-collision",
  "level": "2",
  "url": "sec-intersection-collision.html#ex-no-collision",
  "type": "Example",
  "number": "3.5.21",
  "title": "The paths cross, but the particles never meet.",
  "body": " The paths cross, but the particles never meet   Two particles move in the plane with position vectors Find all intersection points of their paths, and all collision points of the particles.     Paths. Eliminating the parameter, the first particle traces the parabola . For the second, and , so it traces the line . As computed above, the two paths intersect at and .   Collisions. By , a collision requires a single with The first equation forces , but then while . There is no solution, so the particles never collide .  We can see exactly how they miss each other. The first particle is at when , while the second particle arrives there only at . Similarly, the first particle reaches at , long after the second particle passed through it at . Each intersection point is visited twice, but never simultaneously. See and .   "
},
{
  "id": "fig-no-collision-video",
  "level": "2",
  "url": "sec-intersection-collision.html#fig-no-collision-video",
  "type": "Figure",
  "number": "3.5.22",
  "title": "",
  "body": " The particles and move simultaneously. Their paths cross at and , but the clock shows that the two particles are never at either crossing at the same time.   "
},
{
  "id": "fig-no-collision",
  "level": "2",
  "url": "sec-intersection-collision.html#fig-no-collision",
  "type": "Figure",
  "number": "3.5.23",
  "title": "",
  "body": " The parabola and the line intersect at and . At each of these points the two particles arrive at different times, so neither point is a collision point.    The parabola and the line drawn on the same axes, crossing at the points and . Each crossing is labeled with the two different parameter values at which the two particles pass through it.     r1(t) = (t, t^2)  r2(t) = (-t, 2 - t)       C_1    C_2      (-1,1)        (2,4)                   "
},
{
  "id": "ex-collision",
  "level": "2",
  "url": "sec-intersection-collision.html#ex-collision",
  "type": "Example",
  "number": "3.5.24",
  "title": "The same paths, a different schedule—now they collide.",
  "body": " The same paths, a different schedule now they collide   Keep the first particle, but re-schedule the second one: Find the intersection points of the paths and the collision points of the particles.     Paths. For the second particle, and , so it travels along the very same line as before, only faster and in the opposite direction. The paths are therefore unchanged, and they still intersect at and .   Collisions. Now requires a single with The first equation gives , and this value does satisfy the second equation, since . Hence the particles do collide, at   The other intersection point is not a collision point: the first particle passes through at , while the second particle passes through it at . Two intersection points, but only one collision. See and .   "
},
{
  "id": "fig-collision-video",
  "level": "2",
  "url": "sec-intersection-collision.html#fig-collision-video",
  "type": "Figure",
  "number": "3.5.25",
  "title": "",
  "body": " With the second particle follows the same line as before, but on a different schedule. It misses the first particle at and collides with it at when .   "
},
{
  "id": "fig-collision",
  "level": "2",
  "url": "sec-intersection-collision.html#fig-collision",
  "type": "Figure",
  "number": "3.5.26",
  "title": "",
  "body": " The same two paths as in . The point is now a collision point, reached by both particles at , while remains an intersection point that is not a collision point.    The parabola and the line crossing at and . The point is highlighted as a collision point, reached by both particles at time , while the particles pass through at the different times and .     r1(t) = (t, t^2)  r2(t) = (2*t - 2, 2*t)       C_1    C_2      (-1,1)        (2,4)   collision at  t=2                  "
},
{
  "id": "insight-collision-vs-intersection",
  "level": "2",
  "url": "sec-intersection-collision.html#insight-collision-vs-intersection",
  "type": "Insight",
  "number": "3.5.27",
  "title": "Every Collision Is an Intersection, but Not Conversely.",
  "body": " Every Collision Is an Intersection, but Not Conversely  If two particles collide at , then certainly lies on both paths, so every collision point is an intersection point. The converse fails: the paths may cross at a point that the two particles visit at different times. Changing the parametrization of a curve does not move the curve, but it can create or destroy collisions.  "
},
{
  "id": "checkpoint-collision",
  "level": "2",
  "url": "sec-intersection-collision.html#checkpoint-collision",
  "type": "Checkpoint",
  "number": "3.5.28",
  "title": "",
  "body": "  Keep . Find a parametrization of the line for which the two particles collide at both intersection points.    Try to arrange that the second particle has the same -coordinate as the first one at every time .     .    With the collision equations become and , i.e. . Thus gives the collision at and gives the collision at : both intersection points are now collision points.   "
},
{
  "id": "sec-lines-vector-eq",
  "level": "1",
  "url": "sec-lines-vector-eq.html",
  "type": "Subsection",
  "number": "3.6.1",
  "title": "Vector Equation for a Line in Space",
  "body": " Vector Equation for a Line in Space  Consider a line that passes through the point and is parallel to the vector . Then any arbitrary point on the line can be obtained by adding a scalar multiple of to the position vector of that we will denote by . This way we can write the vector equation of the line as   where is the position vector of an arbitrary point on the line. See .   The line through parallel to . For any point on the line, the vector is parallel to .    A three dimensional coordinate system with a blue line passing through two labelled points. The point P zero equals x zero comma y zero comma z zero sits higher on the line, and the point P equals x comma y comma z sits lower. A magenta vector from P zero to P lies along the line, and a separate magenta vector v below the line points in the same direction, illustrating that the vector P zero P is parallel to v.       lets you move and and slide the parameter to see the point travel along the line.   The line . Drag or to move the line, and change to move the point along it.    "
},
{
  "id": "fig-lines-vector-eq",
  "level": "2",
  "url": "sec-lines-vector-eq.html#fig-lines-vector-eq",
  "type": "Figure",
  "number": "3.6.1",
  "title": "",
  "body": " The line through parallel to . For any point on the line, the vector is parallel to .    A three dimensional coordinate system with a blue line passing through two labelled points. The point P zero equals x zero comma y zero comma z zero sits higher on the line, and the point P equals x comma y comma z sits lower. A magenta vector from P zero to P lies along the line, and a separate magenta vector v below the line points in the same direction, illustrating that the vector P zero P is parallel to v.     "
},
{
  "id": "fig-lines-vector-eq-interactive",
  "level": "2",
  "url": "sec-lines-vector-eq.html#fig-lines-vector-eq-interactive",
  "type": "Figure",
  "number": "3.6.2",
  "title": "",
  "body": " The line . Drag or to move the line, and change to move the point along it.   "
},
{
  "id": "sec-lines-parametric",
  "level": "1",
  "url": "sec-lines-parametric.html",
  "type": "Subsection",
  "number": "3.6.2",
  "title": "Parametric Equations for a Line",
  "body": " Parametric Equations for a Line  The vector equation can be interpreted as the following parametric equations, where :   When none of is zero, each parametric equation can be solved for ; equating the three expressions eliminates and gives the standard equations (also called the symmetric equations ) of the line: If one of the components of is zero, say , that coordinate stays constant along the line, and the standard equations are written as .   The line through two points   Find the vector equation, the parametric equations and the standard equations of the line that passes through the points and .    We begin by finding a vector parallel to the line by using the two given points:   By , the vector equation of the line is   where and , hence   Equivalently, . By , the parametric equations of the line are   Finally, every component of is nonzero, so solving each parametric equation for and equating, as in , gives the standard equations    The line through and . The vector is parallel to the line.    A three dimensional coordinate system with a blue line passing through the point P zero at two comma zero comma zero on the x axis and climbing toward the upper left. A short green vector from P zero along the line represents the direction vector P zero P equals negative one comma negative one comma one.        "
},
{
  "id": "sec-lines-parametric-3",
  "level": "2",
  "url": "sec-lines-parametric.html#sec-lines-parametric-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "standard equations symmetric equations "
},
{
  "id": "example-lines-two-points",
  "level": "2",
  "url": "sec-lines-parametric.html#example-lines-two-points",
  "type": "Example",
  "number": "3.6.3",
  "title": "The line through two points.",
  "body": " The line through two points   Find the vector equation, the parametric equations and the standard equations of the line that passes through the points and .    We begin by finding a vector parallel to the line by using the two given points:   By , the vector equation of the line is   where and , hence   Equivalently, . By , the parametric equations of the line are   Finally, every component of is nonzero, so solving each parametric equation for and equating, as in , gives the standard equations    The line through and . The vector is parallel to the line.    A three dimensional coordinate system with a blue line passing through the point P zero at two comma zero comma zero on the x axis and climbing toward the upper left. A short green vector from P zero along the line represents the direction vector P zero P equals negative one comma negative one comma one.       "
},
{
  "id": "sec-lines-distance",
  "level": "1",
  "url": "sec-lines-distance.html",
  "type": "Subsection",
  "number": "3.6.3",
  "title": "The Distance from a Point to a Line",
  "body": " The Distance from a Point to a Line  Our goal is to find the distance of the point from the line . As shown in , if is any point on the line and is the angle between and the direction vector , then   which can be written in terms of the cross product as    The distance of the point from the line is , where is any point on the line.              S    P    L    \\theta    \\|\\overrightarrow{PS}\\|\\left|\\sin\\theta\\right|    \\mathbf v                   Distance from a point to a line   Calculate the distance between the point and the line with the vector equation , .    The vector parallel to the line is which has length . We also need a point on the line. For , we have and hence .  Hence, by ,     "
},
{
  "id": "fig-lines-dist-line",
  "level": "2",
  "url": "sec-lines-distance.html#fig-lines-dist-line",
  "type": "Figure",
  "number": "3.6.5",
  "title": "",
  "body": " The distance of the point from the line is , where is any point on the line.              S    P    L    \\theta    \\|\\overrightarrow{PS}\\|\\left|\\sin\\theta\\right|    \\mathbf v                 "
},
{
  "id": "example-lines-distance",
  "level": "2",
  "url": "sec-lines-distance.html#example-lines-distance",
  "type": "Example",
  "number": "3.6.6",
  "title": "Distance from a point to a line.",
  "body": " Distance from a point to a line   Calculate the distance between the point and the line with the vector equation , .    The vector parallel to the line is which has length . We also need a point on the line. For , we have and hence .  Hence, by ,    "
},
{
  "id": "sec-planes-equation",
  "level": "1",
  "url": "sec-planes-equation.html",
  "type": "Subsection",
  "number": "3.6.4",
  "title": "Equation of a Plane in Space",
  "body": " Equation of a Plane in Space  In the past, we learned how to compute the normal vector to a plane. Let us assume that we have computed this vector and that we have a point on the plane. We know that a normal vector is perpendicular to the plane and hence it is perpendicular to any vector in the plane. Let us denote an arbitrary point on the plane by , then    The normal vector to a plane is perpendicular to all the vectors in the plane.    A parallelogram represents a plane seen in perspective. A red vector n points straight up from a point P zero on the plane, and a blue vector lies in the plane from P zero to another point P. A small right angle marker at P zero shows that the two vectors are perpendicular.      If , and , then the above equation gives us   which can also be re-written in the form   where .   Finding the equation of a plane   Find an equation of the plane through the point with normal vector . Find the intercepts and sketch the plane.    Substituting into the point-normal form :   Setting two of the variables equal to zero at a time gives the intercepts: the -intercept is , the -intercept is , and the -intercept is . The portion of the plane in the first octant is sketched in .   The plane meets the coordinate axes at , , and .    A three dimensional coordinate system in which a shaded triangle represents the portion of the plane two x plus three y plus four z equals twelve in the first octant. The triangle's vertices are the intercepts six comma zero comma zero on the x axis, zero comma four comma zero on the y axis, and zero comma zero comma three on the z axis, with dashed lines marking the triangle's edges along the coordinate planes.        "
},
{
  "id": "fig-planes-normal",
  "level": "2",
  "url": "sec-planes-equation.html#fig-planes-normal",
  "type": "Figure",
  "number": "3.6.7",
  "title": "",
  "body": " The normal vector to a plane is perpendicular to all the vectors in the plane.    A parallelogram represents a plane seen in perspective. A red vector n points straight up from a point P zero on the plane, and a blue vector lies in the plane from P zero to another point P. A small right angle marker at P zero shows that the two vectors are perpendicular.     "
},
{
  "id": "example-planes-equation",
  "level": "2",
  "url": "sec-planes-equation.html#example-planes-equation",
  "type": "Example",
  "number": "3.6.8",
  "title": "Finding the equation of a plane.",
  "body": " Finding the equation of a plane   Find an equation of the plane through the point with normal vector . Find the intercepts and sketch the plane.    Substituting into the point-normal form :   Setting two of the variables equal to zero at a time gives the intercepts: the -intercept is , the -intercept is , and the -intercept is . The portion of the plane in the first octant is sketched in .   The plane meets the coordinate axes at , , and .    A three dimensional coordinate system in which a shaded triangle represents the portion of the plane two x plus three y plus four z equals twelve in the first octant. The triangle's vertices are the intercepts six comma zero comma zero on the x axis, zero comma four comma zero on the y axis, and zero comma zero comma three on the z axis, with dashed lines marking the triangle's edges along the coordinate planes.       "
},
{
  "id": "sec-planes-intersection",
  "level": "1",
  "url": "sec-planes-intersection.html",
  "type": "Subsection",
  "number": "3.6.5",
  "title": "Lines of Intersection",
  "body": " Lines of Intersection  Suppose we would like to find the line of intersection of two planes with normal vectors and . To write down the equation of we need a direction vector for it, and the two normal vectors are enough to produce one.  First, notice that each normal vector is perpendicular to . By , the normal vector is orthogonal to every line in the first plane. The line lies in that plane, and therefore . The line lies in the second plane as well, so the same argument with gives . These two right angles are marked in .  So we are looking for a vector orthogonal to both and  and by that is exactly what the cross product delivers. Provided the planes are not parallel, the normal vectors are not parallel either, so . A direction vector is only determined up to a nonzero scalar multiple, so we may take   Then, we can use it together with any common point to the two planes to find the equation of the line of intersection. See .   The cross product of the normal vectors gives the direction vector of the line of intersection.    Two planes intersect inside a three dimensional box: a horizontal blue plane and a slanted pink plane, meeting at an oblique angle rather than a right angle. Both normal vectors leave the same marked point on the line where the planes meet. The blue vector n one points straight up, perpendicular to the blue horizontal plane; the pink vector n two points up and to the side, perpendicular to the pink slanted plane. A black vector runs along the crease where the planes meet. A legend in the upper right names the three vectors: n one, n two, and v equals n one cross n two. A square corner mark on either side of the common point, drawn in the colour of its normal, shows that each normal makes a right angle with that line.       The line of intersection of two planes   Find the parametric equations of the line of intersection of the two planes and .    The two normal vectors are and , so by ,   We have found the direction of the line so far and now we need to find a common point between the two planes. After substituting into the equations of the planes we get   Adding the last pair of equations gives , hence   Hence, the point is in common between the two planes. Finally, by , the parametric equations of the line of intersection are     "
},
{
  "id": "fig-planes-intersection",
  "level": "2",
  "url": "sec-planes-intersection.html#fig-planes-intersection",
  "type": "Figure",
  "number": "3.6.10",
  "title": "",
  "body": " The cross product of the normal vectors gives the direction vector of the line of intersection.    Two planes intersect inside a three dimensional box: a horizontal blue plane and a slanted pink plane, meeting at an oblique angle rather than a right angle. Both normal vectors leave the same marked point on the line where the planes meet. The blue vector n one points straight up, perpendicular to the blue horizontal plane; the pink vector n two points up and to the side, perpendicular to the pink slanted plane. A black vector runs along the crease where the planes meet. A legend in the upper right names the three vectors: n one, n two, and v equals n one cross n two. A square corner mark on either side of the common point, drawn in the colour of its normal, shows that each normal makes a right angle with that line.     "
},
{
  "id": "example-planes-intersection",
  "level": "2",
  "url": "sec-planes-intersection.html#example-planes-intersection",
  "type": "Example",
  "number": "3.6.11",
  "title": "The line of intersection of two planes.",
  "body": " The line of intersection of two planes   Find the parametric equations of the line of intersection of the two planes and .    The two normal vectors are and , so by ,   We have found the direction of the line so far and now we need to find a common point between the two planes. After substituting into the equations of the planes we get   Adding the last pair of equations gives , hence   Hence, the point is in common between the two planes. Finally, by , the parametric equations of the line of intersection are    "
},
{
  "id": "sec-planes-distance",
  "level": "1",
  "url": "sec-planes-distance.html",
  "type": "Subsection",
  "number": "3.6.6",
  "title": "Distance of a Point from a Plane",
  "body": " Distance of a Point from a Plane  Our goal here is to find the distance of the point from the plane. To do so we need a point on the plane and the normal vector to the plane . As shown in , the distance can be found by projecting the vector in the direction of and then finding its magnitude:    Distance from a point to a plane       The distance of the point from the plane is the magnitude of the projection of onto the normal vector . The corner mark records that the dashed segment meets the plane at a right angle, so it is parallel to .    A parallelogram represents a plane seen in perspective. From a point P on the plane, a blue normal vector n points straight up and a green vector points up and to the right to a point S above the plane. A dashed dark red segment drops vertically from S to the plane; its length d is the distance from S to the plane, which equals the magnitude of the projection of P S onto n. A small square corner mark where the dashed segment meets the plane shows that the segment is perpendicular to the plane, and a grey dashed segment on the plane joins P to the foot of that drop.       Distance from a point to a plane   Find the distance from the point to the plane with equation .    We need a point on the plane. We choose , which when substituted into the equation of the plane , gives . Hence, we have a point on the plane. We then compute the vector . Note that we also can extract the normal vector , from the equation of the plane, which is in the standard form . Substituting into gives      Shortest distance from a point to a plane   Find the shortest distance from the point to the plane .    We need a point on the plane. We choose , which when substituted into the equation of the plane , gives . Hence, we have a point on the plane. We then compute the vector . We also extract the normal vector , from the equation of the plane, which is in the standard form . Substituting into gives   The dot product came out negative because lies on the side of the plane opposite to , as shows; the absolute value in takes care of the sign.   The plane , drawn to scale and seen nearly edge on, with its normal vector pointing up. The point lies below the plane, on the side opposite to . The dashed segment from meets the plane at a right angle at , and its length is the distance .   The plane x plus 2 y plus z equals 4 seen nearly edge on, with the points P on it and S below it, the vector P S, the normal vector n at P, and the perpendicular from S to the plane meeting it at Q.  A light blue patch of the plane x plus 2 y plus z equals 4, seen nearly edge on. At the point P (0, 0, 4) on the plane, a blue normal vector n equal to (1, 2, 1) points up, away from the plane. A green arrow, the vector P S, runs from P down to the point S (1, 0, negative 2), which lies below the plane, on the side opposite to n. A red dashed segment rises from S to the point Q (11 sixths, 5 thirds, negative 7 sixths) on the plane, meeting the plane at a right angle, marked by a small square; its length is the distance d equals 5 over the square root of 6. A grey dashed segment on the plane joins P to Q.     We can also find the point of the plane closest to , the foot of the perpendicular from . Since , with in the plane and along , we have , so     "
},
{
  "id": "fig-planes-distance",
  "level": "2",
  "url": "sec-planes-distance.html#fig-planes-distance",
  "type": "Figure",
  "number": "3.6.12",
  "title": "",
  "body": " The distance of the point from the plane is the magnitude of the projection of onto the normal vector . The corner mark records that the dashed segment meets the plane at a right angle, so it is parallel to .    A parallelogram represents a plane seen in perspective. From a point P on the plane, a blue normal vector n points straight up and a green vector points up and to the right to a point S above the plane. A dashed dark red segment drops vertically from S to the plane; its length d is the distance from S to the plane, which equals the magnitude of the projection of P S onto n. A small square corner mark where the dashed segment meets the plane shows that the segment is perpendicular to the plane, and a grey dashed segment on the plane joins P to the foot of that drop.     "
},
{
  "id": "example-planes-distance",
  "level": "2",
  "url": "sec-planes-distance.html#example-planes-distance",
  "type": "Example",
  "number": "3.6.13",
  "title": "Distance from a point to a plane.",
  "body": " Distance from a point to a plane   Find the distance from the point to the plane with equation .    We need a point on the plane. We choose , which when substituted into the equation of the plane , gives . Hence, we have a point on the plane. We then compute the vector . Note that we also can extract the normal vector , from the equation of the plane, which is in the standard form . Substituting into gives    "
},
{
  "id": "example-planes-distance-shortest",
  "level": "2",
  "url": "sec-planes-distance.html#example-planes-distance-shortest",
  "type": "Example",
  "number": "3.6.14",
  "title": "Shortest distance from a point to a plane.",
  "body": " Shortest distance from a point to a plane   Find the shortest distance from the point to the plane .    We need a point on the plane. We choose , which when substituted into the equation of the plane , gives . Hence, we have a point on the plane. We then compute the vector . We also extract the normal vector , from the equation of the plane, which is in the standard form . Substituting into gives   The dot product came out negative because lies on the side of the plane opposite to , as shows; the absolute value in takes care of the sign.   The plane , drawn to scale and seen nearly edge on, with its normal vector pointing up. The point lies below the plane, on the side opposite to . The dashed segment from meets the plane at a right angle at , and its length is the distance .   The plane x plus 2 y plus z equals 4 seen nearly edge on, with the points P on it and S below it, the vector P S, the normal vector n at P, and the perpendicular from S to the plane meeting it at Q.  A light blue patch of the plane x plus 2 y plus z equals 4, seen nearly edge on. At the point P (0, 0, 4) on the plane, a blue normal vector n equal to (1, 2, 1) points up, away from the plane. A green arrow, the vector P S, runs from P down to the point S (1, 0, negative 2), which lies below the plane, on the side opposite to n. A red dashed segment rises from S to the point Q (11 sixths, 5 thirds, negative 7 sixths) on the plane, meeting the plane at a right angle, marked by a small square; its length is the distance d equals 5 over the square root of 6. A grey dashed segment on the plane joins P to Q.     We can also find the point of the plane closest to , the foot of the perpendicular from . Since , with in the plane and along , we have , so    "
},
{
  "id": "subsec-parabola",
  "level": "1",
  "url": "subsec-parabola.html",
  "type": "Subsection",
  "number": "3.7.1",
  "title": "Parabola",
  "body": " Parabola    A parabola is the set of points in a plane that are equidistant from a fixed point (the focus ) and a fixed line (the directrix ).    The standard equation follows from that definition and nothing else. Choose coordinates that make the picture symmetric: put the focus at and the directrix at , so the two sit on opposite sides of the origin at equal distances. A point lies on the parabola exactly when its distance to equals its distance to the directrix, and that second distance is measured straight down to the foot :   Both sides are non-negative, so squaring loses nothing:   The and terms cancel from both sides, leaving the standard form of the parabola:   So for the standard parabola the vertex is at the origin, the focus is at , and the directrix is the line . The vertex sits halfway between focus and directrix, which is why both are a distance from it. If the same algebra applies unchanged and the curve opens downward; interchanging the roles of and gives the sideways parabola    The parabola . The point is equidistant from the focus and the directrix .     pval = 0.6  f(x) = x^2\/(4*pval)  xP = 1.9       \\text{directrix: } y=-p   \\text{Focus }(0,p)   \\text{vertex}    P      x^2 = 4py                 Animation: as moves along the parabola, its distance to the focus always equals its distance to the directrix.     From equation to focus and directrix   Find the focus and the directrix of .    We begin by completing the square:   Comparing with gives , so . The graph is the standard parabola shifted right by one unit, so the vertex is at . Therefore the focus is at and the directrix is the horizontal line .   The parabola , opening downward with focus and directrix .     g(x) = -0.5*(x-1)^2      \\text{directrix } y=\\tfrac12   \\text{Focus }\\left(1,-\\tfrac12\\right)   (x-1)^2=-2y                  From focus and directrix to equation (a sideways parabola)   Find the equation of the parabola whose focus is and whose directrix is the vertical line . In which direction does it open?    Here we run in reverse. A point lies on the parabola exactly when its distance to the focus equals its distance to the directrix:   Squaring both sides and expanding,   The and constant terms cancel, leaving   Because the directrix is vertical and the focus lies to its right, the parabola opens to the right . Comparing with gives , so , consistent with the focus at . This is the same equidistance idea as the previous example, but with a horizontal axis of symmetry.   The parabola opens to the right; is equidistant from the focus and the directrix .     P(x,y) = y^2 - 8*x  yP = 4      x=-2   \\text{Focus }(2,0)   \\text{vertex}    P      y^2 = 8x                  "
},
{
  "id": "def-parabola",
  "level": "2",
  "url": "subsec-parabola.html#def-parabola",
  "type": "Definition",
  "number": "3.7.1",
  "title": "",
  "body": "  A parabola is the set of points in a plane that are equidistant from a fixed point (the focus ) and a fixed line (the directrix ).   "
},
{
  "id": "fig-parabola-def",
  "level": "2",
  "url": "subsec-parabola.html#fig-parabola-def",
  "type": "Figure",
  "number": "3.7.2",
  "title": "",
  "body": " The parabola . The point is equidistant from the focus and the directrix .     pval = 0.6  f(x) = x^2\/(4*pval)  xP = 1.9       \\text{directrix: } y=-p   \\text{Focus }(0,p)   \\text{vertex}    P      x^2 = 4py               "
},
{
  "id": "vid-parabola-focus",
  "level": "2",
  "url": "subsec-parabola.html#vid-parabola-focus",
  "type": "Figure",
  "number": "3.7.3",
  "title": "",
  "body": " Animation: as moves along the parabola, its distance to the focus always equals its distance to the directrix.   "
},
{
  "id": "ex-parabola-1",
  "level": "2",
  "url": "subsec-parabola.html#ex-parabola-1",
  "type": "Example",
  "number": "3.7.4",
  "title": "From equation to focus and directrix.",
  "body": " From equation to focus and directrix   Find the focus and the directrix of .    We begin by completing the square:   Comparing with gives , so . The graph is the standard parabola shifted right by one unit, so the vertex is at . Therefore the focus is at and the directrix is the horizontal line .   The parabola , opening downward with focus and directrix .     g(x) = -0.5*(x-1)^2      \\text{directrix } y=\\tfrac12   \\text{Focus }\\left(1,-\\tfrac12\\right)   (x-1)^2=-2y                "
},
{
  "id": "ex-parabola-2",
  "level": "2",
  "url": "subsec-parabola.html#ex-parabola-2",
  "type": "Example",
  "number": "3.7.6",
  "title": "From focus and directrix to equation (a sideways parabola).",
  "body": " From focus and directrix to equation (a sideways parabola)   Find the equation of the parabola whose focus is and whose directrix is the vertical line . In which direction does it open?    Here we run in reverse. A point lies on the parabola exactly when its distance to the focus equals its distance to the directrix:   Squaring both sides and expanding,   The and constant terms cancel, leaving   Because the directrix is vertical and the focus lies to its right, the parabola opens to the right . Comparing with gives , so , consistent with the focus at . This is the same equidistance idea as the previous example, but with a horizontal axis of symmetry.   The parabola opens to the right; is equidistant from the focus and the directrix .     P(x,y) = y^2 - 8*x  yP = 4      x=-2   \\text{Focus }(2,0)   \\text{vertex}    P      y^2 = 8x                 "
},
{
  "id": "subsec-ellipse",
  "level": "1",
  "url": "subsec-ellipse.html",
  "type": "Subsection",
  "number": "3.7.2",
  "title": "Ellipse",
  "body": " Ellipse    An ellipse is the set of points in a plane the sum of whose distances from two fixed points and (the foci ) is constant.    An ellipse centred at the origin with its foci on the -axis has the standard form The segment joining and is the semi-major axis , the segment joining and is the semi-minor axis , and the foci satisfy .   An ellipse with foci and . Each slanted segment from to a focus has length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2         a  a      F_1(c,0)  F_2(-c,0)   (0,b)  (0,-b)  (a,0)  (-a,0)  \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1                Animation: as travels around the ellipse, the sum of its distances to the two foci stays fixed at .    Where do the formulas for come from? Two facts do all the work. First, evaluating at the vertex shows that the two focal radii there are and , so their sum is which identifies the constant in the definition as ; equivalently . Second, evaluating at the co-vertex forces by symmetry, and that radius is the hypotenuse of a right triangle with legs and . Pythagoras then gives   So for the ellipse in , is the hypotenuse of that triangle, which is why is the largest of the three lengths and why carries a minus sign.   Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; sliding it to the co-vertex builds the right triangle giving .     Horizontal ellipse   Sketch the graph of and locate the foci.    Dividing through by puts the equation in the standard form :   The larger denominator sits under , so the major axis is horizontal with and . Then, by , so the foci are and .   The ellipse with foci at .     E(x,y) = x^2\/9 + y^2\/4  cc = sqrt(5)             F_1  F_2  \\frac{x^2}{9}+\\frac{y^2}{4}=1               Animation: in practice, put the equation in standard form and read off the larger denominator; then is the semi-major axis, measured from the center to a vertex.       A vertical ellipse (foci on the -axis)   Sketch the graph of and locate the foci.    Dividing by ,   This time the larger denominator, , sits under , so the major axis is vertical . The semi-major axis is (along the -axis) and the semi-minor axis is (along the -axis). Hence, by ,   Because the major axis is vertical, the foci lie on the -axis: and . The lesson of the twist: read off the larger denominator first, since it decides which axis carries the foci.   The vertical ellipse ; the foci sit on the major axis, and each segment from to a focus has length .     E(x,y) = x^2\/16 + y^2\/25         a=5      F_1(0,3)  F_2(0,-3)   (0,5)  (4,0)  \\frac{x^2}{16}+\\frac{y^2}{25}=1                 "
},
{
  "id": "def-ellipse",
  "level": "2",
  "url": "subsec-ellipse.html#def-ellipse",
  "type": "Definition",
  "number": "3.7.8",
  "title": "",
  "body": "  An ellipse is the set of points in a plane the sum of whose distances from two fixed points and (the foci ) is constant.   "
},
{
  "id": "subsec-ellipse-3",
  "level": "2",
  "url": "subsec-ellipse.html#subsec-ellipse-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "semi-major axis semi-minor axis "
},
{
  "id": "fig-ellipse-def",
  "level": "2",
  "url": "subsec-ellipse.html#fig-ellipse-def",
  "type": "Figure",
  "number": "3.7.9",
  "title": "",
  "body": " An ellipse with foci and . Each slanted segment from to a focus has length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2         a  a      F_1(c,0)  F_2(-c,0)   (0,b)  (0,-b)  (a,0)  (-a,0)  \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1              "
},
{
  "id": "vid-ellipse-sum",
  "level": "2",
  "url": "subsec-ellipse.html#vid-ellipse-sum",
  "type": "Figure",
  "number": "3.7.10",
  "title": "",
  "body": " Animation: as travels around the ellipse, the sum of its distances to the two foci stays fixed at .   "
},
{
  "id": "vid-ellipse-formula-a",
  "level": "2",
  "url": "subsec-ellipse.html#vid-ellipse-formula-a",
  "type": "Figure",
  "number": "3.7.11",
  "title": "",
  "body": " Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; sliding it to the co-vertex builds the right triangle giving .   "
},
{
  "id": "ex-ellipse-1",
  "level": "2",
  "url": "subsec-ellipse.html#ex-ellipse-1",
  "type": "Example",
  "number": "3.7.12",
  "title": "Horizontal ellipse.",
  "body": " Horizontal ellipse   Sketch the graph of and locate the foci.    Dividing through by puts the equation in the standard form :   The larger denominator sits under , so the major axis is horizontal with and . Then, by , so the foci are and .   The ellipse with foci at .     E(x,y) = x^2\/9 + y^2\/4  cc = sqrt(5)             F_1  F_2  \\frac{x^2}{9}+\\frac{y^2}{4}=1               Animation: in practice, put the equation in standard form and read off the larger denominator; then is the semi-major axis, measured from the center to a vertex.     "
},
{
  "id": "ex-ellipse-2",
  "level": "2",
  "url": "subsec-ellipse.html#ex-ellipse-2",
  "type": "Example",
  "number": "3.7.15",
  "title": "A vertical ellipse (foci on the <span class=\"process-math\">\\(y\\)<\/span>-axis).",
  "body": " A vertical ellipse (foci on the -axis)   Sketch the graph of and locate the foci.    Dividing by ,   This time the larger denominator, , sits under , so the major axis is vertical . The semi-major axis is (along the -axis) and the semi-minor axis is (along the -axis). Hence, by ,   Because the major axis is vertical, the foci lie on the -axis: and . The lesson of the twist: read off the larger denominator first, since it decides which axis carries the foci.   The vertical ellipse ; the foci sit on the major axis, and each segment from to a focus has length .     E(x,y) = x^2\/16 + y^2\/25         a=5      F_1(0,3)  F_2(0,-3)   (0,5)  (4,0)  \\frac{x^2}{16}+\\frac{y^2}{25}=1                "
},
{
  "id": "subsec-hyperbola",
  "level": "1",
  "url": "subsec-hyperbola.html",
  "type": "Subsection",
  "number": "3.7.3",
  "title": "Hyperbola",
  "body": " Hyperbola    A hyperbola is the set of points in a plane the difference of whose distances from two fixed points and (the foci ) is constant.    A hyperbola centred at the origin with its foci on the -axis has the standard form Its vertices are , the foci satisfy , and the asymptotes are .   A hyperbola opening left and right, with vertices , foci , and asymptotes .     aa = 2  bb = 1.6  cc = sqrt(aa^2 + bb^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2         y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x      F_1(c,0)  F_2(-c,0)      V_1  V_2  \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1                Animation: as moves along a branch, the absolute difference of its distances to the foci stays fixed at , while the branch hugs its asymptotes.    The formulas for arise exactly as they did for the ellipse, with sums replaced by differences. Evaluating at the vertex , the two focal radii are and , so identifying the constant as , or . For the second relation, draw the central box whose half-width is and half-height is . Its corner lies at distance from the center, so the right triangle with legs and has hypotenuse , and   Notice the contrast with the ellipse: there was the hypotenuse , so ; here is a leg , so . That single difference is the source of the sign change between the two formulas.   Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; the central box then builds the right triangle giving .    The same box explains the asymptotes. Solving for gives   The whole difference between the hyperbola and the pair of lines is that square root. As grows, , so the root tends to and the curve tends to those lines. The gap closes but never shuts: since for every finite , each branch stays strictly inside its asymptotes, approaching without ever touching. That is exactly the behavior of an asymptote and it is why and , which never appear as distances to a focus, nonetheless control the shape at infinity.  Geometrically the lines are just the extended diagonals of the central box, as shows: the diagonal through the corner rises over a run of , so its slope is , and the one through has slope . So drawing the box gives the asymptotes for free, and the box plus the two vertices is enough to sketch the curve. For a vertical hyperbola the box is the same, but the transverse axis is vertical and the slopes become .   The central box has half-width and half-height . Its diagonals, extended, are exactly the asymptotes: the diagonal to the corner has run and rise , hence slope .     aa = 2  bb = 1.6  H(x,y) = x^2\/aa^2 - y^2\/bb^2                       (a,b)  a  b  y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x  \\text{central box}                   Horizontal hyperbola   Find the foci and asymptotes of the hyperbola and sketch its graph.    Dividing by gives the standard form :   Since the -term is positive, the hyperbola opens left and right. Then, by , so the foci are , the vertices are , and the asymptotes are .   The hyperbola with foci , vertices , and asymptotes .     H(x,y) = x^2\/16 - y^2\/9         y=\\tfrac34 x  y=-\\tfrac34 x      F_1(5,0)  F_2(-5,0)      V_1  V_2  \\frac{x^2}{16}-\\frac{y^2}{9}=1                Animation: in practice, put the equation in standard form and read off the denominator under the positive term; then is measured along the transverse axis, from the center to a vertex.       A vertical hyperbola (opens up and down)   Find the vertices, foci, and asymptotes of and sketch its graph.    Dividing by and being careful with signs,   Now the -term is the positive one, so the hyperbola opens up and down . In this orientation is the denominator under , giving (measured along the -axis) and . Still using ,   So the vertices are and the foci are , both on the -axis. For a vertical hyperbola the asymptotes are note the slope uses here, not . The transverse axis has simply rotated from horizontal to vertical.   The vertical hyperbola : it opens up and down, with vertices , foci , and asymptotes .     H(x,y) = y^2\/9 - x^2\/16         y=\\tfrac34 x  y=-\\tfrac34 x      F_1(0,5)  F_2(0,-5)      V_1  V_2  \\frac{y^2}{9}-\\frac{x^2}{16}=1                 "
},
{
  "id": "def-hyperbola",
  "level": "2",
  "url": "subsec-hyperbola.html#def-hyperbola",
  "type": "Definition",
  "number": "3.7.17",
  "title": "",
  "body": "  A hyperbola is the set of points in a plane the difference of whose distances from two fixed points and (the foci ) is constant.   "
},
{
  "id": "fig-hyperbola-def",
  "level": "2",
  "url": "subsec-hyperbola.html#fig-hyperbola-def",
  "type": "Figure",
  "number": "3.7.18",
  "title": "",
  "body": " A hyperbola opening left and right, with vertices , foci , and asymptotes .     aa = 2  bb = 1.6  cc = sqrt(aa^2 + bb^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2         y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x      F_1(c,0)  F_2(-c,0)      V_1  V_2  \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1              "
},
{
  "id": "vid-hyperbola-diff",
  "level": "2",
  "url": "subsec-hyperbola.html#vid-hyperbola-diff",
  "type": "Figure",
  "number": "3.7.19",
  "title": "",
  "body": " Animation: as moves along a branch, the absolute difference of its distances to the foci stays fixed at , while the branch hugs its asymptotes.   "
},
{
  "id": "vid-hyperbola-formula-a",
  "level": "2",
  "url": "subsec-hyperbola.html#vid-hyperbola-formula-a",
  "type": "Figure",
  "number": "3.7.20",
  "title": "",
  "body": " Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; the central box then builds the right triangle giving .   "
},
{
  "id": "fig-hyperbola-box",
  "level": "2",
  "url": "subsec-hyperbola.html#fig-hyperbola-box",
  "type": "Figure",
  "number": "3.7.21",
  "title": "",
  "body": " The central box has half-width and half-height . Its diagonals, extended, are exactly the asymptotes: the diagonal to the corner has run and rise , hence slope .     aa = 2  bb = 1.6  H(x,y) = x^2\/aa^2 - y^2\/bb^2                       (a,b)  a  b  y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x  \\text{central box}                 "
},
{
  "id": "ex-hyperbola-1",
  "level": "2",
  "url": "subsec-hyperbola.html#ex-hyperbola-1",
  "type": "Example",
  "number": "3.7.22",
  "title": "Horizontal hyperbola.",
  "body": " Horizontal hyperbola   Find the foci and asymptotes of the hyperbola and sketch its graph.    Dividing by gives the standard form :   Since the -term is positive, the hyperbola opens left and right. Then, by , so the foci are , the vertices are , and the asymptotes are .   The hyperbola with foci , vertices , and asymptotes .     H(x,y) = x^2\/16 - y^2\/9         y=\\tfrac34 x  y=-\\tfrac34 x      F_1(5,0)  F_2(-5,0)      V_1  V_2  \\frac{x^2}{16}-\\frac{y^2}{9}=1                Animation: in practice, put the equation in standard form and read off the denominator under the positive term; then is measured along the transverse axis, from the center to a vertex.     "
},
{
  "id": "ex-hyperbola-2",
  "level": "2",
  "url": "subsec-hyperbola.html#ex-hyperbola-2",
  "type": "Example",
  "number": "3.7.25",
  "title": "A vertical hyperbola (opens up and down).",
  "body": " A vertical hyperbola (opens up and down)   Find the vertices, foci, and asymptotes of and sketch its graph.    Dividing by and being careful with signs,   Now the -term is the positive one, so the hyperbola opens up and down . In this orientation is the denominator under , giving (measured along the -axis) and . Still using ,   So the vertices are and the foci are , both on the -axis. For a vertical hyperbola the asymptotes are note the slope uses here, not . The transverse axis has simply rotated from horizontal to vertical.   The vertical hyperbola : it opens up and down, with vertices , foci , and asymptotes .     H(x,y) = y^2\/9 - x^2\/16         y=\\tfrac34 x  y=-\\tfrac34 x      F_1(0,5)  F_2(0,-5)      V_1  V_2  \\frac{y^2}{9}-\\frac{x^2}{16}=1                "
},
{
  "id": "subsec-app-reflector",
  "level": "1",
  "url": "subsec-app-reflector.html",
  "type": "Subsection",
  "number": "3.7.4",
  "title": "*Application: Parabolic Reflectors",
  "body": " *Application: Parabolic Reflectors   Starred section. This one is for the interested reader. It will not be examined.  Satellite dishes, radio telescopes, headlights, and solar cookers are all parabolic in cross-section, and for one reason: a parabola has a reflection property . Every ray travelling parallel to the axis of the parabola reflects off the curve and passes through the focus . Run the argument backwards and a source placed at the focus emits a perfectly parallel beam which is why a headlight is shaped this way too.  This is not a coincidence of the shape; it follows from the equidistance definition ( ). For the tangent at the point has slope , and a short computation shows that the incoming vertical ray and the segment from that point to make equal angles with the normal. The law of reflection then sends every such ray straight to the focus, so that is where the receiver goes.   A parabolic dish. Rays arriving parallel to the axis (orange) reflect off the dish (red) and all converge on the focus, where the receiver sits.     pval = 0.6  f(x) = x^2\/(4*pval)               \\text{focus (receiver)}  \\text{incoming parallel rays}               Animation: parallel rays strike the dish at different points and all reflect through the single focus.     Placing the receiver   A satellite dish has a parabolic cross-section that is feet wide and foot deep at its center. How far from the vertex should the receiver be mounted?    Put the vertex at the origin with the dish opening upward, so the cross-section is . The dish is feet wide and foot deep, so the rim passes through the point . Substituting,   The receiver belongs at the focus , that is, foot above the vertex which here happens to be exactly level with the rim.    "
},
{
  "id": "subsec-app-reflector-3",
  "level": "2",
  "url": "subsec-app-reflector.html#subsec-app-reflector-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "reflection property "
},
{
  "id": "fig-parabola-reflector",
  "level": "2",
  "url": "subsec-app-reflector.html#fig-parabola-reflector",
  "type": "Figure",
  "number": "3.7.27",
  "title": "",
  "body": " A parabolic dish. Rays arriving parallel to the axis (orange) reflect off the dish (red) and all converge on the focus, where the receiver sits.     pval = 0.6  f(x) = x^2\/(4*pval)               \\text{focus (receiver)}  \\text{incoming parallel rays}             "
},
{
  "id": "vid-parabolic-reflector",
  "level": "2",
  "url": "subsec-app-reflector.html#vid-parabolic-reflector",
  "type": "Figure",
  "number": "3.7.28",
  "title": "",
  "body": " Animation: parallel rays strike the dish at different points and all reflect through the single focus.   "
},
{
  "id": "ex-app-reflector",
  "level": "2",
  "url": "subsec-app-reflector.html#ex-app-reflector",
  "type": "Example",
  "number": "3.7.29",
  "title": "Placing the receiver.",
  "body": " Placing the receiver   A satellite dish has a parabolic cross-section that is feet wide and foot deep at its center. How far from the vertex should the receiver be mounted?    Put the vertex at the origin with the dish opening upward, so the cross-section is . The dish is feet wide and foot deep, so the rim passes through the point . Substituting,   The receiver belongs at the focus , that is, foot above the vertex which here happens to be exactly level with the rim.   "
},
{
  "id": "subsec-app-whisper",
  "level": "1",
  "url": "subsec-app-whisper.html",
  "type": "Subsection",
  "number": "3.7.5",
  "title": "*Application: Whispering Galleries",
  "body": " *Application: Whispering Galleries   Starred section. This one is for the interested reader. It will not be examined.  An ellipse has a reflection property of its own: a ray leaving one focus reflects off the ellipse and passes through the other focus. In a room whose ceiling is a half-ellipse the dome of St. Paul's Cathedral, or Statuary Hall in the U.S. Capitol a whisper released at one focus is gathered up by the whole ceiling and delivered to a listener standing at the other focus, while people in between hear nothing.  The constant-sum definition ( ) explains why it works so well. Every path from one focus to the wall and on to the other focus has total length the same length, no matter where it strikes. So the reflected sound does not merely arrive at the far focus: it arrives from every direction at the same instant , in phase, and the pieces reinforce one another instead of smearing out. That is what makes a whisper audible across the room.   The interior of St. Paul's Cathedral beneath Wren's dome. Hand-coloured aquatint by Thomas Rowlandson and Augustus Pugin, from Ackermann's Microcosm of London (1809). Public domain, via The Metropolitan Museum of Art .    A hand-coloured aquatint from 1809 showing the interior of Saint Paul's Cathedral, looking up toward the great dome above the crossing, with small figures of visitors walking the marble floor below.      A whispering gallery seen from above. Five sound paths leave the speaker at one focus, bounce off the elliptical wall, and all arrive at the listener at the other focus. Each path has the same total length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2  Px(t) = aa*cos(t)  Py(t) = bb*sin(t)                 F_2  \\text{speaker}   F_1  \\text{listener}                Animation: sound leaves one focus in many directions, reflects off the wall, and reconverges at the other focus every path the same length .     Where should the listener stand?   A whispering gallery is feet long and feet wide. Where should the speaker and the listener stand, and how far does the whisper travel on its way across?    Model the room as with center at the origin. The room is feet long and feet wide, so and , giving and . Then, by ,   The two people should stand at the foci , that is, feet from the center along the long axis, or feet apart. Whatever point of the wall the sound bounces off, it travels a total of feet the same distance every way round, which is exactly why it arrives in phase.    "
},
{
  "id": "fig-stpauls-1809",
  "level": "2",
  "url": "subsec-app-whisper.html#fig-stpauls-1809",
  "type": "Figure",
  "number": "3.7.30",
  "title": "",
  "body": " The interior of St. Paul's Cathedral beneath Wren's dome. Hand-coloured aquatint by Thomas Rowlandson and Augustus Pugin, from Ackermann's Microcosm of London (1809). Public domain, via The Metropolitan Museum of Art .    A hand-coloured aquatint from 1809 showing the interior of Saint Paul's Cathedral, looking up toward the great dome above the crossing, with small figures of visitors walking the marble floor below.    "
},
{
  "id": "fig-ellipse-whisper",
  "level": "2",
  "url": "subsec-app-whisper.html#fig-ellipse-whisper",
  "type": "Figure",
  "number": "3.7.31",
  "title": "",
  "body": " A whispering gallery seen from above. Five sound paths leave the speaker at one focus, bounce off the elliptical wall, and all arrive at the listener at the other focus. Each path has the same total length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2  Px(t) = aa*cos(t)  Py(t) = bb*sin(t)                 F_2  \\text{speaker}   F_1  \\text{listener}              "
},
{
  "id": "vid-whispering-gallery",
  "level": "2",
  "url": "subsec-app-whisper.html#vid-whispering-gallery",
  "type": "Figure",
  "number": "3.7.32",
  "title": "",
  "body": " Animation: sound leaves one focus in many directions, reflects off the wall, and reconverges at the other focus every path the same length .   "
},
{
  "id": "ex-app-whisper",
  "level": "2",
  "url": "subsec-app-whisper.html#ex-app-whisper",
  "type": "Example",
  "number": "3.7.33",
  "title": "Where should the listener stand?",
  "body": " Where should the listener stand?   A whispering gallery is feet long and feet wide. Where should the speaker and the listener stand, and how far does the whisper travel on its way across?    Model the room as with center at the origin. The room is feet long and feet wide, so and , giving and . Then, by ,   The two people should stand at the foci , that is, feet from the center along the long axis, or feet apart. Whatever point of the wall the sound bounces off, it travels a total of feet the same distance every way round, which is exactly why it arrives in phase.   "
},
{
  "id": "subsec-app-loran",
  "level": "1",
  "url": "subsec-app-loran.html",
  "type": "Subsection",
  "number": "3.7.6",
  "title": "*Application: Hyperbolic Navigation (LORAN)",
  "body": " *Application: Hyperbolic Navigation (LORAN)   Starred section. This one is for the interested reader. It will not be examined.  Progress in electrical engineering enabled navigation systems based on the transmission of electromagnetic waves. One example is LORAN-C marine navigation, developed in the United States during World War II. A vessel receives a synchronized signal from a pair of transmitters; the signal from the more distant transmitter arrives later, so the measured delay determines the difference between the vessel's distances to the two transmitters, where is the signal speed. The set of points with a constant difference of distances from two fixed points is precisely a hyperbola with those points as foci, so one measurement tells the vessel which hyperbola it is on the one with and the sign of the delay (which pulse arrived first) tells it which branch. A delay measured against another pair of stations places the vessel on a second curve, and since its true position must satisfy both measurements at once, the vessel sits where the two curves cross.   Hyperbolic navigation. The measured delay places the unknown position on the solid hyperbola with foci at the receivers and ; a different delay would place it on the dashed one instead.     cc = 3  aa = 1.5  bb = sqrt(cc^2 - aa^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2  aa2 = 0.7  bb2 = sqrt(cc^2 - aa2^2)  H2(x,y) = x^2\/aa2^2 - y^2\/bb2^2  sP = 0.9          A   P_2   P_1  |r_2-r_1|=2a  r_2  r_1                  Animation: the point moves, and both signal distances and change but their difference does not, tracing out the hyperbola.     Locating a hiker from three receivers   Three receivers , , and are deployed in the landscape. The figure captures the distances we know. Emma's tourist navigation device sends a signal to all three receivers. The signal arrives at receivers and at the same time, and at receiver it arrives microseconds later. Where is Emma located? Assume the signal travels km per second, and determine the position in a suitably chosen coordinate system.   The exercise data: and are km apart, and is km directly above the point km beyond .                 48\\ \\text{km}      12\\ \\text{km}       36\\ \\text{km}   P_2   P_1   P_3                 We first translate the two timing facts into geometry. The signal reaches and simultaneously, so Emma is equidistant from them: he lies on the perpendicular bisector of the segment . The signal reaches  microseconds after , so Emma is farther from than from . He therefore also lies on the branch nearer of the hyperbola with foci and whose constant distance difference is km.  Now we choose coordinates so that has the simplest possible equation. Place the origin at the midpoint of , point the positive -axis along , and choose the positive -axis so that has positive second coordinate. Since every given length is a multiple of , let one unit on each axis be km. Then    The coordinate system: origin at the midpoint of , one unit km.          O   P_2   P_1   P_3               Let denote Emma's unknown position, and let be the perpendicular bisector of . The line passes through the midpoint of the segment, and since , the direction is perpendicular to the segment. Parametrically,   For the hyperbola, the foci are and , so the center is and . The constant difference units equals , so , and then . Hence and since is closer to , it lies on the right branch: .  It remains to intersect with . Substituting the parametric equations into :   The discriminant is , so   Substituting into the parametric equations gives that is, . Substituting gives and , that is, .  The point fails the branch condition , and the physics says why: lies on the left branch, km closer to than to , so a signal sent from would reach  earlier than the opposite of what was measured. Emma's position is therefore about in kilometers from . As a check, the distances come out exactly: units and units, so units km, as required. In kilometers, Emma is km from and .   The solution: is the intersection of the bisector with the right branch of . The second intersection , on the left branch, is rejected.     H(x,y) = x^2 - y^2\/3  Ax = 19\/13  Ay = 24\/13      o  h    \\tfrac{19}{13}  \\tfrac{24}{13}   A   A_2\\ \\text{(rejected)}   S   P_2   P_1   P_3                   What if Emma were not equidistant from and ?  The exercise was arranged so that the signal reached and simultaneously, and that is what kept the algebra easy: a distance difference of zero is the degenerate case of the hyperbola, and the locus collapses to a straight line, the perpendicular bisector of . We then only had to substitute a linear parametrization into one quadratic equation.  If the two arrival times differed, the delay would instead give a nonzero difference , and Emma would lie on a genuine second hyperbola, with foci and tilted, since its focal axis is not parallel to a coordinate axis. Locating him would then mean intersecting the correct branches of two hyperbolas, as in the figure below. Conceptually nothing changes each measurement contributes one curve, and the position is their common point but algebraically we would be solving two quadratic equations together rather than a linear one and a quadratic one.    Two measurements fix the position. The first delay (receivers , ) puts on the blue branch; the second (receivers , ) puts it on the purple branch. The position is at the crossing, and the dashed segments show the three distances , , .     sP = 0.9  Px = 1.5*cosh(sP)  Py = sqrt(6.75)*sinh(sP)  k1 = sqrt((Px+3)^2 + Py^2) - sqrt((Px-3)^2 + Py^2)  k2 = sqrt((Px+1)^2 + (Py-3.8)^2) - sqrt((Px-3)^2 + Py^2)  H1(x,y) = sqrt((x+3)^2 + y^2) - sqrt((x-3)^2 + y^2)  H2(x,y) = sqrt((x+1)^2 + (y-3.8)^2) - sqrt((x-3)^2 + y^2)         r_1  r_2  r_3          r_2-r_1=2a  r_3-r_1=2a'    A   P_1   P_2   P_3                   "
},
{
  "id": "fig-hyperbola-loran",
  "level": "2",
  "url": "subsec-app-loran.html#fig-hyperbola-loran",
  "type": "Figure",
  "number": "3.7.34",
  "title": "",
  "body": " Hyperbolic navigation. The measured delay places the unknown position on the solid hyperbola with foci at the receivers and ; a different delay would place it on the dashed one instead.     cc = 3  aa = 1.5  bb = sqrt(cc^2 - aa^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2  aa2 = 0.7  bb2 = sqrt(cc^2 - aa2^2)  H2(x,y) = x^2\/aa2^2 - y^2\/bb2^2  sP = 0.9          A   P_2   P_1  |r_2-r_1|=2a  r_2  r_1                "
},
{
  "id": "vid-hyperbolic-navigation",
  "level": "2",
  "url": "subsec-app-loran.html#vid-hyperbolic-navigation",
  "type": "Figure",
  "number": "3.7.35",
  "title": "",
  "body": " Animation: the point moves, and both signal distances and change but their difference does not, tracing out the hyperbola.   "
},
{
  "id": "ex-app-loran",
  "level": "2",
  "url": "subsec-app-loran.html#ex-app-loran",
  "type": "Example",
  "number": "3.7.36",
  "title": "Locating a hiker from three receivers.",
  "body": " Locating a hiker from three receivers   Three receivers , , and are deployed in the landscape. The figure captures the distances we know. Emma's tourist navigation device sends a signal to all three receivers. The signal arrives at receivers and at the same time, and at receiver it arrives microseconds later. Where is Emma located? Assume the signal travels km per second, and determine the position in a suitably chosen coordinate system.   The exercise data: and are km apart, and is km directly above the point km beyond .                 48\\ \\text{km}      12\\ \\text{km}       36\\ \\text{km}   P_2   P_1   P_3                 We first translate the two timing facts into geometry. The signal reaches and simultaneously, so Emma is equidistant from them: he lies on the perpendicular bisector of the segment . The signal reaches  microseconds after , so Emma is farther from than from . He therefore also lies on the branch nearer of the hyperbola with foci and whose constant distance difference is km.  Now we choose coordinates so that has the simplest possible equation. Place the origin at the midpoint of , point the positive -axis along , and choose the positive -axis so that has positive second coordinate. Since every given length is a multiple of , let one unit on each axis be km. Then    The coordinate system: origin at the midpoint of , one unit km.          O   P_2   P_1   P_3               Let denote Emma's unknown position, and let be the perpendicular bisector of . The line passes through the midpoint of the segment, and since , the direction is perpendicular to the segment. Parametrically,   For the hyperbola, the foci are and , so the center is and . The constant difference units equals , so , and then . Hence and since is closer to , it lies on the right branch: .  It remains to intersect with . Substituting the parametric equations into :   The discriminant is , so   Substituting into the parametric equations gives that is, . Substituting gives and , that is, .  The point fails the branch condition , and the physics says why: lies on the left branch, km closer to than to , so a signal sent from would reach  earlier than the opposite of what was measured. Emma's position is therefore about in kilometers from . As a check, the distances come out exactly: units and units, so units km, as required. In kilometers, Emma is km from and .   The solution: is the intersection of the bisector with the right branch of . The second intersection , on the left branch, is rejected.     H(x,y) = x^2 - y^2\/3  Ax = 19\/13  Ay = 24\/13      o  h    \\tfrac{19}{13}  \\tfrac{24}{13}   A   A_2\\ \\text{(rejected)}   S   P_2   P_1   P_3                 "
},
{
  "id": "rem-loran-two-hyperbolas",
  "level": "2",
  "url": "subsec-app-loran.html#rem-loran-two-hyperbolas",
  "type": "Remark",
  "number": "3.7.40",
  "title": "What if Emma were not equidistant from <span class=\"process-math\">\\(P_1\\)<\/span> and <span class=\"process-math\">\\(P_3\\text{?}\\)<\/span>",
  "body": " What if Emma were not equidistant from and ?  The exercise was arranged so that the signal reached and simultaneously, and that is what kept the algebra easy: a distance difference of zero is the degenerate case of the hyperbola, and the locus collapses to a straight line, the perpendicular bisector of . We then only had to substitute a linear parametrization into one quadratic equation.  If the two arrival times differed, the delay would instead give a nonzero difference , and Emma would lie on a genuine second hyperbola, with foci and tilted, since its focal axis is not parallel to a coordinate axis. Locating him would then mean intersecting the correct branches of two hyperbolas, as in the figure below. Conceptually nothing changes each measurement contributes one curve, and the position is their common point but algebraically we would be solving two quadratic equations together rather than a linear one and a quadratic one.  "
},
{
  "id": "fig-hyperbola-loran-fix",
  "level": "2",
  "url": "subsec-app-loran.html#fig-hyperbola-loran-fix",
  "type": "Figure",
  "number": "3.7.41",
  "title": "",
  "body": " Two measurements fix the position. The first delay (receivers , ) puts on the blue branch; the second (receivers , ) puts it on the purple branch. The position is at the crossing, and the dashed segments show the three distances , , .     sP = 0.9  Px = 1.5*cosh(sP)  Py = sqrt(6.75)*sinh(sP)  k1 = sqrt((Px+3)^2 + Py^2) - sqrt((Px-3)^2 + Py^2)  k2 = sqrt((Px+1)^2 + (Py-3.8)^2) - sqrt((Px-3)^2 + Py^2)  H1(x,y) = sqrt((x+3)^2 + y^2) - sqrt((x-3)^2 + y^2)  H2(x,y) = sqrt((x+1)^2 + (y-3.8)^2) - sqrt((x-3)^2 + y^2)         r_1  r_2  r_3          r_2-r_1=2a  r_3-r_1=2a'    A   P_1   P_2   P_3                  "
},
{
  "id": "subsec-elliptical-paraboloid",
  "level": "1",
  "url": "subsec-elliptical-paraboloid.html",
  "type": "Subsection",
  "number": "3.8.1",
  "title": "Elliptical Paraboloid",
  "body": " Elliptical Paraboloid  We begin with the case in which and appear squared with coefficients of the same sign, while appears only to the first power. In equation , take , , , , and . Equation then reduces to the surface known as an elliptical paraboloid .  By fixing the value of , , or , we cut the surface with a plane and obtain traces that are conic sections. For example, setting , , and in turn gives the following traces, as shown in :    The traces of the elliptical paraboloid in the planes , , and .    The trace in the plane x = 2: a parabola opening upward.    f(t) = (t, 1 + t^2\/9)       x=2:\\ \\ z = 1 + \\tfrac{y^2}{9}            The trace in the plane y = -3: a parabola opening upward.    f(t) = (t, t^2\/4 + 1)       y=-3:\\ \\ z = \\tfrac{x^2}{4} + 1            The trace in the plane z = 1: an ellipse.    f(t) = (2*cos(t), 3*sin(t))       z=1:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = 1              Slicing the elliptical paraboloid with planes , , and .    The animation in shows these slices being taken one at a time.   Slicing with planes , , and .    With traces of two parabolas and one ellipse, it is natural to call this quadric surface and elliptical paraboloid.  "
},
{
  "id": "subsec-elliptical-paraboloid-2",
  "level": "2",
  "url": "subsec-elliptical-paraboloid.html#subsec-elliptical-paraboloid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "elliptical paraboloid "
},
{
  "id": "fig-elliptical-paraboloid-traces",
  "level": "2",
  "url": "subsec-elliptical-paraboloid.html#fig-elliptical-paraboloid-traces",
  "type": "Figure",
  "number": "3.8.1",
  "title": "",
  "body": " The traces of the elliptical paraboloid in the planes , , and .    The trace in the plane x = 2: a parabola opening upward.    f(t) = (t, 1 + t^2\/9)       x=2:\\ \\ z = 1 + \\tfrac{y^2}{9}            The trace in the plane y = -3: a parabola opening upward.    f(t) = (t, t^2\/4 + 1)       y=-3:\\ \\ z = \\tfrac{x^2}{4} + 1            The trace in the plane z = 1: an ellipse.    f(t) = (2*cos(t), 3*sin(t))       z=1:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = 1            "
},
{
  "id": "fig-elliptical-paraboloid-slices",
  "level": "2",
  "url": "subsec-elliptical-paraboloid.html#fig-elliptical-paraboloid-slices",
  "type": "Figure",
  "number": "3.8.2",
  "title": "",
  "body": " Slicing the elliptical paraboloid with planes , , and .   "
},
{
  "id": "fig-elliptical-paraboloid-video",
  "level": "2",
  "url": "subsec-elliptical-paraboloid.html#fig-elliptical-paraboloid-video",
  "type": "Figure",
  "number": "3.8.3",
  "title": "",
  "body": " Slicing with planes , , and .   "
},
{
  "id": "subsec-hyperbolic-paraboloid",
  "level": "1",
  "url": "subsec-hyperbolic-paraboloid.html",
  "type": "Subsection",
  "number": "3.8.2",
  "title": "Hyperbolic Paraboloid",
  "body": " Hyperbolic Paraboloid  Now change a single sign: keep to the first power, but let the squared terms in and carry opposite signs. In equation , take , , , , and . Equation becomes a hyperbolic paraboloid . That one sign is enough to change the surface completely.  As in the previous example ( ), fixing the value of , , or produces traces that are conic sections. Again setting , , and in turn gives the following traces, as shown in :    The traces of the hyperbolic paraboloid in the planes , , and .    The trace in the plane x = 2: a parabola opening downward.    f(t) = (t, 1 - t^2\/9)       x=2:\\ \\ z = 1 - \\tfrac{y^2}{9}            The trace in the plane y = -3: a parabola opening upward.    f(t) = (t, t^2\/4 - 1)       y=-3:\\ \\ z = \\tfrac{x^2}{4} - 1            The trace in the plane z = 1: a hyperbola opening left and right.    fa(t) = (2*cosh(t), 3*sinh(t))  fb(t) = (-2*cosh(t), 3*sinh(t))          z=1:\\ \\ \\tfrac{x^2}{4} - \\tfrac{y^2}{9} = 1              Slicing the hyperbolic paraboloid with planes , , and .    The animation in shows these slices being taken one at a time.   Slicing with planes , , and .    Similar to the elliptical paraboloid, with traces of two parabolas, but with one hyperbola, it is natural to call this quadric surface a hyperbolic paraboloid.  "
},
{
  "id": "subsec-hyperbolic-paraboloid-2",
  "level": "2",
  "url": "subsec-hyperbolic-paraboloid.html#subsec-hyperbolic-paraboloid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic paraboloid "
},
{
  "id": "fig-hyperbolic-paraboloid-traces",
  "level": "2",
  "url": "subsec-hyperbolic-paraboloid.html#fig-hyperbolic-paraboloid-traces",
  "type": "Figure",
  "number": "3.8.4",
  "title": "",
  "body": " The traces of the hyperbolic paraboloid in the planes , , and .    The trace in the plane x = 2: a parabola opening downward.    f(t) = (t, 1 - t^2\/9)       x=2:\\ \\ z = 1 - \\tfrac{y^2}{9}            The trace in the plane y = -3: a parabola opening upward.    f(t) = (t, t^2\/4 - 1)       y=-3:\\ \\ z = \\tfrac{x^2}{4} - 1            The trace in the plane z = 1: a hyperbola opening left and right.    fa(t) = (2*cosh(t), 3*sinh(t))  fb(t) = (-2*cosh(t), 3*sinh(t))          z=1:\\ \\ \\tfrac{x^2}{4} - \\tfrac{y^2}{9} = 1            "
},
{
  "id": "fig-hyperbolic-paraboloid-slices",
  "level": "2",
  "url": "subsec-hyperbolic-paraboloid.html#fig-hyperbolic-paraboloid-slices",
  "type": "Figure",
  "number": "3.8.5",
  "title": "",
  "body": " Slicing the hyperbolic paraboloid with planes , , and .   "
},
{
  "id": "fig-hyperbolic-paraboloid-video",
  "level": "2",
  "url": "subsec-hyperbolic-paraboloid.html#fig-hyperbolic-paraboloid-video",
  "type": "Figure",
  "number": "3.8.6",
  "title": "",
  "body": " Slicing with planes , , and .   "
},
{
  "id": "subsec-ellipsoid",
  "level": "1",
  "url": "subsec-ellipsoid.html",
  "type": "Subsection",
  "number": "3.8.3",
  "title": "Ellipsoid",
  "body": " Ellipsoid  Suppose next that all three variables appear squared with coefficients of the same sign, and that no linear term is present at all. In equation , take , , , , and . Equation reduces to an ellipsoid .  By allowing fixed values of surface to intersect the coordinate planes ( , , and ), we find the following traces, as shown in :    The traces of the ellipsoid in the coordinate planes , , and .    The trace in the plane x = 0: an ellipse with semi-axes 3 and 4.    f(t) = (3*cos(t), 4*sin(t))       x=0:\\ \\ \\tfrac{y^2}{9} + \\tfrac{z^2}{16} = 1            The trace in the plane y = 0: an ellipse with semi-axes 2 and 4.    f(t) = (2*cos(t), 4*sin(t))       y=0:\\ \\ \\tfrac{x^2}{4} + \\tfrac{z^2}{16} = 1            The trace in the plane z = 0: an ellipse with semi-axes 2 and 3.    f(t) = (2*cos(t), 3*sin(t))       z=0:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = 1              Slicing the ellipsoid with planes , , and .    The animation in shows these slices being taken one at a time.   Slicing with planes , , and .      "
},
{
  "id": "subsec-ellipsoid-2",
  "level": "2",
  "url": "subsec-ellipsoid.html#subsec-ellipsoid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "ellipsoid "
},
{
  "id": "fig-ellipsoid-traces",
  "level": "2",
  "url": "subsec-ellipsoid.html#fig-ellipsoid-traces",
  "type": "Figure",
  "number": "3.8.7",
  "title": "",
  "body": " The traces of the ellipsoid in the coordinate planes , , and .    The trace in the plane x = 0: an ellipse with semi-axes 3 and 4.    f(t) = (3*cos(t), 4*sin(t))       x=0:\\ \\ \\tfrac{y^2}{9} + \\tfrac{z^2}{16} = 1            The trace in the plane y = 0: an ellipse with semi-axes 2 and 4.    f(t) = (2*cos(t), 4*sin(t))       y=0:\\ \\ \\tfrac{x^2}{4} + \\tfrac{z^2}{16} = 1            The trace in the plane z = 0: an ellipse with semi-axes 2 and 3.    f(t) = (2*cos(t), 3*sin(t))       z=0:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = 1            "
},
{
  "id": "fig-ellipsoid-slices",
  "level": "2",
  "url": "subsec-ellipsoid.html#fig-ellipsoid-slices",
  "type": "Figure",
  "number": "3.8.8",
  "title": "",
  "body": " Slicing the ellipsoid with planes , , and .   "
},
{
  "id": "fig-ellipsoid-video",
  "level": "2",
  "url": "subsec-ellipsoid.html#fig-ellipsoid-video",
  "type": "Figure",
  "number": "3.8.9",
  "title": "",
  "body": " Slicing with planes , , and .   "
},
{
  "id": "subsec-elliptic-cone",
  "level": "1",
  "url": "subsec-elliptic-cone.html",
  "type": "Subsection",
  "number": "3.8.4",
  "title": "Elliptic Cone",
  "body": " Elliptic Cone  Finally, keep all three squared terms, but let the coefficient of be negative and set the constant on the right-hand side to zero. In equation , take , , , , and . Equation becomes an elliptic cone .  Note that this looks similar to the equation of an elliptical paraboloid but has the same degree as and . Consequently, since has the same degree as and , the traces would behave linearly instead of quadratically. Structurally, from the traces, two hyperbolas and an ellipse. We can see the traces through the intersection of the planes , , and , as shown in :    The traces of the elliptic cone in the planes , , and .    The trace in the plane x = 2: a hyperbola opening up and down.    fa(t) = (3*sinh(t), cosh(t))  fb(t) = (3*sinh(t), -cosh(t))          x=2:\\ \\ z^2 - \\tfrac{y^2}{9} = 1            The trace in the plane y = -3: a hyperbola opening up and down.    fa(t) = (2*sinh(t), cosh(t))  fb(t) = (2*sinh(t), -cosh(t))          y=-3:\\ \\ z^2 - \\tfrac{x^2}{4} = 1            The trace in the plane z = 1: an ellipse.    f(t) = (2*cos(t), 3*sin(t))       z=1:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = 1              Slicing the elliptic cone with planes , , and .    The animation in shows these slices being taken one at a time.   Slicing with planes , , and .      "
},
{
  "id": "subsec-elliptic-cone-2",
  "level": "2",
  "url": "subsec-elliptic-cone.html#subsec-elliptic-cone-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "elliptic cone "
},
{
  "id": "fig-elliptic-cone-traces",
  "level": "2",
  "url": "subsec-elliptic-cone.html#fig-elliptic-cone-traces",
  "type": "Figure",
  "number": "3.8.10",
  "title": "",
  "body": " The traces of the elliptic cone in the planes , , and .    The trace in the plane x = 2: a hyperbola opening up and down.    fa(t) = (3*sinh(t), cosh(t))  fb(t) = (3*sinh(t), -cosh(t))          x=2:\\ \\ z^2 - \\tfrac{y^2}{9} = 1            The trace in the plane y = -3: a hyperbola opening up and down.    fa(t) = (2*sinh(t), cosh(t))  fb(t) = (2*sinh(t), -cosh(t))          y=-3:\\ \\ z^2 - \\tfrac{x^2}{4} = 1            The trace in the plane z = 1: an ellipse.    f(t) = (2*cos(t), 3*sin(t))       z=1:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = 1            "
},
{
  "id": "fig-elliptic-cone-slices",
  "level": "2",
  "url": "subsec-elliptic-cone.html#fig-elliptic-cone-slices",
  "type": "Figure",
  "number": "3.8.11",
  "title": "",
  "body": " Slicing the elliptic cone with planes , , and .   "
},
{
  "id": "fig-elliptic-cone-video",
  "level": "2",
  "url": "subsec-elliptic-cone.html#fig-elliptic-cone-video",
  "type": "Figure",
  "number": "3.8.12",
  "title": "",
  "body": " Slicing with planes , , and .   "
},
{
  "id": "subsec-hyperboloids",
  "level": "1",
  "url": "subsec-hyperboloids.html",
  "type": "Subsection",
  "number": "3.8.5",
  "title": "Hyperboloids",
  "body": " Hyperboloids  The two remaining quadric surfaces are left for you to explore. The aim of this section is to practice the slicing method of the previous sections on a new pair of surfaces and, in doing so, to see what separates a hyperboloid of one sheet from a hyperboloid of two sheets.   Slicing the Hyperboloids   Use the same slicing method as in the previous subsections to study the two surfaces both of which come from equation . For the first surface , , , , and ; for the second surface , , , , and . For the ellipsoid all three squared terms were positive; here exactly one squared term is negative for the first surface and exactly two are negative for the second. Keep this count in mind as you work through the traces. Discover why the first is called a hyperboloid of one sheet while the second is called a hyperboloid of two sheets . Pay particular attention to the traces in the horizontal planes : they are what tells the two surfaces apart.     For the surface , find the trace in the plane for an arbitrary constant , and the traces in the coordinate planes and . For which values of does the plane actually intersect the surface? Identify each trace as an ellipse, parabola, or hyperbola.    Slicing with the plane gives Since the right-hand side is positive for every value of , every horizontal plane meets the surface in an ellipse. The smallest one, in the plane , is the waist of the surface, and the ellipses grow as increases. In the coordinate planes we find hyperbolas: The traces are shown in , and lets you slice the surface yourself.   The traces of the hyperboloid of one sheet in the coordinate planes , , and .    The trace in the plane x = 0: a hyperbola opening left and right.    fa(t) = (3*cosh(t), 4*sinh(t))  fb(t) = (-3*cosh(t), 4*sinh(t))          x=0:\\ \\ \\tfrac{y^2}{9} - \\tfrac{z^2}{16} = 1            The trace in the plane y = 0: a hyperbola opening left and right.    fa(t) = (2*cosh(t), 4*sinh(t))  fb(t) = (-2*cosh(t), 4*sinh(t))          y=0:\\ \\ \\tfrac{x^2}{4} - \\tfrac{z^2}{16} = 1            The trace in the plane z = 0: an ellipse, the smallest horizontal trace.    f(t) = (2*cos(t), 3*sin(t))       z=0:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = 1              Slicing the hyperboloid of one sheet with planes , , and .    The animation in shows these slices being taken one at a time.   Slicing with planes , , and .        Repeat the analysis for the surface . For which values of does the plane intersect the surface this time? What happens for between those values?    Slicing with the plane now gives and this time the sign of the right-hand side matters. For the right-hand side is negative, so the plane misses the surface entirely; there is no trace at all . For the trace is the single point , and only for do we get ellipses, which grow as increases. In the coordinate planes we again find hyperbolas, both opening up and down: The traces are shown in , and lets you watch the plane pass through the gap without touching the surface.   The traces of the hyperboloid of two sheets in the planes , , and .    The trace in the plane x = 0: a hyperbola opening up and down.    fa(t) = (3*sinh(t), 4*cosh(t))  fb(t) = (3*sinh(t), -4*cosh(t))          x=0:\\ \\ \\tfrac{z^2}{16} - \\tfrac{y^2}{9} = 1            The trace in the plane y = 0: a hyperbola opening up and down.    fa(t) = (2*sinh(t), 4*cosh(t))  fb(t) = (2*sinh(t), -4*cosh(t))          y=0:\\ \\ \\tfrac{z^2}{16} - \\tfrac{x^2}{4} = 1            The trace in the plane z = 5: an ellipse. Planes with the absolute value of z less than 4 miss the surface entirely.    f(t) = (1.5*cos(t), 2.25*sin(t))       z=5:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = \\tfrac{9}{16}              Slicing the hyperboloid of two sheets with planes , , and .    The animation in shows these slices being taken one at a time.   Slicing with planes , , and .        Using only the traces in the planes , explain why the first surface is called a hyperboloid of one sheet and the second a hyperboloid of two sheets . Can you predict the number of sheets directly from the signs in the equation?    The horizontal traces tell the two surfaces apart. For the first surface the plane produces an ellipse for every value of : the ellipses stack on top of one another without interruption, so the surface is a single connected piece  one sheet . For the second surface there is no trace at all when : the surface has a gap around the origin and splits into two separate pieces, one with and one with   two sheets .  The signs in the equation predict this without any graphing. With the equation written with on the right-hand side, count the negative squared terms: one negative term gives a hyperboloid of one sheet, and two negative terms give a hyperboloid of two sheets. The axis of the hyperboloid is the axis of the variable that appears with the minority sign: for the first surface the -term is the lone negative, and for the second the -term is the lone positive, so both hyperboloids have the -axis as their axis.     "
},
{
  "id": "activity-hyperboloids",
  "level": "2",
  "url": "subsec-hyperboloids.html#activity-hyperboloids",
  "type": "Activity",
  "number": "3.8.5.1",
  "title": "Slicing the Hyperboloids.",
  "body": " Slicing the Hyperboloids   Use the same slicing method as in the previous subsections to study the two surfaces both of which come from equation . For the first surface , , , , and ; for the second surface , , , , and . For the ellipsoid all three squared terms were positive; here exactly one squared term is negative for the first surface and exactly two are negative for the second. Keep this count in mind as you work through the traces. Discover why the first is called a hyperboloid of one sheet while the second is called a hyperboloid of two sheets . Pay particular attention to the traces in the horizontal planes : they are what tells the two surfaces apart.     For the surface , find the trace in the plane for an arbitrary constant , and the traces in the coordinate planes and . For which values of does the plane actually intersect the surface? Identify each trace as an ellipse, parabola, or hyperbola.    Slicing with the plane gives Since the right-hand side is positive for every value of , every horizontal plane meets the surface in an ellipse. The smallest one, in the plane , is the waist of the surface, and the ellipses grow as increases. In the coordinate planes we find hyperbolas: The traces are shown in , and lets you slice the surface yourself.   The traces of the hyperboloid of one sheet in the coordinate planes , , and .    The trace in the plane x = 0: a hyperbola opening left and right.    fa(t) = (3*cosh(t), 4*sinh(t))  fb(t) = (-3*cosh(t), 4*sinh(t))          x=0:\\ \\ \\tfrac{y^2}{9} - \\tfrac{z^2}{16} = 1            The trace in the plane y = 0: a hyperbola opening left and right.    fa(t) = (2*cosh(t), 4*sinh(t))  fb(t) = (-2*cosh(t), 4*sinh(t))          y=0:\\ \\ \\tfrac{x^2}{4} - \\tfrac{z^2}{16} = 1            The trace in the plane z = 0: an ellipse, the smallest horizontal trace.    f(t) = (2*cos(t), 3*sin(t))       z=0:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = 1              Slicing the hyperboloid of one sheet with planes , , and .    The animation in shows these slices being taken one at a time.   Slicing with planes , , and .        Repeat the analysis for the surface . For which values of does the plane intersect the surface this time? What happens for between those values?    Slicing with the plane now gives and this time the sign of the right-hand side matters. For the right-hand side is negative, so the plane misses the surface entirely; there is no trace at all . For the trace is the single point , and only for do we get ellipses, which grow as increases. In the coordinate planes we again find hyperbolas, both opening up and down: The traces are shown in , and lets you watch the plane pass through the gap without touching the surface.   The traces of the hyperboloid of two sheets in the planes , , and .    The trace in the plane x = 0: a hyperbola opening up and down.    fa(t) = (3*sinh(t), 4*cosh(t))  fb(t) = (3*sinh(t), -4*cosh(t))          x=0:\\ \\ \\tfrac{z^2}{16} - \\tfrac{y^2}{9} = 1            The trace in the plane y = 0: a hyperbola opening up and down.    fa(t) = (2*sinh(t), 4*cosh(t))  fb(t) = (2*sinh(t), -4*cosh(t))          y=0:\\ \\ \\tfrac{z^2}{16} - \\tfrac{x^2}{4} = 1            The trace in the plane z = 5: an ellipse. Planes with the absolute value of z less than 4 miss the surface entirely.    f(t) = (1.5*cos(t), 2.25*sin(t))       z=5:\\ \\ \\tfrac{x^2}{4} + \\tfrac{y^2}{9} = \\tfrac{9}{16}              Slicing the hyperboloid of two sheets with planes , , and .    The animation in shows these slices being taken one at a time.   Slicing with planes , , and .        Using only the traces in the planes , explain why the first surface is called a hyperboloid of one sheet and the second a hyperboloid of two sheets . Can you predict the number of sheets directly from the signs in the equation?    The horizontal traces tell the two surfaces apart. For the first surface the plane produces an ellipse for every value of : the ellipses stack on top of one another without interruption, so the surface is a single connected piece  one sheet . For the second surface there is no trace at all when : the surface has a gap around the origin and splits into two separate pieces, one with and one with   two sheets .  The signs in the equation predict this without any graphing. With the equation written with on the right-hand side, count the negative squared terms: one negative term gives a hyperboloid of one sheet, and two negative terms give a hyperboloid of two sheets. The axis of the hyperboloid is the axis of the variable that appears with the minority sign: for the first surface the -term is the lone negative, and for the second the -term is the lone positive, so both hyperboloids have the -axis as their axis.    "
},
{
  "id": "subsec-quadric-summary",
  "level": "1",
  "url": "subsec-quadric-summary.html",
  "type": "Subsection",
  "number": "3.8.6",
  "title": "Summary of the Quadric Surfaces",
  "body": " Summary of the Quadric Surfaces  We collect the six surfaces of this section in . For each one the table gives its equation, a picture of the surface, and the equation and type of the cross-section cut by the planes , , and ; a cell also notes any value of for which that slice is just a point or a pair of lines. Each trace is worked out in the subsections above, beginning with and continued in the hyperboloid activity, . A printable copy of the whole table is available as a PDF .   The six parent quadric surfaces, with the equation and type of the slice cut by each family of coordinate planes , , and .   A table of the six quadric surfaces. Each row gives the equation, a three-dimensional picture of the surface, and, for the x-equals-c, y-equals-c, and z-equals-c planes, the equation of the cross-section, its type (parabola, ellipse, or hyperbola with its opening direction), and any value of c for which the slice is only a point or a pair of lines.     "
},
{
  "id": "fig-quadric-summary",
  "level": "2",
  "url": "subsec-quadric-summary.html#fig-quadric-summary",
  "type": "Figure",
  "number": "3.8.19",
  "title": "",
  "body": " The six parent quadric surfaces, with the equation and type of the slice cut by each family of coordinate planes , , and .   A table of the six quadric surfaces. Each row gives the equation, a three-dimensional picture of the surface, and, for the x-equals-c, y-equals-c, and z-equals-c planes, the equation of the cross-section, its type (parabola, ellipse, or hyperbola with its opening direction), and any value of c for which the slice is only a point or a pair of lines.    "
},
{
  "id": "subsec-quadric-applications",
  "level": "1",
  "url": "subsec-quadric-applications.html",
  "type": "Subsection",
  "number": "3.8.7",
  "title": "*Quadric Surfaces in the World",
  "body": " *Quadric Surfaces in the World   Starred section. This one is for the interested reader. It will not be examined.  The surfaces of this section are more than abstract shapes. Each one appears in the physical world, and often it appears because of the very geometric properties we have been discovering by slicing.   Elliptical paraboloid. A paraboloid has a striking reflective property: every ray travelling parallel to its axis bounces off the surface and passes through a single point, the focus. This is why the dishes of radio telescopes and satellite receivers, and the reflectors behind car headlights and solar concentrators, are shaped like paraboloids they gather parallel incoming rays to one point, or, run in reverse, send rays out in a single parallel beam. The benefit is sensitivity: because parallel rays converge on the focus no matter where they strike the surface, enlarging the dish simply gathers more of a faint signal onto the same receiver, letting a radio telescope detect fainter and more distant objects. The National Radio Astronomy Observatory explains how a parabolic dish bounces incoming radio waves to a focus .   The dishes of the Very Large Array are elliptical paraboloids, focusing incoming radio waves onto a single receiver. (Photo: Wikimedia Commons, CC BY 3.0.)   A row of large white parabolic radio-telescope dishes on a desert plain.     Hyperbolic paraboloid. The saddle is doubly ruled : through every point pass two straight lines that lie entirely on the surface, just like the flat traces the two crossing lines in the plane  that appear when we slice it in . A doubly curved roof can therefore be built out of straight beams, or poured over straight formwork, which makes the hyperbolic paraboloid both strong and inexpensive to build. It is the shape of many saddle roofs and of Félix Candela's thin concrete shells and, on a smaller scale, of a Pringles potato chip. The benefit is efficiency: a thin shell of this shape carries its load by compression and tension acting within the surface rather than by bending, so it can roof a very wide span with only a few inches of material. Encyclopaedia Britannica's article on shell structures describes how such curved roofs are engineered from straight lines.   The roof of the Scotiabank Saddledome in Calgary is a hyperbolic paraboloid. (Photo: Wikimedia Commons, CC BY-SA 3.0.)   A large arena whose roof dips in the middle and rises at the sides like a saddle.     Ellipsoid. An ellipsoid has two focal points, and a wave leaving one focus reflects off the surface straight toward the other. In a whispering gallery a whisper at one focus is heard clearly across the room at the other; in medical lithotripsy a shock wave generated at one focus is focused onto a kidney stone placed at the other, breaking it apart without surgery. On the largest scale, the Earth itself is modeled as a slightly flattened ellipsoid the reference ellipsoid against which GPS coordinates are measured. The benefit of this two-focus focusing is precision without contact: a lithotripter can concentrate its energy on a stone deep inside the body while sparing the surrounding tissue. Modeling the Earth as an ellipsoid brings a different benefit a single smooth equation captures its slight flattening, giving GPS a far more accurate reference than a sphere would. NOAA's National Geodetic Survey describes the reference ellipsoids that anchor those coordinates.   The Earth is modeled as an oblate ellipsoid, the reference surface behind GPS coordinates. (Image: NASA.)   A photograph of the whole Earth from space, very nearly spherical but slightly flattened.     Elliptic cone. When an aircraft flies faster than sound, the pressure waves it creates pile up into a cone that trails behind it, the Mach cone. The sonic boom you hear is the instant this cone of compressed air sweeps past you. This cone is not a design choice but an unavoidable consequence of the motion; even so, its geometry is informative: the sine of its half-angle equals , where is the Mach number, so a narrower cone means a faster aircraft. NASA's Glenn Research Center describes how supersonic disturbances stay confined within this cone .   A fighter jet at transonic speed, wrapped in a cone-shaped condensation cloud that traces out the Mach cone. (Photo: U.S. Navy.)   A jet in flight enveloped by a cone-shaped white cloud of condensed water vapor.     Hyperboloid of one sheet. Like the saddle, this surface is ruled  recall the two straight-line traces we found in the planes in . Because straight members can be arranged to sweep out its double curvature, it can be built cheaply from straight beams or straight formwork while remaining very stiff. This is exactly why the cooling towers of power plants, and open lattice towers such as Vladimir Shukhov's, are hyperboloids of one sheet. The benefit is that stiffness and wind resistance come almost for free: because the surface is ruled, the whole tower is assembled from straight, easily fabricated members, so it reaches great height with remarkably little material. The University of Houston's Engines of Our Ingenuity tells the story of Shukhov and these ruled towers.   A power-plant cooling tower is a hyperboloid of one sheet, assembled from straight structural members. (Photo: Wikimedia Commons, CC BY 3.0.)   A tall concrete cooling tower that narrows to a waist in the middle and flares out at the top and bottom.     Hyperboloid of two sheets. Like the ellipse, a hyperbola has two foci, and a ray aimed at one focus reflects toward the other. Reflecting telescopes of the Cassegrain and Ritchey Chrétien type including the Hubble Space Telescope use mirrors ground to hyperboloidal shapes to fold a long optical path into a short tube. The same two-focus idea drives hyperbolic navigation : comparing the arrival times of two signals places a receiver on a hyperboloid, and intersecting several such surfaces is how systems from LORAN to GPS pin down a location. The benefit is sharpness in a compact instrument: the paired hyperboloidal mirrors fold a long focal length into a short tube and cancel the aberrations that would blur a simpler design, keeping Hubble's images crisp across its whole field of view. NASA explains how these curved mirrors gather starlight in its overview of the Hubble Space Telescope's optics .   The Hubble Space Telescope focuses light with hyperboloidal mirrors. (Image: NASA.)   The cylindrical Hubble Space Telescope in orbit above the Earth.    "
},
{
  "id": "subsec-quadric-applications-4",
  "level": "2",
  "url": "subsec-quadric-applications.html#subsec-quadric-applications-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Elliptical paraboloid. "
},
{
  "id": "fig-app-paraboloid",
  "level": "2",
  "url": "subsec-quadric-applications.html#fig-app-paraboloid",
  "type": "Figure",
  "number": "3.8.20",
  "title": "",
  "body": " The dishes of the Very Large Array are elliptical paraboloids, focusing incoming radio waves onto a single receiver. (Photo: Wikimedia Commons, CC BY 3.0.)   A row of large white parabolic radio-telescope dishes on a desert plain.   "
},
{
  "id": "subsec-quadric-applications-6",
  "level": "2",
  "url": "subsec-quadric-applications.html#subsec-quadric-applications-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperbolic paraboloid. doubly ruled "
},
{
  "id": "fig-app-hyperbolic-paraboloid",
  "level": "2",
  "url": "subsec-quadric-applications.html#fig-app-hyperbolic-paraboloid",
  "type": "Figure",
  "number": "3.8.21",
  "title": "",
  "body": " The roof of the Scotiabank Saddledome in Calgary is a hyperbolic paraboloid. (Photo: Wikimedia Commons, CC BY-SA 3.0.)   A large arena whose roof dips in the middle and rises at the sides like a saddle.   "
},
{
  "id": "subsec-quadric-applications-8",
  "level": "2",
  "url": "subsec-quadric-applications.html#subsec-quadric-applications-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Ellipsoid. lithotripsy "
},
{
  "id": "fig-app-ellipsoid",
  "level": "2",
  "url": "subsec-quadric-applications.html#fig-app-ellipsoid",
  "type": "Figure",
  "number": "3.8.22",
  "title": "",
  "body": " The Earth is modeled as an oblate ellipsoid, the reference surface behind GPS coordinates. (Image: NASA.)   A photograph of the whole Earth from space, very nearly spherical but slightly flattened.   "
},
{
  "id": "subsec-quadric-applications-10",
  "level": "2",
  "url": "subsec-quadric-applications.html#subsec-quadric-applications-10",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Elliptic cone. sonic boom "
},
{
  "id": "fig-app-cone",
  "level": "2",
  "url": "subsec-quadric-applications.html#fig-app-cone",
  "type": "Figure",
  "number": "3.8.23",
  "title": "",
  "body": " A fighter jet at transonic speed, wrapped in a cone-shaped condensation cloud that traces out the Mach cone. (Photo: U.S. Navy.)   A jet in flight enveloped by a cone-shaped white cloud of condensed water vapor.   "
},
{
  "id": "subsec-quadric-applications-12",
  "level": "2",
  "url": "subsec-quadric-applications.html#subsec-quadric-applications-12",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperboloid of one sheet. ruled "
},
{
  "id": "fig-app-hyperboloid-one-sheet",
  "level": "2",
  "url": "subsec-quadric-applications.html#fig-app-hyperboloid-one-sheet",
  "type": "Figure",
  "number": "3.8.24",
  "title": "",
  "body": " A power-plant cooling tower is a hyperboloid of one sheet, assembled from straight structural members. (Photo: Wikimedia Commons, CC BY 3.0.)   A tall concrete cooling tower that narrows to a waist in the middle and flares out at the top and bottom.   "
},
{
  "id": "subsec-quadric-applications-14",
  "level": "2",
  "url": "subsec-quadric-applications.html#subsec-quadric-applications-14",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperboloid of two sheets. hyperbolic navigation "
},
{
  "id": "fig-app-hyperboloid-two-sheets",
  "level": "2",
  "url": "subsec-quadric-applications.html#fig-app-hyperboloid-two-sheets",
  "type": "Figure",
  "number": "3.8.25",
  "title": "",
  "body": " The Hubble Space Telescope focuses light with hyperboloidal mirrors. (Image: NASA.)   The cylindrical Hubble Space Telescope in orbit above the Earth.   "
},
{
  "id": "subsec-cylinders",
  "level": "1",
  "url": "subsec-cylinders.html",
  "type": "Subsection",
  "number": "3.8.8",
  "title": "Cylinders",
  "body": " Cylinders  One family of surfaces is still missing from this section, and it is the one whose name you already know. In everyday language a cylinder is a tin can; in this section the word means something broader, and the tin can is only the most familiar member of the family.    A cylinder is the set of all lines that are parallel to a given line and pass through a given plane curve, which is known as the generating curve of the cylinder.    The lines are called the rulings of the cylinder, and together they sweep out the surface, as in . Nothing in the definition asks the generating curve to be a circle, or even to be closed: any plane curve will do, and the rulings may be parallel to any line.   A cylinder: the lines through a plane curve (the generating curve) that are parallel to a given line .   A wavy curve C drawn in the xz-plane, and through each of its points a line parallel to the y-axis; the lines together form a corrugated sheet. A dashed line L parallel to the rulings stands to one side.     In this section the given line will always be one of the coordinate axes and the generating curve will lie in the coordinate plane perpendicular to it. That special position makes a cylinder easy to recognize from its equation, and the definition itself is all we need to draw it, as the next example shows.   A parabolic cylinder   Identify and sketch the surface .    Note that is missing from the equation of the surface, so the equation places no condition on at all. Begin in the -plane, where : there the equation describes a parabola, shown on the left of . This parabola is the generating curve.  Now take any point on the parabola. Since the equation does not involve , the point satisfies for every value of , which means that the entire line through parallel to the -axis lies on the surface. The same is true of every other point of the parabola, so the surface is made of all the lines parallel to the -axis that pass through the parabola . By , this is a cylinder: its generating curve is the parabola and its rulings are parallel to the -axis, as on the right of . We call it a parabolic cylinder . In equation , take , , , , and . A cylinder with a conic as its generating curve is a quadric surface in which one of the three variables is absent.    The parabolic cylinder . Left: the generating curve, the parabola in the -plane, with a point on it. Right: the line through parallel to the -axis, and the other lines parallel to it through the parabola, which together make up the surface.    The parabola z = x squared in the xz-plane, with the point P = (a, a squared) marked on it.    f(t) = (t, t^2)       P   y=0:\\ \\ z = x^2             Three-dimensional axes with the parabola z = x squared drawn in the xz-plane, the line through the point P on it parallel to the y-axis drawn in orange, and the other lines parallel to the y-axis through the parabola drawn in light blue, forming a trough.       lets you build the surface this way yourself: slide the point along the generating curve and watch the line through it, then switch on all the other parallel lines.   Building the parabolic cylinder from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.    The animation in builds the surface the same way, one line at a time.   Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines.      A word of warning. The equation is the equation of a parabola when we work in the -plane and the equation of a parabolic cylinder when we work in space. The equation alone cannot tell you which is meant; the context must. In this section, and in every chapter that follows, an equation in , , and describes a surface, even when one of the three letters happens not to appear.   A circular cylinder along the -axis   Identify and sketch the surface .    This time is the missing variable, so we begin in the -plane, where . There the equation describes the circle of radius centred at the origin, shown on the left of ; this circle is the generating curve.  Take any point of the circle, so that . Because does not appear in the equation, every point satisfies it too, whatever the value of : the whole line through parallel to the -axis lies on the surface. Doing this for every point of the circle, the surface is the set of all lines parallel to the -axis through the circle . By it is a cylinder with the circle as its generating curve and rulings parallel to the -axis, as on the right of : a circular cylinder of radius whose axis is the -axis the familiar tin can, lying on its side and extending forever in both directions. In equation , take , , , , and . Replacing the circle by an ellipse, say , gives an elliptic cylinder in exactly the same way.    The circular cylinder . Left: the generating curve, the circle in the -plane, with a point on it. Right: the line through parallel to the -axis, and the other lines parallel to it through the circle, which together make up the surface.    The circle of radius 2 centred at the origin in the yz-plane, with the point P = (b, c) marked on it.    f(t) = (2*cos(t), 2*sin(t))       P   x=0:\\ \\ y^2 + z^2 = 4             Three-dimensional axes with the circle of radius 2 drawn in the yz-plane, the line through the point P on it parallel to the x-axis drawn in orange, and the other lines parallel to the x-axis through the circle drawn in light blue, forming a tube around the x-axis.       builds this surface from its generating curve, and the animation in does the same one line at a time.   Building the circular cylinder from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.     Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines.      The two examples share one pattern, and it is the whole test for a cylinder in standard position: one variable is missing from the equation . The generating curve is then the graph of the equation in the coordinate plane of the other two variables, and the rulings are parallel to the axis of the missing variable, because that variable is free to take any value. When the generating curve is a conic section the cylinder is itself a quadric surface a parabolic, elliptic, or hyperbolic cylinder, according to the conic and these are the quadric surfaces that the six-row table of leaves out, the ones in which equation has lost a variable entirely. But the generating curve need not be a conic at all: the surface is a cylinder too, a corrugated sheet whose rulings run parallel to the -axis.  "
},
{
  "id": "def-cylinder",
  "level": "2",
  "url": "subsec-cylinders.html#def-cylinder",
  "type": "Definition",
  "number": "3.8.26",
  "title": "",
  "body": "  A cylinder is the set of all lines that are parallel to a given line and pass through a given plane curve, which is known as the generating curve of the cylinder.   "
},
{
  "id": "subsec-cylinders-4",
  "level": "2",
  "url": "subsec-cylinders.html#subsec-cylinders-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "rulings "
},
{
  "id": "fig-cylinder-definition",
  "level": "2",
  "url": "subsec-cylinders.html#fig-cylinder-definition",
  "type": "Figure",
  "number": "3.8.27",
  "title": "",
  "body": " A cylinder: the lines through a plane curve (the generating curve) that are parallel to a given line .   A wavy curve C drawn in the xz-plane, and through each of its points a line parallel to the y-axis; the lines together form a corrugated sheet. A dashed line L parallel to the rulings stands to one side.    "
},
{
  "id": "ex-parabolic-cylinder",
  "level": "2",
  "url": "subsec-cylinders.html#ex-parabolic-cylinder",
  "type": "Example",
  "number": "3.8.28",
  "title": "A parabolic cylinder.",
  "body": " A parabolic cylinder   Identify and sketch the surface .    Note that is missing from the equation of the surface, so the equation places no condition on at all. Begin in the -plane, where : there the equation describes a parabola, shown on the left of . This parabola is the generating curve.  Now take any point on the parabola. Since the equation does not involve , the point satisfies for every value of , which means that the entire line through parallel to the -axis lies on the surface. The same is true of every other point of the parabola, so the surface is made of all the lines parallel to the -axis that pass through the parabola . By , this is a cylinder: its generating curve is the parabola and its rulings are parallel to the -axis, as on the right of . We call it a parabolic cylinder . In equation , take , , , , and . A cylinder with a conic as its generating curve is a quadric surface in which one of the three variables is absent.    The parabolic cylinder . Left: the generating curve, the parabola in the -plane, with a point on it. Right: the line through parallel to the -axis, and the other lines parallel to it through the parabola, which together make up the surface.    The parabola z = x squared in the xz-plane, with the point P = (a, a squared) marked on it.    f(t) = (t, t^2)       P   y=0:\\ \\ z = x^2             Three-dimensional axes with the parabola z = x squared drawn in the xz-plane, the line through the point P on it parallel to the y-axis drawn in orange, and the other lines parallel to the y-axis through the parabola drawn in light blue, forming a trough.       lets you build the surface this way yourself: slide the point along the generating curve and watch the line through it, then switch on all the other parallel lines.   Building the parabolic cylinder from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.    The animation in builds the surface the same way, one line at a time.   Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines.     "
},
{
  "id": "ex-circular-cylinder",
  "level": "2",
  "url": "subsec-cylinders.html#ex-circular-cylinder",
  "type": "Example",
  "number": "3.8.32",
  "title": "A circular cylinder along the <span class=\"process-math\">\\(x\\)<\/span>-axis.",
  "body": " A circular cylinder along the -axis   Identify and sketch the surface .    This time is the missing variable, so we begin in the -plane, where . There the equation describes the circle of radius centred at the origin, shown on the left of ; this circle is the generating curve.  Take any point of the circle, so that . Because does not appear in the equation, every point satisfies it too, whatever the value of : the whole line through parallel to the -axis lies on the surface. Doing this for every point of the circle, the surface is the set of all lines parallel to the -axis through the circle . By it is a cylinder with the circle as its generating curve and rulings parallel to the -axis, as on the right of : a circular cylinder of radius whose axis is the -axis the familiar tin can, lying on its side and extending forever in both directions. In equation , take , , , , and . Replacing the circle by an ellipse, say , gives an elliptic cylinder in exactly the same way.    The circular cylinder . Left: the generating curve, the circle in the -plane, with a point on it. Right: the line through parallel to the -axis, and the other lines parallel to it through the circle, which together make up the surface.    The circle of radius 2 centred at the origin in the yz-plane, with the point P = (b, c) marked on it.    f(t) = (2*cos(t), 2*sin(t))       P   x=0:\\ \\ y^2 + z^2 = 4             Three-dimensional axes with the circle of radius 2 drawn in the yz-plane, the line through the point P on it parallel to the x-axis drawn in orange, and the other lines parallel to the x-axis through the circle drawn in light blue, forming a tube around the x-axis.       builds this surface from its generating curve, and the animation in does the same one line at a time.   Building the circular cylinder from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.     Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines.     "
},
{
  "id": "sec-fsv-functions-two-variables",
  "level": "1",
  "url": "sec-fsv-functions-two-variables.html",
  "type": "Subsection",
  "number": "4.1.1",
  "title": "Functions of Two Variables",
  "body": " Functions of Two Variables   One input and two inputs, side by side. On the left, determines the height . On the right, the pair determines the height , so is now a second input. Blue marks the input , green marks the second input , and gold marks the single output height in both graphs.    As an example consider . This function takes a pair of real numbers as its input and as an output gives a real number . For instance, consider the point , which is inside the disk . For as an input, the output is  shows this as a mapping: each point of the disk is sent to a number on the -axis.   The function takes a point of the disk and returns the single number . The point is sent to .     bt(t) = ((1-t)^2*1.6 + 2*t*(1-t)*7.0 + t^2*9.2, (1-t)^2*1.6 + 2*t*(1-t)*4.6 + t^2*0)  bb(t) = ((1-t)^2*(-1.44) + 2*t*(1-t)*3.8 + t^2*7.6, (1-t)^2*(-2.24) + 2*t*(1-t)*(-4.6) + t^2*0)              x^2+y^2\\le 1   x  y  z   P_0(0.5,0.5)    P(x,y)    f(0.5,0.5)=0.5    z=f(x,y)    f    f                 If we repeat this process for all the points inside the disk, we have a set of points in 3D of the form , which represent a surface known as a paraboloid . The surface is the graph of the function, and it is drawn in . Notice that the point of the domain sits in the -plane, while the corresponding point of the graph is , directly above it.   The graph of over the disk . The point of the domain lies in the -plane and the corresponding point lies on the surface directly above it.    A dome shaped surface, the graph of z equals one minus x squared minus y squared, sitting above a shaded disk in the x y plane. A dashed vertical segment joins the point P nought in the disk to the point P on the surface directly above it.      "
},
{
  "id": "fig-fsv-one-vs-two-variables-video",
  "level": "2",
  "url": "sec-fsv-functions-two-variables.html#fig-fsv-one-vs-two-variables-video",
  "type": "Figure",
  "number": "4.1.1",
  "title": "",
  "body": " One input and two inputs, side by side. On the left, determines the height . On the right, the pair determines the height , so is now a second input. Blue marks the input , green marks the second input , and gold marks the single output height in both graphs.   "
},
{
  "id": "fig-fsv-mapping",
  "level": "2",
  "url": "sec-fsv-functions-two-variables.html#fig-fsv-mapping",
  "type": "Figure",
  "number": "4.1.2",
  "title": "",
  "body": " The function takes a point of the disk and returns the single number . The point is sent to .     bt(t) = ((1-t)^2*1.6 + 2*t*(1-t)*7.0 + t^2*9.2, (1-t)^2*1.6 + 2*t*(1-t)*4.6 + t^2*0)  bb(t) = ((1-t)^2*(-1.44) + 2*t*(1-t)*3.8 + t^2*7.6, (1-t)^2*(-2.24) + 2*t*(1-t)*(-4.6) + t^2*0)              x^2+y^2\\le 1   x  y  z   P_0(0.5,0.5)    P(x,y)    f(0.5,0.5)=0.5    z=f(x,y)    f    f                "
},
{
  "id": "sec-fsv-functions-two-variables-5",
  "level": "2",
  "url": "sec-fsv-functions-two-variables.html#sec-fsv-functions-two-variables-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "paraboloid graph "
},
{
  "id": "fig-fsv-paraboloid",
  "level": "2",
  "url": "sec-fsv-functions-two-variables.html#fig-fsv-paraboloid",
  "type": "Figure",
  "number": "4.1.3",
  "title": "",
  "body": " The graph of over the disk . The point of the domain lies in the -plane and the corresponding point lies on the surface directly above it.    A dome shaped surface, the graph of z equals one minus x squared minus y squared, sitting above a shaded disk in the x y plane. A dashed vertical segment joins the point P nought in the disk to the point P on the surface directly above it.     "
},
{
  "id": "sec-fsv-level-curves",
  "level": "1",
  "url": "sec-fsv-level-curves.html",
  "type": "Subsection",
  "number": "4.1.2",
  "title": "Level Curves and Contour Maps",
  "body": " Level Curves and Contour Maps  Functions of two variables can be visualized by means of level curves . These are curves that connect points where the function takes on a given value . As an example, consider our previous example of . Setting gives so by each level curve is a circle centered at the origin, of radius . Taking the equally spaced values gives  shows these curves drawn on the surface itself: each one is the intersection of the graph with a horizontal plane .   Level curves of drawn on the surface at the equally spaced heights . The curve at height is the intersection of the graph with the horizontal plane ; higher values of give smaller circles.    A dome shaped surface with several horizontal circles drawn on it at different heights, each in a different colour. The circles are small near the top of the dome and grow larger further down.      From the projection of the level curves into the -plane we derive the so-called contour map (or contour plot ) of the function, as shown in . A contour map is a flat picture that still records the shape of the surface: where the contours are close together the surface is steep, and where they are far apart it is gentle.   The contour map of , obtained by projecting the level curves of down into the -plane. The contour interval is constant, ; the legend gives the value of along each circle.     c1(t) = (0.7071*cos(t), 0.7071*sin(t))  c2(t) = (1*cos(t), 1*sin(t))  c3(t) = (1.2247*cos(t), 1.2247*sin(t))  c4(t) = (1.4142*cos(t), 1.4142*sin(t))  c5(t) = (1.5811*cos(t), 1.5811*sin(t))          c=\\tfrac12  c=0  c=-\\tfrac12  c=-1  c=-\\tfrac32                  Sketching Level Curves   Sketch some level curves of the function .    Setting gives which for is an ellipse centered at the origin. For instance, for we have , which is an ellipse with and : it meets the -axis at and the -axis at . In general the level curve is the ellipse with semi-axes in the -direction and in the -direction, so the curves are stretched twice as far along the -axis as along the -axis. shows the level curves for several values of .  The surface itself is shown in . It is known as an elliptic paraboloid , since its intersections with the planes and are parabolas, whereas its intersections with the planes are ellipses.   Level curves of for the equally spaced values . Each is an ellipse twice as long in the -direction as in the -direction.     e1(t) = (0.4472*cos(t), 0.8944*sin(t))  e2(t) = (0.6325*cos(t), 1.2649*sin(t))  e3(t) = (0.7746*cos(t), 1.5492*sin(t))  e4(t) = (0.8944*cos(t), 1.7889*sin(t))  e5(t) = (1*cos(t), 2*sin(t))          c=0.2  c=0.4  c=0.6  c=0.8  c=1.0                The elliptic paraboloid . Slicing it with a horizontal plane produces the ellipses of ; the rings drawn here are at the same equally spaced heights .    A bowl shaped surface opening upwards, wider in the y direction than in the x direction, with several horizontal elliptical rings drawn on it at different heights.         Level Curves of a Saddle   Sketch some level curves of the function .    Setting gives This time the shape of the level curve depends on the sign of :    For it is a hyperbola that opens to the left and right, with vertices on the -axis. For instance, gives , with vertices .    For we get , that is : the level curve is the pair of lines and , which cross at the origin.    For we write the equation as , where now . It is a hyperbola that opens up and down, with vertices on the -axis. For instance, gives , with vertices .    All of these hyperbolas have the same asymptotes , which together make up the level curve . shows the level curves for the equally spaced values . Unlike the previous contour maps, no level curve goes around the origin: the positive values of occur in the left and right regions , and the negative values in the top and bottom regions .  The surface itself is shown in . It is known as a hyperbolic paraboloid , or saddle , since its intersections with the planes are the hyperbolas above, whereas its intersections with the planes and are parabolas. Along the -axis it follows the parabola , which opens upward, and along the -axis the parabola , which opens downward, so the origin is the lowest point of the surface in one direction and the highest point in the other.   Level curves of for the equally spaced values . For they are hyperbolas opening left and right, for hyperbolas opening up and down, and gives the two lines , the common asymptotes of all the others.     p1r(t) = (cosh(t), sinh(t))  p1l(t) = (-cosh(t), sinh(t))  p2r(t) = (1.4142*cosh(t), 1.4142*sinh(t))  p2l(t) = (-1.4142*cosh(t), 1.4142*sinh(t))  m1u(t) = (sinh(t), cosh(t))  m1d(t) = (sinh(t), -cosh(t))  m2u(t) = (1.4142*sinh(t), 1.4142*cosh(t))  m2d(t) = (1.4142*sinh(t), -1.4142*cosh(t))                 c=2  c=1  c=0  c=-1  c=-2                  The hyperbolic paraboloid over a disk centered at the origin, with heights drawn at half scale. The curves on it are the level curves at the heights , in the colours of : the surface rises along the -axis and falls along the -axis, and the two black lines at height cross at the saddle point.   A saddle shaped surface with coloured level curves drawn on it.   A saddle shaped surface over a disk, rising to two high lips over the positive and negative x axis and dipping to two low lips over the positive and negative y axis. Two black lines cross at the centre, where the surface is level. Orange and red curves run across the two high lips, and light and dark blue curves across the two low lips.        "
},
{
  "id": "sec-fsv-level-curves-2",
  "level": "2",
  "url": "sec-fsv-level-curves.html#sec-fsv-level-curves-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "level curves "
},
{
  "id": "fig-fsv-level-curves-3d",
  "level": "2",
  "url": "sec-fsv-level-curves.html#fig-fsv-level-curves-3d",
  "type": "Figure",
  "number": "4.1.4",
  "title": "",
  "body": " Level curves of drawn on the surface at the equally spaced heights . The curve at height is the intersection of the graph with the horizontal plane ; higher values of give smaller circles.    A dome shaped surface with several horizontal circles drawn on it at different heights, each in a different colour. The circles are small near the top of the dome and grow larger further down.     "
},
{
  "id": "sec-fsv-level-curves-4",
  "level": "2",
  "url": "sec-fsv-level-curves.html#sec-fsv-level-curves-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "contour map contour plot "
},
{
  "id": "fig-fsv-contour-map",
  "level": "2",
  "url": "sec-fsv-level-curves.html#fig-fsv-contour-map",
  "type": "Figure",
  "number": "4.1.5",
  "title": "",
  "body": " The contour map of , obtained by projecting the level curves of down into the -plane. The contour interval is constant, ; the legend gives the value of along each circle.     c1(t) = (0.7071*cos(t), 0.7071*sin(t))  c2(t) = (1*cos(t), 1*sin(t))  c3(t) = (1.2247*cos(t), 1.2247*sin(t))  c4(t) = (1.4142*cos(t), 1.4142*sin(t))  c5(t) = (1.5811*cos(t), 1.5811*sin(t))          c=\\tfrac12  c=0  c=-\\tfrac12  c=-1  c=-\\tfrac32                "
},
{
  "id": "example-fsv-level-curves",
  "level": "2",
  "url": "sec-fsv-level-curves.html#example-fsv-level-curves",
  "type": "Example",
  "number": "4.1.6",
  "title": "Sketching Level Curves.",
  "body": " Sketching Level Curves   Sketch some level curves of the function .    Setting gives which for is an ellipse centered at the origin. For instance, for we have , which is an ellipse with and : it meets the -axis at and the -axis at . In general the level curve is the ellipse with semi-axes in the -direction and in the -direction, so the curves are stretched twice as far along the -axis as along the -axis. shows the level curves for several values of .  The surface itself is shown in . It is known as an elliptic paraboloid , since its intersections with the planes and are parabolas, whereas its intersections with the planes are ellipses.   Level curves of for the equally spaced values . Each is an ellipse twice as long in the -direction as in the -direction.     e1(t) = (0.4472*cos(t), 0.8944*sin(t))  e2(t) = (0.6325*cos(t), 1.2649*sin(t))  e3(t) = (0.7746*cos(t), 1.5492*sin(t))  e4(t) = (0.8944*cos(t), 1.7889*sin(t))  e5(t) = (1*cos(t), 2*sin(t))          c=0.2  c=0.4  c=0.6  c=0.8  c=1.0                The elliptic paraboloid . Slicing it with a horizontal plane produces the ellipses of ; the rings drawn here are at the same equally spaced heights .    A bowl shaped surface opening upwards, wider in the y direction than in the x direction, with several horizontal elliptical rings drawn on it at different heights.       "
},
{
  "id": "example-fsv-saddle-level-curves",
  "level": "2",
  "url": "sec-fsv-level-curves.html#example-fsv-saddle-level-curves",
  "type": "Example",
  "number": "4.1.9",
  "title": "Level Curves of a Saddle.",
  "body": " Level Curves of a Saddle   Sketch some level curves of the function .    Setting gives This time the shape of the level curve depends on the sign of :    For it is a hyperbola that opens to the left and right, with vertices on the -axis. For instance, gives , with vertices .    For we get , that is : the level curve is the pair of lines and , which cross at the origin.    For we write the equation as , where now . It is a hyperbola that opens up and down, with vertices on the -axis. For instance, gives , with vertices .    All of these hyperbolas have the same asymptotes , which together make up the level curve . shows the level curves for the equally spaced values . Unlike the previous contour maps, no level curve goes around the origin: the positive values of occur in the left and right regions , and the negative values in the top and bottom regions .  The surface itself is shown in . It is known as a hyperbolic paraboloid , or saddle , since its intersections with the planes are the hyperbolas above, whereas its intersections with the planes and are parabolas. Along the -axis it follows the parabola , which opens upward, and along the -axis the parabola , which opens downward, so the origin is the lowest point of the surface in one direction and the highest point in the other.   Level curves of for the equally spaced values . For they are hyperbolas opening left and right, for hyperbolas opening up and down, and gives the two lines , the common asymptotes of all the others.     p1r(t) = (cosh(t), sinh(t))  p1l(t) = (-cosh(t), sinh(t))  p2r(t) = (1.4142*cosh(t), 1.4142*sinh(t))  p2l(t) = (-1.4142*cosh(t), 1.4142*sinh(t))  m1u(t) = (sinh(t), cosh(t))  m1d(t) = (sinh(t), -cosh(t))  m2u(t) = (1.4142*sinh(t), 1.4142*cosh(t))  m2d(t) = (1.4142*sinh(t), -1.4142*cosh(t))                 c=2  c=1  c=0  c=-1  c=-2                  The hyperbolic paraboloid over a disk centered at the origin, with heights drawn at half scale. The curves on it are the level curves at the heights , in the colours of : the surface rises along the -axis and falls along the -axis, and the two black lines at height cross at the saddle point.   A saddle shaped surface with coloured level curves drawn on it.   A saddle shaped surface over a disk, rising to two high lips over the positive and negative x axis and dipping to two low lips over the positive and negative y axis. Two black lines cross at the centre, where the surface is level. Orange and red curves run across the two high lips, and light and dark blue curves across the two low lips.       "
},
{
  "id": "sec-fsv-level-surfaces",
  "level": "1",
  "url": "sec-fsv-level-surfaces.html",
  "type": "Subsection",
  "number": "4.1.3",
  "title": "More Than Two Variables: Level Surfaces",
  "body": " More Than Two Variables: Level Surfaces  It is not possible to draw the graph of a function of more than two variables. The graph of a function would consist of the set of points in four-dimensional space . However, it is possible to draw the level surfaces of a function of three variables . These are the surfaces with equation   For example, taking with gives the spheres with equation , drawn in for . Each sphere collects the points at which takes one fixed value; as grows the spheres grow with it. For functions of four or more variables we can no longer visualize the graph or the level surfaces, and we must rely on intuition developed through the study of functions of two and three variables.   The level surfaces of are spheres. Shown here are , , and , cut away so the inner ones are visible.    Three concentric spheres of radii one, two and three, drawn cut away so that the smaller spheres inside can be seen. Each sphere is a level surface on which the function x squared plus y squared plus z squared is constant.       Level Surfaces of a Function of Three Variables   Describe the level surfaces of .    The level surface for is which is a cone: solving for gives , a double cone with vertex at the origin.  For , the level surfaces are the hyperboloids The hyperboloid has one sheet if , since then is satisfied for every value of , and the surface is connected. It has two sheets if , since then forces , so no point of the surface lies in the slab between the two sheets. The three cases are drawn in .   Level surfaces of . For the surface is a hyperboloid of one sheet, for it is a cone, and for it is a hyperboloid of two sheets.    Three surfaces side by side. On the left a hyperboloid of one sheet, a connected surface pinched in at the middle like a cooling tower. In the middle a double cone meeting at a point at the origin. On the right a hyperboloid of two sheets, consisting of two separate bowls, one opening upwards above the origin and one opening downwards below it.       The same three cases, animated. As passes through zero the hyperboloid of two sheets closes up into the cone and then opens out into the hyperboloid of one sheet.      "
},
{
  "id": "sec-fsv-level-surfaces-2",
  "level": "2",
  "url": "sec-fsv-level-surfaces.html#sec-fsv-level-surfaces-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "level surfaces "
},
{
  "id": "fig-fsv-level-spheres",
  "level": "2",
  "url": "sec-fsv-level-surfaces.html#fig-fsv-level-spheres",
  "type": "Figure",
  "number": "4.1.12",
  "title": "",
  "body": " The level surfaces of are spheres. Shown here are , , and , cut away so the inner ones are visible.    Three concentric spheres of radii one, two and three, drawn cut away so that the smaller spheres inside can be seen. Each sphere is a level surface on which the function x squared plus y squared plus z squared is constant.     "
},
{
  "id": "example-fsv-level-surfaces",
  "level": "2",
  "url": "sec-fsv-level-surfaces.html#example-fsv-level-surfaces",
  "type": "Example",
  "number": "4.1.13",
  "title": "Level Surfaces of a Function of Three Variables.",
  "body": " Level Surfaces of a Function of Three Variables   Describe the level surfaces of .    The level surface for is which is a cone: solving for gives , a double cone with vertex at the origin.  For , the level surfaces are the hyperboloids The hyperboloid has one sheet if , since then is satisfied for every value of , and the surface is connected. It has two sheets if , since then forces , so no point of the surface lies in the slab between the two sheets. The three cases are drawn in .   Level surfaces of . For the surface is a hyperboloid of one sheet, for it is a cone, and for it is a hyperboloid of two sheets.    Three surfaces side by side. On the left a hyperboloid of one sheet, a connected surface pinched in at the middle like a cooling tower. In the middle a double cone meeting at a point at the origin. On the right a hyperboloid of two sheets, consisting of two separate bowls, one opening upwards above the origin and one opening downwards below it.       The same three cases, animated. As passes through zero the hyperboloid of two sheets closes up into the cone and then opens out into the hyperboloid of one sheet.     "
},
{
  "id": "sec-lim-two-variable",
  "level": "1",
  "url": "sec-lim-two-variable.html",
  "type": "Subsection",
  "number": "4.2.1",
  "title": "Limits of Two-Variable Functions",
  "body": " Limits of Two-Variable Functions  For , we could ask what value the function approaches when approaches , and there were two possible directions (from the left and from the right) to approach , which we denoted by and . If , then .   For there are only two ways to approach : from the left and from the right. When both one-sided limits agree, their common value is .     f(x) = 1.8 + 0.42*(x-2.2) - 0.18*(x-2.2)^2  curve(t) = (t, f(t))   left(t) = (2.2 - 1.05*(1-t), f(2.2 - 1.05*(1-t)))  right(t) = (2.2 + 1.15*(1-t), f(2.2 + 1.15*(1-t)))   xleft(t) = (1.15 + 0.93*t, 0)  xright(t) = (3.35 - 1.03*t, 0)             f(x) \\to L    f(x) \\to L    x \\to a^-    x \\to a^+   a  L   y=f(x)                  In two variables the situation is richer, because there are infinitely many directions, and indeed infinitely many curved paths, along which a point can approach . This section makes that precise and develops the tools for computing such limits, and for showing that a limit fails to exist.  Consider the function that we studied in the previous section. Below are some key points regarding the limit of such a function.   I. There are infinitely many ways of approaching a point . A few such paths are drawn in green in .   A few of the infinitely many paths along which a point can approach . The paths may be straight lines or curves, and they may arrive from any direction.      p1(t) = (1.55 + 0.38*(1-t)*sin(4*(1-t)), 1.0 + 1.65*(1-t))  p2(t) = (1.55 - 1.45*(1-t), 1.0 + 0.85*(1-t)^2)  p3(t) = (1.55 + 1.85*(1-t), 1.0 + 0.80*(1-t)^2)  p4(t) = (1.55 + 1.55*(1-t) - 0.30*(1-t)^2, 1.0 - 0.95*(1-t))            (a,b)    a    b                  II. The limit exists if, regardless of the path taken to approach the point , the value of the function approaches the same value.   III. To show that does not exist, it suffices to show that the value of the function approaches two different values for two different paths taken to move towards .   A Limit That Does Not Exist   Consider the function . Does exist?    We begin by approaching the point along the line . Note that along the line , we have and hence Similarly, along ,   Let us next see what happens when approaching the point along the line . We have and hence   As was shown above and is depicted in , when approaching along different paths the function's value approaches different values: zero along and , and along . Therefore we can conclude that the limit does not exist.   Three paths of approach to the origin for . The function is constantly along the two axes and constantly along the line , so no single value is approached and the limit does not exist.     diag(t) = (t, t)         y=x    f=\\tfrac12    f=0    f=0   x  y                puts the same three paths on the surface itself. Click a path on the floor of the figure — or the matching button beneath it — and the piece of the surface above that path is drawn in. The surface is built so that its height depends only on the direction of approach, which is why each lifted path is a level line: whichever of the three you follow in, the height you arrive at is the one your path started with.   The three paths of , lifted onto the surface . Choosing or lifts to a path at height , while lifts to one at height , so the two approaches deliver two different numbers and the limit cannot exist.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path y=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The green trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path x=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The blue trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined. This differs from the value along either axis, so the two-variable limit does not exist.   A rotatable surface with the path y=x highlighted and its trace at height one half.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The gold trace lies at height one half on both sides of the missing point over the origin, unlike the height zero traces along the axes. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.        IV. Some useful properties of limits are stated in .   Properties of Limits   The following rules hold if , , and are real numbers and    1. Sum Rule:     2. Difference Rule:     3. Product Rule:     4. Constant Multiple Rule:  for any number    5. Quotient Rule:  , provided    6. Power Rule: If and are integers with no common factors and , then , provided is a real number. (If is even, we assume that .)     Evaluating a Limit by Direct Substitution   Evaluate     Note that we can use the direct substitution property to write Then we use the sum rule to write      Evaluating a Limit by Simplifying   Evaluate     We begin by simplifying the fraction. The numerator is and the denominator factors as , so The cancellation is legitimate because along the approach, and the final limit is evaluated by direct substitution, giving .     Factoring and the Limit of   Evaluate     Direct substitution gives , so we simplify first. The difference of cubes factors as , so one factor of cancels against the denominator: The cancellation is legitimate because along the approach (the function is not defined on the line ).  For the first factor, put . As we have with , so the one-variable limit gives The second factor is evaluated by direct substitution, since its denominator approaches : By the product rule of , the requested limit is      Straight Lines Are Not Enough   Evaluate the following limit, or show that it does not exist.     Direct substitution gives , and this time nothing cancels. To keep the algebra short, write and . Then exactly when , and the function becomes   Let us first approach along straight lines. Along the vertical line we have , so . Every other line through is , that is, with , and along it (with ) which tends to as . So as along every straight line through .  Straight lines are not the only paths, however. The two terms of the denominator are equal when , that is, when , so consider the curve . It can be traced as for which and . Along it, for , and hence as along this curve. The function approaches along every straight line but along this curve, so the limit does not exist.    "
},
{
  "id": "fig-lim-one-variable",
  "level": "2",
  "url": "sec-lim-two-variable.html#fig-lim-one-variable",
  "type": "Figure",
  "number": "4.2.1",
  "title": "",
  "body": " For there are only two ways to approach : from the left and from the right. When both one-sided limits agree, their common value is .     f(x) = 1.8 + 0.42*(x-2.2) - 0.18*(x-2.2)^2  curve(t) = (t, f(t))   left(t) = (2.2 - 1.05*(1-t), f(2.2 - 1.05*(1-t)))  right(t) = (2.2 + 1.15*(1-t), f(2.2 + 1.15*(1-t)))   xleft(t) = (1.15 + 0.93*t, 0)  xright(t) = (3.35 - 1.03*t, 0)             f(x) \\to L    f(x) \\to L    x \\to a^-    x \\to a^+   a  L   y=f(x)                 "
},
{
  "id": "fig-lim-paths",
  "level": "2",
  "url": "sec-lim-two-variable.html#fig-lim-paths",
  "type": "Figure",
  "number": "4.2.2",
  "title": "",
  "body": " A few of the infinitely many paths along which a point can approach . The paths may be straight lines or curves, and they may arrive from any direction.      p1(t) = (1.55 + 0.38*(1-t)*sin(4*(1-t)), 1.0 + 1.65*(1-t))  p2(t) = (1.55 - 1.45*(1-t), 1.0 + 0.85*(1-t)^2)  p3(t) = (1.55 + 1.85*(1-t), 1.0 + 0.80*(1-t)^2)  p4(t) = (1.55 + 1.55*(1-t) - 0.30*(1-t)^2, 1.0 - 0.95*(1-t))            (a,b)    a    b                "
},
{
  "id": "example-lim-dne",
  "level": "2",
  "url": "sec-lim-two-variable.html#example-lim-dne",
  "type": "Example",
  "number": "4.2.3",
  "title": "A Limit That Does Not Exist.",
  "body": " A Limit That Does Not Exist   Consider the function . Does exist?    We begin by approaching the point along the line . Note that along the line , we have and hence Similarly, along ,   Let us next see what happens when approaching the point along the line . We have and hence   As was shown above and is depicted in , when approaching along different paths the function's value approaches different values: zero along and , and along . Therefore we can conclude that the limit does not exist.   Three paths of approach to the origin for . The function is constantly along the two axes and constantly along the line , so no single value is approached and the limit does not exist.     diag(t) = (t, t)         y=x    f=\\tfrac12    f=0    f=0   x  y                puts the same three paths on the surface itself. Click a path on the floor of the figure — or the matching button beneath it — and the piece of the surface above that path is drawn in. The surface is built so that its height depends only on the direction of approach, which is why each lifted path is a level line: whichever of the three you follow in, the height you arrive at is the one your path started with.   The three paths of , lifted onto the surface . Choosing or lifts to a path at height , while lifts to one at height , so the two approaches deliver two different numbers and the limit cannot exist.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path y=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The green trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path x=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The blue trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined. This differs from the value along either axis, so the two-variable limit does not exist.   A rotatable surface with the path y=x highlighted and its trace at height one half.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The gold trace lies at height one half on both sides of the missing point over the origin, unlike the height zero traces along the axes. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      "
},
{
  "id": "thm-lim-properties",
  "level": "2",
  "url": "sec-lim-two-variable.html#thm-lim-properties",
  "type": "Theorem",
  "number": "4.2.9",
  "title": "Properties of Limits.",
  "body": " Properties of Limits   The following rules hold if , , and are real numbers and    1. Sum Rule:     2. Difference Rule:     3. Product Rule:     4. Constant Multiple Rule:  for any number    5. Quotient Rule:  , provided    6. Power Rule: If and are integers with no common factors and , then , provided is a real number. (If is even, we assume that .)   "
},
{
  "id": "example-lim-substitution",
  "level": "2",
  "url": "sec-lim-two-variable.html#example-lim-substitution",
  "type": "Example",
  "number": "4.2.10",
  "title": "Evaluating a Limit by Direct Substitution.",
  "body": " Evaluating a Limit by Direct Substitution   Evaluate     Note that we can use the direct substitution property to write Then we use the sum rule to write    "
},
{
  "id": "example-lim-simplify",
  "level": "2",
  "url": "sec-lim-two-variable.html#example-lim-simplify",
  "type": "Example",
  "number": "4.2.11",
  "title": "Evaluating a Limit by Simplifying.",
  "body": " Evaluating a Limit by Simplifying   Evaluate     We begin by simplifying the fraction. The numerator is and the denominator factors as , so The cancellation is legitimate because along the approach, and the final limit is evaluated by direct substitution, giving .   "
},
{
  "id": "example-lim-sine-factor",
  "level": "2",
  "url": "sec-lim-two-variable.html#example-lim-sine-factor",
  "type": "Example",
  "number": "4.2.12",
  "title": "Factoring and the Limit of <span class=\"process-math\">\\(\\frac{\\sin u}{u}\\)<\/span>.",
  "body": " Factoring and the Limit of   Evaluate     Direct substitution gives , so we simplify first. The difference of cubes factors as , so one factor of cancels against the denominator: The cancellation is legitimate because along the approach (the function is not defined on the line ).  For the first factor, put . As we have with , so the one-variable limit gives The second factor is evaluated by direct substitution, since its denominator approaches : By the product rule of , the requested limit is    "
},
{
  "id": "example-lim-curved-path",
  "level": "2",
  "url": "sec-lim-two-variable.html#example-lim-curved-path",
  "type": "Example",
  "number": "4.2.13",
  "title": "Straight Lines Are Not Enough.",
  "body": " Straight Lines Are Not Enough   Evaluate the following limit, or show that it does not exist.     Direct substitution gives , and this time nothing cancels. To keep the algebra short, write and . Then exactly when , and the function becomes   Let us first approach along straight lines. Along the vertical line we have , so . Every other line through is , that is, with , and along it (with ) which tends to as . So as along every straight line through .  Straight lines are not the only paths, however. The two terms of the denominator are equal when , that is, when , so consider the curve . It can be traced as for which and . Along it, for , and hence as along this curve. The function approaches along every straight line but along this curve, so the limit does not exist.   "
},
{
  "id": "sec-lim-continuity",
  "level": "1",
  "url": "sec-lim-continuity.html",
  "type": "Subsection",
  "number": "4.2.2",
  "title": "Continuity",
  "body": " Continuity   Continuity at a Point and on the Domain   A function is continuous at the point  if   1.  is defined at ,   2.  exists,   3.  .  A function is continuous if it is continuous at every point of its domain.     Continuity of   Show that the function is continuous everywhere except at .    The function is continuous at any point . This is because, at such points, it is a rational function whose denominator is non-zero, and therefore, using the quotient rule of , the limit of is equal to the value of .  To show that is discontinuous at , we will show that its limit does not exist at this point. Let us first consider the limiting behavior of along . Since along such a line we have , we can say that Next we consider the limiting behavior of along . Since along such a line we have , we can say that From and , we conclude that does not exist, and hence the function is discontinuous at .     Continuity of   Show that the function is discontinuous at .    To show that is discontinuous at , we will show that its limit does not exist at this point.  Let us first consider the limiting behavior of along , where . Since along such a line we have , which simplifies to , we can say that Notice that this holds for every slope : approaching along any straight line gives the limit .  Next, we consider the limiting behavior of along the curve , which gives , and we can say that From and , we conclude that does not exist and hence the function is discontinuous at .  This example is worth pausing over: checking every straight line through the origin is not enough to establish that a limit exists. shows the family of straight paths together with the parabola that detects the discontinuity.   Every straight line through the origin gives the limit , but along the parabola the function is constantly . A limit must agree along all paths, not merely all straight ones.     par(t) = (t^2, t)             x=y^2:\\; f=\\tfrac12    y=mx:\\; f\\to 0   x  y               Alternative method. Alternatively, we can show that as along the curve , and since , we can conclude that the function is not continuous at the origin by condition 3 of : even if the limit existed, it would have to equal .     Choosing to Make a Function Continuous   Find so that is continuous everywhere.    Factor the numerator as a difference of squares: For , the denominator is positive, so cancellation gives By the limit laws ( ), Thus continuity at , which by condition 3 of asks that equal this limit, requires At every other point, is already continuous because its denominator is nonzero.    "
},
{
  "id": "def-continuity-two-variables",
  "level": "2",
  "url": "sec-lim-continuity.html#def-continuity-two-variables",
  "type": "Definition",
  "number": "4.2.14",
  "title": "Continuity at a Point and on the Domain.",
  "body": " Continuity at a Point and on the Domain   A function is continuous at the point  if   1.  is defined at ,   2.  exists,   3.  .  A function is continuous if it is continuous at every point of its domain.   "
},
{
  "id": "example-cont-2xy",
  "level": "2",
  "url": "sec-lim-continuity.html#example-cont-2xy",
  "type": "Example",
  "number": "4.2.15",
  "title": "Continuity of <span class=\"process-math\">\\(\\frac{2xy}{x^2+y^2}\\)<\/span>.",
  "body": " Continuity of   Show that the function is continuous everywhere except at .    The function is continuous at any point . This is because, at such points, it is a rational function whose denominator is non-zero, and therefore, using the quotient rule of , the limit of is equal to the value of .  To show that is discontinuous at , we will show that its limit does not exist at this point. Let us first consider the limiting behavior of along . Since along such a line we have , we can say that Next we consider the limiting behavior of along . Since along such a line we have , we can say that From and , we conclude that does not exist, and hence the function is discontinuous at .   "
},
{
  "id": "example-cont-xy2",
  "level": "2",
  "url": "sec-lim-continuity.html#example-cont-xy2",
  "type": "Example",
  "number": "4.2.16",
  "title": "Continuity of <span class=\"process-math\">\\(\\frac{xy^2}{x^2+y^4}\\)<\/span>.",
  "body": " Continuity of   Show that the function is discontinuous at .    To show that is discontinuous at , we will show that its limit does not exist at this point.  Let us first consider the limiting behavior of along , where . Since along such a line we have , which simplifies to , we can say that Notice that this holds for every slope : approaching along any straight line gives the limit .  Next, we consider the limiting behavior of along the curve , which gives , and we can say that From and , we conclude that does not exist and hence the function is discontinuous at .  This example is worth pausing over: checking every straight line through the origin is not enough to establish that a limit exists. shows the family of straight paths together with the parabola that detects the discontinuity.   Every straight line through the origin gives the limit , but along the parabola the function is constantly . A limit must agree along all paths, not merely all straight ones.     par(t) = (t^2, t)             x=y^2:\\; f=\\tfrac12    y=mx:\\; f\\to 0   x  y               Alternative method. Alternatively, we can show that as along the curve , and since , we can conclude that the function is not continuous at the origin by condition 3 of : even if the limit existed, it would have to equal .   "
},
{
  "id": "example-cont-find-c",
  "level": "2",
  "url": "sec-lim-continuity.html#example-cont-find-c",
  "type": "Example",
  "number": "4.2.18",
  "title": "Choosing <span class=\"process-math\">\\(c\\)<\/span> to Make a Function Continuous.",
  "body": " Choosing to Make a Function Continuous   Find so that is continuous everywhere.    Factor the numerator as a difference of squares: For , the denominator is positive, so cancellation gives By the limit laws ( ), Thus continuity at , which by condition 3 of asks that equal this limit, requires At every other point, is already continuous because its denominator is nonzero.   "
},
{
  "id": "sec-pd-definition",
  "level": "1",
  "url": "sec-pd-definition.html",
  "type": "Subsection",
  "number": "4.3.1",
  "title": "Definition of Partial Derivatives",
  "body": " Definition of Partial Derivatives  Consider the point on the surface .  The slope of the tangent line in the plane at the point to the curve can be computed by keeping the fixed at the value , changing to , and taking the limit of . This is known as the partial derivative of with respect to and is defined as  shows this curve and its tangent line.   The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with a green curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane y equals y nought, and a blue tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.      The slope of the tangent line in the plane at the point to the curve can be computed by keeping the fixed at the value , changing to , and taking the limit of . This is known as the partial derivative of with respect to and is defined as  shows the matching picture in the plane .   The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with an amber curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane x equals x nought, and a dark red tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.       builds both pictures up one piece at a time: the surface on its own, then the plane slicing it, the parabola that slice cuts out, and the tangent line to that parabola at , whose slope is . The surface then returns on its own and the same three steps are repeated in the plane , giving , and the video closes with both traces and both tangent lines in place.   The two partial derivatives at , built one at a time: the cut by with its green parabola and blue tangent line of slope , then the cut by with its amber parabola and red tangent line of slope , and finally the two together.    To calculate the partial derivative of with respect to , we treat as a constant and differentiate normally with respect to , i.e. Similarly, to calculate the partial derivative of with respect to , we treat as a constant and differentiate normally with respect to , i.e.   Here are some common notations for the partial derivative with respect to : Note that similar notation can be used for the partial derivative with respect to any variable such as and .   is to work by hand: the same surface, the same point and the same two cuts, but you choose which plane slices the surface, watch the parabola it leaves and the tangent line to that parabola at , and turn the picture to see each tangent line at its true steepness.    , to cut open yourself. The plane cuts the green parabola out of the surface, and the blue tangent line to it at has slope , the rate of change of in the -direction; the plane cuts the amber parabola , and the red tangent line to it at has slope , the rate of change of in the -direction.    "
},
{
  "id": "sec-pd-definition-3",
  "level": "2",
  "url": "sec-pd-definition.html#sec-pd-definition-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "partial derivative of with respect to "
},
{
  "id": "fig-pd-tangent-x",
  "level": "2",
  "url": "sec-pd-definition.html#fig-pd-tangent-x",
  "type": "Figure",
  "number": "4.3.1",
  "title": "",
  "body": " The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with a green curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane y equals y nought, and a blue tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.     "
},
{
  "id": "sec-pd-definition-5",
  "level": "2",
  "url": "sec-pd-definition.html#sec-pd-definition-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "partial derivative of with respect to "
},
{
  "id": "fig-pd-tangent-y",
  "level": "2",
  "url": "sec-pd-definition.html#fig-pd-tangent-y",
  "type": "Figure",
  "number": "4.3.2",
  "title": "",
  "body": " The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with an amber curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane x equals x nought, and a dark red tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.     "
},
{
  "id": "fig-pd-two-tangents-video",
  "level": "2",
  "url": "sec-pd-definition.html#fig-pd-two-tangents-video",
  "type": "Figure",
  "number": "4.3.3",
  "title": "",
  "body": " The two partial derivatives at , built one at a time: the cut by with its green parabola and blue tangent line of slope , then the cut by with its amber parabola and red tangent line of slope , and finally the two together.   "
},
{
  "id": "fig-pd-two-tangents-interactive",
  "level": "2",
  "url": "sec-pd-definition.html#fig-pd-two-tangents-interactive",
  "type": "Figure",
  "number": "4.3.4",
  "title": "",
  "body": "  , to cut open yourself. The plane cuts the green parabola out of the surface, and the blue tangent line to it at has slope , the rate of change of in the -direction; the plane cuts the amber parabola , and the red tangent line to it at has slope , the rate of change of in the -direction.   "
},
{
  "id": "sec-pd-examples",
  "level": "1",
  "url": "sec-pd-examples.html",
  "type": "Subsection",
  "number": "4.3.2",
  "title": "Examples",
  "body": " Examples   Partial Derivatives of   Consider the function and evaluate the following partial derivatives at the point .         A. We first work straight from the definition , which freezes at and moves from to . The numerator of the difference quotient is so that    B. The definition works the same way, this time freezing at and moving from to : and therefore    The shortcut. Neither limit had to be computed. By , treating as a constant gives , and by , treating as a constant gives . Evaluating at , which is what the two limits above gave.     A Quotient with a Trigonometric Term   Consider the function and evaluate the following partial derivatives at the point .         A. Treating as a constant, we have and therefore .   B. Treating as a constant, we have and therefore .     Partial Derivatives as Slopes on a Surface   Consider the elliptic paraboloid . Evaluate and and explain what these numbers represent.    We compute , so Note that the intersection of the surface and the plane is the parabola , and is the slope of the tangent line to the curve located in the plane. This is the curve in .   The trace cut from by the plane is the parabola . Its tangent line at has slope .    A tall dome shaped surface cut by the vertical plane y equals one. The curve of intersection is drawn in dark blue and labelled C one, and a magenta tangent line touches it at the point 1, 1, 1. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.      Similarly, , so The intersection of the surface and the plane is the parabola , and is the slope of the tangent line to that curve, located in the plane. This is the curve in . The tangent line is steeper than the one in , which matches .   The trace cut from by the plane is the parabola . Its tangent line at has slope .    The same dome shaped surface, now cut by the vertical plane x equals one. The curve of intersection is drawn in dark blue and labelled C two, and a magenta tangent line touches it at the point 1, 1, 1. This tangent line is noticeably steeper than the one in the previous figure. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       puts the two slices in one picture that you can cut open yourself: choose a plane, watch the parabola it leaves on the dome, and see the tangent line to that parabola appear at . Showing both at once makes the comparison the numbers already report — that the surface falls away twice as fast in the direction as it does in the direction.    and , to cut open. The slice leaves the parabola with tangent slope at ; the slice leaves with tangent slope .      "
},
{
  "id": "example-pd-paraboloid",
  "level": "2",
  "url": "sec-pd-examples.html#example-pd-paraboloid",
  "type": "Example",
  "number": "4.3.5",
  "title": "Partial Derivatives of <span class=\"process-math\">\\(1-x^2-y^2\\)<\/span>.",
  "body": " Partial Derivatives of   Consider the function and evaluate the following partial derivatives at the point .         A. We first work straight from the definition , which freezes at and moves from to . The numerator of the difference quotient is so that    B. The definition works the same way, this time freezing at and moving from to : and therefore    The shortcut. Neither limit had to be computed. By , treating as a constant gives , and by , treating as a constant gives . Evaluating at , which is what the two limits above gave.   "
},
{
  "id": "example-pd-quotient",
  "level": "2",
  "url": "sec-pd-examples.html#example-pd-quotient",
  "type": "Example",
  "number": "4.3.6",
  "title": "A Quotient with a Trigonometric Term.",
  "body": " A Quotient with a Trigonometric Term   Consider the function and evaluate the following partial derivatives at the point .         A. Treating as a constant, we have and therefore .   B. Treating as a constant, we have and therefore .   "
},
{
  "id": "example-pd-elliptic",
  "level": "2",
  "url": "sec-pd-examples.html#example-pd-elliptic",
  "type": "Example",
  "number": "4.3.7",
  "title": "Partial Derivatives as Slopes on a Surface.",
  "body": " Partial Derivatives as Slopes on a Surface   Consider the elliptic paraboloid . Evaluate and and explain what these numbers represent.    We compute , so Note that the intersection of the surface and the plane is the parabola , and is the slope of the tangent line to the curve located in the plane. This is the curve in .   The trace cut from by the plane is the parabola . Its tangent line at has slope .    A tall dome shaped surface cut by the vertical plane y equals one. The curve of intersection is drawn in dark blue and labelled C one, and a magenta tangent line touches it at the point 1, 1, 1. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.      Similarly, , so The intersection of the surface and the plane is the parabola , and is the slope of the tangent line to that curve, located in the plane. This is the curve in . The tangent line is steeper than the one in , which matches .   The trace cut from by the plane is the parabola . Its tangent line at has slope .    The same dome shaped surface, now cut by the vertical plane x equals one. The curve of intersection is drawn in dark blue and labelled C two, and a magenta tangent line touches it at the point 1, 1, 1. This tangent line is noticeably steeper than the one in the previous figure. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       puts the two slices in one picture that you can cut open yourself: choose a plane, watch the parabola it leaves on the dome, and see the tangent line to that parabola appear at . Showing both at once makes the comparison the numbers already report — that the surface falls away twice as fast in the direction as it does in the direction.    and , to cut open. The slice leaves the parabola with tangent slope at ; the slice leaves with tangent slope .     "
},
{
  "id": "sec-pd-second-derivatives",
  "level": "1",
  "url": "sec-pd-second-derivatives.html",
  "type": "Subsection",
  "number": "4.3.3",
  "title": "Second Derivatives and the Mixed Derivative Theorem",
  "body": " Second Derivatives and the Mixed Derivative Theorem  We also define second derivatives such as by which we mean that we first differentiate with respect to and then with respect to . We can alternatively denote such a second derivative by . Likewise means that we differentiate with respect to twice, and we can alternatively denote such a second derivative by .   Computing Second Partial Derivatives   Consider the function and evaluate the following partial derivatives.          A.     B.     C.       The Mixed Derivative Theorem (Clairaut's Theorem)   If and its partial derivatives , , , and are defined throughout an open region containing a point and are all continuous at , then     Why should the order of differentiation not matter? The animation below gives the geometric reason, and no computation with derivative rules is involved. Start at a point , step by in the -direction and by in the -direction, and look at the four heights of the surface above the corners of the resulting rectangle. The rises along the two edges in the -direction are approximately and , so their difference measures how changes as increases: it is approximately . Grouping the same four heights by the two edges in the -direction instead measures how changes as increases, which is approximately . But both groupings expand to exactly the same number, in which each corner height appears with a sign on one diagonal and a sign on the other, a pattern that treats and identically. So the two mixed partials approximate the same quantity , and letting forces .   Why : the four heights of the surface over the corners of a small rectangle with sides and . Differencing along the two -edges (green, with blue rises) gives approximately ; differencing along the two -edges (amber, with red rises) gives approximately . Both are the same four-corner sum , so shrinking the rectangle to the point gives .    Consider again from . We computed and , and if you compare the two results, you can see that the order of differentiation does not matter, which clearly follows from the mixed derivative theorem.  The practical value of is that we may choose whichever order makes the computation easier, as the next example shows.   Choosing the Convenient Order   Consider and calculate .    We notice that the mixed derivative theorem applies, so , and that it is faster to compute . The reason is that differentiating with respect to first annihilates the entire second term, which depends on alone and is unpleasant to differentiate: Hence     "
},
{
  "id": "example-pd-second",
  "level": "2",
  "url": "sec-pd-second-derivatives.html#example-pd-second",
  "type": "Example",
  "number": "4.3.11",
  "title": "Computing Second Partial Derivatives.",
  "body": " Computing Second Partial Derivatives   Consider the function and evaluate the following partial derivatives.          A.     B.     C.     "
},
{
  "id": "thm-mixed-derivative",
  "level": "2",
  "url": "sec-pd-second-derivatives.html#thm-mixed-derivative",
  "type": "Theorem",
  "number": "4.3.12",
  "title": "The Mixed Derivative Theorem (Clairaut’s Theorem).",
  "body": " The Mixed Derivative Theorem (Clairaut's Theorem)   If and its partial derivatives , , , and are defined throughout an open region containing a point and are all continuous at , then    "
},
{
  "id": "fig-pd-mixed-commute-video",
  "level": "2",
  "url": "sec-pd-second-derivatives.html#fig-pd-mixed-commute-video",
  "type": "Figure",
  "number": "4.3.13",
  "title": "",
  "body": " Why : the four heights of the surface over the corners of a small rectangle with sides and . Differencing along the two -edges (green, with blue rises) gives approximately ; differencing along the two -edges (amber, with red rises) gives approximately . Both are the same four-corner sum , so shrinking the rectangle to the point gives .   "
},
{
  "id": "example-pd-mixed-shortcut",
  "level": "2",
  "url": "sec-pd-second-derivatives.html#example-pd-mixed-shortcut",
  "type": "Example",
  "number": "4.3.14",
  "title": "Choosing the Convenient Order.",
  "body": " Choosing the Convenient Order   Consider and calculate .    We notice that the mixed derivative theorem applies, so , and that it is faster to compute . The reason is that differentiating with respect to first annihilates the entire second term, which depends on alone and is unpleasant to differentiate: Hence    "
},
{
  "id": "sec-cr-one-independent",
  "level": "1",
  "url": "sec-cr-one-independent.html",
  "type": "Subsection",
  "number": "4.4.1",
  "title": "One Independent Variable",
  "body": " One Independent Variable   Chain Rule for Functions of Two Independent Variables   Consider the two-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives and ,   2.  and are differentiable functions of ,  then the function is a differentiable function of and      provides an easy way to remember the chain rule. Note that is the dependent variable since it depends on and , and and are known as the intermediate variables , whereas is the independent variable . To use the diagram, read every path from down to , multiply the derivatives along each path, and add the results.   Tree diagram for . There are two paths from down to , one through and one through , and the chain rule adds one term for each.               w=f(x,y)    x    y    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{dx}{dt}    \\frac{dy}{dt}                   We now give a geometric intuition behind the chain rule : why it holds, and in particular why the two rates add , without ever finding an equation for the surface. Imagine a hiker walking over terrain whose elevation is , where measures eastward position and measures northward position. Both coordinates change with time, and , and we want to know how quickly the hiker's elevation changes .   One movement, two components (a top view with schematic contours). The hiker may walk directly from to ; we imagine going from to and then from to only to separate the two contributions to the change in elevation.             \\text{higher ground}     \\text{east}  \\text{north}         A  B  C  \\text{east: } \\Delta x  \\text{north: } \\Delta y  \\text{actual diagonal motion}                 Why splitting the motion works. The total change in elevation depends only on the starting and ending positions , not on which route we imagine between them, so we may compute it in two stages:    Move east. Over a very small eastward displacement , the local eastward slope gives an elevation change of approximately .     Move north. Over a very small northward displacement , the local northward slope gives an additional elevation change of approximately .     Together, For a tiny displacement the slopes vary very little. (The northward slope is really taken at rather than at ; the continuity of and in is what makes that difference negligible.) Dividing by the elapsed time , and letting gives which is .   The central idea: each coordinate motion contributes to the rate of climbing, and those contributions add . A negative contribution means that component of the motion carries the hiker downhill.  We will gain a deeper understanding of this when we discuss directional derivatives, in Section 4.5, Directional Derivatives and Gradient Vectors .   The two-variable chain rule on a hill, in 3D and from above. Two hikers leave together, one walking straight to , the other east to and then north to ; they arrive together and have climbed the same amount. The video then takes the two legs one at a time and lets the step shrink to reach the chain rule.     The geometric argument above can be turned into a proof of . It uses the hypothesis that and are continuous, and nothing more than the one-variable Mean Value Theorem, and it follows the hiker's route of : east first, then north.   A proof, assuming continuous partial derivatives  Fix and let . For small, set Since and are differentiable at , they are continuous there, so and as . Let be an open disk centered at on which and exist, and take small enough that is less than the radius of . Name the corners of the route as in : The two legs, the points and for , then lie in .   Step 1: Move one variable at a time. Since and , adding and subtracting , the elevation at the corner, gives    Step 2: Apply the Mean Value Theorem to each bracket. The function is differentiable for between and , with . By the Mean Value Theorem there is a in with (If , both sides are and any works.) Similarly, the Mean Value Theorem applied to gives a in with    Step 3: Divide by . Writing and ,    Step 4: Take the limit. Both and are within distance of , and this distance tends to as . Hence and , and by the continuity of and at , (The numbers and depend on , but this does not matter: only the location of and is used.) Combined with and , the product and sum rules for limits give which is at .  The proof used less than assumes: only that and exist near and are continuous at .    How Fast Is the Hiker Climbing?   At a particular instant, a hiker is walking on a hill whose elevation (in meters) is , with and measured in kilometers east and north, respectively. We do not know a formula for the hill, only its slopes at the hiker's current position, At that same instant the hiker is moving east at km\/h and north at km\/h: How quickly is the hiker's elevation increasing, in meters per hour?          3\\text{ km\/h east}  4\\text{ km\/h north}  \\text{actual direction}               By the chain rule , The units work out: . The hiker's elevation is increasing at meters per hour, and each component of the motion accounts for m\/h of this increase.   Keep the two speeds distinct. The hiker's horizontal walking speed is km\/h, whereas the vertical climbing rate is m\/h. The question asks for the latter.      Pulling an Espresso Shot   As an espresso shot pours, coffee solids dissolve into the water and the cup fills. The strength of what is in the cup is its concentration  where is the mass of dissolved coffee solids in the cup (in grams) and is the volume of liquid in the cup (in milliliters). Both change during the shot, so and , with in seconds.   An espresso shot pouring into a glass cup, labelled with m of t and V of t, and a box on the cup asking C of t equals what.   A photograph of an espresso shot pouring from a machine into a clear glass cup. A label pointing at the cup reads , mass of dissolved solids (g) , a second reads , volume of liquid (mL) , and a box on the cup asks ? .    At s, At s, is the cup getting stronger or weaker, and how fast?     Step 1: Dependence.  depends on and , and each of those depends on , as the tree diagram below shows.               C=\\frac{m}{V}    m    V    t    \\frac{\\partial C}{\\partial m}    \\frac{\\partial C}{\\partial V}    \\frac{dm}{dt}    \\frac{dV}{dt}                  Step 2: Chain rule. There are two paths from down to , so , with in place of , has two terms:    Step 3: Plug in. First, , about , a typical espresso strength. Then    Step 4: Interpret. The concentration is decreasing by about g\/mL ( percentage point) per second. Solids are still going into the cup, but the cup is getting weaker.   Why? Write and , and factor the derivative: The ratio is the concentration of the stream coming out of the machine right now . Since , the cup gets weaker exactly when the stream is weaker than the cup: Here the stream is ( ), weaker than the already in the cup, so adding it dilutes the shot. This is why baristas cut a shot once the stream turns pale.   Summary of the solution: the espresso photo with the incoming stream labelled, the tree diagram, the chain rule, and its interpretation.   The espresso photograph, now with the stream leaving the machine labelled Incoming stream . Beside it, a tree diagram: at the top, arrows down to and , and from each an arrow down to . Below the tree, the chain rule . Along the bottom, the interpretation: the term adds solids and makes the cup stronger, the term adds liquid and makes the cup weaker, and exactly when .       Pulling an Espresso Shot, Continued   Use the same data at s as in .     What flow rate would make the strength of the cup momentarily constant at s (with , , and unchanged)? Interpret your answer.    Set : so At mL\/s, the stream's concentration is , exactly the cup's concentration. Adding liquid of the same strength leaves the strength unchanged. A faster flow dilutes the cup, and a slower flow strengthens it.      Use a linear approximation to estimate the concentration at s.    A linear approximation replaces the graph of near by its tangent line there, Close to the curve and its tangent line are close, so . With s, about .      Cs(t) = 0.10 - 0.001*(t - 20) + 0.00012*(t - 20)^2  L(t) = 0.10 - 0.001*(t - 20)      t  C  18  20  22  0.098  0.100  0.102                      \\text{error}   C(t)  L(t)               In the sketch above only and the slope there are known, so the blue curve is drawn for illustration; the tangent line is exact. The estimate is read off the tangent line at , and the short vertical gap between line and curve there is the error of the approximation, which shrinks as gets closer to .      Explain, using the tree diagram, why the chain rule for has two terms, and what each term means physically.     depends on only through  and , and the tree has two paths from down to : one through and one through . Each path contributes the product of the derivatives along its edges, and the total rate is the sum of the paths:     Path through :  New dissolved solids make the cup stronger .     Path through :  New liquid makes the cup weaker .    The two effects compete. At s dilution wins, so .      Chain Rule for Functions of Three Independent Variables   Consider the three-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives , , and ,   2.  , , and are differentiable functions of ,  then the function is a differentiable function of and     Again the tree diagram of provides an easy way to remember the chain rule: now there are three paths from down to , so the formula has three terms.   Tree diagram for . Each of the three intermediate variables contributes one term to .                  w=f(x,y,z)    x    y    z    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{\\partial f}{\\partial z}    \\frac{dx}{dt}    \\frac{dy}{dt}    \\frac{dz}{dt}                 Pulling an Americano   Some espresso machines make an Americano by adding hot water to the cup while the shot is still pouring. The cup now holds the espresso of together with the added water, so its concentration is where is the mass of dissolved coffee solids in the cup (in grams), is the volume of espresso (in milliliters), and is the volume of added hot water (in milliliters). All three change during the shot, so , and , with in seconds. At s, At s, is the cup getting stronger or weaker, and how fast?     Step 1: Dependence.  depends on , and , and each of those depends on , as the tree diagram below shows.                  C=\\frac{m}{V+W}    m    V    W    t    \\frac{\\partial C}{\\partial m}    \\frac{\\partial C}{\\partial V}    \\frac{\\partial C}{\\partial W}    \\frac{dm}{dt}    \\frac{dV}{dt}    \\frac{dW}{dt}                 Step 2: Chain rule. There are three paths from down to , so , with in place of , has three terms:    Step 3: Plug in. First, , about , half the strength of the straight shot. Then    Step 4: Interpret. The concentration is decreasing by about g\/mL ( percentage point) per second. The solids path adds , and the two dilution paths take away (espresso) and (water), so dilution wins.   Why? As in , write , , , and factor the derivative: What enters the cup now is espresso and water together, and is the concentration of that combined stream. Here it is ( ), weaker than the already in the cup, so the cup gets weaker. The espresso stream by itself, at , is stronger than the cup: it is the added water that tips the balance.     Pulling an Americano, Continued   Use the same data at s as in .     At what rate should the hot water flow to keep the strength of the cup momentarily constant at s (with everything else unchanged)? What happens if the water is turned off?    By the factored form, exactly when , that is, At that rate the combined stream is , the cup's own strength. Faster water dilutes the cup and slower water lets it strengthen. With the water off ( ) only the espresso stream comes in, stronger than the cup, and so the cup gets stronger.      In this example . Explain why, and use it to redo the computation with the chain rule for two intermediate variables, .    Both partial derivatives equal because depends on and only through the total volume : the cup cannot tell espresso from tap water. So , a function of the two intermediate variables and , with Then gives the same answer: the and terms of the three-variable rule combine into the single term.     "
},
{
  "id": "thm-chain-rule-two-intermediate",
  "level": "2",
  "url": "sec-cr-one-independent.html#thm-chain-rule-two-intermediate",
  "type": "Theorem",
  "number": "4.4.1",
  "title": "Chain Rule for Functions of Two Independent Variables.",
  "body": " Chain Rule for Functions of Two Independent Variables   Consider the two-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives and ,   2.  and are differentiable functions of ,  then the function is a differentiable function of and    "
},
{
  "id": "sec-cr-one-independent-3",
  "level": "2",
  "url": "sec-cr-one-independent.html#sec-cr-one-independent-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "dependent variable intermediate variables independent variable "
},
{
  "id": "fig-cr-tree-two",
  "level": "2",
  "url": "sec-cr-one-independent.html#fig-cr-tree-two",
  "type": "Figure",
  "number": "4.4.2",
  "title": "",
  "body": " Tree diagram for . There are two paths from down to , one through and one through , and the chain rule adds one term for each.               w=f(x,y)    x    y    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{dx}{dt}    \\frac{dy}{dt}                 "
},
{
  "id": "sec-cr-one-independent-5",
  "level": "2",
  "url": "sec-cr-one-independent.html#sec-cr-one-independent-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "geometric intuition "
},
{
  "id": "fig-cr-hiker-split",
  "level": "2",
  "url": "sec-cr-one-independent.html#fig-cr-hiker-split",
  "type": "Figure",
  "number": "4.4.3",
  "title": "",
  "body": " One movement, two components (a top view with schematic contours). The hiker may walk directly from to ; we imagine going from to and then from to only to separate the two contributions to the change in elevation.             \\text{higher ground}     \\text{east}  \\text{north}         A  B  C  \\text{east: } \\Delta x  \\text{north: } \\Delta y  \\text{actual diagonal motion}               "
},
{
  "id": "fig-cr-hiker-video",
  "level": "2",
  "url": "sec-cr-one-independent.html#fig-cr-hiker-video",
  "type": "Figure",
  "number": "4.4.4",
  "title": "",
  "body": " The two-variable chain rule on a hill, in 3D and from above. Two hikers leave together, one walking straight to , the other east to and then north to ; they arrive together and have climbed the same amount. The video then takes the two legs one at a time and lets the step shrink to reach the chain rule.   "
},
{
  "id": "proof-cr-chain-rule-mvt",
  "level": "2",
  "url": "sec-cr-one-independent.html#proof-cr-chain-rule-mvt",
  "type": "Proof",
  "number": "4.4.1.1",
  "title": "A proof, assuming continuous partial derivatives.",
  "body": " A proof, assuming continuous partial derivatives  Fix and let . For small, set Since and are differentiable at , they are continuous there, so and as . Let be an open disk centered at on which and exist, and take small enough that is less than the radius of . Name the corners of the route as in : The two legs, the points and for , then lie in .   Step 1: Move one variable at a time. Since and , adding and subtracting , the elevation at the corner, gives    Step 2: Apply the Mean Value Theorem to each bracket. The function is differentiable for between and , with . By the Mean Value Theorem there is a in with (If , both sides are and any works.) Similarly, the Mean Value Theorem applied to gives a in with    Step 3: Divide by . Writing and ,    Step 4: Take the limit. Both and are within distance of , and this distance tends to as . Hence and , and by the continuity of and at , (The numbers and depend on , but this does not matter: only the location of and is used.) Combined with and , the product and sum rules for limits give which is at .  The proof used less than assumes: only that and exist near and are continuous at .  "
},
{
  "id": "example-cr-hiker",
  "level": "2",
  "url": "sec-cr-one-independent.html#example-cr-hiker",
  "type": "Example",
  "number": "4.4.5",
  "title": "How Fast Is the Hiker Climbing?",
  "body": " How Fast Is the Hiker Climbing?   At a particular instant, a hiker is walking on a hill whose elevation (in meters) is , with and measured in kilometers east and north, respectively. We do not know a formula for the hill, only its slopes at the hiker's current position, At that same instant the hiker is moving east at km\/h and north at km\/h: How quickly is the hiker's elevation increasing, in meters per hour?          3\\text{ km\/h east}  4\\text{ km\/h north}  \\text{actual direction}               By the chain rule , The units work out: . The hiker's elevation is increasing at meters per hour, and each component of the motion accounts for m\/h of this increase.   Keep the two speeds distinct. The hiker's horizontal walking speed is km\/h, whereas the vertical climbing rate is m\/h. The question asks for the latter.   "
},
{
  "id": "example-cr-espresso",
  "level": "2",
  "url": "sec-cr-one-independent.html#example-cr-espresso",
  "type": "Example",
  "number": "4.4.6",
  "title": "Pulling an Espresso Shot.",
  "body": " Pulling an Espresso Shot   As an espresso shot pours, coffee solids dissolve into the water and the cup fills. The strength of what is in the cup is its concentration  where is the mass of dissolved coffee solids in the cup (in grams) and is the volume of liquid in the cup (in milliliters). Both change during the shot, so and , with in seconds.   An espresso shot pouring into a glass cup, labelled with m of t and V of t, and a box on the cup asking C of t equals what.   A photograph of an espresso shot pouring from a machine into a clear glass cup. A label pointing at the cup reads , mass of dissolved solids (g) , a second reads , volume of liquid (mL) , and a box on the cup asks ? .    At s, At s, is the cup getting stronger or weaker, and how fast?     Step 1: Dependence.  depends on and , and each of those depends on , as the tree diagram below shows.               C=\\frac{m}{V}    m    V    t    \\frac{\\partial C}{\\partial m}    \\frac{\\partial C}{\\partial V}    \\frac{dm}{dt}    \\frac{dV}{dt}                  Step 2: Chain rule. There are two paths from down to , so , with in place of , has two terms:    Step 3: Plug in. First, , about , a typical espresso strength. Then    Step 4: Interpret. The concentration is decreasing by about g\/mL ( percentage point) per second. Solids are still going into the cup, but the cup is getting weaker.   Why? Write and , and factor the derivative: The ratio is the concentration of the stream coming out of the machine right now . Since , the cup gets weaker exactly when the stream is weaker than the cup: Here the stream is ( ), weaker than the already in the cup, so adding it dilutes the shot. This is why baristas cut a shot once the stream turns pale.   Summary of the solution: the espresso photo with the incoming stream labelled, the tree diagram, the chain rule, and its interpretation.   The espresso photograph, now with the stream leaving the machine labelled Incoming stream . Beside it, a tree diagram: at the top, arrows down to and , and from each an arrow down to . Below the tree, the chain rule . Along the bottom, the interpretation: the term adds solids and makes the cup stronger, the term adds liquid and makes the cup weaker, and exactly when .     "
},
{
  "id": "example-cr-espresso-practice",
  "level": "2",
  "url": "sec-cr-one-independent.html#example-cr-espresso-practice",
  "type": "Example",
  "number": "4.4.7",
  "title": "Pulling an Espresso Shot, Continued.",
  "body": " Pulling an Espresso Shot, Continued   Use the same data at s as in .     What flow rate would make the strength of the cup momentarily constant at s (with , , and unchanged)? Interpret your answer.    Set : so At mL\/s, the stream's concentration is , exactly the cup's concentration. Adding liquid of the same strength leaves the strength unchanged. A faster flow dilutes the cup, and a slower flow strengthens it.      Use a linear approximation to estimate the concentration at s.    A linear approximation replaces the graph of near by its tangent line there, Close to the curve and its tangent line are close, so . With s, about .      Cs(t) = 0.10 - 0.001*(t - 20) + 0.00012*(t - 20)^2  L(t) = 0.10 - 0.001*(t - 20)      t  C  18  20  22  0.098  0.100  0.102                      \\text{error}   C(t)  L(t)               In the sketch above only and the slope there are known, so the blue curve is drawn for illustration; the tangent line is exact. The estimate is read off the tangent line at , and the short vertical gap between line and curve there is the error of the approximation, which shrinks as gets closer to .      Explain, using the tree diagram, why the chain rule for has two terms, and what each term means physically.     depends on only through  and , and the tree has two paths from down to : one through and one through . Each path contributes the product of the derivatives along its edges, and the total rate is the sum of the paths:     Path through :  New dissolved solids make the cup stronger .     Path through :  New liquid makes the cup weaker .    The two effects compete. At s dilution wins, so .    "
},
{
  "id": "thm-chain-rule-three-intermediate",
  "level": "2",
  "url": "sec-cr-one-independent.html#thm-chain-rule-three-intermediate",
  "type": "Theorem",
  "number": "4.4.8",
  "title": "Chain Rule for Functions of Three Independent Variables.",
  "body": " Chain Rule for Functions of Three Independent Variables   Consider the three-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives , , and ,   2.  , , and are differentiable functions of ,  then the function is a differentiable function of and    "
},
{
  "id": "fig-cr-tree-three",
  "level": "2",
  "url": "sec-cr-one-independent.html#fig-cr-tree-three",
  "type": "Figure",
  "number": "4.4.9",
  "title": "",
  "body": " Tree diagram for . Each of the three intermediate variables contributes one term to .                  w=f(x,y,z)    x    y    z    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{\\partial f}{\\partial z}    \\frac{dx}{dt}    \\frac{dy}{dt}    \\frac{dz}{dt}              "
},
{
  "id": "example-cr-americano",
  "level": "2",
  "url": "sec-cr-one-independent.html#example-cr-americano",
  "type": "Example",
  "number": "4.4.10",
  "title": "Pulling an Americano.",
  "body": " Pulling an Americano   Some espresso machines make an Americano by adding hot water to the cup while the shot is still pouring. The cup now holds the espresso of together with the added water, so its concentration is where is the mass of dissolved coffee solids in the cup (in grams), is the volume of espresso (in milliliters), and is the volume of added hot water (in milliliters). All three change during the shot, so , and , with in seconds. At s, At s, is the cup getting stronger or weaker, and how fast?     Step 1: Dependence.  depends on , and , and each of those depends on , as the tree diagram below shows.                  C=\\frac{m}{V+W}    m    V    W    t    \\frac{\\partial C}{\\partial m}    \\frac{\\partial C}{\\partial V}    \\frac{\\partial C}{\\partial W}    \\frac{dm}{dt}    \\frac{dV}{dt}    \\frac{dW}{dt}                 Step 2: Chain rule. There are three paths from down to , so , with in place of , has three terms:    Step 3: Plug in. First, , about , half the strength of the straight shot. Then    Step 4: Interpret. The concentration is decreasing by about g\/mL ( percentage point) per second. The solids path adds , and the two dilution paths take away (espresso) and (water), so dilution wins.   Why? As in , write , , , and factor the derivative: What enters the cup now is espresso and water together, and is the concentration of that combined stream. Here it is ( ), weaker than the already in the cup, so the cup gets weaker. The espresso stream by itself, at , is stronger than the cup: it is the added water that tips the balance.   "
},
{
  "id": "example-cr-americano-practice",
  "level": "2",
  "url": "sec-cr-one-independent.html#example-cr-americano-practice",
  "type": "Example",
  "number": "4.4.11",
  "title": "Pulling an Americano, Continued.",
  "body": " Pulling an Americano, Continued   Use the same data at s as in .     At what rate should the hot water flow to keep the strength of the cup momentarily constant at s (with everything else unchanged)? What happens if the water is turned off?    By the factored form, exactly when , that is, At that rate the combined stream is , the cup's own strength. Faster water dilutes the cup and slower water lets it strengthen. With the water off ( ) only the espresso stream comes in, stronger than the cup, and so the cup gets stronger.      In this example . Explain why, and use it to redo the computation with the chain rule for two intermediate variables, .    Both partial derivatives equal because depends on and only through the total volume : the cup cannot tell espresso from tap water. So , a function of the two intermediate variables and , with Then gives the same answer: the and terms of the three-variable rule combine into the single term.    "
},
{
  "id": "sec-cr-two-independent",
  "level": "1",
  "url": "sec-cr-two-independent.html",
  "type": "Subsection",
  "number": "4.4.2",
  "title": "Two Independent Variables",
  "body": " Two Independent Variables   Chain Rule for Two Independent and Two Intermediate Variables   Consider the two-variable function . If , , and are differentiable functions, then the partial derivatives of the function are given by     The tree diagram now has two variables at the bottom, so we read it once for and once for , as shown in . In each case we follow only the branches leading down to the variable we are differentiating with respect to.   Two readings of the same tree for two independent variables. On the left, the branches leading to give ; on the right, the branches leading to give .                  w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial r}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial r}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial r}               w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial s}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial s}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial s}                Two Independent Variables   Consider the function , where and , and evaluate and .    Here the independent variables are and . We have and , together with , , , and . By , and     "
},
{
  "id": "thm-chain-rule-rs",
  "level": "2",
  "url": "sec-cr-two-independent.html#thm-chain-rule-rs",
  "type": "Theorem",
  "number": "4.4.12",
  "title": "Chain Rule for Two Independent and Two Intermediate Variables.",
  "body": " Chain Rule for Two Independent and Two Intermediate Variables   Consider the two-variable function . If , , and are differentiable functions, then the partial derivatives of the function are given by    "
},
{
  "id": "fig-cr-tree-rs",
  "level": "2",
  "url": "sec-cr-two-independent.html#fig-cr-tree-rs",
  "type": "Figure",
  "number": "4.4.13",
  "title": "",
  "body": " Two readings of the same tree for two independent variables. On the left, the branches leading to give ; on the right, the branches leading to give .                  w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial r}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial r}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial r}               w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial s}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial s}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial s}              "
},
{
  "id": "example-cr-exp-sin",
  "level": "2",
  "url": "sec-cr-two-independent.html#example-cr-exp-sin",
  "type": "Example",
  "number": "4.4.14",
  "title": "Two Independent Variables.",
  "body": " Two Independent Variables   Consider the function , where and , and evaluate and .    Here the independent variables are and . We have and , together with , , , and . By , and    "
},
{
  "id": "sec-cr-applications",
  "level": "1",
  "url": "sec-cr-applications.html",
  "type": "Subsection",
  "number": "4.4.3",
  "title": "More Examples",
  "body": " More Examples   Differentiating Along a Circle   Consider the function , where and . Evaluate .     Method 1: using the chain rule. By , and therefore    Method 2: without using the chain rule. We can substitute first and then differentiate: so again Note that the two results agree with each other.  Geometrically, the constraint , confines the point to the unit circle , so the composition traces a curve on the saddle , as shown in . The derivative is the rate at which the height of that curve changes.   The curve traced on the surface as runs around the unit circle . Marked are the points at , , and .    A saddle shaped surface, the graph of z equals x y, shaded blue where it dips below the x y plane and gold where it rises above it. A closed green curve is drawn on the surface, lying above the unit circle in the x y plane, which is drawn in dark purple. Three points on the curve are marked in magenta, red and black, corresponding to t equals zero, t equals pi over four, and t equals pi over two. A legend above the axes names the surface, the circle, the curve and the three marked points.       sets that picture moving. As runs from to the point travels once round the circle while the curve above it climbs and falls twice, and the readout carries both the height and the rate the chain rule predicts. At that rate reads , the answer computed above.    , set moving. Send the point round the circle with the slider, or jump to , and : the legend gives the height of the curve and the rate at which that height is changing, which is the number the chain rule computes.       A Second Application of the Chain Rule   Consider the function , where and . Evaluate .    By , with and , At we have and , so the surviving terms are and , giving      The Temperature Experienced by a Moving Ant   Suppose that the temperature on a metal plate is given by the function with where the temperature is measured in degrees Fahrenheit and and are each measured in feet. Now suppose that an ant is walking on the metal plate in such a way that it walks in a straight line from the point to the point .   Find parametric equations for the ant's coordinates as it walks the line from to .    What can you say about and for every value of ?    Determine the instantaneous rate of change in temperature with respect to that the ant is experiencing at the moment it is halfway from to , using your parametric equations for and . Include units on your answer.        a. The slope of the line is so the line is . Choosing , that is , gives At the ant is at and at it is at , as required.   b. Differentiating , for every value of . Both are constant, which reflects the fact that the ant walks along a straight line at a steady rate.   c. The tree diagram for this composition is the one in , with in place of . By , The halfway point is and therefore   Alternatively, can be written in terms of : Also notice that at the ant is at , and hence in agreement with the first computation. The temperature is falling as the ant walks, which makes sense: it is moving away from the origin, where is largest.     Proving an Identity with the Chain Rule   Suppose that , where is a differentiable function. Show that     Let us name the intermediate variables so that with and each depending on , , and . The tree diagram is shown in .   Tree diagram for with and . Note that appears under both intermediate variables, which is why collects two terms while and collect one each.                  w   u=xz    v=yz   x  z  y   \\frac{\\partial w}{\\partial u}    \\frac{\\partial w}{\\partial v}    z    x    y    z                 Reading the branches that lead down to , and using and , we get   Only one branch leads down to , namely the one through , and , so Similarly, only one branch leads down to , through , and , so   Substituting and into gives and multiplying both sides by yields which is the identity we wanted to prove.    "
},
{
  "id": "example-cr-xy-circle",
  "level": "2",
  "url": "sec-cr-applications.html#example-cr-xy-circle",
  "type": "Example",
  "number": "4.4.15",
  "title": "Differentiating Along a Circle.",
  "body": " Differentiating Along a Circle   Consider the function , where and . Evaluate .     Method 1: using the chain rule. By , and therefore    Method 2: without using the chain rule. We can substitute first and then differentiate: so again Note that the two results agree with each other.  Geometrically, the constraint , confines the point to the unit circle , so the composition traces a curve on the saddle , as shown in . The derivative is the rate at which the height of that curve changes.   The curve traced on the surface as runs around the unit circle . Marked are the points at , , and .    A saddle shaped surface, the graph of z equals x y, shaded blue where it dips below the x y plane and gold where it rises above it. A closed green curve is drawn on the surface, lying above the unit circle in the x y plane, which is drawn in dark purple. Three points on the curve are marked in magenta, red and black, corresponding to t equals zero, t equals pi over four, and t equals pi over two. A legend above the axes names the surface, the circle, the curve and the three marked points.       sets that picture moving. As runs from to the point travels once round the circle while the curve above it climbs and falls twice, and the readout carries both the height and the rate the chain rule predicts. At that rate reads , the answer computed above.    , set moving. Send the point round the circle with the slider, or jump to , and : the legend gives the height of the curve and the rate at which that height is changing, which is the number the chain rule computes.     "
},
{
  "id": "example-cr-second",
  "level": "2",
  "url": "sec-cr-applications.html#example-cr-second",
  "type": "Example",
  "number": "4.4.18",
  "title": "A Second Application of the Chain Rule.",
  "body": " A Second Application of the Chain Rule   Consider the function , where and . Evaluate .    By , with and , At we have and , so the surviving terms are and , giving    "
},
{
  "id": "example-cr-ant",
  "level": "2",
  "url": "sec-cr-applications.html#example-cr-ant",
  "type": "Example",
  "number": "4.4.19",
  "title": "The Temperature Experienced by a Moving Ant.",
  "body": " The Temperature Experienced by a Moving Ant   Suppose that the temperature on a metal plate is given by the function with where the temperature is measured in degrees Fahrenheit and and are each measured in feet. Now suppose that an ant is walking on the metal plate in such a way that it walks in a straight line from the point to the point .   Find parametric equations for the ant's coordinates as it walks the line from to .    What can you say about and for every value of ?    Determine the instantaneous rate of change in temperature with respect to that the ant is experiencing at the moment it is halfway from to , using your parametric equations for and . Include units on your answer.        a. The slope of the line is so the line is . Choosing , that is , gives At the ant is at and at it is at , as required.   b. Differentiating , for every value of . Both are constant, which reflects the fact that the ant walks along a straight line at a steady rate.   c. The tree diagram for this composition is the one in , with in place of . By , The halfway point is and therefore   Alternatively, can be written in terms of : Also notice that at the ant is at , and hence in agreement with the first computation. The temperature is falling as the ant walks, which makes sense: it is moving away from the origin, where is largest.   "
},
{
  "id": "example-cr-identity",
  "level": "2",
  "url": "sec-cr-applications.html#example-cr-identity",
  "type": "Example",
  "number": "4.4.20",
  "title": "Proving an Identity with the Chain Rule.",
  "body": " Proving an Identity with the Chain Rule   Suppose that , where is a differentiable function. Show that     Let us name the intermediate variables so that with and each depending on , , and . The tree diagram is shown in .   Tree diagram for with and . Note that appears under both intermediate variables, which is why collects two terms while and collect one each.                  w   u=xz    v=yz   x  z  y   \\frac{\\partial w}{\\partial u}    \\frac{\\partial w}{\\partial v}    z    x    y    z                 Reading the branches that lead down to , and using and , we get   Only one branch leads down to , namely the one through , and , so Similarly, only one branch leads down to , through , and , so   Substituting and into gives and multiplying both sides by yields which is the identity we wanted to prove.   "
},
{
  "id": "sec-dirderiv-definition",
  "level": "1",
  "url": "sec-dirderiv-definition.html",
  "type": "Subsection",
  "number": "4.5.1",
  "title": "The Definition of the Directional Derivative",
  "body": " The Definition of the Directional Derivative   Directional Derivative   The derivative of at in the direction of the unit vector is the number provided the limit exists. It can alternatively be denoted by .    The geometry behind this definition is best seen in a picture. Starting at the point , we move a distance in the direction of the unit vector to reach the point , and we compare the values of the surface above the two points. As , the point slides back along toward . The four figures that follow show this from complementary angles: lets you explore the construction in space, records the displacement in the -plane, animates the secant line rotating onto the tangent line, and reports the difference quotient itself as shrinks, so that the limit can be watched rather than only read.   Interactive view of the definition of the directional derivative. The point moves the distance from along , and the secant slope approaches as .     The two points and used in the definition of the directional derivative. As , the point slides along the direction back toward .            P_0(x_0,y_0)    P(x_0+su_1,\\,y_0+su_2)    s\\hat{u}    su_1\\hat{\\imath}    su_2\\hat{\\jmath}                   Animation of the definition of the directional derivative. The vertical plane through in the direction cuts the surface in a curve, and the point moves on this plane. The secant line through and has slope , and as it rotates onto the tangent line, whose slope is the directional derivative .     The difference quotient for at , as functions of the direction angle and the step .    Before developing any shortcuts, we evaluate a directional derivative straight from . Working through the limit once makes the definition concrete, and it gives us a value to check against later: recovers the same number in a couple of lines, once the gradient is available.   Example I   Consider the function , the point , and the unit vector . Use the definition of directional derivative to compute .    We substitute and in the definition:   The computation has a useful geometric picture, illustrated in the interactive 3D figure below. Along the ray through in the direction , the values of are the single-variable function and the difference quotient in the limit above is the slope of the secant line of through and . As the secant lines approach the tangent line at , whose slope is .    The secant through and on the surface , rotating onto the tangent line at as , with slope .       The Partial Derivatives Are Directional Derivatives    measures the rate of change of in an arbitrary direction . Two directions are already familiar from and . In this activity you will check that the definition reproduces exactly those two derivatives when points along a coordinate axis. Use only ; nothing beyond the definition is needed.     Take , so that and . Substitute these into and simplify. Which single-variable limit is left, and what is its value?    Ask yourself which of the two inputs of actually changes as varies.    Substituting and leaves the second slot of fixed at :   Only the first variable moves, so this is precisely the limit that defines the partial derivative with respect to . That is, .      Repeat the computation with , and state the conclusion.    Now and , so the first slot is held at : so . The partial derivatives are the directional derivatives in the two coordinate directions, and is the common generalization of both.      Test this on the function of . With and , compute straight from the definition, then compute in the usual way and compare.    From the definition,   Differentiating instead, , so . The two agree. By symmetry as well. Note that both are smaller than the value found in : the function climbs faster along the diagonal than along either axis.      Finally, take . Show that , and say in a sentence why this is what you should expect.    Here and , so   Putting turns this into . Walking the opposite way along the same line makes change at the same rate with the opposite sign, so reversing reverses the sign of .     Every partial derivative is a directional derivative, so nothing already known about and is lost. What the definition adds is the freedom to point anywhere. Keep in mind that this depends on being a unit vector: the parameter measures actual distance travelled in the -plane only when .    "
},
{
  "id": "def-directional-derivative",
  "level": "2",
  "url": "sec-dirderiv-definition.html#def-directional-derivative",
  "type": "Definition",
  "number": "4.5.1",
  "title": "Directional Derivative.",
  "body": " Directional Derivative   The derivative of at in the direction of the unit vector is the number provided the limit exists. It can alternatively be denoted by .   "
},
{
  "id": "fig-int-dirderiv-setup-3d",
  "level": "2",
  "url": "sec-dirderiv-definition.html#fig-int-dirderiv-setup-3d",
  "type": "Figure",
  "number": "4.5.2",
  "title": "",
  "body": " Interactive view of the definition of the directional derivative. The point moves the distance from along , and the secant slope approaches as .   "
},
{
  "id": "fig-dirderiv-setup-prefigure",
  "level": "2",
  "url": "sec-dirderiv-definition.html#fig-dirderiv-setup-prefigure",
  "type": "Figure",
  "number": "4.5.3",
  "title": "",
  "body": " The two points and used in the definition of the directional derivative. As , the point slides along the direction back toward .            P_0(x_0,y_0)    P(x_0+su_1,\\,y_0+su_2)    s\\hat{u}    su_1\\hat{\\imath}    su_2\\hat{\\jmath}                 "
},
{
  "id": "fig-dirderiv-setup-video",
  "level": "2",
  "url": "sec-dirderiv-definition.html#fig-dirderiv-setup-video",
  "type": "Figure",
  "number": "4.5.4",
  "title": "",
  "body": " Animation of the definition of the directional derivative. The vertical plane through in the direction cuts the surface in a curve, and the point moves on this plane. The secant line through and has slope , and as it rotates onto the tangent line, whose slope is the directional derivative .   "
},
{
  "id": "fig-int-dirderiv-definition",
  "level": "2",
  "url": "sec-dirderiv-definition.html#fig-int-dirderiv-definition",
  "type": "Figure",
  "number": "4.5.5",
  "title": "",
  "body": " The difference quotient for at , as functions of the direction angle and the step .   "
},
{
  "id": "example-dirderiv-definition",
  "level": "2",
  "url": "sec-dirderiv-definition.html#example-dirderiv-definition",
  "type": "Example",
  "number": "4.5.6",
  "title": "Example I.",
  "body": " Example I   Consider the function , the point , and the unit vector . Use the definition of directional derivative to compute .    We substitute and in the definition:   The computation has a useful geometric picture, illustrated in the interactive 3D figure below. Along the ray through in the direction , the values of are the single-variable function and the difference quotient in the limit above is the slope of the secant line of through and . As the secant lines approach the tangent line at , whose slope is .    The secant through and on the surface , rotating onto the tangent line at as , with slope .     "
},
{
  "id": "activity-dirderiv-partials",
  "level": "2",
  "url": "sec-dirderiv-definition.html#activity-dirderiv-partials",
  "type": "Activity",
  "number": "4.5.1.1",
  "title": "The Partial Derivatives Are Directional Derivatives.",
  "body": " The Partial Derivatives Are Directional Derivatives    measures the rate of change of in an arbitrary direction . Two directions are already familiar from and . In this activity you will check that the definition reproduces exactly those two derivatives when points along a coordinate axis. Use only ; nothing beyond the definition is needed.     Take , so that and . Substitute these into and simplify. Which single-variable limit is left, and what is its value?    Ask yourself which of the two inputs of actually changes as varies.    Substituting and leaves the second slot of fixed at :   Only the first variable moves, so this is precisely the limit that defines the partial derivative with respect to . That is, .      Repeat the computation with , and state the conclusion.    Now and , so the first slot is held at : so . The partial derivatives are the directional derivatives in the two coordinate directions, and is the common generalization of both.      Test this on the function of . With and , compute straight from the definition, then compute in the usual way and compare.    From the definition,   Differentiating instead, , so . The two agree. By symmetry as well. Note that both are smaller than the value found in : the function climbs faster along the diagonal than along either axis.      Finally, take . Show that , and say in a sentence why this is what you should expect.    Here and , so   Putting turns this into . Walking the opposite way along the same line makes change at the same rate with the opposite sign, so reversing reverses the sign of .     Every partial derivative is a directional derivative, so nothing already known about and is lost. What the definition adds is the freedom to point anywhere. Keep in mind that this depends on being a unit vector: the parameter measures actual distance travelled in the -plane only when .   "
},
{
  "id": "sec-gradient-vector",
  "level": "1",
  "url": "sec-gradient-vector.html",
  "type": "Subsection",
  "number": "4.5.2",
  "title": "The Gradient Vector",
  "body": " The Gradient Vector  Note that we can write the equation of the line through the point with the direction as   We can use the above relation between , , and and the chain rule, whose dependency diagram is shown in , to compute the directional derivative as follows:   The vector in the first set of parentheses is known as the gradient vector .   Gradient Vector   The gradient vector of the function at is the vector   The gradient vector and the directional derivative of at in the direction are related via the following dot product:      The chain rule dependency diagram: multiplying down each branch and adding the two products gives .       z=f(x,y)    x    y    s        \\dfrac{\\partial f}{\\partial x}    \\dfrac{\\partial f}{\\partial y}    \\dfrac{dx}{ds}    \\dfrac{dy}{ds}                  A fundamental geometric property of the gradient is that, at every point, it is perpendicular to the level curve of passing through that point, as the interactive figure below lets you verify. We state and prove this fact now.   The Gradient is Perpendicular to the Level Curves   Let be a differentiable function, and let be the level curve for a constant . At every point of where , the gradient vector is perpendicular to the level curve .    Suppose the level curve is parametrized by a differentiable vector function and let denote its velocity vector. Because every point of lies on the level curve, its coordinates satisfy   The left-hand side is constant in , so its derivative is zero. Differentiating both sides with respect to and applying the chain rule gives   We recognize the middle expression as the dot product of the gradient vector with the velocity vector:   Therefore, at each point of , the gradient is orthogonal to the velocity vector , as shown in . Since the velocity vector points in the direction of motion along the curve, it is tangent to ; hence being orthogonal to means precisely that is perpendicular to the level curve . This holds at every point where .     The gradient meets the level curve at a right angle: it is perpendicular to the velocity vector , which is tangent to .     ce(t) = (2.4*cos(t), 1.6*sin(t))  ci(t) = (1.63*cos(t), 1.09*sin(t))  co(t) = (3.12*cos(t), 2.08*sin(t))           P    \\nabla f    \\mathbf v(t)    C\\colon f=c    f=c+\\Delta c    f=c-\\Delta c                 Checking that the Gradient Meets Level Curves at Right Angles    claims that is perpendicular to the level curve through a point. This activity asks you to verify that claim by hand at one point, and then to test it at many points using the interactive figure that follows.     Let . Find the level curve of through , and give a vector tangent to that curve at .    Level curves of this are circles centred at the origin. A tangent to a circle is perpendicular to its radius.    Since , the level curve is , that is the circle of radius . The radius at points along , so a tangent vector is .      Compute and then the dot product of that gradient with your tangent vector. What does the result say?     gives , and   A zero dot product between non-zero vectors means the two are orthogonal, so meets the level curve at a right angle at , exactly as asserts.      Repeat the argument at an arbitrary point to show the right angle is not a coincidence of the point .    The level curve through is the circle , whose tangent there is . Since , so the gradient is perpendicular to the level curve at every point other than the origin, where and no direction is singled out.      Now drag the red point in to several locations, including points on the axes and points far from the origin. Confirm that the gradient arrow always meets the level curve at a right angle, and describe how the length of the arrow changes as the point moves away from the origin. Can you place the point where the gradient vanishes?   The gradient of at a movable point, shown with the level curve through that point, illustrating that is perpendicular to the level curves.      The right angle persists everywhere. The arrow lengthens as the point moves outward, since grows with the distance from the origin; correspondingly the level curves are spaced more closely there, because is climbing faster. At the origin : the level curve degenerates to a single point and there is no direction of steepest ascent.     With in hand, the limit that defined the directional derivative can be set aside: the gradient and a dot product do the same work in a couple of lines. To see the difference, we rework  the same function, point, and direction and then read the answer geometrically off the surface.   Example II   Consider the function , the point , and the unit vector . Evaluate the directional derivative and interpret your result.    We use . First we compute the gradient vector :   Then we take the dot product with : which agrees with the limit computation in . See for a geometrical interpretation of the directional derivative. Note that the unit vector is the direction vector of the line located in the -plane. The plane contains this line and is orthogonal to the -plane. The intersection of the surface and the plane is the parabola shown in the figure. Finally, the directional derivative of at the point corresponds to the slope of the tangent line to the surface at that is located in the plane .   The surface cut by the vertical plane , which contains the direction . The intersection is a parabola, and the directional derivative is the slope of its tangent line at the point . The level curve through , the circle , is drawn on the surface at height , with its dashed projection in the -plane.   A paraboloid cut by a vertical plane, with the trace parabola and its tangent line at the point one comma one comma three.   The surface , an upward-opening paraboloid, drawn as a translucent blue surface. A translucent yellow vertical plane passes through the surface above the line in the -plane, where the unit vector is drawn as a blue arrow starting at . The plane meets the surface in a parabola, drawn in solid vermillion, and a green tangent line touches this parabola at the marked point . The slope of this tangent line, measured within the vertical plane, is the directional derivative . A reddish-purple circle on the surface at height marks the level curve , and its dashed projection in the -plane is the circle through the point .        The same slice, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as the direction turns around .      "
},
{
  "id": "sec-gradient-vector-4",
  "level": "2",
  "url": "sec-gradient-vector.html#sec-gradient-vector-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "gradient vector "
},
{
  "id": "def-gradient-vector",
  "level": "2",
  "url": "sec-gradient-vector.html#def-gradient-vector",
  "type": "Definition",
  "number": "4.5.8",
  "title": "Gradient Vector.",
  "body": " Gradient Vector   The gradient vector of the function at is the vector   The gradient vector and the directional derivative of at in the direction are related via the following dot product:    "
},
{
  "id": "fig-chain-rule-tree-prefigure",
  "level": "2",
  "url": "sec-gradient-vector.html#fig-chain-rule-tree-prefigure",
  "type": "Figure",
  "number": "4.5.9",
  "title": "",
  "body": " The chain rule dependency diagram: multiplying down each branch and adding the two products gives .       z=f(x,y)    x    y    s        \\dfrac{\\partial f}{\\partial x}    \\dfrac{\\partial f}{\\partial y}    \\dfrac{dx}{ds}    \\dfrac{dy}{ds}                 "
},
{
  "id": "thm-gradient-perp-level-curve",
  "level": "2",
  "url": "sec-gradient-vector.html#thm-gradient-perp-level-curve",
  "type": "Theorem",
  "number": "4.5.10",
  "title": "The Gradient is Perpendicular to the Level Curves.",
  "body": " The Gradient is Perpendicular to the Level Curves   Let be a differentiable function, and let be the level curve for a constant . At every point of where , the gradient vector is perpendicular to the level curve .    Suppose the level curve is parametrized by a differentiable vector function and let denote its velocity vector. Because every point of lies on the level curve, its coordinates satisfy   The left-hand side is constant in , so its derivative is zero. Differentiating both sides with respect to and applying the chain rule gives   We recognize the middle expression as the dot product of the gradient vector with the velocity vector:   Therefore, at each point of , the gradient is orthogonal to the velocity vector , as shown in . Since the velocity vector points in the direction of motion along the curve, it is tangent to ; hence being orthogonal to means precisely that is perpendicular to the level curve . This holds at every point where .   "
},
{
  "id": "fig-gradient-perp-prefigure",
  "level": "2",
  "url": "sec-gradient-vector.html#fig-gradient-perp-prefigure",
  "type": "Figure",
  "number": "4.5.11",
  "title": "",
  "body": " The gradient meets the level curve at a right angle: it is perpendicular to the velocity vector , which is tangent to .     ce(t) = (2.4*cos(t), 1.6*sin(t))  ci(t) = (1.63*cos(t), 1.09*sin(t))  co(t) = (3.12*cos(t), 2.08*sin(t))           P    \\nabla f    \\mathbf v(t)    C\\colon f=c    f=c+\\Delta c    f=c-\\Delta c               "
},
{
  "id": "activity-gradient-perp-check",
  "level": "2",
  "url": "sec-gradient-vector.html#activity-gradient-perp-check",
  "type": "Activity",
  "number": "4.5.2.1",
  "title": "Checking that the Gradient Meets Level Curves at Right Angles.",
  "body": " Checking that the Gradient Meets Level Curves at Right Angles    claims that is perpendicular to the level curve through a point. This activity asks you to verify that claim by hand at one point, and then to test it at many points using the interactive figure that follows.     Let . Find the level curve of through , and give a vector tangent to that curve at .    Level curves of this are circles centred at the origin. A tangent to a circle is perpendicular to its radius.    Since , the level curve is , that is the circle of radius . The radius at points along , so a tangent vector is .      Compute and then the dot product of that gradient with your tangent vector. What does the result say?     gives , and   A zero dot product between non-zero vectors means the two are orthogonal, so meets the level curve at a right angle at , exactly as asserts.      Repeat the argument at an arbitrary point to show the right angle is not a coincidence of the point .    The level curve through is the circle , whose tangent there is . Since , so the gradient is perpendicular to the level curve at every point other than the origin, where and no direction is singled out.      Now drag the red point in to several locations, including points on the axes and points far from the origin. Confirm that the gradient arrow always meets the level curve at a right angle, and describe how the length of the arrow changes as the point moves away from the origin. Can you place the point where the gradient vanishes?   The gradient of at a movable point, shown with the level curve through that point, illustrating that is perpendicular to the level curves.      The right angle persists everywhere. The arrow lengthens as the point moves outward, since grows with the distance from the origin; correspondingly the level curves are spaced more closely there, because is climbing faster. At the origin : the level curve degenerates to a single point and there is no direction of steepest ascent.    "
},
{
  "id": "example-dirderiv-gradient",
  "level": "2",
  "url": "sec-gradient-vector.html#example-dirderiv-gradient",
  "type": "Example",
  "number": "4.5.13",
  "title": "Example II.",
  "body": " Example II   Consider the function , the point , and the unit vector . Evaluate the directional derivative and interpret your result.    We use . First we compute the gradient vector :   Then we take the dot product with : which agrees with the limit computation in . See for a geometrical interpretation of the directional derivative. Note that the unit vector is the direction vector of the line located in the -plane. The plane contains this line and is orthogonal to the -plane. The intersection of the surface and the plane is the parabola shown in the figure. Finally, the directional derivative of at the point corresponds to the slope of the tangent line to the surface at that is located in the plane .   The surface cut by the vertical plane , which contains the direction . The intersection is a parabola, and the directional derivative is the slope of its tangent line at the point . The level curve through , the circle , is drawn on the surface at height , with its dashed projection in the -plane.   A paraboloid cut by a vertical plane, with the trace parabola and its tangent line at the point one comma one comma three.   The surface , an upward-opening paraboloid, drawn as a translucent blue surface. A translucent yellow vertical plane passes through the surface above the line in the -plane, where the unit vector is drawn as a blue arrow starting at . The plane meets the surface in a parabola, drawn in solid vermillion, and a green tangent line touches this parabola at the marked point . The slope of this tangent line, measured within the vertical plane, is the directional derivative . A reddish-purple circle on the surface at height marks the level curve , and its dashed projection in the -plane is the circle through the point .        The same slice, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as the direction turns around .     "
},
{
  "id": "sec-dirderiv-properties",
  "level": "1",
  "url": "sec-dirderiv-properties.html",
  "type": "Subsection",
  "number": "4.5.3",
  "title": "Directions of Fastest Increase, Fastest Decrease, and No Change",
  "body": " Directions of Fastest Increase, Fastest Decrease, and No Change  The directional derivative can be expressed as where is the angle between and the unit vector . The first line is , obtained from the chain rule in ; the second is the geometric form of the dot product; and the third uses .   Three Consequences of  Only the factor depends on the direction, and it runs over as turns through the circle of directions at . Its three extreme values single out three directions, drawn in :     When and are in the same direction ( ), increases most rapidly and .    When and have opposite directions ( ), decreases most rapidly and .    When and are orthogonal ( ), does not change, and .       Directions around : increases fastest along , decreases fastest along , and does not change in the two directions orthogonal to .            P_0    \\nabla f    \\hat{u}    D_{\\hat{u}}f=0    D_{\\hat{u}}f=0    D_{\\hat{u}} f = \\|\\nabla f\\|\\cos\\theta                  Verifying the Three Special Directions   The three cases listed above are all consequences of a single formula, . In this activity you will derive them yourself and then check your answers against , where can be dragged around the circle of directions.     Beginning with , explain why the dot product can be rewritten as .    For any two vectors, with the angle between them. Applying this to and , where the last step uses . Without that assumption the factor would survive, and rescaling would change without changing the direction being measured.      Treat as fixed and let run over . What are the largest and smallest values of , and at which angles do they occur? For which angles is ?    Since , the quantity ranges between and . The largest value occurs at , with pointing along ; the smallest, , occurs at , with pointing along . The directional derivative vanishes when , that is at and , the two directions orthogonal to .      Now take at , the function of . Compute and at , write as a function of , and give the three special unit vectors explicitly.    Here , so and . Therefore   The fastest increase happens along , giving , which is the value computed in . The fastest decrease happens along , giving . There is no change along , the two directions orthogonal to .      Check your work against the figure below. Drag around the circle and confirm that the meter agrees with at several angles. Then use the three buttons and compare the readings with your answers to the previous task. As you drag, at what angle does the reading change most quickly, and at what angle is it momentarily stationary?   The directional derivative as the unit vector rotates around .      The three buttons should give , , and . The reading changes fastest where is largest, namely at and , the very directions where itself is zero. It is momentarily stationary at and , where is largest and smallest. So a small change of heading matters least when you are already pointing straight uphill, and most when you are moving along a level direction.      Example III   Consider the function . Find the directions in which, at the point ,      increases most rapidly,     decreases most rapidly,    there is no change in .        A. As explained above, increases most rapidly in the direction of . We have   Note that we need to divide by its length to find the unit vector corresponding to the direction of most rapid increase:    B. For the direction of most rapid decrease, we take the opposite direction:    C. To find the directions of zero change in , we require and since is a unit vector, we have   After substituting in , we conclude   Hence, the directions of zero change in at are   Note that . All four directions are shown in : the directions of zero change are tangent to the level curve of through , while the directions of most rapid increase and decrease are perpendicular to it.   At : fastest increase along , fastest decrease along , and zero change along , tangent to the level curve .                 P_0(1,1)    \\nabla f\/\\|\\nabla f\\|    -\\nabla f\/\\|\\nabla f\\|    \\hat{u}    \\tilde{\\hat{u}}                     The same three directions, animated: sweeping between and as turns around .      The same 3D view, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as turns.      "
},
{
  "id": "remark-dirderiv-three-consequences",
  "level": "2",
  "url": "sec-dirderiv-properties.html#remark-dirderiv-three-consequences",
  "type": "Remark",
  "number": "4.5.16",
  "title": "Three Consequences of <span class=\"process-math\">\\(D_{\\hat{u}} f = \\|\\nabla f\\|\\cos\\theta\\)<\/span>.",
  "body": " Three Consequences of  Only the factor depends on the direction, and it runs over as turns through the circle of directions at . Its three extreme values single out three directions, drawn in :     When and are in the same direction ( ), increases most rapidly and .    When and have opposite directions ( ), decreases most rapidly and .    When and are orthogonal ( ), does not change, and .     "
},
{
  "id": "fig-dirderiv-angle-prefigure",
  "level": "2",
  "url": "sec-dirderiv-properties.html#fig-dirderiv-angle-prefigure",
  "type": "Figure",
  "number": "4.5.17",
  "title": "",
  "body": " Directions around : increases fastest along , decreases fastest along , and does not change in the two directions orthogonal to .            P_0    \\nabla f    \\hat{u}    D_{\\hat{u}}f=0    D_{\\hat{u}}f=0    D_{\\hat{u}} f = \\|\\nabla f\\|\\cos\\theta                "
},
{
  "id": "activity-verify-cos-theta",
  "level": "2",
  "url": "sec-dirderiv-properties.html#activity-verify-cos-theta",
  "type": "Activity",
  "number": "4.5.3.1",
  "title": "Verifying the Three Special Directions.",
  "body": " Verifying the Three Special Directions   The three cases listed above are all consequences of a single formula, . In this activity you will derive them yourself and then check your answers against , where can be dragged around the circle of directions.     Beginning with , explain why the dot product can be rewritten as .    For any two vectors, with the angle between them. Applying this to and , where the last step uses . Without that assumption the factor would survive, and rescaling would change without changing the direction being measured.      Treat as fixed and let run over . What are the largest and smallest values of , and at which angles do they occur? For which angles is ?    Since , the quantity ranges between and . The largest value occurs at , with pointing along ; the smallest, , occurs at , with pointing along . The directional derivative vanishes when , that is at and , the two directions orthogonal to .      Now take at , the function of . Compute and at , write as a function of , and give the three special unit vectors explicitly.    Here , so and . Therefore   The fastest increase happens along , giving , which is the value computed in . The fastest decrease happens along , giving . There is no change along , the two directions orthogonal to .      Check your work against the figure below. Drag around the circle and confirm that the meter agrees with at several angles. Then use the three buttons and compare the readings with your answers to the previous task. As you drag, at what angle does the reading change most quickly, and at what angle is it momentarily stationary?   The directional derivative as the unit vector rotates around .      The three buttons should give , , and . The reading changes fastest where is largest, namely at and , the very directions where itself is zero. It is momentarily stationary at and , where is largest and smallest. So a small change of heading matters least when you are already pointing straight uphill, and most when you are moving along a level direction.    "
},
{
  "id": "example-gradient-directions",
  "level": "2",
  "url": "sec-dirderiv-properties.html#example-gradient-directions",
  "type": "Example",
  "number": "4.5.19",
  "title": "Example III.",
  "body": " Example III   Consider the function . Find the directions in which, at the point ,      increases most rapidly,     decreases most rapidly,    there is no change in .        A. As explained above, increases most rapidly in the direction of . We have   Note that we need to divide by its length to find the unit vector corresponding to the direction of most rapid increase:    B. For the direction of most rapid decrease, we take the opposite direction:    C. To find the directions of zero change in , we require and since is a unit vector, we have   After substituting in , we conclude   Hence, the directions of zero change in at are   Note that . All four directions are shown in : the directions of zero change are tangent to the level curve of through , while the directions of most rapid increase and decrease are perpendicular to it.   At : fastest increase along , fastest decrease along , and zero change along , tangent to the level curve .                 P_0(1,1)    \\nabla f\/\\|\\nabla f\\|    -\\nabla f\/\\|\\nabla f\\|    \\hat{u}    \\tilde{\\hat{u}}                     The same three directions, animated: sweeping between and as turns around .      The same 3D view, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as turns.     "
},
{
  "id": "sec-gradient-summary",
  "level": "1",
  "url": "sec-gradient-summary.html",
  "type": "Subsection",
  "number": "4.5.4",
  "title": "Summary",
  "body": " Summary  We collect here the main ideas of this section.   A directional derivative viewed together in the plane and in space: the unit vector at in the -plane selects a slice of the surface , and is the slope of the resulting tangent line to that slice.        The directional derivative.  defines as the limit in ; it measures the rate of change of at in the direction of a unit vector . It is computed directly from this limit in , and shows how the plane and space pictures fit together.     The gradient vector. Using the chain rule we obtain , which gives the shortcut in . This is applied in .     Fastest increase, fastest decrease, and no change. Writing in shows that increases most rapidly in the direction of , decreases most rapidly in the direction of , and does not change in the directions orthogonal to . These directions are found in .     The gradient is perpendicular to the level curves.  proves that is perpendicular to the level curve through each point. Equivalently, the directions of no change are tangent to the level curve, while the directions of most rapid increase and decrease are perpendicular to it.     "
},
{
  "id": "video-dirderiv-2d-3d",
  "level": "2",
  "url": "sec-gradient-summary.html#video-dirderiv-2d-3d",
  "type": "Figure",
  "number": "4.5.23",
  "title": "",
  "body": " A directional derivative viewed together in the plane and in space: the unit vector at in the -plane selects a slice of the surface , and is the slope of the resulting tangent line to that slice.   "
},
{
  "id": "subsec-scalar-fields-potentials",
  "level": "1",
  "url": "subsec-scalar-fields-potentials.html",
  "type": "Subsection",
  "number": "4.5.5",
  "title": "*Scalar Fields, Potentials, and the Direction Nature Chooses",
  "body": " *Scalar Fields, Potentials, and the Direction Nature Chooses   Starred section. This one is for the interested reader. It will not be examined.  A scalar field is a rule that assigns a single number to every point of a region: the temperature in a city, the pressure over an ocean, the elevation on a hillside, the concentration of a pollutant in a corridor. A scalar field carries no direction of its own. It is only a number at each location.  Physics, by contrast, is full of quantities that point somewhere: heat flows, forces push, wind blows. These are vector fields . The gradient is what ties them back to scalar fields at least for the conservative fields taken up in MATH 14 at SCU, where the whole vector field is recovered from a single scalar potential by differentiation. Because such fields are so common in nature, the pattern in the table below appears again and again across physics.  When a scalar field governs a physical force or flux, we call the field a potential , and the associated vector quantity is, up to a constant, the negative gradient of that potential.    Setting  Scalar field  Vector quantity  Level curves are    Heat conduction  temperature  heat flux (Fourier's law)  isotherms    Electrostatics  potential  electric field  equipotentials    Mechanics  potential energy  conservative force  contours of constant energy    Meteorology  pressure  pressure-gradient force per unit volume  isobars    The minus sign in each of these laws encodes one physical fact: nature moves downhill . Heat drains from hot to cold, charges move toward low electric potential, a ball rolls toward low gravitational potential energy, air accelerates toward low pressure. So the direction the physics actually selects is the direction of most rapid decrease , which is exactly the case of .  Three consequences carry over unchanged from , and they are worth restating in physical language.      : fastest increase, at the rate . This is the direction heat comes from .     : fastest decrease, at the rate . This is the direction the flux, the force, or the wind actually points.     : no change at all. These directions trace the level curves of the field isotherms, equipotentials, isobars, the contour lines on a topographic map. Since is orthogonal to the level curve through a point, the flux, the force, or the wind always crosses the contours at right angles .      Two Runners in a City Heat Island   On a still summer afternoon the pavement downtown is far hotter than the outlying neighborhoods. Model the surface air temperature, in degrees Fahrenheit, by where and are measured in miles east and north of downtown. The core reaches F, and the outskirts settle near F. Two runners meet at the point .     The first runner is overheating and wants cooler air as quickly as possible. Which direction should she take, and how fast does the temperature fall along it?    The second runner has settled into the temperature at and wants a route on which it never changes at all. What path should she run?       Differentiating the exponential with the chain rule, At the temperature itself is F.   Part 1. Temperature falls fastest in the direction of , which is a positive multiple of . Normalizing, the heading is north-northeast: and the rate of change along it is Notice how modest this is. The gradient hands her the best available direction, not a dramatic one: even running the optimal heading, she must cover a full mile to shed about two degrees. Any other heading does worse.   Part 2. The second runner needs , that is, orthogonal to : Following that condition continuously, rather than for a single step, means never leaving the level curve of through . Since is constant exactly when is constant, her route is an ellipse with semi-axes miles east-west and miles north-south a closed loop of roughly ten miles, every step of it at F.  In the animation below, switch between the two runners. On the loop the thermometer holds at F while the blue gradient arrow stays stubbornly perpendicular to her heading; on the escape route the same reading falls steadily, and the path cuts across every isotherm at a right angle.  Use the interactive figure to explore the problem further geometrically, switching between the two routes and watching how the readings respond as the runner moves.   Two routes from in the field . The highlighted ellipse is the level curve , on which .      "
},
{
  "id": "subsec-scalar-fields-potentials-3",
  "level": "2",
  "url": "subsec-scalar-fields-potentials.html#subsec-scalar-fields-potentials-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "scalar field "
},
{
  "id": "subsec-scalar-fields-potentials-4",
  "level": "2",
  "url": "subsec-scalar-fields-potentials.html#subsec-scalar-fields-potentials-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector fields conservative "
},
{
  "id": "subsec-scalar-fields-potentials-5",
  "level": "2",
  "url": "subsec-scalar-fields-potentials.html#subsec-scalar-fields-potentials-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "potential "
},
{
  "id": "ex-two-runners",
  "level": "2",
  "url": "subsec-scalar-fields-potentials.html#ex-two-runners",
  "type": "Example",
  "number": "4.5.24",
  "title": "Two Runners in a City Heat Island.",
  "body": " Two Runners in a City Heat Island   On a still summer afternoon the pavement downtown is far hotter than the outlying neighborhoods. Model the surface air temperature, in degrees Fahrenheit, by where and are measured in miles east and north of downtown. The core reaches F, and the outskirts settle near F. Two runners meet at the point .     The first runner is overheating and wants cooler air as quickly as possible. Which direction should she take, and how fast does the temperature fall along it?    The second runner has settled into the temperature at and wants a route on which it never changes at all. What path should she run?       Differentiating the exponential with the chain rule, At the temperature itself is F.   Part 1. Temperature falls fastest in the direction of , which is a positive multiple of . Normalizing, the heading is north-northeast: and the rate of change along it is Notice how modest this is. The gradient hands her the best available direction, not a dramatic one: even running the optimal heading, she must cover a full mile to shed about two degrees. Any other heading does worse.   Part 2. The second runner needs , that is, orthogonal to : Following that condition continuously, rather than for a single step, means never leaving the level curve of through . Since is constant exactly when is constant, her route is an ellipse with semi-axes miles east-west and miles north-south a closed loop of roughly ten miles, every step of it at F.  In the animation below, switch between the two runners. On the loop the thermometer holds at F while the blue gradient arrow stays stubbornly perpendicular to her heading; on the escape route the same reading falls steadily, and the path cuts across every isotherm at a right angle.  Use the interactive figure to explore the problem further geometrically, switching between the two routes and watching how the readings respond as the runner moves.   Two routes from in the field . The highlighted ellipse is the level curve , on which .     "
},
{
  "id": "sec-dirderiv-video-summary",
  "level": "1",
  "url": "sec-dirderiv-video-summary.html",
  "type": "Subsection",
  "number": "4.5.6",
  "title": "Video Summary",
  "body": " Video Summary  The three videos below recap this section: the first goes from the definition of the directional derivative to the gradient vector, the second shows that the partial derivatives are the directional derivatives in the directions and , and the third uses the gradient to find the directions in which the rate of change is largest, smallest, and zero.   The directional derivative: its definition, its meaning as the slope of a tangent line, and the formula from the chain rule.    What the first video explains:    The definition. Starting at , move a distance along the unit vector to the point . The directional derivative is the limit, as , of the change in from to divided by the distance .     What it measures. The vertical plane through along cuts the surface in a curve. The difference quotient is the slope (rise over run) of the secant line through and ; as the secant line turns onto the tangent line, so is the slope of the tangent line, the rate of change of at in the direction .     The line through and . As changes, runs along the line , , with giving . On this line depends on alone, and its derivative at is the limit in the definition.     The chain rule. With the dependency diagram and , , the chain rule gives one dot product with the gradient vector, and no limit to compute.      The partial derivatives are directional derivatives: taking in the definition gives , and taking gives .    What the second video explains:    One definition, two pictures. The limit definition of is shown for a general unit vector , in the -plane and on the surface , both driven by the direction of and the distance from to .     The direction . When turns onto , and , so : only changes, is held at , and the vertical plane is . The limit that is left is the one that defines the partial derivative, so , and as the secant turns onto the tangent line of the curve cut by that plane.     The direction . When turns onto , and , so , the plane is , and .     Both at once. The two curves and their tangent lines, of slopes and , are shown together on the surface: the partial derivatives are the directional derivatives in the two coordinate directions.      In which directions is the rate of change maximum, minimum, and zero? The answer , shown for at .    What the third video explains:    A reminder of what the number means. On at , the unit vector turns once around ; each direction cuts its own slice of the surface and has its own tangent line, whose slope is .     The question. For which directions is this rate of change maximum, minimum, and zero? The hint is to combine with the definition of the dot product.     The answer. Since , , where is the angle between and ; as turns, only changes.     The example. For at , and . The flat picture and the 3D graph turn together and stop at (maximum, ), (zero), (minimum, ), and on the other side (zero again).     The summary. The maximum value is , in the direction ; the minimum value is , in the direction ; and the rate of change is zero in two directions. The video ends with a question for you: what are these two directions?     "
},
{
  "id": "fig-dirderiv-video-definition-chain-rule",
  "level": "2",
  "url": "sec-dirderiv-video-summary.html#fig-dirderiv-video-definition-chain-rule",
  "type": "Figure",
  "number": "4.5.26",
  "title": "",
  "body": " The directional derivative: its definition, its meaning as the slope of a tangent line, and the formula from the chain rule.   "
},
{
  "id": "fig-dirderiv-video-partials",
  "level": "2",
  "url": "sec-dirderiv-video-summary.html#fig-dirderiv-video-partials",
  "type": "Figure",
  "number": "4.5.27",
  "title": "",
  "body": " The partial derivatives are directional derivatives: taking in the definition gives , and taking gives .   "
},
{
  "id": "fig-dirderiv-video-max-min-zero",
  "level": "2",
  "url": "sec-dirderiv-video-summary.html#fig-dirderiv-video-max-min-zero",
  "type": "Figure",
  "number": "4.5.28",
  "title": "",
  "body": " In which directions is the rate of change maximum, minimum, and zero? The answer , shown for at .   "
},
{
  "id": "sec-tp-equation",
  "level": "1",
  "url": "sec-tp-equation.html",
  "type": "Subsection",
  "number": "4.6.1",
  "title": "Equation of the Tangent Plane",
  "body": " Equation of the Tangent Plane  We use two things we already know to calculate the equation of the tangent plane to the surface at , where : the partial derivatives are the slopes of two tangent lines at , and the cross product of two vectors is perpendicular to both of them ( ).   The direction vectors of the two tangent lines. Consider the tangent line at to the curve cut from the surface by the plane . Along this line stays equal to , and the slope of the line is : each time increases by , changes by . Therefore the displacement takes to another point of the line, which means it is a direction vector of this tangent line. Similarly, along the tangent line at in the plane , stays equal to and each time increases by , changes by . The direction vectors of the two tangent lines are therefore as shown in .   The direction vectors of the two tangent lines at . In the plane a run of in the direction comes with a rise of , so ; in the plane a run of in the direction comes with a rise of , so . (Both slopes are negative at this point, so both rises point down.)   A grey surface with two curves through a magenta point P 0, the tangent line to each curve, and an arrow along each tangent line.  A patch of the surface z equals 3 minus one quarter x squared minus 0.45 y squared around the point P 0 at (0.5, 0.5, 2.825). The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 cross at P 0. The teal tangent line to the green curve carries the teal arrow v 1 from P 0, and the dark purple tangent line to the amber curve carries the dark purple arrow v 2 from P 0. Dashed legs show each arrow as a run of 1, parallel to the x axis for v 1 and to the y axis for v 2, followed by a vertical rise labelled f x for v 1 and f y for v 2.      The normal vector. The tangent plane at is the plane that contains both tangent lines, so and are both parallel to it. These two vectors are not parallel to each other, so their cross product is a nonzero vector perpendicular to both of them, and hence it is normal to the tangent plane. Using , with and evaluated at ,  shows this vector standing at a right angle to the tangent plane.   The tangent plane at contains and , and with them the parallelogram they span. The cross product is perpendicular to both vectors, so it is normal to the tangent plane. Taking the cross product in the other order gives the opposite normal vector .   The surface with its pink tangent plane at P 0, the arrows v 1 and v 2 in the plane, and two opposite arrows perpendicular to the plane.  The same patch of the surface and the same point P 0 as in the previous figure, now with the pink tangent plane touching the surface at P 0. The teal arrow v 1 and the dark purple arrow v 2 start at P 0 and lie in the plane, and the parallelogram they span is shaded darker. A black arrow, the cross product v 1 cross v 2, points up from P 0 at a right angle to the plane, with small right-angle marks against v 1 and v 2. A grey arrow, the vector n equals v 2 cross v 1, points from P 0 in the opposite direction, below the plane.      The equation of the plane. Recall from that the plane through with normal vector has the equation . Taking from gives Multiplying both sides by , the equation of the tangent plane to the surface  at is   As a check, set in . We get , the line through in the plane with slope , which is the first tangent line. Similarly, setting gives , the second tangent line. So the plane contains both tangent lines, as it should.  The coefficients in are the components of , which is also normal to the tangent plane, since multiplying a normal vector by gives another normal vector. This vector is a gradient. Note that we can write the equation of the surface as and define the gradient of as Then the normal vector to the tangent plane is  puts the whole construction in one picture.   The two vertical planes and cut the surface along the green and amber curves of and , whose tangent lines at have slopes and . The tangent plane at contains both tangent lines, and its normal vector is the cross product of the direction vectors and of the two tangent lines. The normal arrow is drawn pointing up, in the direction of ; the vector points the opposite way, and both are normal to the plane.    A grey dome-shaped surface, the graph of z equals f of x y, with the pink tangent plane touching it at the magenta point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 run across the surface through P 0, drawn in the same colors as the two partial derivative figures. The blue tangent line to the green curve at P 0 and the dark red tangent line to the amber curve at P 0 lie inside the tangent plane, and a black arrow, the normal vector n, points away from the plane at P 0, perpendicular to both tangent lines. A legend above the picture names each of these seven elements.       rebuilds the picture above one layer at a time, in the order of the derivation: the two slices, each with its tangent line and its direction vector, then the cross product of the two direction vectors, and finally the tangent plane that this normal vector determines.   The construction of , one layer at a time. The plane cuts the surface along the green curve of , whose tangent line at has slope ; the plane cuts it along the amber curve of , whose tangent line has slope . Their direction vectors are and , the cross product is perpendicular to both, and the tangent plane is the plane through with this normal vector. Swapping the order gives .     Everything in can also be explored interactively in the Tangent Plane Explorer , which opens in a new tab. It builds the picture up one layer at a time the surface, the point , the two cutting planes and the curves they cut, the two tangent lines, the tangent plane, and finally  for any of several surfaces. Drag around and rotate the figure to see for yourself that the tangent plane always contains both tangent lines and that always stands at a right angle to it.  Also, note that is the direction vector of the line normal to the surface at , which means the parametric equations of the normal line to the surface at are for .  "
},
{
  "id": "fig-tp-direction-vectors",
  "level": "2",
  "url": "sec-tp-equation.html#fig-tp-direction-vectors",
  "type": "Figure",
  "number": "4.6.1",
  "title": "",
  "body": " The direction vectors of the two tangent lines at . In the plane a run of in the direction comes with a rise of , so ; in the plane a run of in the direction comes with a rise of , so . (Both slopes are negative at this point, so both rises point down.)   A grey surface with two curves through a magenta point P 0, the tangent line to each curve, and an arrow along each tangent line.  A patch of the surface z equals 3 minus one quarter x squared minus 0.45 y squared around the point P 0 at (0.5, 0.5, 2.825). The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 cross at P 0. The teal tangent line to the green curve carries the teal arrow v 1 from P 0, and the dark purple tangent line to the amber curve carries the dark purple arrow v 2 from P 0. Dashed legs show each arrow as a run of 1, parallel to the x axis for v 1 and to the y axis for v 2, followed by a vertical rise labelled f x for v 1 and f y for v 2.    "
},
{
  "id": "fig-tp-cross-product",
  "level": "2",
  "url": "sec-tp-equation.html#fig-tp-cross-product",
  "type": "Figure",
  "number": "4.6.2",
  "title": "",
  "body": " The tangent plane at contains and , and with them the parallelogram they span. The cross product is perpendicular to both vectors, so it is normal to the tangent plane. Taking the cross product in the other order gives the opposite normal vector .   The surface with its pink tangent plane at P 0, the arrows v 1 and v 2 in the plane, and two opposite arrows perpendicular to the plane.  The same patch of the surface and the same point P 0 as in the previous figure, now with the pink tangent plane touching the surface at P 0. The teal arrow v 1 and the dark purple arrow v 2 start at P 0 and lie in the plane, and the parallelogram they span is shaded darker. A black arrow, the cross product v 1 cross v 2, points up from P 0 at a right angle to the plane, with small right-angle marks against v 1 and v 2. A grey arrow, the vector n equals v 2 cross v 1, points from P 0 in the opposite direction, below the plane.    "
},
{
  "id": "sec-tp-equation-7",
  "level": "2",
  "url": "sec-tp-equation.html#sec-tp-equation-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangent plane to the surface "
},
{
  "id": "sec-tp-equation-9",
  "level": "2",
  "url": "sec-tp-equation.html#sec-tp-equation-9",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "normal vector to the tangent plane "
},
{
  "id": "fig-tp-plane-normal",
  "level": "2",
  "url": "sec-tp-equation.html#fig-tp-plane-normal",
  "type": "Figure",
  "number": "4.6.3",
  "title": "",
  "body": " The two vertical planes and cut the surface along the green and amber curves of and , whose tangent lines at have slopes and . The tangent plane at contains both tangent lines, and its normal vector is the cross product of the direction vectors and of the two tangent lines. The normal arrow is drawn pointing up, in the direction of ; the vector points the opposite way, and both are normal to the plane.    A grey dome-shaped surface, the graph of z equals f of x y, with the pink tangent plane touching it at the magenta point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 run across the surface through P 0, drawn in the same colors as the two partial derivative figures. The blue tangent line to the green curve at P 0 and the dark red tangent line to the amber curve at P 0 lie inside the tangent plane, and a black arrow, the normal vector n, points away from the plane at P 0, perpendicular to both tangent lines. A legend above the picture names each of these seven elements.     "
},
{
  "id": "fig-tp-plane-interactive",
  "level": "2",
  "url": "sec-tp-equation.html#fig-tp-plane-interactive",
  "type": "Figure",
  "number": "4.6.4",
  "title": "",
  "body": " The construction of , one layer at a time. The plane cuts the surface along the green curve of , whose tangent line at has slope ; the plane cuts it along the amber curve of , whose tangent line has slope . Their direction vectors are and , the cross product is perpendicular to both, and the tangent plane is the plane through with this normal vector. Swapping the order gives .    "
},
{
  "id": "sec-tp-equation-14",
  "level": "2",
  "url": "sec-tp-equation.html#sec-tp-equation-14",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "normal line to the surface "
},
{
  "id": "sec-tp-example-paraboloid",
  "level": "1",
  "url": "sec-tp-example-paraboloid.html",
  "type": "Subsection",
  "number": "4.6.2",
  "title": "Tangent Plane and Normal Line to a Surface",
  "body": " Tangent Plane and Normal Line to a Surface  In the first example, we find the normal line and the tangent plane to a paraboloid at a given point.   Tangent Plane and Normal Line to a Paraboloid   Consider the surface and the point .   Find the equation of the normal line to the surface at .    Find the equation of the tangent plane to the surface at .        A. We begin by computing the normal vector to the surface at , which is given by , where : Hence, by , the parametric equations of the normal line are for .   B. Note that we have already calculated the normal vector to the surface at , and we are ready to write down the equation of the tangent plane: where Therefore the tangent plane is  shows the surface, the tangent plane, and the normal line at .     The graph of , the tangent plane (green), and the normal line , , (black) at the point .   The paraboloid z equals negative x squared minus y squared with its tangent plane and normal line at the point 1, 1, negative 2.   A downward-opening paraboloid drawn as a blue mesh, the graph of z equals negative x squared minus y squared. A green tangent plane patch touches the surface at the red point P 0 with coordinates 1, 1, negative 2, on the side of the dome. A black line passes through P 0 perpendicular to the plane: the normal line to the surface. Labels beside them name the surface, the point P 0, the tangent plane with its equation, and the normal line with its parametric equations.       works through this computation from the start: it builds the gradient , evaluates it at to get the normal vector, and then draws the normal line and the tangent plane on the surface. Note that the video takes the normal vector in the outward direction, , which is the opposite of the used above; either choice gives the same normal line and the same tangent plane, since the two vectors differ only by the factor .   Computing the normal vector for . The surface, the point , the gradient computation, the normal vector, the normal line, and the tangent plane are built up in turn, followed by a slow rotation of the finished figure.    The next example puts a tangent plane and its normal vector to work on a rooftop.   A Solar Panel on a Domed Roof   The roof of a pavilion is the dome where points east, points north, is the height, and all three are measured in meters. A flat solar panel is fastened to the roof at , so that it lies in the tangent plane there ( ).   Find the equation of the plane of the panel.    In which compass direction does the panel face, and what is its tilt, that is, the angle it makes with the horizontal?      The domed roof and the solar panel, which lies in the tangent plane at .   A dome with a small flat rectangular panel lying against its south side at the point P 0.   A dome drawn as a grey mesh, highest at its center and falling away in every direction. The x axis is labeled east and the y axis north. A small dark blue rectangle, the solar panel, lies flat against the south side of the dome, a little to the east, touching it at the red point P 0.         A. The partial derivatives of are and , so at  By , the plane of the panel is and multiplying by and collecting the constants gives    B. By , the vector is normal to the panel. It points down, into the roof, so the panel faces the opposite way, along The horizontal part of this vector is : meters south for every meter east. So the panel faces a little east of due south, by , as shows.   The roof seen from above. The panel faces along , the horizontal part of its upward normal: straight away from the top of the dome, and east of due south.    The roof seen from above, a disc of radius 6 meters with the x axis pointing east and the y axis pointing north. The panel is a small dark blue rectangle at the point 1, negative 3. A red arrow from it, the vector 1, negative 3, points away from the center of the roof. A dashed right triangle with a leg of 3 pointing south and a leg of 1 pointing east shows that the arrow makes an angle of about 18 degrees with due south.     edge(t) = (6*cos(t), 6*sin(t))  ring4(t) = (4*cos(t), 4*sin(t))  ring2(t) = (2*cos(t), 2*sin(t))               x  \\text{east}  y  \\text{north}  (1,-3)  \\langle 1,-3\\rangle  3  1  18^\\circ                  The tilt of the panel is the angle between its normal and the vertical direction :  shows why this angle is the tilt: the normal is perpendicular to the panel and is perpendicular to the horizontal, so the angle between the two arrows is the angle between the panel and the horizontal.   A side view, in the vertical plane through the top of the dome and . The tilt of the panel, measured from the horizontal, is also the angle between its upward normal and .    A side view of the roof, a curve falling away from its top on the z axis. The panel is a thick dark blue segment tangent to the roof at the point P 0. A dashed horizontal line through P 0 makes the angle theta with the panel. A blue arrow k points straight up from P 0, and a red arrow, the upward normal 1, negative 3, 4, is perpendicular to the panel. The angle between the two arrows is the same angle theta.     roof(r) = 5 - r^2\/8              z  \\text{distance from the top of the dome}  \\text{roof}  \\text{panel}  P_0  \\hat{k}  \\langle 1,-3,4\\rangle  \\text{horizontal}  \\theta  \\theta                   This is nearly the best place on the roof for it. A fixed solar panel in the northern hemisphere collects the most energy over a year when it faces south and its tilt is close to the latitude, and Santa Clara is at latitude north.    "
},
{
  "id": "example-tp-paraboloid",
  "level": "2",
  "url": "sec-tp-example-paraboloid.html#example-tp-paraboloid",
  "type": "Example",
  "number": "4.6.5",
  "title": "Tangent Plane and Normal Line to a Paraboloid.",
  "body": " Tangent Plane and Normal Line to a Paraboloid   Consider the surface and the point .   Find the equation of the normal line to the surface at .    Find the equation of the tangent plane to the surface at .        A. We begin by computing the normal vector to the surface at , which is given by , where : Hence, by , the parametric equations of the normal line are for .   B. Note that we have already calculated the normal vector to the surface at , and we are ready to write down the equation of the tangent plane: where Therefore the tangent plane is  shows the surface, the tangent plane, and the normal line at .   "
},
{
  "id": "fig-tp-example-paraboloid",
  "level": "2",
  "url": "sec-tp-example-paraboloid.html#fig-tp-example-paraboloid",
  "type": "Figure",
  "number": "4.6.6",
  "title": "",
  "body": " The graph of , the tangent plane (green), and the normal line , , (black) at the point .   The paraboloid z equals negative x squared minus y squared with its tangent plane and normal line at the point 1, 1, negative 2.   A downward-opening paraboloid drawn as a blue mesh, the graph of z equals negative x squared minus y squared. A green tangent plane patch touches the surface at the red point P 0 with coordinates 1, 1, negative 2, on the side of the dome. A black line passes through P 0 perpendicular to the plane: the normal line to the surface. Labels beside them name the surface, the point P 0, the tangent plane with its equation, and the normal line with its parametric equations.     "
},
{
  "id": "video-tp-normal-vector",
  "level": "2",
  "url": "sec-tp-example-paraboloid.html#video-tp-normal-vector",
  "type": "Figure",
  "number": "4.6.7",
  "title": "",
  "body": " Computing the normal vector for . The surface, the point , the gradient computation, the normal vector, the normal line, and the tangent plane are built up in turn, followed by a slow rotation of the finished figure.   "
},
{
  "id": "example-tp-solar-panel",
  "level": "2",
  "url": "sec-tp-example-paraboloid.html#example-tp-solar-panel",
  "type": "Example",
  "number": "4.6.8",
  "title": "A Solar Panel on a Domed Roof.",
  "body": " A Solar Panel on a Domed Roof   The roof of a pavilion is the dome where points east, points north, is the height, and all three are measured in meters. A flat solar panel is fastened to the roof at , so that it lies in the tangent plane there ( ).   Find the equation of the plane of the panel.    In which compass direction does the panel face, and what is its tilt, that is, the angle it makes with the horizontal?      The domed roof and the solar panel, which lies in the tangent plane at .   A dome with a small flat rectangular panel lying against its south side at the point P 0.   A dome drawn as a grey mesh, highest at its center and falling away in every direction. The x axis is labeled east and the y axis north. A small dark blue rectangle, the solar panel, lies flat against the south side of the dome, a little to the east, touching it at the red point P 0.         A. The partial derivatives of are and , so at  By , the plane of the panel is and multiplying by and collecting the constants gives    B. By , the vector is normal to the panel. It points down, into the roof, so the panel faces the opposite way, along The horizontal part of this vector is : meters south for every meter east. So the panel faces a little east of due south, by , as shows.   The roof seen from above. The panel faces along , the horizontal part of its upward normal: straight away from the top of the dome, and east of due south.    The roof seen from above, a disc of radius 6 meters with the x axis pointing east and the y axis pointing north. The panel is a small dark blue rectangle at the point 1, negative 3. A red arrow from it, the vector 1, negative 3, points away from the center of the roof. A dashed right triangle with a leg of 3 pointing south and a leg of 1 pointing east shows that the arrow makes an angle of about 18 degrees with due south.     edge(t) = (6*cos(t), 6*sin(t))  ring4(t) = (4*cos(t), 4*sin(t))  ring2(t) = (2*cos(t), 2*sin(t))               x  \\text{east}  y  \\text{north}  (1,-3)  \\langle 1,-3\\rangle  3  1  18^\\circ                  The tilt of the panel is the angle between its normal and the vertical direction :  shows why this angle is the tilt: the normal is perpendicular to the panel and is perpendicular to the horizontal, so the angle between the two arrows is the angle between the panel and the horizontal.   A side view, in the vertical plane through the top of the dome and . The tilt of the panel, measured from the horizontal, is also the angle between its upward normal and .    A side view of the roof, a curve falling away from its top on the z axis. The panel is a thick dark blue segment tangent to the roof at the point P 0. A dashed horizontal line through P 0 makes the angle theta with the panel. A blue arrow k points straight up from P 0, and a red arrow, the upward normal 1, negative 3, 4, is perpendicular to the panel. The angle between the two arrows is the same angle theta.     roof(r) = 5 - r^2\/8              z  \\text{distance from the top of the dome}  \\text{roof}  \\text{panel}  P_0  \\hat{k}  \\langle 1,-3,4\\rangle  \\text{horizontal}  \\theta  \\theta                   This is nearly the best place on the roof for it. A fixed solar panel in the northern hemisphere collects the most energy over a year when it faces south and its tilt is close to the latitude, and Santa Clara is at latitude north.   "
},
{
  "id": "sec-tp-change",
  "level": "1",
  "url": "sec-tp-change.html",
  "type": "Subsection",
  "number": "4.6.3",
  "title": "Estimating the Change in a Particular Direction",
  "body": " Estimating the Change in a Particular Direction  Before turning to functions of two variables, it is worth recalling the analogous idea from single-variable calculus. For a differentiable function , moving a small distance away from a point changes the height of the curve by an amount that can be estimated from the slope : the resulting differential is As shows, this differential closely approximates the actual change in the function, , as long as is small.   The tangent line at approximates near . The differential , found by walking along the tangent line, closely approximates the actual change , found by walking along the curve.   The graph of y equals f of x with its tangent line at x, comparing the differential d f with the actual change delta f over a step d x.   The graph of a curve y equals f of x. At a point x on the curve, a right triangle formed by the tangent line has horizontal leg d x and vertical leg d f, equal to f prime of x times d x. A vertical bracket to the left, labeled delta f, marks the actual rise of the curve, f of x plus d x minus f of x, and brackets to the right show the differential d f equals f prime of x times d x above the baseline height f of x. The curve ends slightly above the tangent line at x plus d x.      The same question arises for a function of two variables. The difference is that near a point in the plane there is no longer a single direction to move in — moving away from a point requires both a distance and a direction. Consider the function , a point in its domain, and a unit vector . The question is:    How can we estimate the change in ( ) as a result of moving a small distance ( ) away from in the direction ?    Moving away from by the distance in the direction is the displacement , with , and it takes us to the point . As shows, this causes the change in the value of the function.   Moving away from by the distance in the direction is the displacement in the -plane. It takes us to the point and causes the change in the value of the function, the difference between the heights of the surface above and above .   A surface above the x y plane, with the displacement from P 0 to P in the plane and the change delta f in the height of the surface.   In the x y plane, a black arrow u d s leaves the blue point P 0 with coordinates x 0, y 0 and ends at the red point P with coordinates x 0 plus u 1 d s, y 0 plus u 2 d s. Its component u 1 d s i along the x axis is drawn in orange and its component u 2 d s j along the y axis in green. Above the plane is a grey surface, the graph of z equals f of x y. Dashed vertical segments rise from P 0 and from P to the surface, where a blue point marks the height f of x 0, y 0 and a red point marks the height of f at P; a black curve on the surface joins them. A dashed horizontal segment carries the first height across to the second vertical segment, and a red double arrow between the two heights is labeled delta f.      We know from that the rate of change of at a point in the direction of is given by the directional derivative Hence, we can estimate the change in as The quantity is called the differential of .   Estimating the Change in a Given Direction   Consider the function , the point , and the unit vector . Estimate the change in the value of as a result of moving away from in the direction of by units.    Note that from the question we know units. Our goal is to estimate the change in . We compute the gradient of and evaluate it at : By , This means the change in is approximately units. See .  For comparison, the exact change is so the estimate is off by only units. zooms in on the stretch just past and shows this gap between the tangent line and the surface.     The graph of and the vertical plane that contains the direction . Moving from by along moves the input point (light blue), and the value of climbs along the black intersection curve from (green) to the orange point. The blue line is the tangent line to that curve at the green point; its slope is the directional derivative .   The paraboloid z equals 1 plus x squared plus y squared cut by the vertical plane y equals x, with the points of the example and the tangent line.   An upward-opening gray paraboloid, the graph of z equals 1 plus x squared plus y squared, cut by a green vertical plane through the line y equals x. The plane meets the surface along a black parabola. On the base plane, a black arrow shows the unit vector u leaving the point 1, 1, 0. Four points are marked and labeled: the input point P 0 at 1, 1, 0 in dark red, the moved input point P in light blue just beyond it, the output point at height f of P 0 equals 3 in green on the curve, and the moved output point at height about 3.29 in orange on the curve; a dashed gray segment joins each input point to its output point. A blue line through the green point is the tangent line to the parabola there.       The curve of plotted against the distance travelled along , together with its tangent line at . The window starts at , past the stretch where the two are indistinguishable, so that the gap between them can be seen: at the tangent line has risen by to , while the curve itself has risen by to .   The value of f along u and its tangent line at P 0, zoomed in around s equals 0.1, where they differ by 0.01.   A two dimensional graph zoomed into the neighborhood of the moved point. The horizontal axis is the distance s travelled from P 0 in the direction of u, running from 0.05 to 0.15 rather than from 0, so that the two graphs are far enough apart to be told apart; the vertical axis is z, running from about 3.13 to about 3.46. A black curve is the value of f along u, and a blue dashed line is its tangent line at P 0. The line stays just below the curve and the gap between them widens to the right. At s equals d s equals 0.1, dashed guide lines pick out the two heights: the tangent line reaches the blue point at 3.283, the estimate 3 plus d f, and the curve reaches the orange point at 3.293, the exact value of f at the moved point. A bracket labels the gap between the two points as delta f minus d f equals 0.01.       makes the same comparison for every direction and every distance. For this function the two changes can be compared exactly: since is a unit vector, so the estimate is off by in every direction, and the error shrinks much faster than the distance itself.   The differential against the actual change for at . The vertical plane through along cuts the surface in the white curve. Over the distance , the tangent line to that curve (blue) changes its height by , while the surface itself changes its height by (orange); the pink segment between the two is the error .     "
},
{
  "id": "sec-tp-change-2",
  "level": "2",
  "url": "sec-tp-change.html#sec-tp-change-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differential "
},
{
  "id": "fig-tp-linear-approx-1d",
  "level": "2",
  "url": "sec-tp-change.html#fig-tp-linear-approx-1d",
  "type": "Figure",
  "number": "4.6.12",
  "title": "",
  "body": " The tangent line at approximates near . The differential , found by walking along the tangent line, closely approximates the actual change , found by walking along the curve.   The graph of y equals f of x with its tangent line at x, comparing the differential d f with the actual change delta f over a step d x.   The graph of a curve y equals f of x. At a point x on the curve, a right triangle formed by the tangent line has horizontal leg d x and vertical leg d f, equal to f prime of x times d x. A vertical bracket to the left, labeled delta f, marks the actual rise of the curve, f of x plus d x minus f of x, and brackets to the right show the differential d f equals f prime of x times d x above the baseline height f of x. The curve ends slightly above the tangent line at x plus d x.     "
},
{
  "id": "fig-tp-change-schematic",
  "level": "2",
  "url": "sec-tp-change.html#fig-tp-change-schematic",
  "type": "Figure",
  "number": "4.6.13",
  "title": "",
  "body": " Moving away from by the distance in the direction is the displacement in the -plane. It takes us to the point and causes the change in the value of the function, the difference between the heights of the surface above and above .   A surface above the x y plane, with the displacement from P 0 to P in the plane and the change delta f in the height of the surface.   In the x y plane, a black arrow u d s leaves the blue point P 0 with coordinates x 0, y 0 and ends at the red point P with coordinates x 0 plus u 1 d s, y 0 plus u 2 d s. Its component u 1 d s i along the x axis is drawn in orange and its component u 2 d s j along the y axis in green. Above the plane is a grey surface, the graph of z equals f of x y. Dashed vertical segments rise from P 0 and from P to the surface, where a blue point marks the height f of x 0, y 0 and a red point marks the height of f at P; a black curve on the surface joins them. A dashed horizontal segment carries the first height across to the second vertical segment, and a red double arrow between the two heights is labeled delta f.     "
},
{
  "id": "sec-tp-change-8",
  "level": "2",
  "url": "sec-tp-change.html#sec-tp-change-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differential "
},
{
  "id": "example-tp-change",
  "level": "2",
  "url": "sec-tp-change.html#example-tp-change",
  "type": "Example",
  "number": "4.6.14",
  "title": "Estimating the Change in a Given Direction.",
  "body": " Estimating the Change in a Given Direction   Consider the function , the point , and the unit vector . Estimate the change in the value of as a result of moving away from in the direction of by units.    Note that from the question we know units. Our goal is to estimate the change in . We compute the gradient of and evaluate it at : By , This means the change in is approximately units. See .  For comparison, the exact change is so the estimate is off by only units. zooms in on the stretch just past and shows this gap between the tangent line and the surface.   "
},
{
  "id": "fig-tp-example-change",
  "level": "2",
  "url": "sec-tp-change.html#fig-tp-example-change",
  "type": "Figure",
  "number": "4.6.15",
  "title": "",
  "body": " The graph of and the vertical plane that contains the direction . Moving from by along moves the input point (light blue), and the value of climbs along the black intersection curve from (green) to the orange point. The blue line is the tangent line to that curve at the green point; its slope is the directional derivative .   The paraboloid z equals 1 plus x squared plus y squared cut by the vertical plane y equals x, with the points of the example and the tangent line.   An upward-opening gray paraboloid, the graph of z equals 1 plus x squared plus y squared, cut by a green vertical plane through the line y equals x. The plane meets the surface along a black parabola. On the base plane, a black arrow shows the unit vector u leaving the point 1, 1, 0. Four points are marked and labeled: the input point P 0 at 1, 1, 0 in dark red, the moved input point P in light blue just beyond it, the output point at height f of P 0 equals 3 in green on the curve, and the moved output point at height about 3.29 in orange on the curve; a dashed gray segment joins each input point to its output point. A blue line through the green point is the tangent line to the parabola there.     "
},
{
  "id": "fig-tp-example-change-zoom",
  "level": "2",
  "url": "sec-tp-change.html#fig-tp-example-change-zoom",
  "type": "Figure",
  "number": "4.6.16",
  "title": "",
  "body": " The curve of plotted against the distance travelled along , together with its tangent line at . The window starts at , past the stretch where the two are indistinguishable, so that the gap between them can be seen: at the tangent line has risen by to , while the curve itself has risen by to .   The value of f along u and its tangent line at P 0, zoomed in around s equals 0.1, where they differ by 0.01.   A two dimensional graph zoomed into the neighborhood of the moved point. The horizontal axis is the distance s travelled from P 0 in the direction of u, running from 0.05 to 0.15 rather than from 0, so that the two graphs are far enough apart to be told apart; the vertical axis is z, running from about 3.13 to about 3.46. A black curve is the value of f along u, and a blue dashed line is its tangent line at P 0. The line stays just below the curve and the gap between them widens to the right. At s equals d s equals 0.1, dashed guide lines pick out the two heights: the tangent line reaches the blue point at 3.283, the estimate 3 plus d f, and the curve reaches the orange point at 3.293, the exact value of f at the moved point. A bracket labels the gap between the two points as delta f minus d f equals 0.01.     "
},
{
  "id": "fig-tp-change-interactive",
  "level": "2",
  "url": "sec-tp-change.html#fig-tp-change-interactive",
  "type": "Figure",
  "number": "4.6.17",
  "title": "",
  "body": " The differential against the actual change for at . The vertical plane through along cuts the surface in the white curve. Over the distance , the tangent line to that curve (blue) changes its height by , while the surface itself changes its height by (orange); the pink segment between the two is the error .    "
},
{
  "id": "sec-tp-linearization",
  "level": "1",
  "url": "sec-tp-linearization.html",
  "type": "Subsection",
  "number": "4.6.4",
  "title": "Linearizing <span class=\"process-math\">\\(z = f(x,y)\\)<\/span>",
  "body": " Linearizing  Before generalizing to two variables, recall how a differentiable function is approximated near a point by its tangent line. This line passes through with slope , so it is the graph of the linear function As shows, matches both the value and the slope of at , so its graph hugs the curve nearby.   The tangent line approximates near .    The graph of a curve y equals f of x and its tangent line at the point x0. The tangent line passes through the point P0 with coordinates x0, f of x0, matching both the height and the slope of the curve there.     x0 = 2.5  fx(x) = exp(0.35*x)          x  y   y=f(x)     L(x)   x_0  f(x_0)  P_0              The same idea extends to a function of two variables . Near a point on the surface, the tangent plane plays the role that the tangent line played above, and the single slope is replaced by the two partial derivatives and — one for the rate of change in each coordinate direction. The resulting linear approximation is called the linearization of , defined as follows.    The linearization of a differentiable function at a point is the function The linearized function can be used as an approximation for near .    Note that solving for gives exactly : the graph of the linearization is the tangent plane to the surface at .   Linear Approximation of a Function   Consider the function . Approximate near the point with a linear function .    We use the equation of the tangent plane at as a linear approximation for the surface, as follows. First we evaluate and its partial derivatives at the point: Then, by ,  shows the graph of together with the graph of , which is the tangent plane patch at .     The graph of and the tangent plane at , whose equation is . The view is close in on , where the plane hugs the surface, so that approximates ; farther out the surface curves away from the plane. The arrow at is the normal direction to the surface.    A blue mesh surface, the graph of z equals negative 2 x squared minus 2 x y cubed minus 2 x, seen close up around the point P 0. A flat dark red patch of the tangent plane z equals L of x y cuts through the mesh, touching it at the green point P 0 with coordinates negative one half, negative one half, three eighths: near P 0 the patch and the surface are indistinguishable, while away from P 0 the surface curves down and away from the flat patch. A long black arrow leaves P 0 at right angles to the patch, showing the normal direction to the surface there. A legend below the picture names the surface, the tangent plane, the point P 0, and the normal direction.      Measurements are never exact, and the linearization tells us how much their errors matter. The next example shows how.   How Tall Is the Tree?   To find the height of a tree, you stand meters from it and a phone app measures the angle of elevation of the treetop, . The top of the tree is then above your eye ( ). But the tape measure is only good to meters and the app to . Use the linearization of at to estimate how far off the computed height could be. Which of the two measurements matters more?   Measuring a tree: the distance to the tree and the angle of elevation of its top give the height of the top above eye level.   A right triangle formed by a horizontal line of length d from an observer to a tree, the height h of the treetop above that line, and the line of sight to the treetop at angle theta.   An observer stands on the left and a tall tree on the right. A dashed horizontal line at eye level runs from the observer to the tree and is labeled d. A line of sight rises from the observer's eye to the top of the tree, making the angle theta with the horizontal line. The height of the treetop above the horizontal line is labeled h.             \\theta       h  d                   The partial derivatives of are and , so at  By , with and in the roles of and , So if the distance is off by and the angle by , the computed height is off by about   The angle has to be in radians here, because the derivative of is only then: . In the worst case the two errors push the same way, and The tree is meters tall, give or take about meters.  The angle matters more: it accounts for of the meters. In a error in the angle costs as much as a whole meter of error in the distance, so a better tape measure would hardly help. The estimate itself is good: the exact worst case, meters, is within centimeters of it.    "
},
{
  "id": "fig-tp-linearization-1d",
  "level": "2",
  "url": "sec-tp-linearization.html#fig-tp-linearization-1d",
  "type": "Figure",
  "number": "4.6.18",
  "title": "",
  "body": " The tangent line approximates near .    The graph of a curve y equals f of x and its tangent line at the point x0. The tangent line passes through the point P0 with coordinates x0, f of x0, matching both the height and the slope of the curve there.     x0 = 2.5  fx(x) = exp(0.35*x)          x  y   y=f(x)     L(x)   x_0  f(x_0)  P_0             "
},
{
  "id": "sec-tp-linearization-4",
  "level": "2",
  "url": "sec-tp-linearization.html#sec-tp-linearization-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangent plane linearization "
},
{
  "id": "def-tp-linearization",
  "level": "2",
  "url": "sec-tp-linearization.html#def-tp-linearization",
  "type": "Definition",
  "number": "4.6.19",
  "title": "",
  "body": "  The linearization of a differentiable function at a point is the function The linearized function can be used as an approximation for near .   "
},
{
  "id": "example-tp-linearization",
  "level": "2",
  "url": "sec-tp-linearization.html#example-tp-linearization",
  "type": "Example",
  "number": "4.6.20",
  "title": "Linear Approximation of a Function.",
  "body": " Linear Approximation of a Function   Consider the function . Approximate near the point with a linear function .    We use the equation of the tangent plane at as a linear approximation for the surface, as follows. First we evaluate and its partial derivatives at the point: Then, by ,  shows the graph of together with the graph of , which is the tangent plane patch at .   "
},
{
  "id": "fig-tp-example-linearization",
  "level": "2",
  "url": "sec-tp-linearization.html#fig-tp-example-linearization",
  "type": "Figure",
  "number": "4.6.21",
  "title": "",
  "body": " The graph of and the tangent plane at , whose equation is . The view is close in on , where the plane hugs the surface, so that approximates ; farther out the surface curves away from the plane. The arrow at is the normal direction to the surface.    A blue mesh surface, the graph of z equals negative 2 x squared minus 2 x y cubed minus 2 x, seen close up around the point P 0. A flat dark red patch of the tangent plane z equals L of x y cuts through the mesh, touching it at the green point P 0 with coordinates negative one half, negative one half, three eighths: near P 0 the patch and the surface are indistinguishable, while away from P 0 the surface curves down and away from the flat patch. A long black arrow leaves P 0 at right angles to the patch, showing the normal direction to the surface there. A legend below the picture names the surface, the tangent plane, the point P 0, and the normal direction.     "
},
{
  "id": "example-tp-tree-height",
  "level": "2",
  "url": "sec-tp-linearization.html#example-tp-tree-height",
  "type": "Example",
  "number": "4.6.22",
  "title": "How Tall Is the Tree?",
  "body": " How Tall Is the Tree?   To find the height of a tree, you stand meters from it and a phone app measures the angle of elevation of the treetop, . The top of the tree is then above your eye ( ). But the tape measure is only good to meters and the app to . Use the linearization of at to estimate how far off the computed height could be. Which of the two measurements matters more?   Measuring a tree: the distance to the tree and the angle of elevation of its top give the height of the top above eye level.   A right triangle formed by a horizontal line of length d from an observer to a tree, the height h of the treetop above that line, and the line of sight to the treetop at angle theta.   An observer stands on the left and a tall tree on the right. A dashed horizontal line at eye level runs from the observer to the tree and is labeled d. A line of sight rises from the observer's eye to the top of the tree, making the angle theta with the horizontal line. The height of the treetop above the horizontal line is labeled h.             \\theta       h  d                   The partial derivatives of are and , so at  By , with and in the roles of and , So if the distance is off by and the angle by , the computed height is off by about   The angle has to be in radians here, because the derivative of is only then: . In the worst case the two errors push the same way, and The tree is meters tall, give or take about meters.  The angle matters more: it accounts for of the meters. In a error in the angle costs as much as a whole meter of error in the distance, so a better tape measure would hardly help. The estimate itself is good: the exact worst case, meters, is within centimeters of it.   "
},
{
  "id": "sec-tp-video-summary",
  "level": "1",
  "url": "sec-tp-video-summary.html",
  "type": "Subsection",
  "number": "4.6.5",
  "title": "Video Summary",
  "body": " Video Summary  The two videos below recap this section: the first builds the equation of the tangent plane from two tangent lines and a cross product, and the second uses the tangent plane to approximate the function, first in one direction and then with the linearization.   The tangent plane to at : the direction vectors and of two tangent lines, their cross product, the equation of the plane, the normal vector and the normal line.    What the first video explains:    Two tangent lines. The plane cuts the surface in a curve whose tangent line at has slope : a run of in comes with a rise of , so is a direction vector of that line. In the same way, the plane gives .     The cross product. The tangent plane contains both tangent lines, so and are parallel to it, and their cross product is normal to it:      The equation of the plane. The plane through with normal vector is Taking and multiplying by gives the tangent plane of .     The normal vector and the normal line. The coefficients of that equation are the components of which is the gradient of at . It is also the direction vector of the normal line of .      Approximating with the tangent plane: the differential against the actual change , in one variable and then in a direction , and the linearization .    What the second video explains:    One variable. Moving a small distance away from changes the function by along the curve; along the tangent line the change is the differential , which closely approximates when is small.     A distance and a direction. With two variables, moving away from takes a distance and a direction . It takes us to , and the actual change (orange) is the of .     The estimate. The rate of change in the direction is , the slope of the tangent line (blue) to the curve that the vertical plane through along cuts from the surface. Walking along that line gives the estimate of , As shrinks, the error (pink) shrinks much faster than itself.     Every direction. As turns, the tangent line sweeps out the tangent plane at . At the point we have and , so      The linearization. Then the linearization of , whose graph is the tangent plane. Above each point the blue point is on the tangent plane, at height , and the orange point is on the surface, at height ; the pink segment between them is the error. Near the plane hugs the surface; farther out, the surface curves away from the plane.     "
},
{
  "id": "fig-tp-video-tangent-plane",
  "level": "2",
  "url": "sec-tp-video-summary.html#fig-tp-video-tangent-plane",
  "type": "Figure",
  "number": "4.6.24",
  "title": "",
  "body": " The tangent plane to at : the direction vectors and of two tangent lines, their cross product, the equation of the plane, the normal vector and the normal line.   "
},
{
  "id": "fig-tp-video-approximation",
  "level": "2",
  "url": "sec-tp-video-summary.html#fig-tp-video-approximation",
  "type": "Figure",
  "number": "4.6.25",
  "title": "",
  "body": " Approximating with the tangent plane: the differential against the actual change , in one variable and then in a direction , and the linearization .   "
},
{
  "id": "sec-local-extrema",
  "level": "1",
  "url": "sec-local-extrema.html",
  "type": "Subsection",
  "number": "4.7.1",
  "title": "Local Maximum and Local Minimum",
  "body": " Local Maximum and Local Minimum   Local Maximum and Local Minimum   Let the domain of the function contain the point . Then      is a local minimum if for all the points in an open disk centered at .     is a local maximum if for all the points in an open disk centered at .       As the first example, consider the function . We have already studied this function and we know that it represents a paraboloid. Note that we can find a disk centered at the point such that for all the points inside the disk, as shown in , and hence by definition is a local minimum of , as shown in .   The paraboloid . Over an open disk centered at , the value is smaller than every other value of the function, so is a local minimum.     An open disk in the domain of centered at . For every point inside the disk we have , so is a local minimum.   An open disk centred at the origin, where the function has a local minimum.   An open disk in the x y plane, centered at the origin, drawn with a dashed red boundary and shaded gray. The center point 0, 0 is marked in green. Inside the disk, a label reads f of 0, 0 is less than or equal to f of x, y.      The next example is the function . Note that we can find a disk centered at the point such that for all the points inside the disk and hence by definition is a local maximum of , as shown in and .   The paraboloid opens downward. Over an open disk centered at , the value is larger than every other value of the function, so is a local maximum.     The trace of the surface in the plane is the parabola , which has a maximum at the origin. By symmetry, every vertical cross-section through the origin has the same shape.   A parabola opening downward with its highest point at the origin.   The parabola z equals negative x squared, opening downward, which is the trace of the surface z equals negative x squared minus y squared in the plane y equals 0. The highest point of the parabola is at the origin, marked in green as the local maximum.       Theorem I   If has a local maximum or minimum at an interior point of its domain and if the first partial derivatives exist there, then     As an example, consider the function , which has a local minimum at . You can easily check that .   Critical Point   An interior point of the domain of a function where both and are zero or where one or both of and do not exist is a critical point of . Note that not every critical point is a local extremum.     A Critical Point Where Both Partial Derivatives Are Zero   Find the critical points of the function .     Solution  The partial derivatives and exist everywhere, so the critical points are the points where both of them are zero. From and we get and , so the only critical point is , where .  The graph of is the paraboloid in . Completing the squares gives , so is a local minimum: the critical point sits under the lowest point of the surface, where the tangent plane is horizontal.    The graph of . At the critical point both partial derivatives are zero, so the tangent plane to the surface at is the horizontal plane .   A bowl-shaped surface resting on a horizontal plane that touches it at its lowest point.   A gray paraboloid opening upward, the graph of f. Its lowest point, at 1, 1, 1, is marked in magenta, directly above the point 1, 1 of the x y plane, which is marked in dark red and joined to it by a dashed vertical line. A pink horizontal plane, labelled tangent plane z equals 1, touches the surface at the lowest point.       A Critical Point Where the Partial Derivatives Do Not Exist   Find the critical points of the function .     Solution  Away from the origin the partial derivatives are They are both zero only if and , which is the one point where these formulas do not apply. So there is no critical point of the first kind.  At the origin we go back to the definition of the partial derivative. Since , which is for and for . The limit as does not exist, so does not exist, and in the same way neither does . Hence is a critical point of , and it is the only one.  The graph of is the cone in , and the critical point is its sharp tip. Since for every , this critical point is also a local minimum.    The graph of is a cone. Its trace in the plane is (green), which has a corner at the origin: the partial derivatives do not exist there, so is a critical point.   A cone standing on its tip at the origin, with a V-shaped curve drawn on it.   A gray cone opening upward with its tip at the origin, marked in magenta. A green V-shaped curve, labelled z equals the absolute value of x, runs down one side of the cone to the tip and up the opposite side: the trace of the cone in the plane y equals 0, with a corner at the origin.      In both examples the critical point turned out to be a local minimum. The next subsection shows a critical point that is neither a local maximum nor a local minimum.  The critical points of this subsection all have counterparts for a function of one variable: the bottom of , the top of , and the corner of , where the derivative does not exist. sets the curves and the surfaces side by side, and ends with a look ahead at the saddle point of the next subsection, which has no counterpart in one variable.   Critical points of a curve beside those of a surface , for the examples of this section: the minimum of and of , the maximum of and of , and the corner of and the tip of the cone ; in each pair the curve is the slice of the surface. The saddle bends down along the -axis and up along the -axis. A curve has only one direction through the point, so it bends one way only, and the saddle has no one-variable counterpart; , which is neither a maximum nor a minimum at , does not bend there at all.    "
},
{
  "id": "def-local-extrema",
  "level": "2",
  "url": "sec-local-extrema.html#def-local-extrema",
  "type": "Definition",
  "number": "4.7.1",
  "title": "Local Maximum and Local Minimum.",
  "body": " Local Maximum and Local Minimum   Let the domain of the function contain the point . Then      is a local minimum if for all the points in an open disk centered at .     is a local maximum if for all the points in an open disk centered at .      "
},
{
  "id": "fig-local-min-video",
  "level": "2",
  "url": "sec-local-extrema.html#fig-local-min-video",
  "type": "Figure",
  "number": "4.7.2",
  "title": "",
  "body": " The paraboloid . Over an open disk centered at , the value is smaller than every other value of the function, so is a local minimum.   "
},
{
  "id": "fig-local-min-disk",
  "level": "2",
  "url": "sec-local-extrema.html#fig-local-min-disk",
  "type": "Figure",
  "number": "4.7.3",
  "title": "",
  "body": " An open disk in the domain of centered at . For every point inside the disk we have , so is a local minimum.   An open disk centred at the origin, where the function has a local minimum.   An open disk in the x y plane, centered at the origin, drawn with a dashed red boundary and shaded gray. The center point 0, 0 is marked in green. Inside the disk, a label reads f of 0, 0 is less than or equal to f of x, y.     "
},
{
  "id": "fig-local-max-video",
  "level": "2",
  "url": "sec-local-extrema.html#fig-local-max-video",
  "type": "Figure",
  "number": "4.7.4",
  "title": "",
  "body": " The paraboloid opens downward. Over an open disk centered at , the value is larger than every other value of the function, so is a local maximum.   "
},
{
  "id": "fig-local-max-trace",
  "level": "2",
  "url": "sec-local-extrema.html#fig-local-max-trace",
  "type": "Figure",
  "number": "4.7.5",
  "title": "",
  "body": " The trace of the surface in the plane is the parabola , which has a maximum at the origin. By symmetry, every vertical cross-section through the origin has the same shape.   A parabola opening downward with its highest point at the origin.   The parabola z equals negative x squared, opening downward, which is the trace of the surface z equals negative x squared minus y squared in the plane y equals 0. The highest point of the parabola is at the origin, marked in green as the local maximum.     "
},
{
  "id": "thm-first-derivative-test",
  "level": "2",
  "url": "sec-local-extrema.html#thm-first-derivative-test",
  "type": "Theorem",
  "number": "4.7.6",
  "title": "Theorem I.",
  "body": " Theorem I   If has a local maximum or minimum at an interior point of its domain and if the first partial derivatives exist there, then    "
},
{
  "id": "def-critical-point",
  "level": "2",
  "url": "sec-local-extrema.html#def-critical-point",
  "type": "Definition",
  "number": "4.7.7",
  "title": "Critical Point.",
  "body": " Critical Point   An interior point of the domain of a function where both and are zero or where one or both of and do not exist is a critical point of . Note that not every critical point is a local extremum.   "
},
{
  "id": "example-critical-point-zero-partials",
  "level": "2",
  "url": "sec-local-extrema.html#example-critical-point-zero-partials",
  "type": "Example",
  "number": "4.7.8",
  "title": "A Critical Point Where Both Partial Derivatives Are Zero.",
  "body": " A Critical Point Where Both Partial Derivatives Are Zero   Find the critical points of the function .   "
},
{
  "id": "fig-critical-point-zero-partials",
  "level": "2",
  "url": "sec-local-extrema.html#fig-critical-point-zero-partials",
  "type": "Figure",
  "number": "4.7.9",
  "title": "",
  "body": " The graph of . At the critical point both partial derivatives are zero, so the tangent plane to the surface at is the horizontal plane .   A bowl-shaped surface resting on a horizontal plane that touches it at its lowest point.   A gray paraboloid opening upward, the graph of f. Its lowest point, at 1, 1, 1, is marked in magenta, directly above the point 1, 1 of the x y plane, which is marked in dark red and joined to it by a dashed vertical line. A pink horizontal plane, labelled tangent plane z equals 1, touches the surface at the lowest point.     "
},
{
  "id": "example-critical-point-cone",
  "level": "2",
  "url": "sec-local-extrema.html#example-critical-point-cone",
  "type": "Example",
  "number": "4.7.10",
  "title": "A Critical Point Where the Partial Derivatives Do Not Exist.",
  "body": " A Critical Point Where the Partial Derivatives Do Not Exist   Find the critical points of the function .   "
},
{
  "id": "fig-critical-point-cone",
  "level": "2",
  "url": "sec-local-extrema.html#fig-critical-point-cone",
  "type": "Figure",
  "number": "4.7.11",
  "title": "",
  "body": " The graph of is a cone. Its trace in the plane is (green), which has a corner at the origin: the partial derivatives do not exist there, so is a critical point.   A cone standing on its tip at the origin, with a V-shaped curve drawn on it.   A gray cone opening upward with its tip at the origin, marked in magenta. A green V-shaped curve, labelled z equals the absolute value of x, runs down one side of the cone to the tip and up the opposite side: the trace of the cone in the plane y equals 0, with a corner at the origin.     "
},
{
  "id": "fig-critical-1d-2d-video",
  "level": "2",
  "url": "sec-local-extrema.html#fig-critical-1d-2d-video",
  "type": "Figure",
  "number": "4.7.12",
  "title": "",
  "body": " Critical points of a curve beside those of a surface , for the examples of this section: the minimum of and of , the maximum of and of , and the corner of and the tip of the cone ; in each pair the curve is the slice of the surface. The saddle bends down along the -axis and up along the -axis. A curve has only one direction through the point, so it bends one way only, and the saddle has no one-variable counterpart; , which is neither a maximum nor a minimum at , does not bend there at all.   "
},
{
  "id": "sec-saddle-example",
  "level": "1",
  "url": "sec-saddle-example.html",
  "type": "Subsection",
  "number": "4.7.2",
  "title": "Saddle Point",
  "body": " Saddle Point   Saddle Point   A differentiable function has a saddle point at a critical point if in every open disk centered at there are domain points where and domain points where . The corresponding point on the surface is called a saddle point of the surface.     Saddle Point   Consider the function   Show that has a saddle point at .     Solution  As we previously studied, this function represents a hyperbolic paraboloid, which is shown in . Note that the first partial derivatives are   The partial derivatives exist everywhere, so the only point at which a local extremum can occur is the point . Note that along the -axis the function takes negative values, , whereas along the -axis the function takes positive values, , as shown in . Hence inside every open disk around , there are points such that and also there are points such that , which means is a saddle point. Note that in this example the two partial derivatives are zero at ; however, the function does not have a local extremum at this point.    The hyperbolic paraboloid . Along the -axis the surface falls below the origin, and along the -axis it rises above the origin, so is a saddle point.     The traces of along the two coordinate planes. In the plane the trace opens downward, while in the plane the trace opens upward, so is a saddle point.   Two parabolas through the origin, one opening upward and one opening downward.   Two parabolas through the origin showing the traces of the hyperbolic paraboloid z equals y squared over 3 minus x squared over 3, drawn on one pair of axes: the horizontal axis stands for x or y and the vertical axis is z. The blue parabola opens upward and is the trace along the y axis. The red parabola opens downward and is the trace along the x axis. The origin, where they meet, is the saddle point.      "
},
{
  "id": "def-saddle-point",
  "level": "2",
  "url": "sec-saddle-example.html#def-saddle-point",
  "type": "Definition",
  "number": "4.7.13",
  "title": "Saddle Point.",
  "body": " Saddle Point   A differentiable function has a saddle point at a critical point if in every open disk centered at there are domain points where and domain points where . The corresponding point on the surface is called a saddle point of the surface.   "
},
{
  "id": "example-saddle-point",
  "level": "2",
  "url": "sec-saddle-example.html#example-saddle-point",
  "type": "Example",
  "number": "4.7.14",
  "title": "Saddle Point.",
  "body": " Saddle Point   Consider the function   Show that has a saddle point at .   "
},
{
  "id": "fig-saddle-video",
  "level": "2",
  "url": "sec-saddle-example.html#fig-saddle-video",
  "type": "Figure",
  "number": "4.7.15",
  "title": "",
  "body": " The hyperbolic paraboloid . Along the -axis the surface falls below the origin, and along the -axis it rises above the origin, so is a saddle point.   "
},
{
  "id": "fig-saddle-traces",
  "level": "2",
  "url": "sec-saddle-example.html#fig-saddle-traces",
  "type": "Figure",
  "number": "4.7.16",
  "title": "",
  "body": " The traces of along the two coordinate planes. In the plane the trace opens downward, while in the plane the trace opens upward, so is a saddle point.   Two parabolas through the origin, one opening upward and one opening downward.   Two parabolas through the origin showing the traces of the hyperbolic paraboloid z equals y squared over 3 minus x squared over 3, drawn on one pair of axes: the horizontal axis stands for x or y and the vertical axis is z. The blue parabola opens upward and is the trace along the y axis. The red parabola opens downward and is the trace along the x axis. The origin, where they meet, is the saddle point.     "
},
{
  "id": "sec-second-derivative-test",
  "level": "1",
  "url": "sec-second-derivative-test.html",
  "type": "Subsection",
  "number": "4.7.3",
  "title": "The Second Derivative Test",
  "body": " The Second Derivative Test   Theorem II (The Second Derivative Test)   Suppose that and its first and second partial derivatives are continuous throughout a disk centered at and that . Then      has a local maximum at if and at .     has a local minimum at if and at .     has a saddle point at if at .     The test is inconclusive at if at . In this case, we must find some other way to determine the behavior of at .       Why the test works is explained at the end of this section, in .  Note that the expression is called the discriminant or the Hessian of the function and can be easily remembered when written in the following form:    Finding Local Extrema and Saddle Points   Find the local maximum and minimum values and saddle points of the function      Solution  We begin by computing the partial derivatives:   We set both partials equal to zero, which gives us:   To solve these equations, we substitute the second equation into the first one:   Therefore, the two partials are zero at the points , , and , as shown in . Next we compute the Hessian and apply the second derivative test. We have , , and , so that   We now evaluate the Hessian at each critical point:      the origin is a saddle point.     and is a local minimum.     and is a local minimum.     Check out the surface in .    The surface has a saddle point at and two local minima, at and .     The critical points of are the intersections of the curves and : a saddle point at and local minima at and .   Two cubic curves on a grid crossing at three points.   A coordinate grid showing the two curves y equals x cubed, in blue, and x equals y cubed, in red. The curves intersect at three points: the origin, which is a saddle point, and the points 1, 1 and negative 1, negative 1, which are local minima.       Shortest Distance to a Plane   Find the shortest distance from the point to the plane .     Solution  We begin by writing the distance between the point and points on the plane:   Then we use the fact that the points are on the plane, , to express the distance as a function of and only:   We make the observation that to find the shortest distance we can minimize rather than :   We calculate the partials and set them equal to zero:   We subtract the first equation from the second one:   We compute the Hessian :   Since and , the point is a local minimum. However, we know that there is a point on the plane that has the shortest distance to , which means is in fact where the absolute minimum of the distance occurs. To find the shortest distance we plug the point into the distance formula, which gives   We have already seen another way to find this distance: gives the distance from a point to a plane directly, by projecting onto the normal vector of the plane, in the formula , and solves this same problem that way.   "
},
{
  "id": "thm-second-derivative-test",
  "level": "2",
  "url": "sec-second-derivative-test.html#thm-second-derivative-test",
  "type": "Theorem",
  "number": "4.7.17",
  "title": "Theorem II (The Second Derivative Test).",
  "body": " Theorem II (The Second Derivative Test)   Suppose that and its first and second partial derivatives are continuous throughout a disk centered at and that . Then      has a local maximum at if and at .     has a local minimum at if and at .     has a saddle point at if at .     The test is inconclusive at if at . In this case, we must find some other way to determine the behavior of at .      "
},
{
  "id": "sec-second-derivative-test-4",
  "level": "2",
  "url": "sec-second-derivative-test.html#sec-second-derivative-test-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "discriminant Hessian "
},
{
  "id": "example-quartic-extrema",
  "level": "2",
  "url": "sec-second-derivative-test.html#example-quartic-extrema",
  "type": "Example",
  "number": "4.7.18",
  "title": "Finding Local Extrema and Saddle Points.",
  "body": " Finding Local Extrema and Saddle Points   Find the local maximum and minimum values and saddle points of the function    "
},
{
  "id": "fig-quartic-video",
  "level": "2",
  "url": "sec-second-derivative-test.html#fig-quartic-video",
  "type": "Figure",
  "number": "4.7.19",
  "title": "",
  "body": " The surface has a saddle point at and two local minima, at and .   "
},
{
  "id": "fig-quartic-critical-points",
  "level": "2",
  "url": "sec-second-derivative-test.html#fig-quartic-critical-points",
  "type": "Figure",
  "number": "4.7.20",
  "title": "",
  "body": " The critical points of are the intersections of the curves and : a saddle point at and local minima at and .   Two cubic curves on a grid crossing at three points.   A coordinate grid showing the two curves y equals x cubed, in blue, and x equals y cubed, in red. The curves intersect at three points: the origin, which is a saddle point, and the points 1, 1 and negative 1, negative 1, which are local minima.     "
},
{
  "id": "example-shortest-distance",
  "level": "2",
  "url": "sec-second-derivative-test.html#example-shortest-distance",
  "type": "Example",
  "number": "4.7.21",
  "title": "Shortest Distance to a Plane.",
  "body": " Shortest Distance to a Plane   Find the shortest distance from the point to the plane .   "
},
{
  "id": "sec-absolute-extrema",
  "level": "1",
  "url": "sec-absolute-extrema.html",
  "type": "Subsection",
  "number": "4.7.4",
  "title": "Absolute Maximum and Absolute Minimum",
  "body": " Absolute Maximum and Absolute Minimum  In the next example, we will see how to find absolute extrema of a function over a closed bounded region .   Absolute Extrema over a Rectangle   Find the absolute maximum and minimum values of the function on the rectangle      Solution   Step (I): We begin by finding the critical points of that are also in the set :   Therefore, the only critical point is , with .   Step (II): We find the extreme values of on the boundary of , i.e. along the four edges of the rectangle denoted by , , , and , shown in .     Along the first edge , we have and since , the minimum value is and the maximum value is .    Along the second edge , we have and since , the minimum value is and the maximum value is .    Along the third edge , we have and since , the minimum value is and the maximum value is .    Along the fourth edge , we have and since , the minimum value is and the maximum value is .      Step (III): We compare the values obtained in the previous steps. The absolute maximum value of on the rectangle is and its absolute minimum is . The candidate points and the surface are shown in and .    The closed bounded rectangle with its four edges , , , and , and the critical point in its interior.     The rectangle and its four edges. To find the absolute extrema, we evaluate at the critical points inside and compare with the extreme values of along each edge.   A rectangle with its four edges labelled and one point marked inside it.   The rectangle R in the x y plane, with corners at the origin, 3, 0, 3, 2, and 0, 2, shaded gray. Its four edges are labeled L 1 along the bottom, L 2 along the right, L 3 along the top, and L 4 along the left. The critical point 1, 1 is marked inside the rectangle.       The surface over the rectangle . The absolute maximum and the absolute minimum occur on the boundary of .     The candidate points for the absolute extrema of on : the interior critical point and the extreme points found along the four edges. Comparing the values of , the absolute maximum is and the absolute minimum is .   A rectangle with six marked points, each labelled with a value of f.   The rectangle R with the candidate points for the absolute extrema of f marked and labeled with their function values. The absolute maximum, 9, occurs at 3, 0 and is marked in red. The absolute minimum, 0, occurs at the origin and at 2, 2, both marked in green.      "
},
{
  "id": "example-absolute-extrema",
  "level": "2",
  "url": "sec-absolute-extrema.html#example-absolute-extrema",
  "type": "Example",
  "number": "4.7.22",
  "title": "Absolute Extrema over a Rectangle.",
  "body": " Absolute Extrema over a Rectangle   Find the absolute maximum and minimum values of the function on the rectangle    "
},
{
  "id": "fig-rectangle-region-video",
  "level": "2",
  "url": "sec-absolute-extrema.html#fig-rectangle-region-video",
  "type": "Figure",
  "number": "4.7.23",
  "title": "",
  "body": " The closed bounded rectangle with its four edges , , , and , and the critical point in its interior.   "
},
{
  "id": "fig-rectangle-region",
  "level": "2",
  "url": "sec-absolute-extrema.html#fig-rectangle-region",
  "type": "Figure",
  "number": "4.7.24",
  "title": "",
  "body": " The rectangle and its four edges. To find the absolute extrema, we evaluate at the critical points inside and compare with the extreme values of along each edge.   A rectangle with its four edges labelled and one point marked inside it.   The rectangle R in the x y plane, with corners at the origin, 3, 0, 3, 2, and 0, 2, shaded gray. Its four edges are labeled L 1 along the bottom, L 2 along the right, L 3 along the top, and L 4 along the left. The critical point 1, 1 is marked inside the rectangle.     "
},
{
  "id": "fig-absolute-extrema-surface-video",
  "level": "2",
  "url": "sec-absolute-extrema.html#fig-absolute-extrema-surface-video",
  "type": "Figure",
  "number": "4.7.25",
  "title": "",
  "body": " The surface over the rectangle . The absolute maximum and the absolute minimum occur on the boundary of .   "
},
{
  "id": "fig-absolute-candidates",
  "level": "2",
  "url": "sec-absolute-extrema.html#fig-absolute-candidates",
  "type": "Figure",
  "number": "4.7.26",
  "title": "",
  "body": " The candidate points for the absolute extrema of on : the interior critical point and the extreme points found along the four edges. Comparing the values of , the absolute maximum is and the absolute minimum is .   A rectangle with six marked points, each labelled with a value of f.   The rectangle R with the candidate points for the absolute extrema of f marked and labeled with their function values. The absolute maximum, 9, occurs at 3, 0 and is marked in red. The absolute minimum, 0, occurs at the origin and at 2, 2, both marked in green.     "
},
{
  "id": "sec-equilibrium-stability",
  "level": "1",
  "url": "sec-equilibrium-stability.html",
  "type": "Subsection",
  "number": "4.7.5",
  "title": "*A Physical Application: Equilibrium and Stability",
  "body": " *A Physical Application: Equilibrium and Stability  Consider a marble that rolls on the surface under the influence of gravity. If we measure heights from the -plane, the potential energy of the marble at the point of the surface is where is the mass of the marble and is the acceleration due to gravity. The marble is in equilibrium at a point where the force along the surface vanishes, which happens exactly where both partial derivatives of the potential energy are zero:   In other words, the equilibrium points of the marble are precisely the critical points of . The second derivative test then tells us whether the equilibrium is stable (a displaced marble rolls back) or unstable (a displaced marble rolls away).   Equilibrium and Stability of a Marble   A marble rests at the origin on each of the following three surfaces:   Show that is an equilibrium point in each case, and determine whether the equilibrium is stable or unstable.     Solution  In each case the potential energy is , so by the equilibrium points are the critical points of . For all three surfaces we have , so the origin is an equilibrium point in each case. We classify each equilibrium with the second derivative test, as shown in .   Case (i): For we have and , so and , and the origin is a local minimum of the potential energy. A marble displaced slightly in any direction rolls back toward the bottom: the equilibrium is stable .   Case (ii): For we have and , so and , and the origin is a local maximum of the potential energy. A marble displaced slightly in any direction rolls away from the top: the equilibrium is unstable .   Case (iii): For we have , , and , so , and the origin is a saddle point. Along the -axis the potential energy rises, so a marble displaced in the -direction rolls back; but along the -axis the potential energy falls, so a marble displaced in the -direction rolls away. Since some displacements grow, the equilibrium is unstable .  The general principle illustrated by this example, shown in , is that an equilibrium is stable exactly when the potential energy has a local minimum there.    A marble at an equilibrium point on each of the three surfaces. On the bowl a displaced marble rolls back (stable); on the dome it rolls away (unstable); on the saddle it rolls back along the -direction but away along the -direction (unstable).     Cross-sections of the potential energy near an equilibrium point. Along a direction where has a minimum (blue), the force is restoring and pushes the marble back: stable. Along a direction where has a maximum (red), the force pushes the marble away: unstable. For the bowl, every cross-section is the blue type; for the dome, every cross-section is the red type; a saddle has one of each.   Two parabolas through the origin with force arrows: toward the origin on one, away from it on the other.   Two cross-sections of the potential energy through an equilibrium point at the origin, where a green marble sits. The blue curve opens upward: the force arrows point back toward the equilibrium, so this direction is stable. The red curve opens downward: the force arrows point away from the equilibrium, so this direction is unstable.      "
},
{
  "id": "sec-equilibrium-stability-2",
  "level": "2",
  "url": "sec-equilibrium-stability.html#sec-equilibrium-stability-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "equilibrium "
},
{
  "id": "sec-equilibrium-stability-3",
  "level": "2",
  "url": "sec-equilibrium-stability.html#sec-equilibrium-stability-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "stable unstable "
},
{
  "id": "example-marble-stability",
  "level": "2",
  "url": "sec-equilibrium-stability.html#example-marble-stability",
  "type": "Example",
  "number": "4.7.27",
  "title": "Equilibrium and Stability of a Marble.",
  "body": " Equilibrium and Stability of a Marble   A marble rests at the origin on each of the following three surfaces:   Show that is an equilibrium point in each case, and determine whether the equilibrium is stable or unstable.   "
},
{
  "id": "fig-stability-video",
  "level": "2",
  "url": "sec-equilibrium-stability.html#fig-stability-video",
  "type": "Figure",
  "number": "4.7.28",
  "title": "",
  "body": " A marble at an equilibrium point on each of the three surfaces. On the bowl a displaced marble rolls back (stable); on the dome it rolls away (unstable); on the saddle it rolls back along the -direction but away along the -direction (unstable).   "
},
{
  "id": "fig-stability-cross-sections",
  "level": "2",
  "url": "sec-equilibrium-stability.html#fig-stability-cross-sections",
  "type": "Figure",
  "number": "4.7.29",
  "title": "",
  "body": " Cross-sections of the potential energy near an equilibrium point. Along a direction where has a minimum (blue), the force is restoring and pushes the marble back: stable. Along a direction where has a maximum (red), the force pushes the marble away: unstable. For the bowl, every cross-section is the blue type; for the dome, every cross-section is the red type; a saddle has one of each.   Two parabolas through the origin with force arrows: toward the origin on one, away from it on the other.   Two cross-sections of the potential energy through an equilibrium point at the origin, where a green marble sits. The blue curve opens upward: the force arrows point back toward the equilibrium, so this direction is stable. The red curve opens downward: the force arrows point away from the equilibrium, so this direction is unstable.     "
},
{
  "id": "sec-why-second-derivative-test",
  "level": "1",
  "url": "sec-why-second-derivative-test.html",
  "type": "Subsection",
  "number": "4.7.6",
  "title": "Why the Second Derivative Test Works",
  "body": " Why the Second Derivative Test Works  Where do the conditions of come from? The key idea is to take the directional derivative twice . At a critical point every direction looks flat to the first derivative, so we ask the second derivative how the surface curves as we walk away from the point in each direction. The video in animates the argument; the equations that appear in it are derived in detail below.   Slicing a surface through a critical point in a rotating unit direction . The second directional derivative is the curvature of the slice curve: one sign for all directions gives a local extremum, both signs give a saddle point, and completing the square shows that the discriminant decides between the two.      Slicing the surface in a direction  Suppose has continuous first and second partial derivatives near a critical point , so that . Fix a unit vector and walk away from the critical point along the line through in the direction of . The height of the surface above this line is the single-variable function which is exactly the slice of the surface cut by the vertical plane through containing . In the video this slice is the highlighted curve, drawn green where it curves upward and red where it curves downward.     The first directional derivative  By the chain rule, with and (so that and ),   This is the ordinary directional derivative of in the direction . At the critical point, for every choice of : each slice has a horizontal tangent line at . This is why the first derivative alone cannot distinguish a minimum from a maximum from a saddle, and why we must differentiate once more.     The second directional derivative  Apply to the function . Differentiating with the chain rule again, and using the equality of the mixed partials ( , which holds because the second partials are continuous),   The number is the curvature of the slice at the critical point: if it is positive the slice is concave up in the direction , and if it is negative the slice is concave down. By the single-variable second derivative test applied to , the critical point is     a local minimum if for every direction ,    a local maximum if for every direction ,    a saddle point if is positive for some directions and negative for others, since the surface then rises along some lines through and falls along others.     Writing , equation becomes a function of the direction angle, which is the curve plotted against in the video. For it is the constant (always positive: a minimum); for it is the constant (always negative: a maximum); and for it equals , which changes sign four times as makes a full turn: a saddle point.     Completing the square: the discriminant appears  Checking the sign of one direction at a time is impossible; there are infinitely many directions. Instead, suppose , multiply by , and complete the square in :   (Expanding the square in reproduces the first line: the cross terms match, and the produced by the square is subtracted off again by the second term.) Every quantity on the right-hand side is now a perfect square except the coefficient the discriminant (the Hessian determinant of ). The sign of in every direction at once is therefore controlled by just the two numbers and , evaluated at the critical point.     Reading off the four cases      Case . The right-hand side of is a sum of two nonnegative terms, and it cannot vanish: if then and the first term is , while if the second term is positive. Hence for every direction, so has the same sign as  in every direction. (Note forces , since would give .) If , every slice is concave up and is a local minimum; if , every slice is concave down and is a local maximum.     Case . The two terms in now compete. If , taking gives , while choosing proportional to kills the perfect square and gives . So takes both signs and is a saddle point. (If and , run the same argument with the roles of and exchanged; if , then means , and visibly changes sign between the directions where and where .)     Case . Equation degenerates to a single perfect square, which vanishes along the direction proportional to . In that direction the second derivative gives no information, and the behavior of is decided by higher-order terms: the test is inconclusive .     These are precisely conditions (i) (iv) of . One technical remark: the argument above examines only straight-line slices through , which by itself is not quite enough (a function can increase along every line yet fail to have a local minimum). The full proof replaces near by its second-order Taylor expansion; continuity of the second partials guarantees that when the quadratic form keeps its sign uniformly on a small disk around , which upgrades the line-by-line conclusion to a genuine local one.   "
},
{
  "id": "fig-why-sdt-video",
  "level": "2",
  "url": "sec-why-second-derivative-test.html#fig-why-sdt-video",
  "type": "Figure",
  "number": "4.7.30",
  "title": "",
  "body": " Slicing a surface through a critical point in a rotating unit direction . The second directional derivative is the curvature of the slice curve: one sign for all directions gives a local extremum, both signs give a saddle point, and completing the square shows that the discriminant decides between the two.   "
},
{
  "id": "sec-why-second-derivative-test-4-2",
  "level": "2",
  "url": "sec-why-second-derivative-test.html#sec-why-second-derivative-test-4-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "slice "
},
{
  "id": "sec-why-second-derivative-test-6-3",
  "level": "2",
  "url": "sec-why-second-derivative-test.html#sec-why-second-derivative-test-6-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "curvature of the slice "
},
{
  "id": "sec-lagrange-method",
  "level": "1",
  "url": "sec-lagrange-method.html",
  "type": "Subsection",
  "number": "4.8.1",
  "title": "The Method of Lagrange Multipliers",
  "body": " The Method of Lagrange Multipliers   A First Example  Before developing the method, we look at one constrained problem that is simple enough to solve with single-variable calculus. The answer matters less than what the gradients and the level curves do at the extrema: the rest of this subsection explains those two observations and then turns them into a method.   Extrema of on a Hyperbola   Find the local maximum and minimum values of the function subject to the constraint     The graph of is the plane , and the constraint curve is the hyperbola , which has two branches: one in the first quadrant and one in the third. Restricting the inputs to the hyperbola traces a curve on the plane above each branch, and we are after the high and low points of these two curves.  No point of the hyperbola has , so the constraint can be solved for . Along the constraint curve, is then a function of alone: We find its critical points as in single-variable calculus: The second derivative, , classifies them: Therefore, subject to the constraint , the function has a local minimum at , where , and a local maximum at , where .  Neither is an absolute extremum. On the branch in the first quadrant, as and as ; on the branch in the third quadrant, as and as . That is also how the local maximum value can be smaller than the local minimum value : the two are attained on different branches. The hyperbola is not a bounded curve, so nothing guarantees absolute extrema, and here there are none.     shows the hyperbola, its two extrema, and the level curves of . Two features of this picture are the subject of the rest of this subsection.   The hyperbola and the level curves of , which are the parallel lines ; those with are drawn. The lines and are tangent to the hyperbola at the constrained minimum and at the constrained maximum , the lines cross a branch twice, and the three lines between miss the hyperbola. At both extrema the two gradients are collinear: at they are equal, and are drawn slightly apart so both are visible, and at they point in opposite directions.     hb(t) = (t, 1\/t)                    (1,1)    (-1,-1)    f=3    f=2    f=1    f=0    f=-1    f=-2    f=-3    xy=1    \\nabla f    \\nabla g    \\nabla f    \\nabla g                             , to explore: a point on the hyperbola carries , and the level line of through it.     The same picture in space: over the hyperbola the plane carries two curves, and a horizontal line on the plane touches each of them at its lowest or its highest point.    First, look at the gradients. Because is linear, its gradient is the same vector at every point, while the gradient of changes from point to point: At the two extrema, At the two gradients point in the same direction, and at they point in opposite directions. Either way, they lie along a single line: they are collinear . This happens nowhere else on the hyperbola. At , for instance, is not a multiple of .  Do not read more than that into the directions. Whether the gradients point the same way or opposite ways does not tell a minimum from a maximum. The same hyperbola is described by , and writing the constraint that way reverses at every point while changing nothing else, so the two cases trade places. What the two extrema have in common is that the gradients are collinear.  Second, look at the level curves of , the parallel lines . A line with crosses one branch of the hyperbola at two points, and a line with misses the hyperbola altogether. The two lines in between, and , touch the hyperbola at a single point each, and those two points are the extrema. The picture suggests that there the level curve of is tangent to the constraint curve. That is forced, in this example and in every other, and the question below asks why.   True or False   Suppose that has a local maximum or a local minimum at a point of the constraint curve , as it does at and in , and that at . Then the level curve of through cannot cross the constraint curve at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Let . Since at , the level curve divides the points near into two sides: on the side that points to we have , and on the other side .  Suppose the constraint curve crossed the level curve at . A point travelling along the constraint curve would then pass through from one side to the other, so just before it would have and just after it would have , or the other way round. Either way, would take values both smaller and larger than on the constraint curve as close to as we like, and would be neither a local minimum nor a local maximum. This contradicts the hypothesis, so the constraint curve does not cross the level curve at : it touches it and stays on one side.  This is why the two curves are tangent at a constrained extremum. Two curves that meet at an angle cross each other, so two curves that meet without crossing have the same tangent line there. In the line crosses the hyperbola, and along the hyperbola passes through the value without stopping; the line only touches it, at the minimum.      , lifted into space and set moving. The graph of is the plane (red), and over the hyperbola (green) it carries the two light blue curves: we are after the low point of one and the high point of the other. A level line (red) is slid down across the picture. It touches the hyperbola at when , misses it until , and touches it again at . Then a point runs along each branch carrying and : at they line up, and at they point opposite ways, so at both extrema the two gradients are collinear.    The two observations say the same thing. By , a gradient is perpendicular to the level curves of its function, so is perpendicular to the level line and is perpendicular to the hyperbola, which is the level curve . The two gradients are therefore collinear exactly where the two curves share a tangent line. shows that the tangency is no accident of the example, and the next subsubsection reaches the collinearity of the gradients directly, for any and .     Why the Gradients Must Be Collinear  The set of points satisfying the constraint is a curve in the plane: it is precisely the level curve of of value . We showed in that the gradient of a function is perpendicular to its level curves, so at every point of where , where is a unit vector tangent to at that point. To stay on the curve, any small motion away from the point must be along the tangent direction .  How does change as we move along ? By , the rate of change of in the direction of the unit tangent vector is the directional derivative If at a point of , as in , then the motion along the curve has a component along : the value of increases as we move along in the direction of and decreases as we move in the direction of . Such a point cannot be a constrained maximum or minimum.   A point of the constraint curve that is not a constrained extremum. The gradient is perpendicular to the curve by , but is not: it has a nonzero component (dashed) along the tangent direction , so is still changing as we move along the curve.     c(t) = (1.4*t, 1.1*sin(t))            P    g(x,y)=0    \\hat{T}    \\nabla g    \\nabla f                  At a constrained local maximum or minimum, then, a small motion along the curve must not produce any change in : the rate of change must vanish, so Now compare and : at a constrained extremum, the tangent vector is perpendicular to both gradients and . In the plane, all vectors perpendicular to the nonzero vector lie on a single line, so and must be collinear (parallel). Phrased differently, there exists some number such that    Why the gradients are collinear at a constrained extremum, for any and . The constraint curve is the level curve , so does not change as a point moves along it and , . At a constrained maximum or minimum is stationary along , so , : a tilted would have a shadow on . In the plane only one line through , the normal line, is perpendicular to , so both gradients lie on it: they are collinear, and one is a multiple of the other, . The multiplier is negative when the gradients point opposite ways and positive when they point the same way.     The constraint curve among the level curves of . A point travels along the constraint curve from to carrying the unit tangent (blue) and (red); the shaded band on is the component of along the direction of travel, and the gauge beside the picture reads off the value of . The component is negative and shrinking on the way in, zero at , and positive on the way out, so falls to the constrained minimum and rises again. Since is perpendicular to as well, the two gradients are collinear there, , and the level curve is tangent to the constraint curve.    Suppose we find the set of points satisfying the two equations Then contains the local extrema of subject to the constraint . The same reasoning applies to functions of three variables: there the constraint defines a level surface of , the gradient is perpendicular to that surface, and at a constrained extremum can have no component tangent to the surface, so once again and must be collinear.     Stating the Method   The Method of Lagrange Multipliers   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , and that simultaneously satisfy the equations     The number is called a Lagrange multiplier . The equation is a vector equation, so it holds component by component; together with the constraint it gives three equations in the three unknowns , , and . Notice that we are usually not interested in the value of itself: it is an auxiliary unknown that we eliminate along the way while solving for the coordinates of the candidate points.  Let us try the method at once on the problem that opened this subsection, where we already know the answer.   The Hyperbola, Revisited   Use the method of Lagrange multipliers to find the local extrema of subject to the constraint of .    We begin with the two gradients: The Lagrange multiplier equation gives Neither equation can hold with , so we may divide by and get . Plugging this into the constraint equation, Therefore the method produces two points:   These are exactly the two points found in , and the two multipliers are what we read off : at and at .  Notice what the method did not tell us. It found the two candidate points, but not which is a maximum and which a minimum, and comparing the two values would mislead: the larger value, , is the local minimum and the smaller value, , is the local maximum, because the two points lie on different branches of the hyperbola and neither extremum is absolute. To classify the points we still need the second derivative used in , or the picture.     "
},
{
  "id": "example-lagrange-hyperbola",
  "level": "2",
  "url": "sec-lagrange-method.html#example-lagrange-hyperbola",
  "type": "Example",
  "number": "4.8.1",
  "title": "Extrema of <span class=\"process-math\">\\(f(x,y) = x + y\\)<\/span> on a Hyperbola.",
  "body": " Extrema of on a Hyperbola   Find the local maximum and minimum values of the function subject to the constraint     The graph of is the plane , and the constraint curve is the hyperbola , which has two branches: one in the first quadrant and one in the third. Restricting the inputs to the hyperbola traces a curve on the plane above each branch, and we are after the high and low points of these two curves.  No point of the hyperbola has , so the constraint can be solved for . Along the constraint curve, is then a function of alone: We find its critical points as in single-variable calculus: The second derivative, , classifies them: Therefore, subject to the constraint , the function has a local minimum at , where , and a local maximum at , where .  Neither is an absolute extremum. On the branch in the first quadrant, as and as ; on the branch in the third quadrant, as and as . That is also how the local maximum value can be smaller than the local minimum value : the two are attained on different branches. The hyperbola is not a bounded curve, so nothing guarantees absolute extrema, and here there are none.   "
},
{
  "id": "fig-lagrange-hyperbola",
  "level": "2",
  "url": "sec-lagrange-method.html#fig-lagrange-hyperbola",
  "type": "Figure",
  "number": "4.8.2",
  "title": "",
  "body": " The hyperbola and the level curves of , which are the parallel lines ; those with are drawn. The lines and are tangent to the hyperbola at the constrained minimum and at the constrained maximum , the lines cross a branch twice, and the three lines between miss the hyperbola. At both extrema the two gradients are collinear: at they are equal, and are drawn slightly apart so both are visible, and at they point in opposite directions.     hb(t) = (t, 1\/t)                    (1,1)    (-1,-1)    f=3    f=2    f=1    f=0    f=-1    f=-2    f=-3    xy=1    \\nabla f    \\nabla g    \\nabla f    \\nabla g                          "
},
{
  "id": "fig-int-lagrange-hyperbola-manim",
  "level": "2",
  "url": "sec-lagrange-method.html#fig-int-lagrange-hyperbola-manim",
  "type": "Figure",
  "number": "4.8.3",
  "title": "",
  "body": "  , to explore: a point on the hyperbola carries , and the level line of through it.   "
},
{
  "id": "fig-int-lagrange-hyperbola-3d-manim",
  "level": "2",
  "url": "sec-lagrange-method.html#fig-int-lagrange-hyperbola-3d-manim",
  "type": "Figure",
  "number": "4.8.4",
  "title": "",
  "body": " The same picture in space: over the hyperbola the plane carries two curves, and a horizontal line on the plane touches each of them at its lowest or its highest point.   "
},
{
  "id": "exercise-lagrange-hyperbola-tangent",
  "level": "2",
  "url": "sec-lagrange-method.html#exercise-lagrange-hyperbola-tangent",
  "type": "Checkpoint",
  "number": "4.8.5",
  "title": "True or False.",
  "body": " True or False   Suppose that has a local maximum or a local minimum at a point of the constraint curve , as it does at and in , and that at . Then the level curve of through cannot cross the constraint curve at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Let . Since at , the level curve divides the points near into two sides: on the side that points to we have , and on the other side .  Suppose the constraint curve crossed the level curve at . A point travelling along the constraint curve would then pass through from one side to the other, so just before it would have and just after it would have , or the other way round. Either way, would take values both smaller and larger than on the constraint curve as close to as we like, and would be neither a local minimum nor a local maximum. This contradicts the hypothesis, so the constraint curve does not cross the level curve at : it touches it and stays on one side.  This is why the two curves are tangent at a constrained extremum. Two curves that meet at an angle cross each other, so two curves that meet without crossing have the same tangent line there. In the line crosses the hyperbola, and along the hyperbola passes through the value without stopping; the line only touches it, at the minimum.   "
},
{
  "id": "fig-lagrange-hyperbola-video",
  "level": "2",
  "url": "sec-lagrange-method.html#fig-lagrange-hyperbola-video",
  "type": "Figure",
  "number": "4.8.6",
  "title": "",
  "body": "  , lifted into space and set moving. The graph of is the plane (red), and over the hyperbola (green) it carries the two light blue curves: we are after the low point of one and the high point of the other. A level line (red) is slid down across the picture. It touches the hyperbola at when , misses it until , and touches it again at . Then a point runs along each branch carrying and : at they line up, and at they point opposite ways, so at both extrema the two gradients are collinear.   "
},
{
  "id": "fig-lagrange-tangent",
  "level": "2",
  "url": "sec-lagrange-method.html#fig-lagrange-tangent",
  "type": "Figure",
  "number": "4.8.7",
  "title": "",
  "body": " A point of the constraint curve that is not a constrained extremum. The gradient is perpendicular to the curve by , but is not: it has a nonzero component (dashed) along the tangent direction , so is still changing as we move along the curve.     c(t) = (1.4*t, 1.1*sin(t))            P    g(x,y)=0    \\hat{T}    \\nabla g    \\nabla f                 "
},
{
  "id": "fig-lagrange-perpendicular-video",
  "level": "2",
  "url": "sec-lagrange-method.html#fig-lagrange-perpendicular-video",
  "type": "Figure",
  "number": "4.8.8",
  "title": "",
  "body": " Why the gradients are collinear at a constrained extremum, for any and . The constraint curve is the level curve , so does not change as a point moves along it and , . At a constrained maximum or minimum is stationary along , so , : a tilted would have a shadow on . In the plane only one line through , the normal line, is perpendicular to , so both gradients lie on it: they are collinear, and one is a multiple of the other, . The multiplier is negative when the gradients point opposite ways and positive when they point the same way.   "
},
{
  "id": "fig-lagrange-collinear-video",
  "level": "2",
  "url": "sec-lagrange-method.html#fig-lagrange-collinear-video",
  "type": "Figure",
  "number": "4.8.9",
  "title": "",
  "body": " The constraint curve among the level curves of . A point travels along the constraint curve from to carrying the unit tangent (blue) and (red); the shaded band on is the component of along the direction of travel, and the gauge beside the picture reads off the value of . The component is negative and shrinking on the way in, zero at , and positive on the way out, so falls to the constrained minimum and rises again. Since is perpendicular to as well, the two gradients are collinear there, , and the level curve is tangent to the constraint curve.   "
},
{
  "id": "thm-lagrange-multipliers",
  "level": "2",
  "url": "sec-lagrange-method.html#thm-lagrange-multipliers",
  "type": "Theorem",
  "number": "4.8.10",
  "title": "The Method of Lagrange Multipliers.",
  "body": " The Method of Lagrange Multipliers   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , and that simultaneously satisfy the equations    "
},
{
  "id": "subsec-lagrange-statement-3",
  "level": "2",
  "url": "sec-lagrange-method.html#subsec-lagrange-statement-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Lagrange multiplier "
},
{
  "id": "example-lagrange-hyperbola-revisited",
  "level": "2",
  "url": "sec-lagrange-method.html#example-lagrange-hyperbola-revisited",
  "type": "Example",
  "number": "4.8.11",
  "title": "The Hyperbola, Revisited.",
  "body": " The Hyperbola, Revisited   Use the method of Lagrange multipliers to find the local extrema of subject to the constraint of .    We begin with the two gradients: The Lagrange multiplier equation gives Neither equation can hold with , so we may divide by and get . Plugging this into the constraint equation, Therefore the method produces two points:   These are exactly the two points found in , and the two multipliers are what we read off : at and at .  Notice what the method did not tell us. It found the two candidate points, but not which is a maximum and which a minimum, and comparing the two values would mislead: the larger value, , is the local minimum and the smaller value, , is the local maximum, because the two points lie on different branches of the hyperbola and neither extremum is absolute. To classify the points we still need the second derivative used in , or the picture.   "
},
{
  "id": "sec-lagrange-examples",
  "level": "1",
  "url": "sec-lagrange-examples.html",
  "type": "Subsection",
  "number": "4.8.2",
  "title": "Examples: Functions of Two Variables",
  "body": " Examples: Functions of Two Variables    Extrema on an Ellipse  In the next example, we find the greatest and smallest values of a function whose domain is restricted to a closed curve in the plane, namely an ellipse.   Extrema of on an Ellipse   Find the greatest and smallest values that the function takes over the ellipse     If we picture the graph of , a saddle-shaped surface, then restricting the inputs to the ellipse traces a curve on that surface, and we are after the highest and lowest points of this curve. We wish to find the extrema of subject to the constraint , written in the form required by :   To apply we begin by computing the gradients of both functions:   The Lagrange multiplier equation gives After substituting into , we get After plugging into the constraint equation we get Note that is another solution of ; however, when , from we know that , and the point does not satisfy the constraint equation, i.e. .  Therefore there are four local extrema: Since the ellipse is a closed and bounded curve and is continuous, attains its absolute extrema over the ellipse, and they are among these four values. The absolute maximum of over the ellipse is and its absolute minimum is .   shows the constraint ellipse together with several level curves of : the hyperbolas , with increasing as the curves move away from the origin. Exactly as promised by , the level curves and are tangent to the ellipse at the four extremal points, and at each of them and are collinear. For instance, at we have and , so , matching the multiplier .     The ellipse and the level curves of . The hyperbolas are tangent to the ellipse at the four extremal points, where . The two gradients are drawn at all four points: at the maxima they point the same way ( ), and at the minima they point in opposite directions ( ). Where they overlap, the two arrows are drawn slightly apart so both are visible.     el(t) = (2.8284*cos(t), 1.4142*sin(t))  h2a(t) = (t, 2\/t)  h2b(t) = (t, -2\/t)  h1a(t) = (t, 1\/t)  h1b(t) = (t, -1\/t)                      (2,1)    (-2,-1)    (-2,1)    (2,-1)    xy=2    xy=-2    xy=1    \\frac{x^2}{8}+\\frac{y^2}{2}=1    \\nabla f    \\nabla g                            The extrema of on the ellipse (green). Over the ellipse the saddle carries the light blue curve, which rises and falls twice on the way round, and we are after its highest and lowest points. The level curves of (red), the hyperbolas , move away from the axes as grows; the last to touch the ellipse are , at the two maxima, and , at the two minima. At all four points the gradients and line up, : the same way at the maxima ( ) and opposite ways at the minima ( ).       Absolute Extrema on a Circle   Absolute Extrema on a Circle   Find the absolute maximum and minimum of , given the constraint .    Completing the squares shows that so the graph of is a paraboloid with vertex at . The constraint can be thought of as , which is a circle of radius centered at the origin in the -plane. Restricting to this circle traces a curve on the paraboloid, and the goal is to find the highest and lowest points of that curve. By , the level curves of are the circles centered at , and we are looking for the smallest and largest values of for which the level curve still meets the constraint circle; as shows, at those values the two circles are tangent and the gradients are collinear, .  We compute the gradients: The Lagrange multiplier equation gives Adding the two equations yields This equation is satisfied if or if . The case is impossible, since substituting it into gives . Hence , which we substitute into the constraint:   Therefore the solutions are and . Using , Since the circle is closed and bounded and is continuous, these are the absolute extrema: is the absolute minimum and is the absolute maximum.  The answer agrees with the geometry of : on the constraint circle, equals plus the square of the distance to the point . The point of the circle farthest from is , at distance , giving , which is , and the nearest point is , at distance , giving , which is . Note also that in the gradients and point in the same direction at both extrema, but with different multipliers: from , we get at the minimum and at the maximum.  The video below animates this picture. The completed-square form shows that, with no constraint, would take its least possible value at the vertex —the bottom of the paraboloid. But that vertex lies inside the constraint circle (a distance from the origin), so it is not available to us here: the method of Lagrange multipliers instead locates the highest and lowest points of  along the circle. As the level circles of expand outward from , the first one to reach the constraint circle gives the constrained minimum and the last gives the maximum ; at each of these contacts the two circles are tangent and is parallel to .   The extrema of on the constraint circle (green). Over that circle the paraboloid carries the light blue curve, and we are after its highest and lowest points. The level circles of (red), centered at the vertex where , expand until they touch the constraint circle; the first contact is the constrained minimum and the last is the maximum , and at both the gradients and line up, .       The constraint circle and three level curves of , which are circles centered at . The extreme level curves are tangent to the constraint circle, while an intermediate level curve (dashed) crosses it. At each point of tangency .     cc(t) = (2*cos(t), 2*sin(t))  lmin(t) = (1 + 0.5858*cos(t), -1 + 0.5858*sin(t))  lmax(t) = (1 + 3.4142*cos(t), -1 + 3.4142*sin(t))  lmid(t) = (1 + 2*cos(t), -1 + 2*sin(t))                (1,-1)    (-\\sqrt 2,\\sqrt 2)      (\\sqrt 2,-\\sqrt 2)    x^2+y^2=4    f=9+4\\sqrt 2    f=9-4\\sqrt 2    f=7    \\nabla f    \\nabla g    \\nabla f    \\nabla g                           Two Applications  We close the two-variable examples with two problems from outside the classroom: one from a sawmill, and one from the beach that turns out to be a law of optics.   The Strongest Beam Cut from a Log   A sawmill cuts a rectangular beam from a round log inches in diameter. The strength of a beam, that is, the load it can carry before it breaks in bending, is proportional to its width times the square of its depth: where the constant depends only on the wood. What width and depth give the strongest beam?   The end of the log, with the beam cut from it. The corners of the beam lie on the edge of the log, so its diagonal is a diameter.   A circle with a rectangle inscribed in it, of width w and depth h, and a dashed diagonal of length 12 inches.   A circle, the end of a log, with a rectangle inscribed in it, the beam. The rectangle is taller than it is wide: its horizontal side is labeled w and its vertical side h. A dashed diagonal of the rectangle passes through the center of the circle and is labeled 12 inches.             12\\text{ in}  w  h                The largest beam has its four corners on the edge of the log, so its diagonal is a diameter ( ) and . Since is a positive constant, the strongest beam is the one that maximizes subject to with and .  We compute the gradients: The equation of gives Because , the second equation says , and then the first says . Substituting into the constraint gives , so   This is the maximum. Along the quarter circle the function is positive, and it falls to at both ends, where the beam has no width or no depth. So its greatest value is attained in between, at the only point the method found.  Notice that whatever the diameter of the log: the strongest beam is always about times as deep as it is wide. It is not the square beam, even though the square beam contains the most wood. For this log the square beam has side inches and , against for the beam found above, which is about stronger.     The Lifeguard's Path and the Law of Refraction   A lifeguard at , standing meters from the water's edge, sees a swimmer in trouble at , which is meters out from the shore and meters down the beach. She runs at speed on the sand and swims at the slower speed . Show that on the fastest route, the angles and that the run and the swim make with the perpendicular to the shoreline satisfy    The fastest route from the lifeguard at to the swimmer at , drawn to scale for , and meters, with and meters per second.   A path from a point A on the sand to a point B in the water, bending at the shoreline, with the angles it makes with the perpendicular to the shoreline.   A horizontal shoreline separates the sand, below, from the water, above. The lifeguard is at the point A on the sand, a distance a from the shoreline, and the swimmer at the point B in the water, a distance b from it. A route runs in a straight line from A to a point P on the shoreline and then in a straight line from P to B. Measured along the shoreline, P is a distance x from the point opposite A and a distance y from the point opposite B. A dashed line through P is perpendicular to the shoreline. The run makes a large angle, theta 1, with it, and the swim a small angle, theta 2.               \\theta_1    \\theta_2    A  B   P  a  b  x  y  \\text{water: speed } v_2  \\text{sand: speed } v_1                     Let be the distance along the shore that she covers while running and the distance along the shore that she covers while swimming, as in . The two must add up to , and each leg of the route is the hypotenuse of a right triangle. So we minimize the travel time subject to the constraint   Here , so the equation of says that both partial derivatives of are equal to : In the two right triangles of the figure, so the two equations say exactly that A fastest route does exist, because grows without bound as the point where she enters the water moves far down the beach in either direction; so it is at a point where this condition holds.  Since , the condition forces : she should not head straight for the swimmer, but run farther along the sand, where she is fast, and shorten the swim. For the numbers of , solving the condition numerically gives meters. She enters the water only about meters short of the point opposite the swimmer and arrives in seconds, almost seconds sooner than along the straight line from to .  Light obeys the same rule. Passing from air into water, where it travels more slowly, a ray of light follows the path of least time, and the equation above is Snell's law of refraction. It is the reason a straw looks bent in a glass of water.     "
},
{
  "id": "example-lagrange-ellipse",
  "level": "2",
  "url": "sec-lagrange-examples.html#example-lagrange-ellipse",
  "type": "Example",
  "number": "4.8.12",
  "title": "Extrema of <span class=\"process-math\">\\(f(x,y) = xy\\)<\/span> on an Ellipse.",
  "body": " Extrema of on an Ellipse   Find the greatest and smallest values that the function takes over the ellipse     If we picture the graph of , a saddle-shaped surface, then restricting the inputs to the ellipse traces a curve on that surface, and we are after the highest and lowest points of this curve. We wish to find the extrema of subject to the constraint , written in the form required by :   To apply we begin by computing the gradients of both functions:   The Lagrange multiplier equation gives After substituting into , we get After plugging into the constraint equation we get Note that is another solution of ; however, when , from we know that , and the point does not satisfy the constraint equation, i.e. .  Therefore there are four local extrema: Since the ellipse is a closed and bounded curve and is continuous, attains its absolute extrema over the ellipse, and they are among these four values. The absolute maximum of over the ellipse is and its absolute minimum is .   shows the constraint ellipse together with several level curves of : the hyperbolas , with increasing as the curves move away from the origin. Exactly as promised by , the level curves and are tangent to the ellipse at the four extremal points, and at each of them and are collinear. For instance, at we have and , so , matching the multiplier .   "
},
{
  "id": "fig-lagrange-ellipse-prefigure",
  "level": "2",
  "url": "sec-lagrange-examples.html#fig-lagrange-ellipse-prefigure",
  "type": "Figure",
  "number": "4.8.13",
  "title": "",
  "body": " The ellipse and the level curves of . The hyperbolas are tangent to the ellipse at the four extremal points, where . The two gradients are drawn at all four points: at the maxima they point the same way ( ), and at the minima they point in opposite directions ( ). Where they overlap, the two arrows are drawn slightly apart so both are visible.     el(t) = (2.8284*cos(t), 1.4142*sin(t))  h2a(t) = (t, 2\/t)  h2b(t) = (t, -2\/t)  h1a(t) = (t, 1\/t)  h1b(t) = (t, -1\/t)                      (2,1)    (-2,-1)    (-2,1)    (2,-1)    xy=2    xy=-2    xy=1    \\frac{x^2}{8}+\\frac{y^2}{2}=1    \\nabla f    \\nabla g                          "
},
{
  "id": "fig-lagrange-ellipse-video",
  "level": "2",
  "url": "sec-lagrange-examples.html#fig-lagrange-ellipse-video",
  "type": "Figure",
  "number": "4.8.14",
  "title": "",
  "body": " The extrema of on the ellipse (green). Over the ellipse the saddle carries the light blue curve, which rises and falls twice on the way round, and we are after its highest and lowest points. The level curves of (red), the hyperbolas , move away from the axes as grows; the last to touch the ellipse are , at the two maxima, and , at the two minima. At all four points the gradients and line up, : the same way at the maxima ( ) and opposite ways at the minima ( ).   "
},
{
  "id": "example-lagrange-circle",
  "level": "2",
  "url": "sec-lagrange-examples.html#example-lagrange-circle",
  "type": "Example",
  "number": "4.8.15",
  "title": "Absolute Extrema on a Circle.",
  "body": " Absolute Extrema on a Circle   Find the absolute maximum and minimum of , given the constraint .    Completing the squares shows that so the graph of is a paraboloid with vertex at . The constraint can be thought of as , which is a circle of radius centered at the origin in the -plane. Restricting to this circle traces a curve on the paraboloid, and the goal is to find the highest and lowest points of that curve. By , the level curves of are the circles centered at , and we are looking for the smallest and largest values of for which the level curve still meets the constraint circle; as shows, at those values the two circles are tangent and the gradients are collinear, .  We compute the gradients: The Lagrange multiplier equation gives Adding the two equations yields This equation is satisfied if or if . The case is impossible, since substituting it into gives . Hence , which we substitute into the constraint:   Therefore the solutions are and . Using , Since the circle is closed and bounded and is continuous, these are the absolute extrema: is the absolute minimum and is the absolute maximum.  The answer agrees with the geometry of : on the constraint circle, equals plus the square of the distance to the point . The point of the circle farthest from is , at distance , giving , which is , and the nearest point is , at distance , giving , which is . Note also that in the gradients and point in the same direction at both extrema, but with different multipliers: from , we get at the minimum and at the maximum.  The video below animates this picture. The completed-square form shows that, with no constraint, would take its least possible value at the vertex —the bottom of the paraboloid. But that vertex lies inside the constraint circle (a distance from the origin), so it is not available to us here: the method of Lagrange multipliers instead locates the highest and lowest points of  along the circle. As the level circles of expand outward from , the first one to reach the constraint circle gives the constrained minimum and the last gives the maximum ; at each of these contacts the two circles are tangent and is parallel to .   The extrema of on the constraint circle (green). Over that circle the paraboloid carries the light blue curve, and we are after its highest and lowest points. The level circles of (red), centered at the vertex where , expand until they touch the constraint circle; the first contact is the constrained minimum and the last is the maximum , and at both the gradients and line up, .     "
},
{
  "id": "fig-lagrange-circle-prefigure",
  "level": "2",
  "url": "sec-lagrange-examples.html#fig-lagrange-circle-prefigure",
  "type": "Figure",
  "number": "4.8.17",
  "title": "",
  "body": " The constraint circle and three level curves of , which are circles centered at . The extreme level curves are tangent to the constraint circle, while an intermediate level curve (dashed) crosses it. At each point of tangency .     cc(t) = (2*cos(t), 2*sin(t))  lmin(t) = (1 + 0.5858*cos(t), -1 + 0.5858*sin(t))  lmax(t) = (1 + 3.4142*cos(t), -1 + 3.4142*sin(t))  lmid(t) = (1 + 2*cos(t), -1 + 2*sin(t))                (1,-1)    (-\\sqrt 2,\\sqrt 2)      (\\sqrt 2,-\\sqrt 2)    x^2+y^2=4    f=9+4\\sqrt 2    f=9-4\\sqrt 2    f=7    \\nabla f    \\nabla g    \\nabla f    \\nabla g                      "
},
{
  "id": "example-lagrange-beam",
  "level": "2",
  "url": "sec-lagrange-examples.html#example-lagrange-beam",
  "type": "Example",
  "number": "4.8.18",
  "title": "The Strongest Beam Cut from a Log.",
  "body": " The Strongest Beam Cut from a Log   A sawmill cuts a rectangular beam from a round log inches in diameter. The strength of a beam, that is, the load it can carry before it breaks in bending, is proportional to its width times the square of its depth: where the constant depends only on the wood. What width and depth give the strongest beam?   The end of the log, with the beam cut from it. The corners of the beam lie on the edge of the log, so its diagonal is a diameter.   A circle with a rectangle inscribed in it, of width w and depth h, and a dashed diagonal of length 12 inches.   A circle, the end of a log, with a rectangle inscribed in it, the beam. The rectangle is taller than it is wide: its horizontal side is labeled w and its vertical side h. A dashed diagonal of the rectangle passes through the center of the circle and is labeled 12 inches.             12\\text{ in}  w  h                The largest beam has its four corners on the edge of the log, so its diagonal is a diameter ( ) and . Since is a positive constant, the strongest beam is the one that maximizes subject to with and .  We compute the gradients: The equation of gives Because , the second equation says , and then the first says . Substituting into the constraint gives , so   This is the maximum. Along the quarter circle the function is positive, and it falls to at both ends, where the beam has no width or no depth. So its greatest value is attained in between, at the only point the method found.  Notice that whatever the diameter of the log: the strongest beam is always about times as deep as it is wide. It is not the square beam, even though the square beam contains the most wood. For this log the square beam has side inches and , against for the beam found above, which is about stronger.   "
},
{
  "id": "example-lagrange-lifeguard",
  "level": "2",
  "url": "sec-lagrange-examples.html#example-lagrange-lifeguard",
  "type": "Example",
  "number": "4.8.20",
  "title": "The Lifeguard’s Path and the Law of Refraction.",
  "body": " The Lifeguard's Path and the Law of Refraction   A lifeguard at , standing meters from the water's edge, sees a swimmer in trouble at , which is meters out from the shore and meters down the beach. She runs at speed on the sand and swims at the slower speed . Show that on the fastest route, the angles and that the run and the swim make with the perpendicular to the shoreline satisfy    The fastest route from the lifeguard at to the swimmer at , drawn to scale for , and meters, with and meters per second.   A path from a point A on the sand to a point B in the water, bending at the shoreline, with the angles it makes with the perpendicular to the shoreline.   A horizontal shoreline separates the sand, below, from the water, above. The lifeguard is at the point A on the sand, a distance a from the shoreline, and the swimmer at the point B in the water, a distance b from it. A route runs in a straight line from A to a point P on the shoreline and then in a straight line from P to B. Measured along the shoreline, P is a distance x from the point opposite A and a distance y from the point opposite B. A dashed line through P is perpendicular to the shoreline. The run makes a large angle, theta 1, with it, and the swim a small angle, theta 2.               \\theta_1    \\theta_2    A  B   P  a  b  x  y  \\text{water: speed } v_2  \\text{sand: speed } v_1                     Let be the distance along the shore that she covers while running and the distance along the shore that she covers while swimming, as in . The two must add up to , and each leg of the route is the hypotenuse of a right triangle. So we minimize the travel time subject to the constraint   Here , so the equation of says that both partial derivatives of are equal to : In the two right triangles of the figure, so the two equations say exactly that A fastest route does exist, because grows without bound as the point where she enters the water moves far down the beach in either direction; so it is at a point where this condition holds.  Since , the condition forces : she should not head straight for the swimmer, but run farther along the sand, where she is fast, and shorten the swim. For the numbers of , solving the condition numerically gives meters. She enters the water only about meters short of the point opposite the swimmer and arrives in seconds, almost seconds sooner than along the straight line from to .  Light obeys the same rule. Passing from air into water, where it travels more slowly, a ray of light follows the path of least time, and the equation above is Snell's law of refraction. It is the reason a straw looks bent in a glass of water.   "
},
{
  "id": "sec-lagrange-three-variables",
  "level": "1",
  "url": "sec-lagrange-three-variables.html",
  "type": "Subsection",
  "number": "4.8.3",
  "title": "Examples: Functions of Three Variables",
  "body": " Examples: Functions of Three Variables   The method works the same way for functions of three variables, with the variable added. Why it works is explained at the end of : the constraint is then a level surface of , is perpendicular to it, and at a constrained extremum has no component tangent to it. The same reasoning, for any number of variables, is at the end of this section, in .   The Method of Lagrange Multipliers in Three Variables   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , , and that simultaneously satisfy the equations     The vector equation now has three components, so together with the constraint it gives four equations in the four unknowns , , , and .     Shortest Distance to a Plane  This problem has come up twice before. In we found the shortest distance from a point to a plane by substituting the equation of the plane into the distance function and minimizing the resulting function of two variables with the second derivative test. And gives the distance from a point to a plane directly, by projecting onto the normal vector of the plane, in the formula . In the next example we solve the same problem with Lagrange multipliers, and then once more using the normal vector to the plane.   Shortest Distance to a Plane, Revisited   Find the shortest distance from the point to the plane .    We find the closest point on the plane to the point . The distance from a point to is , and, as before, minimizing the distance is the same as minimizing its square. So we minimize subject to the constraint   We compute the gradients: The Lagrange multiplier equation gives so that We substitute these into the equation of the constraint to find :   Therefore the closest point on the plane to the point is and their distance is given by in agreement with .    Another Solution, Using the Normal to the Plane  To find the closest point on the plane to the point , we assume that the point on the plane is the closest point to . As shows, the segment realizing the shortest distance meets the plane perpendicularly, so the vector must be parallel to the normal vector of the plane: so that We then substitute into the equation of the plane: and therefore the minimum distance is again .  The two solutions are closely related. At the closest point, , which is , while . So the Lagrange condition says precisely that is parallel to the normal : the method of Lagrange multipliers rediscovers the geometry on its own.     A schematic, edge-on view of the plane and the point . The shortest segment from to the plane is along the normal vector ; the dashed segments, which reach the plane in any other direction, are longer.              P_0(1,0,-2)    P\\left(\\frac{11}{6},\\frac{5}{3},-\\frac{7}{6}\\right)    x+2y+z=4    d=\\frac{5}{6}\\sqrt{6}    \\mathbf n=\\hat{\\imath}+2\\,\\hat{\\jmath}+\\hat{k}                      Minimizing the Cost of a Box   Minimizing the cost of a box   A jewelry box is to be constructed of material that costs $1 per square inch for the bottom, $2 per square inch for the sides, and $5 per square inch for the top. If the total volume is to be , what dimensions will minimize the total cost of construction?   The box with dimensions , , : bottom and top of area , and sides of areas and .   A rectangular box with its edges labeled x, y and z.  A rectangular box drawn in three dimensions, with the horizontal edges of the base labeled x and y and the vertical edge labeled z. On the web page the box can be turned by dragging it.       Let and be the dimensions of the base and the height. The bottom costs , the top costs , and the four sides cost , so the total cost of construction is with partial derivatives The volume requirement gives the constraint with , , .  The Lagrange condition gives the system Multiplying the equations by , , respectively makes each right-hand side equal to : The first equality gives , so . The second gives , so .  Substituting and into the constraint , so . The cost is minimized by the dimensions      "
},
{
  "id": "thm-lagrange-three-variables",
  "level": "2",
  "url": "sec-lagrange-three-variables.html#thm-lagrange-three-variables",
  "type": "Theorem",
  "number": "4.8.22",
  "title": "The Method of Lagrange Multipliers in Three Variables.",
  "body": " The Method of Lagrange Multipliers in Three Variables   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , , and that simultaneously satisfy the equations    "
},
{
  "id": "example-lagrange-distance",
  "level": "2",
  "url": "sec-lagrange-three-variables.html#example-lagrange-distance",
  "type": "Example",
  "number": "4.8.23",
  "title": "Shortest Distance to a Plane, Revisited.",
  "body": " Shortest Distance to a Plane, Revisited   Find the shortest distance from the point to the plane .    We find the closest point on the plane to the point . The distance from a point to is , and, as before, minimizing the distance is the same as minimizing its square. So we minimize subject to the constraint   We compute the gradients: The Lagrange multiplier equation gives so that We substitute these into the equation of the constraint to find :   Therefore the closest point on the plane to the point is and their distance is given by in agreement with .    Another Solution, Using the Normal to the Plane  To find the closest point on the plane to the point , we assume that the point on the plane is the closest point to . As shows, the segment realizing the shortest distance meets the plane perpendicularly, so the vector must be parallel to the normal vector of the plane: so that We then substitute into the equation of the plane: and therefore the minimum distance is again .  The two solutions are closely related. At the closest point, , which is , while . So the Lagrange condition says precisely that is parallel to the normal : the method of Lagrange multipliers rediscovers the geometry on its own.   "
},
{
  "id": "fig-lagrange-plane-prefigure",
  "level": "2",
  "url": "sec-lagrange-three-variables.html#fig-lagrange-plane-prefigure",
  "type": "Figure",
  "number": "4.8.24",
  "title": "",
  "body": " A schematic, edge-on view of the plane and the point . The shortest segment from to the plane is along the normal vector ; the dashed segments, which reach the plane in any other direction, are longer.              P_0(1,0,-2)    P\\left(\\frac{11}{6},\\frac{5}{3},-\\frac{7}{6}\\right)    x+2y+z=4    d=\\frac{5}{6}\\sqrt{6}    \\mathbf n=\\hat{\\imath}+2\\,\\hat{\\jmath}+\\hat{k}                  "
},
{
  "id": "exer-jewelry-box",
  "level": "2",
  "url": "sec-lagrange-three-variables.html#exer-jewelry-box",
  "type": "Checkpoint",
  "number": "4.8.25",
  "title": "Minimizing the cost of a box.",
  "body": " Minimizing the cost of a box   A jewelry box is to be constructed of material that costs $1 per square inch for the bottom, $2 per square inch for the sides, and $5 per square inch for the top. If the total volume is to be , what dimensions will minimize the total cost of construction?   The box with dimensions , , : bottom and top of area , and sides of areas and .   A rectangular box with its edges labeled x, y and z.  A rectangular box drawn in three dimensions, with the horizontal edges of the base labeled x and y and the vertical edge labeled z. On the web page the box can be turned by dragging it.       Let and be the dimensions of the base and the height. The bottom costs , the top costs , and the four sides cost , so the total cost of construction is with partial derivatives The volume requirement gives the constraint with , , .  The Lagrange condition gives the system Multiplying the equations by , , respectively makes each right-hand side equal to : The first equality gives , so . The second gives , so .  Substituting and into the constraint , so . The cost is minimized by the dimensions    "
},
{
  "id": "sec-lagrange-functions-n-variables",
  "level": "1",
  "url": "sec-lagrange-functions-n-variables.html",
  "type": "Subsection",
  "number": "4.8.4",
  "title": "*Functions of <span class=\"process-math\">\\(n\\)<\/span> Variables",
  "body": " *Functions of Variables    The Method in Variables  Nothing in the reasoning behind depended on the inputs being two or three numbers. The constraint still describes a set of points on which we are allowed to move; is still perpendicular to that set; and at a constrained extremum still cannot be changing along any direction we are allowed to move in, so can have no component tangent to the constraint set. As before, the only way for a vector to be perpendicular to every allowed direction is for it to point along . So the method reads the same way for any number of variables.   The Method of Lagrange Multipliers in Variables   Let and be differentiable functions of the variables . To find the local maximum and minimum values of subject to the constraint , find the values of and that simultaneously satisfy the equations     Here the gradient has components, and likewise for . Reading one component at a time turns it into which together with is a system of equations in the unknowns . For and this is exactly and . The bookkeeping grows, but the strategy does not: eliminate , solve for the candidate points, and then compare the values of there.  One habit does need adjusting. In and the constraint curve was closed and bounded, so the Extreme Value Theorem guaranteed in advance that the absolute maximum and minimum existed and were among the candidate points. In variables a constraint set is often unbounded, and then no such guarantee comes for free: after solving the system we must argue separately that the point we found really is the extremum we are after. The activity below does exactly that.     An Inequality Between Two Means  Our last application of the method is not an optimization problem at first sight: it is an inequality, valid for any number of positive numbers, which turns into a constrained optimization problem as soon as the right quantity is held fixed. For positive numbers , the harmonic mean and the geometric mean You are not expected to have met these averages before, and nothing later in the course depends on them. The arithmetic mean  is the ordinary average. The geometric mean  is the number that, repeated times, has the same product : for it is the side of a square with the same area as an -by- rectangle, and it is the right average for growth factors, since an investment that grows by factors in successive years grows in total as though it had grown by the constant factor each year. The harmonic mean  is the reciprocal of the average of the reciprocals, and it is the right average for rates: drive one mile at mph and the next at mph and your average speed over the two miles is the harmonic mean mph, not the arithmetic mean mph. are The example below proves that always, with equality exactly when all the numbers are the same. If you are curious about where these two averages come from, and about what the inequality amounts to for two numbers, where it can be both checked by hand and seen in a picture, read after the example; it is optional.   The Harmonic Mean Never Exceeds the Geometric Mean   Let and let be positive real numbers. Use the method of Lagrange multipliers to prove that that is, , with equality if and only if .    The difficulty is that both sides vary at once. The remedy is to hold the right-hand side still: depends on the numbers only through their product, so it is constant on each surface where that product is constant. Write for that product, fix a constant , and work on on which at every single point. Every choice of positive numbers lies on exactly one such surface, so will be proved if we show that the largest value of on is , and that it is attained only where all the coordinates agree.  Maximizing is the same as minimizing the sum in its denominator, since with and is largest exactly where the positive quantity is smallest. So the problem to solve is: minimize subject to .  First, that minimum exists. The quantity tends to infinity as , because the reciprocal of the smallest coordinate blows up; and on no coordinate can run off to infinity without dragging another one down to zero, since the product of them all stays pinned at . Both ways of drifting off to the edges of therefore drive up without bound, so must attain an absolute minimum at some point of itself. That point is one the method of Lagrange multipliers will find, because has every entry positive on , so is never the zero vector there.  Now apply to and . Differentiating with respect to leaves the product of all the other factors, written below as , where the hat indicates that is omitted from the product. So for each , the equation reads Rearranging, by multiplying through by , restores the missing factor and leaves one spare copy of :   Now must be nonzero for to hold at all, since would read . So and the right-hand side does not depend on . Every coordinate of a Lagrange point is therefore the same, and the constraint pins down their common value: So carries exactly one Lagrange point.  Since the absolute minimum of on exists and must occur at a Lagrange point, that one point is where it occurs. There which is the promised equality. At every other point of the value of is strictly greater than this minimum—a second point achieving the minimum would be a second Lagrange point, and there is only one—so at every other point .  Finally, an arbitrary list of positive numbers lies on for , so the two conclusions of the previous paragraph say exactly that , with equality precisely when . This proves .    One last observation costs nothing and doubles the yield. Apply not to the numbers themselves but to their reciprocals . The harmonic mean of the is , where is the arithmetic mean of the , and the geometric mean of the is . So reads , that is, the celebrated inequality between the geometric and arithmetic means, again with equality exactly when all the are equal. Together with the example this establishes the full chain for any number of positive numbers—the general form of what shows for two.   For the Curious: the Two-Variable Case and a Picture  This remark is optional, and nothing later in the course depends on it. It is here for the reader curious about what the inequality just proved actually says. For two numbers it can be checked with nothing but algebra and, better, read off a single picture, along with the arithmetic mean for good measure.  For no calculus is needed at all. Write the two positive numbers as and . Then and since and we may multiply and divide freely without reversing the inequality: where the third line divides through by , using . The last line is true for every choice of and , and it is an equality exactly when , that is, when .  The third line of that chain is worth a second look. It says , so for two numbers the statement is the very same statement as , where is the arithmetic mean. The two-variable case therefore carries the whole chain on its own, without any appeal to .  All three means can be read off a single picture, and the geometric mean is the interesting one. It comes from a fact about right triangles: the altitude drawn from the right angle to the hypotenuse is the geometric mean of the two pieces into which it cuts the hypotenuse. In the right angle is at , the altitude has length , and it splits the hypotenuse into pieces of lengths and . The two small triangles and are both similar to the whole triangle , hence to each other, so matching the short leg of one against the long leg of the other gives   Now lay the two lengths and end to end and draw the semicircle having the resulting segment as its diameter, as in . The radius is , drawn vertically at the center . Any triangle inscribed in a semicircle has a right angle at the point on the arc, so the vertical segment erected where meets is precisely the altitude of : its length is . Finally drop a perpendicular from to the radius , meeting it at . Applying a second time, now to the right triangle with its right angle at , gives , so The chain is now visible rather than computed: because a leg of the right triangle cannot exceed its hypotenuse, and for the same reason in the right triangle . Both become equalities exactly when coincides with , that is, when .    The altitude from the right angle of a right triangle is the geometric mean of the two pieces of the hypotenuse. Here the right angle is at , the altitude has length , and it cuts the hypotenuse into pieces of lengths and ; the similar triangles and give .     A=(0,0)  B=(5,0)  C=(4,2)  D=(4,0)         A  B  C  D   a    b    h=\\sqrt{ab}                     The three means of and in one picture. The semicircle has the segment of length as its diameter, so its radius is the arithmetic mean , drawn in red at the center . The vertical segment erected where meets is the altitude of the inscribed right triangle, so its length is the geometric mean , drawn in blue. The perpendicular from to the radius cuts off the piece , whose length is the harmonic mean , drawn in purple. Since a leg of a right triangle is never longer than its hypotenuse, .     P=(0,0)  Q=(5,0)  O=(2.5,0)  D=(4,0)  C=(4,2)  M=(3.04,0.72)  T=(2.5,2.5)                    C  M   O    D    a    b    A    G    H                        "
},
{
  "id": "thm-lagrange-n-variables",
  "level": "2",
  "url": "sec-lagrange-functions-n-variables.html#thm-lagrange-n-variables",
  "type": "Theorem",
  "number": "4.8.27",
  "title": "The Method of Lagrange Multipliers in <span class=\"process-math\">\\(n\\)<\/span> Variables.",
  "body": " The Method of Lagrange Multipliers in Variables   Let and be differentiable functions of the variables . To find the local maximum and minimum values of subject to the constraint , find the values of and that simultaneously satisfy the equations    "
},
{
  "id": "sec-lagrange-hm-gm-2",
  "level": "2",
  "url": "sec-lagrange-functions-n-variables.html#sec-lagrange-hm-gm-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "harmonic mean geometric mean arithmetic mean geometric mean harmonic mean "
},
{
  "id": "example-lagrange-hm-gm",
  "level": "2",
  "url": "sec-lagrange-functions-n-variables.html#example-lagrange-hm-gm",
  "type": "Example",
  "number": "4.8.28",
  "title": "The Harmonic Mean Never Exceeds the Geometric Mean.",
  "body": " The Harmonic Mean Never Exceeds the Geometric Mean   Let and let be positive real numbers. Use the method of Lagrange multipliers to prove that that is, , with equality if and only if .    The difficulty is that both sides vary at once. The remedy is to hold the right-hand side still: depends on the numbers only through their product, so it is constant on each surface where that product is constant. Write for that product, fix a constant , and work on on which at every single point. Every choice of positive numbers lies on exactly one such surface, so will be proved if we show that the largest value of on is , and that it is attained only where all the coordinates agree.  Maximizing is the same as minimizing the sum in its denominator, since with and is largest exactly where the positive quantity is smallest. So the problem to solve is: minimize subject to .  First, that minimum exists. The quantity tends to infinity as , because the reciprocal of the smallest coordinate blows up; and on no coordinate can run off to infinity without dragging another one down to zero, since the product of them all stays pinned at . Both ways of drifting off to the edges of therefore drive up without bound, so must attain an absolute minimum at some point of itself. That point is one the method of Lagrange multipliers will find, because has every entry positive on , so is never the zero vector there.  Now apply to and . Differentiating with respect to leaves the product of all the other factors, written below as , where the hat indicates that is omitted from the product. So for each , the equation reads Rearranging, by multiplying through by , restores the missing factor and leaves one spare copy of :   Now must be nonzero for to hold at all, since would read . So and the right-hand side does not depend on . Every coordinate of a Lagrange point is therefore the same, and the constraint pins down their common value: So carries exactly one Lagrange point.  Since the absolute minimum of on exists and must occur at a Lagrange point, that one point is where it occurs. There which is the promised equality. At every other point of the value of is strictly greater than this minimum—a second point achieving the minimum would be a second Lagrange point, and there is only one—so at every other point .  Finally, an arbitrary list of positive numbers lies on for , so the two conclusions of the previous paragraph say exactly that , with equality precisely when . This proves .   "
},
{
  "id": "remark-hm-gm-two-variables",
  "level": "2",
  "url": "sec-lagrange-functions-n-variables.html#remark-hm-gm-two-variables",
  "type": "Remark",
  "number": "4.8.29",
  "title": "For the Curious: the Two-Variable Case and a Picture.",
  "body": " For the Curious: the Two-Variable Case and a Picture  This remark is optional, and nothing later in the course depends on it. It is here for the reader curious about what the inequality just proved actually says. For two numbers it can be checked with nothing but algebra and, better, read off a single picture, along with the arithmetic mean for good measure.  For no calculus is needed at all. Write the two positive numbers as and . Then and since and we may multiply and divide freely without reversing the inequality: where the third line divides through by , using . The last line is true for every choice of and , and it is an equality exactly when , that is, when .  The third line of that chain is worth a second look. It says , so for two numbers the statement is the very same statement as , where is the arithmetic mean. The two-variable case therefore carries the whole chain on its own, without any appeal to .  All three means can be read off a single picture, and the geometric mean is the interesting one. It comes from a fact about right triangles: the altitude drawn from the right angle to the hypotenuse is the geometric mean of the two pieces into which it cuts the hypotenuse. In the right angle is at , the altitude has length , and it splits the hypotenuse into pieces of lengths and . The two small triangles and are both similar to the whole triangle , hence to each other, so matching the short leg of one against the long leg of the other gives   Now lay the two lengths and end to end and draw the semicircle having the resulting segment as its diameter, as in . The radius is , drawn vertically at the center . Any triangle inscribed in a semicircle has a right angle at the point on the arc, so the vertical segment erected where meets is precisely the altitude of : its length is . Finally drop a perpendicular from to the radius , meeting it at . Applying a second time, now to the right triangle with its right angle at , gives , so The chain is now visible rather than computed: because a leg of the right triangle cannot exceed its hypotenuse, and for the same reason in the right triangle . Both become equalities exactly when coincides with , that is, when .  "
},
{
  "id": "fig-hm-gm-altitude",
  "level": "2",
  "url": "sec-lagrange-functions-n-variables.html#fig-hm-gm-altitude",
  "type": "Figure",
  "number": "4.8.30",
  "title": "",
  "body": " The altitude from the right angle of a right triangle is the geometric mean of the two pieces of the hypotenuse. Here the right angle is at , the altitude has length , and it cuts the hypotenuse into pieces of lengths and ; the similar triangles and give .     A=(0,0)  B=(5,0)  C=(4,2)  D=(4,0)         A  B  C  D   a    b    h=\\sqrt{ab}                   "
},
{
  "id": "fig-hm-gm-semicircle",
  "level": "2",
  "url": "sec-lagrange-functions-n-variables.html#fig-hm-gm-semicircle",
  "type": "Figure",
  "number": "4.8.31",
  "title": "",
  "body": " The three means of and in one picture. The semicircle has the segment of length as its diameter, so its radius is the arithmetic mean , drawn in red at the center . The vertical segment erected where meets is the altitude of the inscribed right triangle, so its length is the geometric mean , drawn in blue. The perpendicular from to the radius cuts off the piece , whose length is the harmonic mean , drawn in purple. Since a leg of a right triangle is never longer than its hypotenuse, .     P=(0,0)  Q=(5,0)  O=(2.5,0)  D=(4,0)  C=(4,2)  M=(3.04,0.72)  T=(2.5,2.5)                    C  M   O    D    a    b    A    G    H                      "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
