If your family has lived in England for a few centuries, Alfred the Great is very probably your ancestor. So is William the Conqueror. So, less flatteringly for anyone proud of a royal line, is almost every farmer, servant and fisherman of Alfred's day whose family line has not died out.

This sounds like a genealogist's boast. It is closer to arithmetic. In 1999 the Yale statistician Joseph Chang published a short mathematical paper, ["Recent common ancestors of all present-day individuals"](https://doi.org/10.1239/aap/1029955256), which showed how quickly family trees run into each other once everybody has two parents. His answer was much faster than most people expect, and it has a sharp edge: a little further back, everyone who has descendants today is an ancestor of everyone alive.

This article takes the idea in five steps:

1. **The doubling puzzle**: why every family tree must fold back on itself.
2. **Chang's model**: the simplest version of the question that can be answered exactly.
3. **His two answers**: when the first shared ancestor appears, and when everyone becomes a shared ancestor.
4. **What this means for England**: the dates the model gives, set against English history.
5. **Where the model is too simple**: what real marriage patterns and real DNA say.

## The doubling puzzle

Everyone has two parents, four grandparents and eight great-grandparents. Each generation back doubles the number of places in the family tree. Ten generations back there are 1,024 places. Twenty generations back there are about a million. Thirty generations back, around the time of the Norman Conquest, there are about a billion.

England never had a billion people. In 1086 the Domesday survey implies about 1.7 million. The population rose to about 4.8 million before the Black Death and then fell back to around 2 million by 1400. So the places in anyone's medieval family tree must be filled by the same people over and over. Genealogists call this pedigree collapse. A person's great-great-grandmother may appear in several branches at once, because cousins married.

