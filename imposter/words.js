// Each entry is a pair of related words: "A|B".
// One is picked as the real word. The other goes to Undercover players.
// To add words, add a line. To add a category, add a new key.
const WORDS = {
  "Weird Animals": `Axolotl|Salamander
Pangolin|Armadillo
Platypus|Echidna
Quokka|Wombat
Capybara|Beaver
Mantis Shrimp|Lobster
Narwhal|Beluga
Blobfish|Anglerfish
Komodo Dragon|Iguana
Sloth|Koala
Tapir|Anteater
Cassowary|Emu
Honey Badger|Wolverine
Tasmanian Devil|Hyena
Manatee|Walrus
Tardigrade|Jellyfish`,
  "Far-Off Places": `Greenland|Iceland
Easter Island|Stonehenge
Bermuda Triangle|Area 51
Chernobyl|Pompeii
Vatican City|Monaco
Madagascar|Sri Lanka
Mariana Trench|Mount Everest
Dead Sea|Great Salt Lake
Machu Picchu|Angkor Wat
Siberia|Alaska
Timbuktu|Marrakesh
Galápagos Islands|Hawaii
Transylvania|Bavaria
Sahara|Gobi Desert
Bhutan|Nepal
Suez Canal|Panama Canal`,
  "Strange History": `Trojan Horse|Achilles' Heel
Great Emu War|Boston Tea Party
Rasputin|Nostradamus
Tulip Mania|Gold Rush
Dancing Plague|Black Death
Salem Witch Trials|Spanish Inquisition
Hindenburg|Titanic
Rosetta Stone|Dead Sea Scrolls
Terracotta Army|Tutankhamun's Tomb
Dyatlov Pass|Roswell
Amelia Earhart|D.B. Cooper
Jack the Ripper|Zodiac Killer
Guillotine|Iron Maiden
Samurai|Viking
Atlantis|El Dorado
Prohibition|Cold War`,
  "Acquired Tastes": `Haggis|Black Pudding
Durian|Jackfruit
Escargot|Oysters
Caviar|Foie Gras
Blue Cheese|Limburger
Kimchi|Sauerkraut
Marmite|Nutella
Black Licorice|Salted Caramel
Anchovies|Sardines
Absinthe|Jägermeister
Kombucha|Kefir
Wasabi|Horseradish
Pineapple Pizza|Deep-Dish Pizza
Tofu|Tempeh
Fugu|Octopus
Matcha|Yerba Mate`,
  "Internet Lore": `Rickroll|Trololo
Slender Man|Siren Head
The Backrooms|SCP Foundation
Harambe|Grumpy Cat
Club Penguin|Habbo Hotel
Doge|Pepe the Frog
Nyan Cat|Keyboard Cat
LimeWire|Napster
Myspace|Tumblr
Vine|TikTok
Neopets|Tamagotchi
Ice Bucket Challenge|Harlem Shake
Area 51 Raid|r/place
Cicada 3301|Anonymous
Creepypasta|Copypasta
Charlie Bit My Finger|Chocolate Rain`,
  "Gaming Deep Cuts": `Herobrine|MissingNo.
Portal|Half-Life
Konami Code|Rocket Jump
Blue Shell|Master Ball
Tom Nook|Isabelle
GLaDOS|HAL 9000
Tetris|Pac-Man
Undertale|Cuphead
Dark Souls|Hollow Knight
Creeper|Enderman
Getting Over It|Flappy Bird
Virtual Boy|Game Boy
Waluigi|Wario
Among Us|Fall Guys
Speedrun|Bunny Hop
RollerCoaster Tycoon|The Sims`,
  "Science Rabbit Holes": `Schrödinger's Cat|Pavlov's Dog
Black Hole|Wormhole
Dark Matter|Antimatter
Aurora Borealis|Solar Eclipse
Higgs Boson|Neutrino
Halley's Comet|Asteroid Belt
Pluto|Neptune
Graphene|Kevlar
Dry Ice|Liquid Nitrogen
Absolute Zero|Speed of Light
Photosynthesis|Fermentation
CRISPR|Cloning
Hadron Collider|Hubble Telescope
Mitochondria|Ribosome
Tectonic Plates|Continental Drift
Quicksand|Lava`,
  "Paradoxes and the Mind": `Déjà Vu|Mandela Effect
Trolley Problem|Prisoner's Dilemma
Butterfly Effect|Domino Effect
Placebo Effect|Hypnosis
Sleep Paralysis|Lucid Dream
Ship of Theseus|Grandfather Paradox
Fermi Paradox|Simulation Theory
Occam's Razor|Murphy's Law
Turing Test|Rorschach Test
Uncanny Valley|Liminal Space
Stockholm Syndrome|Imposter Syndrome
Karma|Fate
Synesthesia|Photographic Memory
Monty Hall Problem|Birthday Paradox
Plato's Cave|The Matrix
Dunning-Kruger Effect|Confirmation Bias`,
  "Myths and Cryptids": `Bigfoot|Yeti
Loch Ness Monster|Kraken
Mothman|Jersey Devil
Chupacabra|Werewolf
Krampus|Baba Yaga
Medusa|Siren
Minotaur|Centaur
Phoenix|Griffin
Wendigo|Skinwalker
Banshee|Poltergeist
Golem|Gargoyle
Cerberus|Hydra
Anubis|Hades
Leprechaun|Tooth Fairy
Excalibur|Mjölnir
Pandora's Box|Holy Grail`,
  "Odd Sounds": `Theremin|Synthesizer
Bagpipes|Accordion
Didgeridoo|Alphorn
Kazoo|Vuvuzela
Harmonica|Melodica
Banjo|Ukulele
Triangle|Cowbell
Sea Shanty|Yodeling
Throat Singing|Beatboxing
Keytar|Double-Neck Guitar
Wilhelm Scream|Laugh Track
Auto-Tune|Vocoder
Dubstep|Techno
Gregorian Chant|Barbershop Quartet
Harp|Harpsichord
Whale Song|White Noise`,
  "Cult Film and TV": `The Room|Sharknado
Twin Peaks|The X-Files
Donnie Darko|Fight Club
Pulp Fiction|Reservoir Dogs
The Shining|Psycho
Rocky Horror Picture Show|Little Shop of Horrors
The Big Lebowski|Napoleon Dynamite
Blade Runner|Akira
Eraserhead|A Clockwork Orange
Nosferatu|Dracula
Blair Witch Project|Paranormal Activity
Fourth Wall|Plot Twist
Stunt Double|Body Double
Black Mirror|The Twilight Zone
Courage the Cowardly Dog|Over the Garden Wall
Cats (2019)|Bee Movie`,
  "Questionable Sports": `Curling|Shuffleboard
Chess Boxing|Arm Wrestling
Cheese Rolling|Wife Carrying
Sumo|Judo
Bobsleigh|Luge
Parkour|Free Climbing
Quidditch|Dodgeball
Cup Stacking|Speedcubing
Roller Derby|Synchronised Swimming
Geocaching|Orienteering
Falconry|Fencing
Lacrosse|Field Hockey
Pickleball|Badminton
Hot Dog Eating Contest|Tug of War
Water Polo|Underwater Hockey
Caber Toss|Shot Put`,
  "Obscure Objects": `Abacus|Sundial
Trebuchet|Catapult
Kaleidoscope|Periscope
Monocle|Pince-nez
Lava Lamp|Disco Ball
Spork|Chopsticks
Fanny Pack|Kilt
Typewriter|Telegraph
Enigma Machine|Morse Code
Plague Doctor Mask|Gas Mask
Metronome|Newton's Cradle
Rubik's Cube|Fidget Spinner
Ouija Board|Crystal Ball
Shoehorn|Lint Roller
Tesla Coil|Plasma Globe
Boomerang|Nunchucks`
};
for (const c in WORDS) WORDS[c] = WORDS[c].split("\n").map(l => l.split("|"));
