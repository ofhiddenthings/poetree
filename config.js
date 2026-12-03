/* ------------------------------------------------------------------
   SETTINGS: the only file you need to edit to connect your site.
   https://docs.google.com/spreadsheets/d/e/2PACX-1vS44qZxrw_ab1hm1asveMD24Wd1mbZch3z3p8aBVBD11EtBmCZ0b_PolY7XCQ9zpgIaHaoaDo2Uuya3/pub?gid=354856485&single=true&output=csv
   ------------------------------------------------------------------ */
const CONFIG = {
  /* The "Publish to web" CSV link of your Public tab (see README.txt, step 5).
     Leave empty to show the sample poems below. */
  sheetCsvUrl: "",

  /* Your Google Form's link, ending in /viewform (README.txt, step 7). */
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfE2Q9Z5hmomPzjHa5MCfhGa8GeExlbuMtiPM_R9scjo2fakA/viewform",

  /* The code Google gives the "Parent" question in a pre-filled link,
     which looks like entry.123456789 */
  formParentField: "entry.1286733289"
};

/* Sample poems so you can see the site working. They disappear
   automatically once sheetCsvUrl is set and the sheet has rows. */
const SAMPLE_POEMS = [
  {id:"0", parent:"", title:"Having a Coke with You", author:"Frank O'Hara",
   poem:"is even more fun than going to San Sebastian, Irún, Hendaye, Biarritz, Bayonne\nor being sick to my stomach on the Travesera de Gracia in Barcelona\npartly because in your orange shirt you look like a better happier St. Sebastian\npartly because of my love for you, partly because of your love for yoghurt\npartly because of the fluorescent orange tulips around the birches\npartly because of the secrecy our smiles take on before people and statuary\nit is hard to believe when I’m with you that there can be anything as still\nas solemn as unpleasantly definitive as statuary when right in front of it\nin the warm New York 4 o’clock light we are drifting back and forth\nbetween each other like a tree breathing through its spectacles\n\nand the portrait show seems to have no faces in it at all, just paint\nyou suddenly wonder why in the world anyone ever did them\nI look\nat you and I would rather look at you than all the portraits in the world\nexcept possibly for the Polish Rider occasionally and anyway it’s in the Frick\nwhich thank heavens you haven’t gone to yet so we can go together for the first time\nand the fact that you move so beautifully more or less takes care of Futurism\njust as at home I never think of the Nude Descending a Staircase or\nat a rehearsal a single drawing of Leonardo or Michelangelo that used to wow me\nand what good does all the research of the Impressionists do them\nwhen they never got the right person to stand near the tree when the sun sank\nor for that matter Marino Marini when he didn’t pick the rider as carefully\nas the horse\n\nit seems they were all cheated of some marvelous experience\nwhich is not going to go wasted on me which is why I’m telling you about it",
   rule:"Have this poem with someone."},
  {id:"0.0", parent:"0", title:"Having \"Having a Coke with You\" with You", author:"Mark Leidner",
   poem:"You asked me if I knew the poem “Having a Coke with You”\nI said I vaguely remembered it but didn’t really\nso you recited it in its entirety. We were walking\nfrom somewhere up by City Hall down toward South Street\nand the whole time you were reciting it I was wondering\n“Was that the last line of the poem?” after each line\nand each time I thought that, I thought it even more\nbecause as the poem got longer the fact that you were reciting it\nfrom memory became incrementally harder to believe\nuntil about two-thirds of the way through the poem\nI stopped thinking about how long it was and just started listening\nwhich I had been, but only a little, because of all that. Anyway\nthen I started listening to it completely, believing\nthe poem itself to be the sole reason you were reciting it\nbut as soon as you finished you started to talk about how\nyou used to think that that poem was just about how\nliberatingly banal being in love with someone was\nbut then you said you’d started to think more recently\nit was more about the idiocy of caring about art at all\nwhen you could spend all that energy caring about someone\nyou loved instead, and you said you were wondering where\nI stood on that question now that I had heard the poem\nand I was as struck by the question as I was stunned\nthat you could so casually recite such a long good poem\nand that you hadn't even recited it primarily to solicit\nappreciation for your recitation so much as to ask\nwhat I thought about what you had thought about it\nthen, versus how you thought about it now, and this was\nwhen I knew I wanted to be with you forever.",
   rule:"Poem must be a limerick or series of limericks."},
  {id:"0.1", parent:"0", title:"Having \"Having a Coke with You\" with Someone Else", author:"Felicity",
   poem:"Lorem ipsum dolor sit amet",
   rule:"Poem must not contain the letter E."},
  {id:"0.0.0", parent:"0.0", title:"There once was a woman from Kansas", author:"Felicity",
   poem:"With whom I shared saccharine stanzas\nBut our love was a hoax\n'Cause when I got us Cokes\nShe asked what the point of the cans was",
   rule:"Write a poem that ends on a question."}
];