![Line chart on a log scale. A red line for a person's ancestor slots doubles every 30 years going back from 2025, from 1 today to billions by 1100. A blue line for the population of England stays between about 2 and 5 million in the Middle Ages and rises to 56.5 million today. The red line crosses the blue line about 1400.](/assets/articles/everyones-english-ancestors-slots.svg "Places in one person's family tree against the people available to fill them. Before about 1400 the tree has more places than England had people. Population from Broadberry, Campbell and van Leeuwen (2011) up to 1541 and censuses after, joined by a dashed line; generations taken as 30 years.")

Pedigree collapse tells us that family trees must overlap. It doesn't say how much, or how fast. Two people's trees could overlap a little, or they could share almost everyone. Answering that needs a model.

## Chang's model

Chang made the question as simple as possible. Imagine a population that stays the same size, n people in every generation. Each person picks two parents at random from the generation before. Nobody prefers neighbours, cousins or people of their own class. (The same person can even be picked twice, though in a large population that almost never happens.)

Nobody thinks real people chose partners like this. The point of the model is to find out what the doubling alone forces to happen, before geography, class and migration are added back in. We come back to those at the end.

It helps to compare this with a more familiar question. "Mitochondrial Eve" is the most recent woman from whom everyone alive descends through their mothers only: mother, mother's mother, and so on. Following one parent per generation, lines merge slowly. In the standard one-parent model, with n people in each generation, the wait for a common ancestor of the whole population is about 2n generations, and it varies a great deal from one history to the next. For a million people that is about two million generations.

Following both parents changes the answer completely.

![Log–log chart of generations back against population size. A blue line for one-parent ancestry rises steeply as 2n, reaching 5 million generations for a population of 2.5 million. Gold and red lines for two-parent ancestry barely rise, reaching 38 and 21 generations at 2.5 million.](/assets/articles/everyones-english-ancestors-one-or-two-parents.svg "Generations back to a common ancestor, following one parent (blue) or both parents (red and gold), in Chang's random-mating model. The dotted line marks a population the size of late-medieval England.")

## Chang's two answers

Chang proved two results about populations of this kind. Both hold with near certainty when the population is large.

**The first common ancestor.** Going back in time, a person who is an ancestor of every single person alive today first appears about **log₂ n** generations back. That is the number of times n has to be halved to get down to 1. For a population of a million it is about 20. For a billion it is about 30. Making the population a thousand times bigger adds only ten generations.

**The point of identical ancestors.** Go back further, to about **1.77 log₂ n** generations, and something stranger happens. Every person living then falls into one of two groups. Either they are an ancestor of everyone alive today, or they are an ancestor of nobody alive today. Nobody is an ancestor of only some of us. From this point back, everyone alive today has exactly the same set of ancestors.

About **80%** of the people at that point are in the first group and about 20% in the second. The 20% is the chance that a family line dies out. In the model each person has two children on average, and a line can still die out by chance, as surnames do. A careful calculation puts that chance at about one in five. A line that survives the first few generations spreads until it reaches everybody.

The figure below comes from our own simulation of Chang's model: 40 random histories of a population of 2,000. For each generation back, it shows the share of people who are ancestors of everyone, of some people, or of no one alive in the present generation.

![Stacked area chart over 26 generations back. A grey band, ancestors of no one, holds steady at about 20%. Below it, a beige band, ancestors of some people, fills the rest until generation 11. Then a gold band, ancestors of everyone, rises steeply from generation 12 to about 80% by generation 19, after which beige has gone.](/assets/articles/everyones-english-ancestors-transition.svg "What people n generations back are to the present-day population, averaged over 40 simulated histories of Chang's model with 2,000 people per generation. Dashed lines mark Chang's two limits, 11 and 19 generations.")

The switch from "some" to "everyone" is fast. In our runs the first common ancestor of all appeared at 11 or 12 generations every time, close to log₂ 2,000 ≈ 11. The all-or-nothing point came at 22 to 23 generations on average, a little later than the limit of 19. Chang's own simulations in the paper show the same lag in populations of this size: the second result is approached slowly. The 80% share matched the theory closely.

[Explore the model yourself](/assets/articles/everyones-english-ancestors-explorer/). It draws a fresh random family tree for a population you choose, marks both points, and lets you tap any ancestor to see which present-day people descend from them. It also has a calculator for the English dates in the next section.

## What the model says about England

To apply the results to England we need two numbers: the size of the population and the length of a generation.

The population matters less than it seems, because the answer depends on log₂ n. Doubling the population adds just one generation. Medieval England had between about 1.7 and 4.8 million people, so we take 2.5 million as a middle value. Then log₂ n is about 21 and 1.77 log₂ n is about 38.

The generation length matters more. Thirty years is a common estimate for the average age of parents at a child's birth; plausible values for the past run from about 25 to 33 years.

With 2.5 million people and 30-year generations, counting back from 2025:

- **The first ancestor of everyone** lived about 21 generations back, **around 1390**.
- **The point of identical ancestors** came about 38 generations back, **around 900**, in the reign of Alfred's son Edward the Elder.

Allowing populations from 2 to 4 million and generations from 25 to 33 years, the first date moves between about 1300 and 1500, and the second between about 750 and 1100.

![Timeline from 600 to 2000. A gold band from about 750 to 1100 is labelled 'everyone an ancestor of all or none'. A red band from about 1300 to 1500 is labelled 'first common ancestor of all'. Events marked below: Augustine reaches Kent (597), Alfred wins at Edington (878), Norman Conquest (1066), Magna Carta (1215), Black Death (1348), parish registers begin (1538), first census (1801).](/assets/articles/everyones-english-ancestors-timeline.svg "The model's dates for England, with populations from 2 to 4 million and generations from 25 to 33 years. These are dates in an idealised model, not historical findings; the next sections explain why real dates are probably earlier.")

These dates assume English people chose partners at random from across the country. They did not, so the real dates are probably earlier. The final section looks at how much earlier.

## What follows for English history

If the model is roughly right, several familiar ideas about English ancestry need to change.

### Royal descent is common, not special

Alfred the Great's line survives. His descendant Margaret of Wessex married Malcolm III of Scotland, and their daughter Matilda married Henry I of England. Every English monarch from Henry II onwards descends from them, and so do very many other families. William the Conqueror, too, has huge numbers of living descendants.

Both men lived around or before the point of identical ancestors. In the model, anyone from that time with living descendants is an ancestor of everyone with deep English roots. A claim to descend from Alfred or William is therefore almost certainly true, and tells us nothing that distinguishes one English family from another. The same goes for the ploughman in Wessex in 900 whose line has survived.

### Saxon, Dane and Norman are one family tree

People sometimes describe themselves as of Saxon or Viking or Norman stock. Before the point of identical ancestors, such labels could separate families. After it, they can't. Danish settlers in the Danelaw in the 870s, and the Normans who arrived after 1066, will on the model's logic be ancestors of everyone of long English descent, as long as their lines survived. What differs from person to person is how much of their DNA each ancestor happened to pass down.

### Genealogy is not genetics

Chang's paper is about descent, not genes, and the distinction matters. DNA is passed down in chunks, and the chunks are cut up at each generation. After a dozen or so generations, a person has far more ancestors than chunks of DNA to inherit from them. Most of those ancestors pass on nothing that can be detected in that person.

So being descended from Alfred does not mean carrying any of Alfred's DNA. Commercial DNA tests sample a person's genetic ancestors, a small and partly random subset of their genealogical ancestors. A study of DNA shared across Europe found that people from opposite ends of the continent are still expected to share millions of genealogical ancestors from the last thousand years, even though they share very few genetic ones (Ralph and Coop, 2013).

### Family history ends in everyone

Parish registers were ordered in 1538, and few English families can document many lines before then. Chang's results explain why tracing a tree further back gets less personal. A few centuries before the registers, the honest answer to "who were my ancestors?" becomes "nearly everyone in England then living who has descendants today".

### Plague and population

The Black Death killed nearly half of England's population: about 4.8 million people in 1348 became about 2.6 million by 1351. In the model, a smaller population merges a little faster, by about one generation for each halving, because the timescale depends on log₂ n. The plague ended many family lines. It didn't break the web of shared ancestry; it made the web smaller.

## Where the model is too simple

Chang was clear about the limits. He called applying the result to the whole world's population "an obvious misuse", because people do not mate at random across continents, and suggested that a more uniform population would be a better candidate. England is a more reasonable candidate than the world, but its people did not mix at random either.

- **Marriage was local.** Most people found partners within a few miles of home. A large study of the British population found that genetic clusters still match geography closely, which shows how local marriage was over many centuries (Leslie and colleagues, 2015). Ancestry spreads across a country in steps, from parish to parish, and that takes longer than random mixing.
- **Class and community.** Nobility, gentry and some religious groups married mostly among themselves. That slows mixing too, though never completely: younger sons married down, and lines rose and fell.
- **The population changed.** The model assumes a fixed size. England grew, collapsed after 1348 and grew again. In practice the long medieval centuries, with 2 to 5 million people, matter most for the dates.
- **People came and went.** People with recent immigrant ancestry have their deep ancestors mostly elsewhere. The claims in this article are about people whose ancestors lived in England for many generations. Their web of ancestry joins the webs of other populations further back.

Does structure destroy the result? Probably not. In 2004 Chang and two colleagues, Douglas Rohde and Steve Olson, modelled the whole world with geography, migration and isolated populations built in. Even then, the common ancestor of all living humans lived "just a few thousand years ago" in their models, and the point of identical ancestors came a few thousand years before that ([Rohde, Olson and Chang, 2004](https://doi.org/10.1038/nature02842)). The structure pushed the dates back, but it did not stop the merging.

We know of no equivalent calculation for England alone, so there are no firm dates. The model's dates of around 1400 and around 900 are best read as the earliest likely, with the real ones probably some centuries further back. The broad conclusion is unchanged: everyone of long English descent shares the same ancestors from somewhere in the early Middle Ages, and these ancestors include both kings and almost every commoner of the time whose line survives.

## What was and wasn't checked

The two theorems and the 80% share are Chang's, proved in his 1999 paper; we checked our account of them against the paper itself. The simulation and the figures are our own: 40 runs of Chang's model with 2,000 people, whose results agree with the paper's simulations. The English dates come from putting population estimates and a range of generation lengths into Chang's limit formulas. They are dates in an idealised model, not historical findings. Population figures come from Broadberry, Campbell and van Leeuwen's medieval series and from the censuses. The royal lines described are standard genealogy. Nothing here is peer reviewed.
