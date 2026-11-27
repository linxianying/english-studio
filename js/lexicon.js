/* Shared English Studio lexicon, built-in Chinese dictionary, speaking scenarios, and demo content */
window.ENGLISH_STUDIO_DATA = (() => {
  const TIER1_RAW = `a able about above across act add afraid after again against age ago agree air all allow almost alone along already also although always am among an and angry animal another answer any anybody anyone anything anywhere appear apple area arm around arrive art as ask at aunt autumn away baby back bad bag ball bank bar base be bear beat beautiful because become bed bedroom before begin behind believe bell belong below beside best better between big bird birth bit black blood blow blue board boat body bone book born both bottle bottom box boy bread break breakfast bridge bright bring brother brown build burn bus business busy but buy by cake call can cap car card care careful carry case cat catch cause center centre century certain chair chance change cheap check cheese chicken child children choice choose church circle city class clean clear climb clock close clothes cloud club coat coffee cold color colour come common company compare complete computer condition continue control cook cool copy corner correct cost could count country course cover cow cross cry cup cut dad dance danger dangerous dark date daughter day dead deal dear death decide deep degree describe desk die different difficult dinner direction dirty discover dish do doctor dog dollar door double down draw dream dress drink drive drop dry duck during each ear early earth east easy eat egg eight either else empty end enemy energy engine enjoy enough enter equal especially even evening ever every everybody everyone everything everywhere exact example except excite excuse exercise expect expensive explain eye face fact fail fair fall family famous far farm fast fat father fear feed feel feeling few field fight fill film final find fine finger finish fire first fish five fix flat floor flower fly follow food foot football for force foreign forest forget form forward four free fresh friday friend friendly from front fruit full fun funny future game garden gas gate general get girl give glad glass go god gold good goodbye govern government grandfather grandmother grass gray great green grey ground group grow guess guest guide gun hair half hall hand happen happy hard hat hate have he head health hear heart heat heavy hello help her here hers herself hi hide high hill him himself his history hit hold hole holiday home hope horse hospital hot hotel hour house how however huge human hundred hungry hurry hurt husband i ice idea if ill imagine important impossible in include increase indeed inside instead interest interesting into introduce invite iron is island it its itself jacket january job join joke journey joy judge july jump june just keep key kick kid kill kind king kitchen knee knife knock know knowledge lady lake land language large last late laugh law lay lazy lead leaf learn least leave left leg lend less lesson let letter level lie life lift light like likely line lion lip list listen little live local lock long look lose lot loud love low luck lucky lunch machine mad magic mail main make man manage many map march mark market marry master match matter may maybe me meal mean meaning meat medicine meet meeting member memory mention message metal meter metre middle might mile milk million mind mine minute mirror miss mistake mix modern moment monday money monkey month moon more morning most mother mountain mouse mouth move movie much mud music must my myself name narrow nation national nature near nearly necessary neck need neighbor neighbour neither nervous net never new news newspaper next nice night nine no nobody noise noisy none noon nor north nose not note nothing notice november now nowhere number nurse nut object ocean october of off offer office officer often oil ok okay old on once one only open opinion opposite or orange order ordinary other our ours ourselves out outside over own page pain paint pair palace pale pan paper parent park part particular party pass past path patient pay peace pen pencil people pepper per perhaps period person personal pet phone photo piano pick picture pie piece pig pink place plan plane plant plastic plate play player pleasant please pleasure plenty pocket poem point police polite pool poor popular position possible post pot potato pound pour power practice practise prepare present president press pretty prevent price pride primary prince princess print prison private prize probably problem produce product program programme promise proper protect proud prove provide public pull punish pupil pure purple purpose push put quarter queen question quick quiet quite rabbit race radio rain raise rat rather reach read ready real realize realise really reason receive recent recognize recognise record red reduce refer refuse regard regular relation remember remove rent repair repeat reply report represent require research rest restaurant result return rice rich ride right ring rise river road rock role roll roof room root rope rose rough round route row royal rub rubber rule run rush sad safe safety sail salad sale salt same sand sandwich satisfy saturday save say scale scene school science scientist scissors score sea search season seat second secret section see seed seem seldom select self sell send sense sentence separate september serious servant serve service set settle seven several sew sex shade shadow shake shall shame shape share sharp she sheep sheet shelf shell shine ship shirt shoe shoot shop shore short should shoulder shout show shower shut sick side sight sign signal silence silent silk silly silver similar simple since sing single sink sir sister sit site situation six size skill skin skirt sky sleep slide slight slip slow small smell smile smoke smooth snake snow so soap social society sock soft soil soldier solid some somebody someone something sometimes somewhere son song soon sorry sort sound soup sour south space speak special speech speed spell spend spill spin spirit spite split spoon sport spot spread spring square stage stair stamp stand standard star start state station stay steal steam steel step stick stiff still stomach stone stop store storm story stove straight strange stranger stream street strength stretch strict strike string strong structure struggle student study stuff stupid style subject succeed success such sudden suffer sugar suggest suit suitable summer sun sunday supper supply support suppose sure surface surprise surround sweet swim swing sword symbol system table tail take tale talk tall tank tap tape target task taste tax tea teach teacher team tear tell ten tend tennis tent term terrible test text than thank that the theater theatre their theirs them themselves then there therefore these they thick thief thin thing think third thirst thirsty thirteen thirty this thorough though thought thousand thread threat three throat through throw thumb thursday thus ticket tidy tie tiger tight till time tin tiny tip tire tired title to today toe together toilet tomorrow ton tongue tonight too tool tooth top topic total touch tough tour toward towards towel tower town toy track trade tradition traffic train translate transport trap travel tray treat tree tremble trend trial tribe trick trip trouble trousers truck true trust truth try tuesday tune turn twelve twenty twice twin two type typical ugly umbrella uncle under understand uniform union unit unite universe university unless until up upon upper upset upstairs urban urge us use useful usual valley value variety various vegetable vehicle very victory video view village violence violent violin visit visitor voice volume vote wage wait wake walk wall want war warm warn wash waste watch water wave way we weak wealth wear weather wedding wednesday week weekend weigh weight welcome well west wet what whatever wheel when whenever where wherever whether which while whip whisper whistle white who whole whom whose why wide wife wild will win wind window wine wing winter wire wise wish with within without wolf woman wonder wonderful wood wooden wool word work worker world worry worse worst worth would wound wrap write writer wrong yard year yellow yes yesterday yet you young your yours yourself youth zero zoo`;

  const TIER2_RAW = `abandon ability abroad absence absent absolute absorb abstract abuse academic accept access accident accompany accomplish account accurate accuse achieve acid acknowledge acquire adapt addition additional address adequate adjust administration admire admit adopt adult advance advantage adventure advertise advice advise affair affect afford agency agent aggressive agriculture ahead aid aim aircraft airline alarm album alcohol alert alien alike alive allege alliance allocate ally alter alternative altogether amateur amaze ambition ambulance amend amount amuse analysis analyze analyse ancestor ancient angle ankle anniversary announce annoy annual anticipate anxiety anxious apart apartment apologize apologise apparent appeal appetite applaud apply appoint appreciate approach appropriate approval approve approximately architect architecture archive argue argument arise armed army arrange arrangement arrest arrival arrow article artificial artist aside asleep aspect assault assert assess asset assign assist assistance assistant associate association assume assure astonish athlete atmosphere attach attack attain attempt attend attention attitude attorney attract attraction attractive attribute auction audience author authority auto automatic available avenue average avoid await awake award aware awareness awesome awful awkward axis bachelor background bacon bacteria badge badly bake balance balcony bald ballet balloon ballot ban banana band bang banner bare barely bargain bark barn barrel barrier baseball basement basic basin basis basket basketball bat bath bathroom battery battle bay beach beam bean beard beast beauty behalf behave behavior behaviour belly belt bench bend beneath benefit berry bet betray beyond bias bible bicycle bid bike bill billion bind biology birthday biscuit bishop bite bitter blade blame blank blanket blast blaze bleed blend bless blind blink block blond blonde bloom blossom blouse boast boil bold bolt bomb bond bonus booking boom boost boot border bore boring borrow boss bother bounce bound boundary bow bowl bracket brain brake branch brand brass brave breach breakdown breath breathe breed breeze brew brick bride brief briefly brighten brilliant brim broadcast bronze brook broom brow bruise brush bubble buck bucket bud budget buffalo bug bulb bulk bull bullet bunch bundle burden bureau burial burst bury bush butcher butter butterfly button buyer buzz cab cabin cabinet cable cafe cage calculate calendar calf calm camel camera camp campaign campus canal cancel cancer candidate candle candy cane cannon canoe canvas capable capacity cape capital captain capture carbon career careless cargo carpet carriage carrier carrot cart cartoon carve cascade cash casino cast castle casual catalog catalogue category cater cathedral cattle caution cautious cave cease ceiling celebrate celebration celebrity cell cellar cement cemetery census ceramic cereal ceremony certainty certificate chain chairman chalk challenge chamber champion championship channel chaos chap chapel chapter character characteristic characterize characterise charge charity charm chart charter chase chat cheat cheek cheer cheerful chef chemical chemistry cheque cherry chest chew chick chief childhood chilly chimney chin china chip chocolate choir choke chop chord chorus chosen chronic chunk cigar cigarette cinema circuit circular circulate circumstance circus cite citizen citizenship civil civilian civilization civilize claim clamp clan clap clarify clash clasp classic classical classify classroom clause claw clay clerk clever click client cliff climate climax cling clinic clip cloak clog clone closet cloth clothe clothing clown clue clumsy cluster clutch coach coal coalition coarse coast coastal cock cocktail cocoa code coffin coil coin coincide collar colleague collect collection collective collector college collision colonel colony colorful colourful column comb combat combination combine comedy comfort comfortable comic command commander comment commerce commercial commission commit commitment committee commodity commonly communicate communication communist community compact companion comparable comparative comparison compartment compass compel compensate compete competition competitive competitor complain complaint complement complex complexity complicate complicated component compose composition compound comprehensive compress comprise compromise compute conceal concede conceive concentrate concentration concept concern concert conclude conclusion concrete condemn conduct conference confess confidence confident confine confirm conflict confront confuse confusion congratulate congress connect connection conquer conscience conscious consciousness consensus consent consequence conservation conservative consider considerable consideration consist consistent console constant constitute constitution construct construction consult consultant consume consumer consumption contact contain container contemporary contend content contest context continent continual continuous contract contrast contribute contribution controversial controversy convenience convenient convention conventional conversation convert convey convict conviction convince cookie cooperate cooperation coordinate cop cope copper copyright coral cord core cork corn corporate corporation correspond corridor corrupt corruption cosmetic cosmic costume cottage cotton couch cough council counsel counter counterpart countless county couple courage court courtesy cousin coverage coward cozy crack cradle craft cram crane crash crate crawl crazy cream create creation creative creator creature credit creek creep crew cricket crime criminal cripple crisis crisp criterion critic critical criticism criticize crop crossing crow crowd crown crucial crude cruel cruise crumb crumble crunch crush crust crystal cube cucumber cue cuff cultivate culture cupboard cure curiosity curious curl currency current curry curse curtain curve cushion custom customer customs cute cycle cylinder daily dairy dam damage damp dare daring darkness darling dart dash data database dawn daylight dazzle deadly deaf dealer dean debate debris debt decade decay december decent decision deck declare decline decorate decrease dedicate deed deeply deer defeat defend defendant defense defence defensive deficit define definite definitely definition delay delegate delete deliberate delicate delicious delight deliver delivery demand democracy democrat democratic demonstrate denial dense density dental dentist deny depart department departure depend dependent depict deploy deposit depress depression depth deputy derive descend description desert deserve design designer desire desktop desperate despite dessert destination destiny destroy destruction detail detect detective detector determination determine devastate develop development device devil devise devote diagram dial dialog dialogue diamond diary dice dictate dictionary diet differ difference differently difficulty dig digest digital dignity dilemma dilute dim dimension diminish dine dining dip diplomat direct directly director directory disable disadvantage disagree disappear disappoint disaster disc discard discipline disclose discount discourage discourse discovery discreet discriminate discuss discussion disease disguise disgust dishonest disk dismiss disorder display disposal dispose dispute disrupt dissolve distance distant distinct distinction distinguish distract distress distribute distribution district disturb ditch dive diverse diversity divide divine division divorce dizzy dock doctrine document documentary dodge doll domain domestic dominant dominate donate donation donkey donor doom doorstep dosage dose dot doubt dough dove downward doze dozen draft drag dragon drain drama dramatic drastically drawer dread dreamer drift drill drinker drip driver drought drown drug drum drunk dual due duke dull dumb dump dune duplicate durable duration dusk dust duty dwarf dye dynamic eager eagle earl earn earnest earnings earring earthquake ease easily eastern echo economic economics economist economy edition editor editorial educate education educator effect effective effectively efficiency efficient effort ego eighteen eighty elaborate elbow elder elderly elect election electric electrical electricity electronic elegant element elementary elephant elevate elevator eleven eligible eliminate elite elsewhere email embark embarrass embassy embed embrace emerge emergency emission emotion emotional emperor emphasis emphasize empire employ employee employer employment empower enable enact enclose encounter encourage endless endorse energetic enforce engage engine engineer enhance enormous ensure enterprise entertain entertainment enthusiasm enthusiastic entire entirely entitle entity entrance entry envelope environment environmental envy episode equally equation equip equipment equivalent era erase erect erode error escape escort essay essence essential establish establishment estate estimate eternal ethic ethical ethnic evaluate evaporate eve event eventually eventual evidence evident evil evolution evolve exactly exaggerate exam examine exceed excel excellent exception excess excessive exchange excitement exclude exclusive execute executive exempt exhaust exhibit exhibition exist existence exit exotic expand expansion expectation expedition expel expense experience experiment expert expertise expire explanation explicit explode exploit explore explosion explosive export expose exposure express expression extend extension extensive extent exterior external extinct extra extract extraordinary extreme extremely eyebrow eyelash eyelid fabric fabulous facility faction factor factory faculty fade failure faint fairly fairy faith faithful fake false fame familiar famine fan fancy fantastic fantasy fare farewell farmer fascinate fashion fashionable fasten fatal fate fatigue fault favor favour favorable favourite fax fearful feast feat feather feature february federal fee feedback fellow female feminine fence ferry fertile festival fetch fever fiber fibre fiction fierce fifteen fifth fifty fig fighter figure filter filth finally finance financial finding finite fireman fireplace firm firmly fiscal fisherman fist fit fitness fixture flag flame flank flap flare flash flask flatter flavor flavour flaw flea flee fleet flesh flex flexible flick flight fling flip float flock flood flour flourish flow flu fluctuate fluent fluid flush flute flutter foam focus fog fold folk follower fond font foolish footage footstep forecast forehead foreigner forever forge forgive fork formal format formation former formula forth fortunate fortunately fortune forty forum fossil foster foul foundation founder fountain fourteen fourth fox fraction fragment frame framework frank fraud freedom freely freeze freight frequent frequently friction fridge friendship fright frighten frog frontier frost frown frozen fry fuel fulfill fully function fund fundamental funeral fur furious furnace furnish furniture further furthermore fury fuse fusion fuss gain galaxy gallery gallon gallop gamble gang gap garage garbage garlic garment gasoline gasp gather gauge gay gaze gear gem gender gene generally generate generation generous genetic genius gentle gentleman genuine geography geology geometry germ gesture ghost giant gift gifted giggle ginger giraffe glacier glance glare gleam glide glimpse glitter global globe gloomy glorious glory glove glow glue goal goat goddess golden golf goods goose gorgeous gospel gossip governor gown grab grace graceful grade gradual gradually graduate grain gram grammar grand grandchild granddaughter grandparent grandson grant grape graph grasp grateful grave gravel gravity gravy graze grease greatly greed greedy greenhouse greet greeting grief grieve grill grin grind grip groan grocery groom groove gross grove growth grumble grunt guarantee guard guardian guidance guideline guilt guilty guitar gulf gum guru gut guy gym habit habitat hail haircut hallway halt ham hamburger hammer handful handicap handle handsome hang happily happiness harbor harbour harden hardly hardship hardware harm harmful harmless harmony harness harp harsh harvest haste hasten hasty hatch hatred haul haven hawk hay hazard headache headline headquarters heal healthy heap hearing heater heaven hedge heel height heir helicopter hell helmet helpful helpless hence hen herb herd heritage hero heroic heroin hesitate hesitation highlight highly highway hike hint hip hire historian historic historical hive hobby hockey holder homeland homeless homemade homework honest honesty honey honor honour hook hop hopeful hopeless horizon horizontal horn horrible horror hose host hostage hostile hound household hover howl hug huh humanity humble humor humour hunter hurdle hurl hurricane hush hut hybrid hygiene hymn hypothesis iceberg icon icy ideal identical identify identity ideology idiom idiot idle idol ignore illegal illness illusion illustrate image imaginary imagination imitate immediate immediately immense immigrant immigration immune impact impair impart impatient implement implication imply import importance impose impress impression impressive imprison improve improvement impulse inadequate incentive inch incident incline including income incorporate increasingly incredible independence independent index indicate indication indicator indirect individual indoor induce indulge industrial industry infant infect infection infer inferior infinite inflation influence inform informal information infrastructure ingredient inhabit inhabitant inherit initial initially initiate initiative inject injure injury ink inland inn inner innocent innovation input inquire inquiry insect insert insight insist inspect inspection inspector inspiration inspire install installation instance instant instantly instinct institute institution instruct instruction instructor instrument insult insurance insure intact integrate integrity intellect intellectual intelligence intelligent intend intense intensity intensive intent intention interact interaction interfere interior intermediate internal international internet interpret interpretation interrupt interval intervene interview intimate introduction invade invasion invent invention invest investigate investigation investment investor invisible invitation involvement inward irony isolate issue item ivory jail jam jar jaw jazz jealous jeans jelly jerk jet jewel jewelry jog joint jolly journal journalism journalist journey joyful judgment judicial jug juice juicy junction jungle junior junk jury justice justify keeper kernel kettle keyboard kidnap kidney killer kilogram kilometer kilometre kin kindness kingdom kiss kit kite kitten kneel knight knit knob knot lab label labor labour lace lack lad ladder lag lamb lame lamp landing landlord landmark landscape lane lantern lap laptop largely laser lately later latest latter laughter launch laundry lava lawn lawsuit lawyer layer layout leader leadership league leak lean leap learning lease leather lecture legacy legal legend legislation legitimate leisure lemon length lens leopard lessen lever levy liability liable liar liberal liberty library license licence lick lid lieutenant lifetime lighten lightning likewise limb lime limit limitation limited limp linear linen liner link liquid liquor literacy literal literally literary literature liter litre litter lively liver livestock living load loaf loan lobby locate location lock lodge loft log logic logical lonely loop loose loosen loot lord lorry loss lotion lounge lousy lovely lover lower loyal loyalty luggage lumber lump lunar lung lush luxury lyric machinery magazine magical magnet magnificent maid mainly mainland maintain maintenance major majority makeup male mall mammal management manager mandate maneuver mango manner mansion manual manufacture manuscript maple marathon marble margin marine marketing marriage married marsh marshal martial mask mass massacre massive mat mate material math mathematics mature maximum mayor maze meadow meanwhile measure measurement mechanic mechanical mechanism medal media medical medication medieval medium melody melon melt membership memorial mend mental mentality menu merchant mercy mere merely merge merit merry mesh messenger method metric metropolitan mice micro microphone microscope microwave midday midnight midst mighty migrate mild military mill millimeter mimic mineral mingle miniature minimal minimize minimum minister ministry minor minority mint minus miracle misery missile missing mission mist mixture moan mob mobile mock mode model moderate modern modest modify module moist moisture mold molecule mom momentum monetary monitor monster monthly monument mood moral morale moreover mortal mortar mosaic mosque mosquito moss mostly motel motion motivate motive motor motorcycle motto mount movement mow muddy mug multiple multiply municipal murder murmur muscle museum mushroom musical musician mustard mute mutual mystery mystic myth nail naked nap napkin narrative nasty native natural naturally naval navigate navy nearby neat necessarily necklace needle negative neglect negotiate negotiation nephew nerve nest network neutral nevertheless newly newsletter nick nickname niece nightmare nineteen ninety ninth nitrogen noble nod nominate nonetheless nonsense noodle norm normal normally northern notable notebook notify notion noun nourish novel novelty nowadays nuclear nude nuisance numb numerous nursery nutrition nylon oak oar oasis oat oath obey objection objective obligation oblige observe observer obsession obstacle obtain obvious obviously occasion occasional occupy occur odd odds odor odour offend offense offence offensive official offset olive olympic omit onion online onto onward ooze opening opera operate operation operator opponent opportunity oppose opposition opt optical optimism optimistic option oral orbit orchard orchestra ore organ organic organism organization organize orient origin original originally ornament orphan orthodox otherwise ought ounce outcome outdoor outer outfit outing outlet outline outlook output outrage outstanding oval oven overall overcome overflow overhead overlap overlook overnight overseas oversee overtake overthrow overwhelm owe owl owner ownership ox oxygen oyster pace pack package packet pad paddle painful painter painting palm pancake panda panel panic pants papa parade paradise paragraph parallel paralyze parcel pardon parish parking parliament partial partially participant participate particle particularly partly partner partnership passage passenger passion passionate passive passport pasta paste pastime pastry pat patch patent patience patrol patron pattern pause pave paw payment pea peaceful peach peak peanut pear pearl peasant pebble peculiar pedal peel peer peg penalty pending penetrate penguin penny pension perceive percent percentage perception perch perfect perfectly perform performance performer perfume period periodic permanent permission permit personal personality personally personnel perspective persuade persuasion pest petal petition petrol petty phase phenomenon philosophy photograph photographer photography phrase physical physician physics pickle picnic pier pierce pigeon pile pillar pillow pilot pin pinch pine pineapple pint pioneer pipe pirate pit pitch pity pizza plague plain planet plank plantation plaster platform player playground plea plead pledge plot plow plug plum plumber plump plunge plural plus plush pod poet poetic poetry poison poke polar pole policeman policy polish political politician politics poll pollute pollution polo pond pony pop pope popularity population porch pork port portable porter portion portrait pose positive possess possession possibly postage poster postpone potential pottery pouch poultry poverty powder powerful practical praise pray prayer preach precede precious precise precision predict prefer preference pregnant preliminary premier premise premium prescribe presence presentation preserve preside pressure presumably presume pretend prevail previous previously prey priest primary prime primitive principal principle printer prior priority prisoner privacy privilege pro probe procedure proceed process procession proclaim production productive profession professional professor profile profit program progress prohibit project prominent promote prompt prone pronounce proof propaganda properly property prophecy prophet proportion proposal propose prose prosecute prospect prosper prosperity protection protein protest province provision proximity pub publication publicity publish publisher pudding puddle puff pulse pump pumpkin punch punctual punishment puppet puppy purchase purse pursue pursuit puzzle pyramid qualify quality quantity quarrel quartz queer quench query quest queue quickly quietly quilt quiz quota quote racial rack radar radiation radical radish radius raft rag rage raid rail railroad railway rainbow rake rally ram ranch random range rank rapid rapidly rare rarely rash rat rate ratio rational rattle raw ray razor react reaction reader readily reading realistic reality realm reap rear reasonable rebel rebellion rebuild recall receipt recently reception recipe recipient reciprocal recite reckon recommend recommendation recover recovery recreation recruit rectangle recur recycle redeem reduction reed reef reel reference refine reflect reflection reform refresh refrigerator refuge refugee refund regardless regime region regional register regret regularly regulate regulation rehearsal rehearse reign reinforce reject relate relationship relative relatively relax release relevant reliable relief relieve religion religious rely remainder remains remark remarkable remedy remind remote removal renew repair repeated replace reporter representative reproduce republic reputation request requirement rescue researcher resemble reservation reserve reservoir reside resident resign resist resistance resolve resort resource respect respective respond response responsibility responsible restore restriction resume retail retain retire retirement retreat reveal revenge revenue reverse review revise revision revive revolt revolution revolutionary reward rhythm rib ribbon rid riddle rider ridge ridiculous rifle rim rinse riot rip ripe ripple risky ritual rival roar roast rob robbery robe robot robust rocket rod romance romantic rot rotten roughly routine rubbish ruby rude rug rugby ruin ruler rumor rumour runner rural rust rusty ruth sack sacred sacrifice saddle sadly sadness safely sailor saint sake salary salmon salon salty salute sample sanction sandal sane sanity santa satellite satin satisfaction sauce saucer sausage savage saving saying scan scandal scar scarce scarcely scare scarf scatter scenario scenery scent schedule scheme scholar scholarship scientific scold scoop scope scout scramble scrap scrape scratch scream screen screw script scrub sculpture seal seam secondary secretary sector secular secure security seek segment seize selection selfish seller semester senate senator senior sensation sensible sensitive sentiment separation sequence series seriously sermon serpent server session setting settlement seventeen seventy severe severely sexual shabby shaft shallow shark sharpen shatter shave shaw shed sheer shelter shepherd sheriff shield shift shiny shiver shock shopping shortage shortly shorts shove shovel shred shriek shrill shrimp shrine shrink shrug shuttle shy sibling sidewalk sideways siege sigh signature significance significant similarly simplicity simplify simply simulate simultaneous sin sincere singer sip siren situate sixteen sixty skate skeleton sketch ski skilled skillful skim skip skull slab slack slam slap slash slate slaughter slave slavery sled sleeve slender slice slick slightly slim slime sling slipper slippery slit slogan slope slot slowly slum slump sly smack smart smash snack snail snake snap snare snatch sneak sneeze sniff snore snout soak soap soar sob soccer socialism socket soda sodium sofa soften software solar sole solidarity solitary solo solution solve somehow somewhat sophisticated sore sorrow soothe sour southern souvenir sow spacecraft spade span spare spark sparkle sparrow spatial spawn speaker spear special specialist specialty species specific specifically specify specimen spectacle spectacular spectrum speculate sphere spice spicy spider spine spiral spiritual spit splash splendid split spoil spoke spokesman sponge sponsor spouse spray sprinkle sprint sprout spur spy squad squash squat squeak squeeze squid stab stability stable stack stadium staff stagger stain stair stake stale stalk stall standing standpoint staple stare startle starve statement static stationary statistics statue status steady steak steep steer stem stereo stern stew sticky stimulate sting stink stir stitch stock stocking stomach stone stool stoop storage stout stove straightforward strain strand strap strategy straw strawberry stray streak strengthen stress strictly stride striking strip stripe stroke stroll strongly structure stubborn stuck studio stumble stump stun stunt sturdy subjective submarine submit subsequent subsidy substance substantial substitute suburb subway successful successfully succession successor suck suddenly sue sufficient suggestion suicide suite sum summarize summary summit summon sunflower sunlight sunny sunrise sunset sunshine super superb superior supermarket supervise supplement supreme surely surf surface surge surgeon surgery surname surplus surrender survey survival survive survivor suspect suspend suspicion suspicious sustain swallow swamp swan swap swarm sway swear sweat sweater sweep swell swift switch sympathetic sympathy symphony symptom syndrome synonym syntax synthesis synthetic syrup systematic tablet tackle tact tag tailor talent tame tan tangle tariff tasty tattoo tavern taxi tease technical technique technology teen teenager teeth telegraph telephone telescope television temper temperature temple temporary tempt temptation tenant tendency tender tense tension tenth terminal terminate terrace terrain terrific terrify territory terror terrorism terrorist testify testimony textbook textile texture thankful thanks thaw theatrical theft theme theology therapy thereby thermal thermometer thesis thigh thorn thoroughly thoughtful threshold thrift thrill thrive throat throne throng throughout thrust thunder tick ticket tickle tide tier tighten tile tilt timber timely timid tiptoe tissue toad toast tobacco toil toilet token tolerate toll tomato tomb torch torment tornado torpedo torrent tortoise toss totally tourism tourist tournament tow toxic trace tract tractor trademark traditional tragedy tragic trail trailer trainer training trait traitor tram tramp trample trance transact transaction transfer transform transit transition translate translation transmit transparent trash trauma tray tread treasure treasury treatment treaty trek tremendous trench triangle tribute trick trickle trigger trim trio triple triumph trolley troop trophy tropical trot trough trout truly trumpet trunk tub tube tuck tuft tug tulip tumble tummy tumor tuna tune tunnel turban turf turkey turnip turtle tutor twilight twinkle typically tyrant ultimate ultimately unable unanimous uncover undergo undergraduate underground underline underlying underneath understanding undertake undo undoubtedly uneasy unemployment unexpected unfair unfold unfortunate unfortunately unhappy unify union unique unity universal unjust unknown unlike unlikely unlimited unload unlock unlucky unnecessary unpack unpleasant unravel unreal unreasonable unrest unsafe unsatisfactory unusual unwilling update upgrade uphold upright uproar upside upstream upward urgent usage useless user usually utensil utility utilize vacant vacation vaccinate vacuum valid valuable valve van vanity vapor vapour variable variation vary vase vast vat vault vegetarian vegetation veil vein velocity velvet vendor veneer venom vent venture venue verb verbal verdict verge verify versatile verse version versus vertical vessel vest veteran veto via viable vibrant vibrate vice vicinity victim viewpoint vigour viking villa village villain vine vinegar vineyard vintage violate violation violet virgin virtual virtue virus visa visible vision visual vital vitamin vivid vocabulary vocal vocation vodka vogue voice void volcano volley volt voltage voluntary volunteer vomit voter vouch vow vowel voyage vulgar wade wafer waffle wag wage wagon waist waiter waitress waive wallet walnut wander ward warden wardrobe ware warehouse warfare warmth warning warp warrant warrior wasp waterfall waterproof wax weaken weakness wealthy weapon weave web wedge weed weekday weekend weekly weep weird weld welfare western whale wharf wheat whereas whereby whine whirl whisk whisker whisky wicked widely widen widespread widow width wild wilderness wildlife willing willow windy wink winner wipe wisdom wit witch withdraw withhold witness witty wizard wobble womb workshop worldwide worm worn worship worthless worthy wrath wreath wreck wrench wrestle wriggle wring wrinkle wrist wrought yacht yarn yawn yearly yeast yell yelp yoga yogurt yolk youngster zebra zest zigzag zinc zip zone zoom`;

  const LITERARY_B2_KEEP = new Set([
    "abyss","ambivalent","apprehensive","austere","bleak","clamor","clandestine","compel","conceal","contempt",
    "deceive","decree","deem","defy","despair","dismal","distort","dreary","dwell","dwindle","elusive","endure",
    "ephemeral","erratic","evade","exile","falter","feeble","fervent","fickle","flinch","forbid","forlorn",
    "forsake","fragile","frenzy","futile","gaunt","ghastly","gloom","grim","grimace","grotesque","haughty",
    "haunt","heave","heed","hinder","hollow","humble","imminent","impetuous","implore","incessant","indifferent",
    "indignant","inevitable","inflict","inherent","insidious","intricate","keen","languid","linger","loathe",
    "loom","lure","malice","meager","melancholy","menace","mirth","mourn","murky","mutter","naive","notorious",
    "obscure","obstinate","ominous","oppress","palpable","parch","pensive","peril","perish","perplex","persist",
    "plausible","plight","plunge","ponder","precarious","prejudice","profound","prolong","prone","provoke",
    "proximity","prudent","quell","quiver","ravenous","reckless","reckon","relent","reluctant","remorse",
    "render","reproach","resent","resolute","restrain","reticent","revere","rigid","ruthless","sardonic",
    "scorn","scrutiny","serene","sever","shabby","shatter","shrewd","shudder","sinister","skeptical","slumber",
    "smolder","sneer","solemn","solitary","somber","soothe","sordid","spontaneous","stark","startle","steadfast",
    "stern","stifle","strife","strive","subdue","subtle","sullen","summon","superficial","suppress","surrender",
    "taint","tedious","tenacious","tentative","thwart","timid","toil","torment","tranquil","treacherous",
    "tremor","trivial","tumult","turmoil","uncanny","undermine","unprecedented","unravel","unwary","utmost",
    "utter","vague","vain","vanish","vehement","venerable","vengeance","verge","vicious","vigor","vile",
    "vivid","void","vulnerable","wary","weary","whim","wicked","wield","wince","wither","woe","wrath",
    "wretched","yearn","yield","zeal"
  ]);

  const IRREGULAR = {
    abode:"abide",arisen:"arise",arose:"arise",ate:"eat",awoke:"awake",awoken:"awake",bade:"bid",beaten:"beat",
    became:"become",befallen:"befall",befell:"befall",began:"begin",begun:"begin",beheld:"behold",bent:"bend",
    bereft:"bereave",besought:"beseech",bidden:"bid",bit:"bite",bitten:"bite",bled:"bleed",blew:"blow",blown:"blow",
    bore:"bear",borne:"bear",bought:"buy",bound:"bind",bred:"breed",broke:"break",broken:"break",brought:"bring",
    built:"build",burnt:"burn",came:"come",caught:"catch",children:"child",chose:"choose",chosen:"choose",
    clad:"clothe",clung:"cling",crept:"creep",dealt:"deal",did:"do",done:"do",drank:"drink",drawn:"draw",
    dreamt:"dream",drew:"draw",driven:"drive",drove:"drive",drunk:"drink",dug:"dig",dwelt:"dwell",eaten:"eat",
    fallen:"fall",fed:"feed",feet:"foot",fell:"fall",felt:"feel",fled:"flee",flew:"fly",flung:"fling",flown:"fly",
    forbade:"forbid",forbidden:"forbid",forgave:"forgive",forgiven:"forgive",forgot:"forget",forgotten:"forget",
    forsaken:"forsake",forsook:"forsake",fought:"fight",found:"find",froze:"freeze",frozen:"freeze",gave:"give",
    geese:"goose",given:"give",gone:"go",got:"get",gotten:"get",grew:"grow",ground:"grind",grown:"grow",had:"have",
    heard:"hear",held:"hold",hid:"hide",hidden:"hide",hung:"hang",kept:"keep",knelt:"kneel",knew:"know",
    known:"know",laid:"lay",lain:"lie",leant:"lean",leapt:"leap",learnt:"learn",led:"lead",left:"leave",
    lent:"lend",lit:"light",lost:"lose",made:"make",meant:"mean",men:"man",met:"meet",mice:"mouse",
    mistaken:"mistake",mistook:"mistake",overcame:"overcome",overtaken:"overtake",overthrew:"overthrow",
    overthrown:"overthrow",overtook:"overtake",paid:"pay",proven:"prove",ran:"run",rang:"ring",ridden:"ride",
    risen:"rise",rode:"ride",rose:"rise",rung:"ring",said:"say",sang:"sing",sank:"sink",sat:"sit",saw:"see",
    seen:"see",sent:"send",shaken:"shake",shook:"shake",shone:"shine",shot:"shoot",shown:"show",shrank:"shrink",
    shrunk:"shrink",slain:"slay",slept:"sleep",slew:"slay",slid:"slide",slung:"sling",slunk:"slink",smelt:"smell",
    smitten:"smite",smote:"smite",sold:"sell",sought:"seek",sown:"sow",sped:"speed",spelt:"spell",spent:"spend",
    spilt:"spill",spoke:"speak",spoken:"speak",sprang:"spring",sprung:"spring",spun:"spin",stolen:"steal",
    stole:"steal",stood:"stand",striven:"strive",strode:"stride",strove:"strive",struck:"strike",stricken:"strike",
    strung:"string",stuck:"stick",stung:"sting",stank:"stink",stunk:"stink",sung:"sing",sunk:"sink",swam:"swim",
    swept:"sweep",swollen:"swell",swore:"swear",sworn:"swear",swum:"swim",swung:"swing",taken:"take",taught:"teach",
    teeth:"tooth",thought:"think",threw:"throw",thriven:"thrive",throve:"thrive",thrown:"throw",told:"tell",
    took:"take",tore:"tear",torn:"tear",trod:"tread",trodden:"tread",understood:"understand",undertook:"undertake",
    undertaken:"undertake",underwent:"undergo",undergone:"undergo",undid:"undo",undone:"undo",upheld:"uphold",
    was:"be",were:"be",went:"go",wept:"weep",withdrawn:"withdraw",withdrew:"withdraw",withheld:"withhold",
    withstood:"withstand",woke:"wake",woken:"wake",women:"woman",won:"win",wore:"wear",worn:"wear",wove:"weave",
    woven:"weave",written:"write",wrote:"write",wrung:"wring"
  };

  const BUILTIN_ZH_DICT = {
    abyss:"n. 深渊；无底洞",ambivalent:"adj. 矛盾心理的；摇摆不定的",apprehensive:"adj. 忧虑的；担心的",
    austere:"adj. 严峻的；朴素的；简朴的",balustrade:"n. 栏杆；扶手",bleak:"adj. 荒凉的；阴冷的；黯淡的",
    clamor:"n./v. 喧闹；吵嚷；强烈要求",clandestine:"adj. 秘密的；暗中的",compel:"v. 强迫；迫使",
    conceal:"v. 隐藏；隐瞒",contemplate:"v. 沉思；注视；考虑",contempt:"n. 轻蔑；鄙视",
    deceive:"v. 欺骗；蒙蔽",decree:"n./v. 法令；裁定；颁布",deem:"v. 认为；视为",
    defy:"v. 违抗；蔑视；使不能",desolate:"adj. 荒凉的；孤寂的",despair:"n./v. 绝望",
    devotion:"n. 挚爱；忠诚；奉献",dismal:"adj. 阴沉的；凄凉的；惨淡的",distort:"v. 扭曲；歪曲",
    dreary:"adj. 沉闷的；枯燥的；阴郁的",dwell:"v. 居住；细想；老想着",dwindle:"v. 逐渐减少；缩小",
    eccentric:"adj./n. 古怪的；怪人",eloquent:"adj. 雄辩的；有说服力的",elusive:"adj. 难以捉摸的；难懂的",
    endure:"v. 忍耐；持久",enigmatic:"adj. 神秘的；费解的",ephemeral:"adj. 短暂的；朝生暮死的",
    erratic:"adj. 不稳定的；古怪的",evade:"v. 逃避；规避",exile:"n./v. 流放；放逐",
    exquisite:"adj. 精致的；剧烈的；敏锐的",falter:"v. 动摇；支吾；蹒跚",feeble:"adj. 虚弱的；微弱的",
    fervent:"adj. 炽热的；热切的",fickle:"adj. 善变的；薄情的",flicker:"v./n. 闪烁；摇曳",
    flinch:"v. 畏缩；退缩",forbid:"v. 禁止；不许",forlorn:"adj. 凄凉的；孤独无助的",
    formidable:"adj. 令人敬畏的；难以对付的",forsake:"v. 抛弃；放弃",fragile:"adj. 脆弱的；易碎的",
    frenzy:"n. 狂乱；狂暴",futile:"adj. 徒劳的；无用的",gaunt:"adj. 憔悴的；瘦骨嶙峋的",
    ghastly:"adj. 可怕的；苍白如鬼的",gilded:"adj. 镀金的；浮华的",gloom:"n. 阴暗；忧郁",
    gregarious:"adj. 爱交际的；群居的",grim:"adj. 冷酷的；严峻的；可怕的",grimace:"n./v. 做鬼脸；痛苦的表情",
    grotesque:"adj. 怪诞的；荒唐的",harrowing:"adj. 令人痛心的；悲惨的",haughty:"adj. 傲慢的；目中无人的",
    haunt:"v. 萦绕；常出没于；使苦恼",heave:"v. 举起；起伏；发出（叹息）",heed:"v./n. 注意；留心",
    hinder:"v. 阻碍；妨碍",hollow:"adj. 空心的；空洞的；虚伪的",humble:"adj. 谦逊的；卑微的",
    imminent:"adj. 即将发生的；迫在眉睫的",impeccable:"adj. 无可挑剔的；完美的",imperceptible:"adj. 难以察觉的；微小的",
    impetuous:"adj. 冲动的；鲁莽的",implore:"v. 恳求；哀求",incessant:"adj. 不断的；持续的",
    incongruous:"adj. 不协调的；格格不入的",indifference:"n. 漠不关心；冷淡",indifferent:"adj. 漠不关心的；平庸的",
    indignant:"adj. 愤慨的；义愤的",indomitable:"adj. 不屈不挠的",ineffable:"adj. 难以言喻的；不可名状的",
    inevitable:"adj. 不可避免的；必然的",inexplicable:"adj. 无法解释的；费解的",inflict:"v. 使遭受；施以（痛苦）",
    inherent:"adj. 固有的；内在的",inscrutable:"adj. 高深莫测的；难以捉摸的",insidious:"adj. 潜伏的；阴险的；暗中为害的",
    intrepid:"adj. 无畏的；勇敢的",intricate:"adj. 错综复杂的；精细的",irreparable:"adj. 无法弥补的；不可挽回的",
    juxtapose:"v. 并列；并置",keen:"adj. 敏锐的；热切的；锋利的",labyrinth:"n. 迷宫；错综复杂的局面",
    languid:"adj. 慵懒的；倦怠的；无精打采的",linger:"v. 徘徊；流连；久留",loathe:"v. 厌恶；憎恨",
    loom:"v. 赫然出现；逼近；笼罩",luminous:"adj. 发光的；明亮的；清晰的",lure:"v./n. 引诱；诱惑",
    magnanimous:"adj. 宽宏大量的；大度的",malevolent:"adj. 恶毒的；有恶意的",malice:"n. 恶意；怨恨",
    meager:"adj. 贫乏的；微薄的；瘦削的",melancholy:"n./adj. 忧郁；悲哀；令人忧郁的",menace:"n./v. 威胁；恐吓",
    mercurial:"adj. 善变的；活泼多变的",meticulous:"adj. 一丝不苟的；极其细致的",mirth:"n. 欢笑；欢乐",
    morose:"adj. 郁郁寡欢的；阴沉的",mourn:"v. 哀悼；悲痛",mundane:"adj. 世俗的；平淡乏味的",
    murky:"adj. 浑浊的；阴暗的；晦暗不明的",mutter:"v./n. 嘀咕；低声抱怨",naive:"adj. 天真的；幼稚的",
    nefarious:"adj. 邪恶的；罪恶昭彰的",nonchalant:"adj. 漫不经心的；冷淡的",nostalgia:"n. 怀旧；乡愁",
    notorious:"adj. 臭名昭著的；声名狼藉的",oblivious:"adj. 未察觉的；遗忘的",obscure:"adj./v. 晦涩的；无名的；遮蔽",
    obsequious:"adj. 谄媚的；阿谀奉承的",obstinate:"adj. 固执的；倔强的",ominous:"adj. 不祥的；恶兆的",
    omniscient:"adj. 无所不知的；全知的",opaque:"adj. 不透明的；晦涩难懂的",oppress:"v. 压迫；使抑郁",
    opulent:"adj. 奢华的；富足的",ornate:"adj. 华丽的；装饰繁复的",ostentatious:"adj. 炫耀的；浮夸的；铺张的",
    palpable:"adj. 明显的；可触知的；显而易见的",paradox:"n. 悖论；自相矛盾",parch:"v. 烤干；使极度口渴",
    pensive:"adj. 沉思的；忧思的",peril:"n. 巨大危险；危难",perish:"v. 毁灭；丧生；凋谢",
    pernicious:"adj. 有害的；恶性的",perpetual:"adj. 永恒的；持续不断的",perplex:"v. 使困惑；使费解",
    persist:"v. 坚持；持续存在",pervasive:"adj. 普遍的；无处不在的",petulant:"adj. 任性的；易怒的",
    placate:"v. 安抚；平息",plausible:"adj. 似乎有理的；貌似可信的",plight:"n. 困境；苦境",
    plunge:"v./n. 投入；骤降；跳入",poignant:"adj. 令人心酸的；深刻的",pompous:"adj. 自负的；浮夸的",
    ponder:"v. 沉思；仔细考虑",portentous:"adj. 不祥的；装腔作势的；重大的",pragmatic:"adj. 务实的；实用主义的",
    precarious:"adj. 不稳定的；危险的；朝不保夕的",precipice:"n. 悬崖；危急关头",predicament:"n. 困境；尴尬局面",
    prejudice:"n./v. 偏见；损害",premonition:"n. 预感；不祥之兆",preposterous:"adj. 荒谬的；可笑的",
    pristine:"adj. 原始的；崭新洁净的",prodigious:"adj. 巨大的；惊人的",profound:"adj. 深刻的；深远的",
    prolific:"adj. 多产的；丰富的",prolong:"v. 延长；拖延",prone:"adj. 易于……的；有……倾向的",
    propensity:"n. 倾向；习性",provoke:"v. 激怒；挑衅；引发",proximity:"n. 接近；邻近",
    prudent:"adj. 谨慎的；精明的",quaint:"adj. 古雅的；奇特有趣的",quell:"v. 平息；镇压；消除",
    querulous:"adj. 爱发牢骚的；抱怨的",quintessential:"adj. 典型的；精髓的",quiver:"v./n. 颤抖；微微震动",
    radiant:"adj. 容光焕发的；灿烂的",rancor:"n. 深仇；怨恨",ravenous:"adj. 极度饥饿的；贪婪的",
    recalcitrant:"adj. 桀骜不驯的；顽抗的",reckless:"adj. 鲁莽的；不计后果的",reckon:"v. 估算；认为；料想",
    reclusive:"adj. 隐居的；寡居的",redolent:"adj. 散发芬芳的；令人联想起……的",redundant:"adj. 多余的；冗长的",
    relent:"v. 缓和；变宽容；动怜悯心",relentless:"adj. 无情的；坚持不懈的",reluctant:"adj. 勉强的；不情愿的",
    reminisce:"v. 追忆；怀旧",remorse:"n. 懊悔；自责",render:"v. 致使；给予；呈现；翻译",
    repercussion:"n. 恶果；反响；影响",reprehensible:"adj. 应受谴责的",reproach:"v./n. 责备；指责",
    resent:"v. 怨恨；愤恨",resilience:"n. 韧性；恢复力；弹力",resolute:"adj. 坚决的；果断的",
    resplendent:"adj. 辉煌灿烂的；光彩夺目的",restlessness:"n. 坐立不安；躁动",restrain:"v. 抑制；约束；制止",
    reticent:"adj. 沉默寡言的；有保留的",revere:"v. 尊敬；敬畏",reverie:"n. 幻想；白日梦",
    rhetoric:"n. 修辞；花言巧语",rigid:"adj. 僵硬的；死板的；严格的",ruthless:"adj. 无情的；冷酷的",
    sagacious:"adj. 睿智的；精明的",salient:"adj. 显著的；突出的",sanctuary:"n. 避难所；圣殿",
    sanguine:"adj. 乐观的；充满希望的",sardonic:"adj. 讽刺的；冷笑的",scorn:"n./v. 轻蔑；鄙视",
    scrupulous:"adj. 一丝不苟的；审慎的",scrutiny:"n. 仔细审查；细看",secluded:"adj. 隐蔽的；与世隔绝的",
    serene:"adj. 宁静的；安详的",serenity:"n. 宁静；平静",servile:"adj. 奴性的；卑躬屈膝的",
    sever:"v. 切断；断绝",shabby:"adj. 破旧的；寒酸的；卑鄙的",shatter:"v. 粉碎；使破灭",
    shrewd:"adj. 精明的；敏锐的",shudder:"v./n. 战栗；发抖",sinister:"adj. 阴险的；不祥的",
    skeptical:"adj. 怀疑的；持怀疑态度的",slumber:"n./v. 睡眠；沉睡",smolder:"v. 闷烧；郁积（情绪）",
    sneer:"v./n. 嘲笑；冷笑",solace:"n./v. 安慰；慰藉",solemn:"adj. 庄严的；严肃的",
    solitary:"adj. 孤独的；独居的",solitude:"n. 独处；孤寂",somber:"adj. 阴郁的；严肃的；暗淡的",
    somnolent:"adj. 昏昏欲睡的；催眠的",sonorous:"adj. 洪亮的；铿锵有力的",soothe:"v. 安慰；缓和；减轻",
    sordid:"adj. 肮脏的；卑鄙的",sovereign:"n./adj. 君主；至高无上的",splendor:"n. 壮丽；辉煌；光彩",
    spontaneous:"adj. 自发的；自然的",spurious:"adj. 虚假的；伪造的",squalid:"adj. 肮脏贫穷的；卑劣的",
    stagnant:"adj. 停滞的；死水般的",stark:"adj. 鲜明的；荒凉的；赤裸裸的",startle:"v. 使惊吓；使大吃一惊",
    steadfast:"adj. 坚定的；不动摇的",stern:"adj. 严厉的；坚定的",stifle:"v. 抑制；使窒息",
    stoic:"adj./n. 坚忍的；淡泊苦乐的人",strident:"adj. 刺耳的；尖锐的",strife:"n. 冲突；争斗",
    stringent:"adj. 严格的；严厉的",strive:"v. 努力；奋斗",subdue:"v. 征服；抑制；使柔和",
    sublime:"adj. 崇高的；庄严的；极美的",subtle:"adj. 微妙的；精细的；狡黠的",subversive:"adj. 颠覆性的",
    succinct:"adj. 简洁的；简明扼要的",sullen:"adj. 愠怒的；阴沉的",summon:"v. 召唤；鼓起（勇气）",
    sumptuous:"adj. 奢华的；丰盛的",supercilious:"adj. 目空一切的；傲慢的",superficial:"adj. 表面的；肤浅的",
    suppress:"v. 镇压；抑制；隐瞒",surrender:"v./n. 投降；放弃",surreptitious:"adj. 鬼鬼祟祟的；秘密的",
    taciturn:"adj. 沉默寡言的",taint:"v./n. 玷污；污染；污点",tangible:"adj. 有形的；切实的",
    tedious:"adj. 冗长乏味的；单调的",temerity:"n. 鲁莽；大胆",tempestuous:"adj. 暴风雨般的；激烈的",
    tenacious:"adj. 顽强的；紧握不放的",tentative:"adj. 试探性的；暂定的",tenuous:"adj. 纤细的；薄弱的",
    terse:"adj. 简短的；精炼的",thwart:"v. 挫败；阻挠",timid:"adj. 胆小的；羞怯的",
    toil:"v./n. 苦干；辛劳",torment:"n./v. 折磨；痛苦",torpid:"adj. 迟钝的；蛰伏的",
    tranquil:"adj. 宁静的；平静的",transient:"adj. 短暂的；转瞬即逝的",treacherous:"adj. 背叛的；险恶的",
    tremor:"n. 震动；颤抖",trepidation:"n. 恐惧；不安",trivial:"adj. 琐碎的；微不足道的",
    truculent:"adj. 凶猛的；好斗的",tumult:"n. 喧哗；骚动；内心混乱",tumultuous:"adj. 喧嚣的；混乱的；激荡的",
    turmoil:"n. 混乱；动荡；骚乱",ubiquitous:"adj. 无处不在的",uncanny:"adj. 神秘的；离奇的；不可思议的",
    undermine:"v. 暗中破坏；削弱",unmistakable:"adj. 明确无误的",unprecedented:"adj. 史无前例的；空前的",
    unravel:"v. 解开；瓦解；阐明",unwary:"adj. 不警惕的；疏忽的",urbane:"adj. 文雅的；彬彬有礼的",
    usurp:"v. 篡夺；侵占",utmost:"adj./n. 极度的；最大限度",utter:"v./adj. 说出；完全的；彻底的",
    vacillate:"v. 犹豫不决；摇摆",vague:"adj. 模糊的；含糊的",vain:"adj. 徒劳的；虚荣的",
    vanish:"v. 消失；绝迹",vapid:"adj. 乏味的；无生气的",vehement:"adj. 激烈的；热烈的；猛烈的",
    veneer:"n. 伪装；外表；饰面",venerable:"adj. 德高望重的；古老庄严的",vengeance:"n. 复仇；报复",
    veracity:"n. 真实性；诚实",verbose:"adj. 啰嗦的；冗长的",verdant:"adj. 青翠的；嫩绿的",
    verge:"n./v. 边缘；濒临",vestige:"n. 遗迹；痕迹；残余",vicarious:"adj. 间接体验的；代理的",
    vicious:"adj. 恶毒的；凶残的",vigilant:"adj. 警惕的；警觉的",vigor:"n. 活力；精力",
    vile:"adj. 卑鄙的；恶劣的",vilify:"v. 诽谤；中伤",vindicate:"v. 证明……清白；为……辩护",
    vindictive:"adj. 怀恨的；报复心强的",virulent:"adj. 剧毒的；恶毒的",visceral:"adj. 发自肺腑的；本能的",
    vitriolic:"adj. 尖酸刻薄的",vivacious:"adj. 活泼的；生机勃勃的",vivid:"adj. 生动的；鲜艳的",
    vociferous:"adj. 大声疾呼的；喧嚷的",void:"n./adj. 虚空；空虚的；无效的",volatile:"adj. 易变的；易怒的；挥发性的",
    voracious:"adj. 贪婪的；如饥似渴的",vulnerable:"adj. 脆弱的；易受伤害的",wary:"adj. 警惕的；谨慎的",
    weary:"adj./v. 疲倦的；厌倦的",whim:"n. 一时兴起；突发奇想",wicked:"adj. 邪恶的；缺德的",
    wield:"v. 挥舞；行使（权力）",wince:"v./n. 畏缩；因痛苦而抽搐",wistful:"adj. 惆怅的；依恋的",
    wither:"v. 枯萎；凋谢；衰落",woe:"n. 悲哀；苦恼",wrath:"n. 盛怒；愤怒",
    wretched:"adj. 悲惨的；可怜的；恶劣的",yearn:"v. 渴望；怀念",yearning:"n. 渴望；思念",
    yield:"v./n. 屈服；产出；让步",zeal:"n. 热情；狂热",zealous:"adj. 热忱的；狂热的",
    zenith:"n. 顶点；巅峰"
  };

  const SAMPLE_NOVEL = `Chapter 1: Shadows Over the Bay

Gatsby stood on the broad marble steps beneath an ominous sky, gazing with quiet melancholy across the murky bay toward Daisy's distant dock.
There was something ineffable and elusive in Gatsby's smile, a fleeting serenity that felt almost ephemeral against the clamor of the city.
Buchanan spoke in a vehement, haughty tone, sneering with palpable contempt at the ostentatious gatherings held every summer across the water.
The orchestra swelled into a tumultuous clamor, yet Carraway felt a strange, somber solitude creeping over him as the lanterns flickered.
He lingered beside the stone balustrade, observing the languid guests with meticulous scrutiny while they whispered clandestine rumors in the shadows.
Gatsby's ostentatious mansion glowed against the bleak horizon; even the most skeptical observers could not remain indifferent to its uncanny splendor.

Chapter 2: The Quiet Reckoning

Later that evening, Buchanan grew sullen and obstinate, his vehement accusations echoing through the dreary drawing room while rain lashed the glass.
Carraway felt a palpable dread, an ominous premonition that this ephemeral brilliance would soon unravel into irreparable turmoil.
With reticent grace, Gatsby concealed his melancholy, though his eyes betrayed a fervent yearning that no worldly splendor could ever quell.
Out beyond West Egg, a relentless wind rattled the fragile shutters until the midnight clamor dissolved into austere silence.
Still, the guests persisted in their reckless mirth, oblivious to the precarious illusions they clung to with such tenacious devotion.
Carraway pondered their predicament with ambivalent sympathy, wondering whether resilience or remorse awaited them when autumn stripped the gardens bare.
Yet beneath the veneer of serene indifference, a subtle, insidious restlessness gnawed at everyone who lingered too long in that gilded labyrinth.`;

  const SAMPLE_PODCAST = {
    title: "Daily English Podcast · How Small Habits Compound",
    cues: [
      { time: "00:00", sec: 0, text: "Welcome back to the show. Today we are talking about why tiny daily habits beat massive bursts of motivation every single time." },
      { time: "00:09", sec: 9, text: "When people try to learn a new language, they often start with huge enthusiasm, buying five textbooks in a single weekend." },
      { time: "00:18", sec: 18, text: "Yet that initial burst is notoriously ephemeral—two weeks later, life gets hectic and the whole routine starts to unravel." },
      { time: "00:28", sec: 28, text: "The real secret is building a low-friction loop: listen to something you genuinely enjoy, jot down a handful of vivid phrases, and try them out in conversation." },
      { time: "00:40", sec: 40, text: "At first, using a brand-new expression out loud feels slightly awkward, almost like wearing a pair of shoes you haven't broken in yet." },
      { time: "00:50", sec: 50, text: "Don't let that slight hesitation thwart your momentum. Native speakers care far more about clarity and curiosity than textbook perfection." },
      { time: "01:01", sec: 61, text: "Even fifteen minutes of focused shadowing and a five-minute chat can build remarkable resilience over the course of a year." },
      { time: "01:12", sec: 72, text: "So here is my challenge for you today: pick three words you recently encountered, and slip them naturally into your next conversation." }
    ]
  };

  const SCENARIOS = [
    {
      id: "novel-retell",
      category: "读书会",
      title: "📖 小说章节 2 分钟复述",
      role: "热情的读书会搭子",
      opener: "Hey! I heard you just finished a chapter of your English novel. Tell me what happened—and what stood out to you the most?",
      desc: "用自己的话复述刚读的章节，AI 追问细节并升级表达。"
    },
    {
      id: "podcast-debrief",
      category: "播客讨论",
      title: "🎧 聊聊刚听的那期 Podcast",
      role: "播客联合主持人",
      opener: "That episode we just listened to raised an interesting point. Do you actually agree with the host's main takeaway, or are you a bit skeptical?",
      desc: "把播客里听到的观点转化成自己的英文输出与辩论。"
    },
    {
      id: "coffee-chat",
      category: "日常闲聊",
      title: "☕ 周末咖啡馆偶遇老朋友",
      role: "久违的国外老朋友",
      opener: "No way—long time no see! Grab a seat. How has your week been treating you lately?",
      desc: "轻松自然的日常寒暄、近况分享与顺畅接话。"
    },
    {
      id: "work-delay",
      category: "职场沟通",
      title: "💼 向老板同步项目延期与方案",
      role: "直属 Engineering Manager",
      opener: "Morning! Thanks for flagging this early. Walk me through what's blocking the milestone and what trade-offs we should consider.",
      desc: "练习清晰、不卑不亢地汇报风险、权衡利弊和提解决方案。"
    },
    {
      id: "tech-debate",
      category: "职场沟通",
      title: "🧠 评审会礼貌提出不同意见",
      role: "资深产品/技术同事",
      opener: "I think shipping the quick workaround this Friday makes total sense. What's your take—any concerns from your side?",
      desc: "练习委婉反驳、摆事实讲逻辑，避免生硬的 No。"
    },
    {
      id: "movie-review",
      category: "观点表达",
      title: "🎬 吐槽/安利一部最近看的电影",
      role: "资深影迷朋友",
      opener: "I'm looking for something great to watch tonight. What's the last movie or series that really left an impression on you?",
      desc: "用更丰富的形容词描写剧情氛围、人物和观后感。"
    },
    {
      id: "travel-story",
      category: "日常闲聊",
      title: "✈️ 分享一次难忘的旅行趣事",
      role: "爱旅行的新朋友",
      opener: "If you could teleport back to one place you've visited before, where would you go and why?",
      desc: "练习讲故事的节奏感、过去时态和画面感词汇。"
    },
    {
      id: "ai-future",
      category: "观点表达",
      title: "🤖 辩论：AI 会让人变懒还是更强？",
      role: "播客嘉宾（持相反观点）",
      opener: "Honestly, I worry that relying on AI every day might quietly erode our critical thinking. Convince me I'm wrong!",
      desc: "锻炼观点论证、举例子和有条理地表达复杂想法。"
    }
  ];

  const DEFAULT_WIFE_NOTES = [
    "每天进步一点点，坚持听读说的你超级帅！今天也加油 💪",
    "哪怕今天只听 10 分钟播客、开口说 3 句话，也是了不起的胜利 ✨",
    "连续打卡满 5 天，周末大餐由你指定（或者转大转盘决定哈哈）🍽️",
    "不要怕说错，大胆把今天小说里学到的新词用出来吧！",
    "慢慢来，比较快。你现在积累的每一句英文，未来都会发光 🌟"
  ];

  const DEFAULT_PHRASEBOOK = [
    {
      word: "ephemeral",
      zh: "adj. 短暂的；朝生暮死的",
      source: "novel",
      context: "There was something ineffable and elusive in Gatsby's smile, a fleeting serenity that felt almost ephemeral.",
      mastery: 1,
      createdAt: Date.now() - 86400000 * 2
    },
    {
      word: "ostentatious",
      zh: "adj. 炫耀的；浮夸的；铺张的",
      source: "novel",
      context: "Buchanan spoke in a vehement, haughty tone, sneering with palpable contempt at the ostentatious gatherings.",
      mastery: 0,
      createdAt: Date.now() - 86400000
    },
    {
      word: "resilience",
      zh: "n. 韧性；恢复力；弹力",
      source: "podcast",
      context: "Even fifteen minutes of focused shadowing can build remarkable resilience over the course of a year.",
      mastery: 1,
      createdAt: Date.now() - 43200000
    },
    {
      word: "thwart",
      zh: "v. 挫败；阻挠",
      source: "podcast",
      context: "Don't let that slight hesitation thwart your momentum.",
      mastery: 0,
      createdAt: Date.now() - 3600000
    }
  ];

  const SPOKEN_EASY_POOL = [
    // 日常交流 & 地道短语 (B1-B2)
    { word: "figure out", zh: "搞明白；想出办法" },
    { word: "end up", zh: "结果；最终落得" },
    { word: "make sense", zh: "有道理；讲得通" },
    { word: "catch up", zh: "叙旧；赶上进度" },
    { word: "worth it", zh: "值得的" },
    { word: "turn out", zh: "结果竟然是；证明是" },
    { word: "look forward to", zh: "期待；盼望" },
    { word: "get used to", zh: "习惯于" },
    { word: "no wonder", zh: "难怪" },
    { word: "to be honest", zh: "老实说" },
    { word: "fair enough", zh: "有道理；行吧" },
    { word: "go with the flow", zh: "顺其自然" },
    { word: "break the ice", zh: "打破僵局" },
    { word: "in the long run", zh: "从长远来看" },
    { word: "at the end of the day", zh: "归根结底" },
    { word: "out of nowhere", zh: "突然间；莫名其妙" },
    { word: "on the same page", zh: "达成共识；想法一致" },
    { word: "take it easy", zh: "放轻松；别紧张" },
    { word: "hang out", zh: "一起玩；闲逛" },
    { word: "give it a shot", zh: "试一试" },
    { word: "so far so good", zh: "目前为止一切顺利" },
    { word: "depend on", zh: "取决于；依赖" },
    // 高频口语情绪与观点词 (B1-B2)
    { word: "curious", zh: "adj. 好奇的" },
    { word: "exhausted", zh: "adj. 筋疲力尽的" },
    { word: "relieved", zh: "adj. 松了一口气的" },
    { word: "frustrated", zh: "adj. 沮丧的；挫败的" },
    { word: "grateful", zh: "adj. 感激的" },
    { word: "overwhelmed", zh: "adj. 压得喘不过气的；不知所措的" },
    { word: "genuine", zh: "adj. 真诚的；真正的" },
    { word: "reasonable", zh: "adj. 合理的；合情理的" },
    { word: "obvious", zh: "adj. 明显的" },
    { word: "flexible", zh: "adj. 灵活的" },
    { word: "reliable", zh: "adj. 靠谱的；可靠的" },
    { word: "awkward", zh: "adj. 尴尬的；别扭的" },
    { word: "practical", zh: "adj. 实用的；务实的" },
    { word: "impressive", zh: "adj. 令人印象深刻的" },
    { word: "unexpected", zh: "adj. 意料之外的" },
    { word: "convince", zh: "v. 说服" },
    { word: "hesitate", zh: "v. 犹豫" },
    { word: "appreciate", zh: "v. 感激；欣赏" },
    { word: "struggle", zh: "v./n. 挣扎；吃力地做" },
    { word: "notice", zh: "v. 注意到" },
    { word: "recommend", zh: "v. 推荐" },
    { word: "remind", zh: "v. 提醒；使想起" },
    // 职场沟通 & 播客高频词 (B1-B2)
    { word: "trade-off", zh: "n. 权衡；取舍" },
    { word: "priority", zh: "n. 优先级；首要任务" },
    { word: "approach", zh: "n./v. 方法；处理方式" },
    { word: "perspective", zh: "n. 视角；观点" },
    { word: "takeaway", zh: "n. 核心收获；要点" },
    { word: "bottleneck", zh: "n. 瓶颈；卡点" },
    { word: "follow up", zh: "跟进；后续联系" },
    { word: "point out", zh: "指出；提到" },
    { word: "keep in mind", zh: "记住；心里有数" },
    { word: "pros and cons", zh: "利弊；优缺点" },
    { word: "big picture", zh: "大局；整体情况" },
    { word: "narrow down", zh: "缩小范围" },
    { word: "come up with", zh: "想出（主意/方案）" },
    { word: "deal with", zh: "处理；应对" },
    { word: "stick to", zh: "坚持；遵循" },
    { word: "pay off", zh: "得到回报；奏效" },
    { word: "burn out", zh: "精疲力竭；耗尽精力" },
    { word: "push back", zh: "推迟；婉拒" },
    { word: "wrap up", zh: "收尾；总结结束" },
    { word: "realistic", zh: "adj. 现实的；切实可行的" },
    // 生活日常 & 轻松闲聊 (B1-B2)
    { word: "cozy", zh: "adj. 温暖舒适的；惬意的" },
    { word: "sleep in", zh: "睡懒觉" },
    { word: "chill out", zh: "放松一下；冷静" },
    { word: "crave", zh: "v. 特别想吃；渴望" },
    { word: "spoil", zh: "v. 宠坏；剧透；弄糟" },
    { word: "treat yourself", zh: "犒劳一下自己" },
    { word: "binge-watch", zh: "v. 一口气刷剧" },
    { word: "catch a break", zh: "喘口气；走点好运" },
    { word: "no big deal", zh: "没什么大不了的" },
    { word: "by the way", zh: "顺便提一下" },
    { word: "for sure", zh: "当然；肯定" },
    { word: "speak of the devil", zh: "说曹操曹操到" },
    { word: "call it a day", zh: "今天就到这儿；收工" },
    { word: "on my way", zh: "在路上了" },
    { word: "run out of", zh: "用完；耗尽" },
    { word: "cheer up", zh: "振作起来；开心点" },
    { word: "calm down", zh: "冷静下来" },
    { word: "show off", zh: "炫耀；卖弄" },
    { word: "work out", zh: "锻炼；进展顺利；解决" },
    { word: "be into", zh: "很喜欢；迷上" },
    { word: "nostalgic", zh: "adj. 怀旧的；恋旧的" },
    { word: "thoughtful", zh: "adj. 体贴的；周到的" },
    { word: "stubborn", zh: "adj. 固执的；倔强的" },
    { word: "spontaneous", zh: "adj. 随性的；说走就走的" }
  ];

  const BEDTIME_COUPLE_REWARDS = [
    "💆 赢家享受对方 2 分钟专属肩颈按摩！",
    "☕ 明天早上的第一杯水/咖啡由输家贴心端上！",
    "🍜 明天吃什么，由今晚的赢家拍板决定！",
    "💡 今晚关灯、拉窗帘的任务交给输家啦～",
    "💛 不分输赢：现在用一句英文夸夸对方今天做得很棒的地方！",
    "🎬 下次一起看电影/刷剧，赢家拥有绝对选片权！",
    "🍦 输家欠赢家一杯奶茶或一个小甜点，随时兑现！",
    "🛌 赢家可以指定对方讲一个 30 秒睡前小故事（英文加分）！"
  ];

  return {
    TIER1: new Set(TIER1_RAW.trim().split(/\s+/)),
    TIER2_ALL: new Set([...TIER1_RAW.trim().split(/\s+/), ...TIER2_RAW.trim().split(/\s+/)]),
    LITERARY_B2_KEEP,
    IRREGULAR,
    BUILTIN_ZH_DICT,
    SAMPLE_NOVEL,
    SAMPLE_PODCAST,
    SCENARIOS,
    DEFAULT_WIFE_NOTES,
    DEFAULT_PHRASEBOOK,
    SPOKEN_EASY_POOL,
    BEDTIME_COUPLE_REWARDS
  };
})();
