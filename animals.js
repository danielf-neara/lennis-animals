// The animals. Wording is for a 5 year old.
//   sound  = text shown in the speech bubble
//   say    = what the device voice says if there's no recording for this animal
//   silent = animal makes no real noise, so the narrator says the `say` line too
//   sfx    = prompt for ElevenLabs sound effects, used only if there's no real recording
//   pitch/rate = tweaks for the device voice fallback only
const ANIMALS = [
  { id: "jellyfish", name: "Jellyfish", plural: "jellyfish", emoji: "🪼", colour: "#d9c8ff", silent: true,
    sound: "Shhh... no sound!", say: "Jellyfish don't make any sound at all. Shhh!",
    sfx: "gentle underwater bubbles, calm ocean ambience",
    answer: "Sort of!", fact: "Jellyfish don't have a brain, but they still get sleepy at night. They pulse slower and are hard to wake up!" },
  { id: "owl", name: "Owl", plural: "owls", emoji: "🦉", colour: "#f2d4b0",
    sound: "Hoo hoo!", say: "Hoo! Hoo hoo!", pitch: 0.8,
    answer: "Yes!", fact: "Most owls sleep in the daytime and wake up at night. Baby owls sleep lying on their tummies because their heads are so heavy!" },
  { id: "cow", name: "Cow", plural: "cows", emoji: "🐄", colour: "#cdeccf",
    sound: "Moooo!", say: "Moooooo!", pitch: 0.7, rate: 0.7,
    answer: "Yes!", fact: "Cows can doze standing up, but they lie down for a deep sleep. They only sleep about 4 hours a day." },
  { id: "horse", name: "Horse", plural: "horses", emoji: "🐴", colour: "#f5d9c4",
    sound: "Neigh!", say: "Neeeeigh!", pitch: 1.3,
    answer: "Yes!", fact: "Horses can sleep standing up! Their legs lock so they don't fall over. They lie down when they want a really deep sleep." },
  { id: "stingray", name: "Stingray", plural: "stingrays", svg: "stingray", colour: "#c4e3f5", silent: true,
    sound: "Shhh... very quiet!", say: "Stingrays are very quiet. Shhh!",
    sfx: "gentle underwater bubbles, calm ocean ambience",
    answer: "Yes, they rest!", fact: "Stingrays rest on the sandy sea floor. Sometimes they hide under a blanket of sand!" },
  { id: "turtle", name: "Turtle", plural: "turtles", emoji: "🐢", colour: "#c9efd9",
    sound: "Mostly quiet... hiss!", say: "Turtles are mostly quiet. Sometimes they go hissss!",
    sfx: "a turtle giving a short soft hiss",
    answer: "Yes!", fact: "Sea turtles can sleep underwater for hours, holding their breath. Some tuck under a rock so they don't float away." },
  { id: "dog", name: "Dog", plural: "dogs", emoji: "🐶", colour: "#ffe1a8",
    sound: "Woof woof!", say: "Woof! Woof woof!", pitch: 0.9,
    answer: "Yes!", fact: "Dogs sleep for about half the day. When their paws twitch in their sleep, they might be dreaming!" },
  { id: "lion", name: "Lion", plural: "lions", emoji: "🦁", colour: "#ffd59e",
    sound: "ROAR!", say: "Roooaaarrr!", pitch: 0.5, rate: 0.7,
    sfx: "a male lion roaring loudly on the African savanna",
    answer: "Yes!", fact: "Lions are super sleepy! They can sleep up to 20 hours a day." },
  { id: "lemur", name: "Lemur", plural: "lemurs", svg: "lemur", colour: "#e3e3ee",
    sound: "Mew mew!", say: "Mew! Mew mew!", pitch: 1.6,
    answer: "Yes!", fact: "Lemurs cuddle up together in a big furry ball to sleep. One kind of lemur sleeps all winter long!" },
  { id: "springbok", name: "Springbok", plural: "springboks", svg: "springbok", colour: "#f7e2c4",
    sound: "Snort!", say: "Snort! Snort!", pitch: 0.8,
    sfx: "an antelope giving two short sharp snorts",
    answer: "Yes!", fact: "Springboks take lots of short naps. Some of the herd stay awake to watch out for lions!" },
  { id: "hippo", name: "Hippo", plural: "hippos", emoji: "🦛", colour: "#e6d3ef",
    sound: "Honk honk honk!", say: "Honk! Honk honk honk!", pitch: 0.6,
    answer: "Yes!", fact: "Hippos can sleep underwater! Their body floats up to take a breath without even waking up." },
  { id: "dolphin", name: "Dolphin", plural: "dolphins", emoji: "🐬", colour: "#bfe6f7",
    sound: "Click click squeak!", say: "Click click click. Squeak squeak!", pitch: 1.8, rate: 1.2,
    sfx: "dolphin clicks and high pitched whistles underwater",
    answer: "Yes!", fact: "Dolphins sleep with half their brain at a time. The other half stays awake so they remember to breathe!" },
  { id: "giraffe", name: "Giraffe", plural: "giraffes", emoji: "🦒", colour: "#ffe7a3",
    sound: "Hmmmm!", say: "Hmmmmmmm.", pitch: 0.6, rate: 0.6,
    answer: "Yes!", fact: "Giraffes only sleep a tiny bit, in short naps. Sometimes they curl up their long neck and rest their head on their bottom!" },
  { id: "koala", name: "Koala", plural: "koalas", emoji: "🐨", colour: "#dfe6e1",
    sound: "Grrrunt!", say: "Grrrunt! Grrrunt!", pitch: 0.5, rate: 0.8,
    sfx: "a male koala bellowing, deep snoring grunts",
    answer: "Yes!", fact: "Koalas sleep up to 20 hours a day, hugging a tree. Gum leaves give them very little energy, so they rest a lot!" },
  { id: "otter", name: "Sea otter", plural: "sea otters", emoji: "🦦", colour: "#e9d6c2",
    sound: "Squeak!", say: "Squeak! Squeak!", pitch: 1.8,
    sfx: "a sea otter squeaking and chirping",
    answer: "Yes!", fact: "Sea otters sleep floating on their backs. They hold hands so they don't drift apart!" },
  { id: "bat", name: "Bat", plural: "bats", emoji: "🦇", colour: "#d6d0ea",
    sound: "Squeak squeak!", say: "Squeak squeak squeak!", pitch: 2, rate: 1.3,
    answer: "Yes!", fact: "Bats sleep upside down, hanging by their feet. They sleep all day and fly around at night." },
  { id: "fish", name: "Fish", plural: "fish", emoji: "🐠", colour: "#ffd3c2", silent: true,
    sound: "Blub blub!", say: "Fish are very quiet. Blub blub!",
    sfx: "small bubbles rising in a fish tank",
    answer: "Yes!", fact: "Fish don't have eyelids, so they sleep with their eyes open! They float very still and rest." },
  { id: "octopus", name: "Octopus", plural: "octopuses", emoji: "🐙", colour: "#ffc9d6", silent: true,
    sound: "Shhh... no sound!", say: "Octopuses don't make any sound. Shhh!",
    sfx: "gentle underwater bubbles, calm ocean ambience",
    answer: "Yes!", fact: "Octopuses sleep too. Sometimes they change colour while they sleep. Maybe they're dreaming!" },

  // ---- New animals ----
  { id: "cat", name: "Cat", plural: "cats", emoji: "🐱", colour: "#ffe0cc",
    sound: "Meow!", say: "Meow! Meeeow!", pitch: 1.5,
    answer: "Yes!", fact: "Cats sleep up to 16 hours a day. That's why a short sleep is called a cat nap!" },
  { id: "pig", name: "Pig", plural: "pigs", emoji: "🐷", colour: "#ffd1dc",
    sound: "Oink oink!", say: "Oink! Oink oink!", pitch: 1.2,
    sfx: "a pig grunting and oinking on a farm",
    answer: "Yes!", fact: "Pigs love to sleep snuggled up together in a big pile. They can even dream, just like you!" },
  { id: "sheep", name: "Sheep", plural: "sheep", emoji: "🐑", colour: "#eef0f5",
    sound: "Baa!", say: "Baaaa! Baaaa!", pitch: 1.3,
    answer: "Yes!", fact: "Sheep sleep close together in their flock to stay safe. They only sleep about 4 hours a day." },
  { id: "duck", name: "Duck", plural: "ducks", emoji: "🦆", colour: "#d8f0c8",
    sound: "Quack quack!", say: "Quack! Quack quack!", pitch: 1.3,
    answer: "Yes!", fact: "Ducks can sleep with one eye open! Half their brain stays awake to watch for danger." },
  { id: "rooster", name: "Rooster", plural: "roosters", emoji: "🐓", colour: "#ffd8b8",
    sound: "Cock-a-doodle-doo!", say: "Cock a doodle doooo!", pitch: 1.3,
    sfx: "a rooster crowing loudly in the morning on a farm",
    answer: "Yes!", fact: "Chickens sleep sitting on a perch up high. Roosters wake up early and crow to say good morning!" },
  { id: "elephant", name: "Elephant", plural: "elephants", emoji: "🐘", colour: "#dde3ea",
    sound: "Pawoooo!", say: "Pa-woooooo!", pitch: 1.2,
    sfx: "an elephant trumpeting loudly",
    answer: "Yes!", fact: "Wild elephants only sleep about 2 hours a night. Sometimes they sleep standing up!" },
  { id: "monkey", name: "Monkey", plural: "monkeys", emoji: "🐒", colour: "#f3dcc0",
    sound: "Ooh ooh ah ah!", say: "Ooh ooh! Ah ah!", pitch: 1.4,
    sfx: "a monkey hooting and chattering in the jungle",
    answer: "Yes!", fact: "Monkeys sleep up in the trees at night, safe from animals on the ground." },
  { id: "frog", name: "Frog", plural: "frogs", emoji: "🐸", colour: "#cdf0c0",
    sound: "Ribbit!", say: "Ribbit! Ribbit!", pitch: 0.9,
    sfx: "a frog croaking at night",
    answer: "Yes!", fact: "Frogs rest with their eyes closed. One kind of frog freezes like an ice block all winter, then wakes up in spring!" },
  { id: "wolf", name: "Wolf", plural: "wolves", emoji: "🐺", colour: "#d9dde8",
    sound: "Awoooo!", say: "Awoooooooo!", pitch: 0.9, rate: 0.7,
    sfx: "a single wolf howling at night",
    answer: "Yes!", fact: "Wolves curl up in a ball and wrap their fluffy tail over their nose to keep warm." },
  { id: "bee", name: "Bee", plural: "bees", emoji: "🐝", colour: "#fff0a8",
    sound: "Bzzzzz!", say: "Bzzzzzzzz!", pitch: 1.2,
    sfx: "a honey bee buzzing close by",
    answer: "Yes!", fact: "Bees sleep too! Some bees hold on to a flower with their mouths and have a little snooze." },
  { id: "kangaroo", name: "Kangaroo", plural: "kangaroos", emoji: "🦘", colour: "#f6d6b8",
    sound: "Cluck cluck!", say: "Kangaroos are mostly quiet. Mums cluck to their babies. Cluck cluck!",
    sfx: "kangaroo soft clucking and grunting, Australian bush",
    answer: "Yes!", fact: "Kangaroos nap in the shade when it's hot. Sometimes they lie on their side, like they're sunbaking!" },
  { id: "kookaburra", name: "Kookaburra", plural: "kookaburras", svg: "kookaburra", colour: "#e4d6c4",
    sound: "Koo-koo-ka-ka-ka!", say: "Koo koo koo, ka ka ka ka!", pitch: 1.4, rate: 1.2,
    sfx: "an Australian kookaburra laughing call in the bush",
    answer: "Yes!", fact: "Kookaburras sleep in trees at night. In the morning they wake everyone up with their big laugh!" },
  { id: "penguin", name: "Penguin", plural: "penguins", emoji: "🐧", colour: "#d0e4f2",
    sound: "Squawk!", say: "Squawk! Squawk!", pitch: 1.1,
    sfx: "penguins squawking and braying in a colony",
    answer: "Yes!", fact: "Some penguins take thousands of tiny naps every day. Each one is only a few seconds long!" },
  { id: "whale", name: "Whale", plural: "whales", emoji: "🐋", colour: "#bcd8f0",
    sound: "Woooooo!", say: "Woooooooo!", pitch: 0.7, rate: 0.6,
    sfx: "humpback whale song, deep underwater moaning",
    answer: "Yes!", fact: "Some whales sleep floating straight up and down in the water, like giant logs!" },
  { id: "bear", name: "Bear", plural: "bears", emoji: "🐻", colour: "#e8d2bc",
    sound: "Grrrr!", say: "Grrrrrrr!", pitch: 0.5, rate: 0.7,
    sfx: "a brown bear growling",
    answer: "Yes!", fact: "Some bears sleep all winter long in a cosy den. That's called hibernating!" },
  { id: "snake", name: "Snake", plural: "snakes", emoji: "🐍", colour: "#d4ecc4",
    sound: "Hissss!", say: "Hissssssss!", pitch: 1,
    sfx: "a snake hissing",
    answer: "Yes!", fact: "Snakes have no eyelids, so they sleep with their eyes open! They sleep a lot after a big meal." },

  // ---- Batch 3 ----
  { id: "tiger", name: "Tiger", plural: "tigers", emoji: "🐯", colour: "#ffd2a6",
    sound: "Grrr-OWL!", say: "Grrrrowl!", pitch: 0.5, rate: 0.7,
    sfx: "a tiger growling and roaring",
    answer: "Yes!", fact: "Tigers can sleep up to 18 hours a day! They love napping in a cool, shady spot." },
  { id: "zebra", name: "Zebra", plural: "zebras", emoji: "🦓", colour: "#e8e8e8",
    sound: "Ha-hee! Ha-hee!", say: "Ha hee! Ha hee!", pitch: 1.2,
    sfx: "a zebra calling, barking braying sound",
    answer: "Yes!", fact: "Zebras can sleep standing up, just like horses. They lie down for a deep sleep while a friend keeps watch." },
  { id: "gorilla", name: "Gorilla", plural: "gorillas", emoji: "🦍", colour: "#d8d0dc",
    sound: "Thump thump! Hoo hoo!", say: "Hoo hoo hoo!", pitch: 0.6,
    sfx: "a gorilla hooting and beating its chest",
    answer: "Yes!", fact: "Every evening, gorillas build a brand new bed out of leaves and branches to sleep in!" },
  { id: "rhino", name: "Rhino", plural: "rhinos", emoji: "🦏", colour: "#dcdcd2",
    sound: "Snort snort!", say: "Snort! Snort!", pitch: 0.6,
    sfx: "a rhinoceros snorting and huffing",
    answer: "Yes!", fact: "Rhinos sleep lying down or standing up. They love a nap in cool, squishy mud!" },
  { id: "crocodile", name: "Crocodile", plural: "crocodiles", emoji: "🐊", colour: "#cfe6c0",
    sound: "Rumble rumble!", say: "Rrrrumble!", pitch: 0.5, rate: 0.7,
    sfx: "a crocodile deep rumbling bellow near water",
    answer: "Yes!", fact: "Crocodiles can sleep with one eye open, keeping watch while they snooze!" },
  { id: "parrot", name: "Parrot", plural: "parrots", emoji: "🦜", colour: "#c8f0d8",
    sound: "Squawk!", say: "Squawk! Hello!", pitch: 1.5,
    sfx: "a parrot squawking loudly",
    answer: "Yes!", fact: "Parrots sleep holding on to a branch. Some tuck their head into the feathers on their back!" },
  { id: "flamingo", name: "Flamingo", plural: "flamingos", emoji: "🦩", colour: "#ffd0e0",
    sound: "Honk honk!", say: "Honk! Honk!", pitch: 1.2,
    sfx: "flamingos honking in a flock",
    answer: "Yes!", fact: "Flamingos can sleep standing on just one leg! It helps them keep warm." },
  { id: "seal", name: "Seal", plural: "seals", emoji: "🦭", colour: "#d4e0ea",
    sound: "Arf arf!", say: "Arf! Arf arf!", pitch: 1,
    sfx: "a sea lion barking on a beach",
    answer: "Yes!", fact: "Seals can sleep in the water. Some sleep with half their brain at a time, just like dolphins!" },
  { id: "shark", name: "Shark", plural: "sharks", emoji: "🦈", colour: "#c8dcec", silent: true,
    sound: "Shhh... no sound!", say: "Sharks don't make any sound. Shhh!",
    sfx: "deep underwater ambience with soft bubbles",
    answer: "Yes, they rest!", fact: "Some sharks have to keep swimming even when they rest. Others lie still on the sea floor." },
  { id: "mouse", name: "Mouse", plural: "mice", emoji: "🐭", colour: "#eadfe8",
    sound: "Squeak squeak!", say: "Squeak! Squeak!", pitch: 2, rate: 1.2,
    sfx: "a small mouse squeaking",
    answer: "Yes!", fact: "Mice sleep about 12 hours a day, curled up in a cosy nest. They wake up at night to find food." },
  { id: "rabbit", name: "Rabbit", plural: "rabbits", emoji: "🐰", colour: "#f2e6f0",
    sound: "Thump thump!", say: "Rabbits are very quiet. When they're scared they thump their feet. Thump thump!",
    sfx: "a rabbit thumping its back foot on the ground twice", silent: true,
    answer: "Yes!", fact: "Rabbits can sleep with their eyes open! That way they look awake to anyone sneaking up." },
  { id: "donkey", name: "Donkey", plural: "donkeys", emoji: "🫏", colour: "#e2dcd6",
    sound: "Hee-haw!", say: "Hee haw! Hee haw!", pitch: 1,
    sfx: "a donkey braying hee-haw",
    answer: "Yes!", fact: "Donkeys mostly doze standing up. They only lie down for short, deep sleeps." },
  { id: "panda", name: "Panda", plural: "pandas", emoji: "🐼", colour: "#e6efe2",
    sound: "Bleat bleat!", say: "Bleat! Bleat!", pitch: 1.2,
    sfx: "a giant panda bleating softly",
    answer: "Yes!", fact: "Pandas eat and nap, eat and nap, all day long! They can fall asleep almost anywhere, even up a tree." },
  { id: "sloth", name: "Sloth", plural: "sloths", emoji: "🦥", colour: "#e4dccb", silent: true,
    sound: "Shhh... very quiet!", say: "Sloths are very, very quiet. Shhh!",
    sfx: "quiet rainforest ambience with gentle birdsong",
    answer: "Yes!", fact: "Sloths sleep about 10 hours a day, hanging on to a tree. They move so slowly that tiny green plants grow on their fur!" },
  { id: "hedgehog", name: "Hedgehog", plural: "hedgehogs", emoji: "🦔", colour: "#eee0cc",
    sound: "Snuffle snuffle!", say: "Snuffle snuffle snuffle!", pitch: 1.4,
    sfx: "a hedgehog snuffling and sniffing in leaves",
    answer: "Yes!", fact: "Hedgehogs curl up into a prickly ball to sleep. Some sleep all winter long!" },
  { id: "wombat", name: "Wombat", plural: "wombats", svg: "wombat", colour: "#e0d4c4",
    sound: "Huff huff!", say: "Huff! Huff huff!", pitch: 0.8,
    sfx: "a wombat huffing and grunting",
    answer: "Yes!", fact: "Wombats sleep up to 16 hours a day in a burrow under the ground. And their poo is shaped like little cubes!" },
  { id: "platypus", name: "Platypus", plural: "platypuses", svg: "platypus", colour: "#d6e6ee",
    sound: "Grrr!", say: "Platypuses are mostly quiet. If you bother one, it goes grrr!", silent: true,
    sfx: "a calm river trickling with soft splashes",
    answer: "Yes!", fact: "Platypuses might dream more than any other animal! They sleep up to 14 hours in a burrow by the river." },
  { id: "emu", name: "Emu", plural: "emus", svg: "emu", colour: "#e6dccc",
    sound: "Boom boom boom!", say: "Boom. Boom. Boom.", pitch: 0.6,
    sfx: "an emu making deep drumming booming sounds",
    answer: "Yes!", fact: "Emus sit down to sleep and tuck their long neck in. They wake up lots in the night to check for danger." },

  // ---- Batch 4 ----
  { id: "goat", name: "Goat", plural: "goats", emoji: "🐐", colour: "#eee3cf",
    sound: "Maaa-aa!", say: "Maaa! Maaa-aa!", pitch: 1.3,
    sfx: "a goat bleating",
    answer: "Yes!", fact: "Goats sleep about 5 hours a day. They like to sleep up high, on a rock or a pile of hay!" },
  { id: "fox", name: "Fox", plural: "foxes", emoji: "🦊", colour: "#ffd1b0",
    sound: "Yip yip!", say: "Yip! Yip yip!", pitch: 1.5,
    sfx: "a red fox yipping and barking at night",
    answer: "Yes!", fact: "Foxes curl up in a ball and wrap their big fluffy tail around their nose, like a blanket!" },
  { id: "polarbear", name: "Polar bear", plural: "polar bears", emoji: "🐻‍❄️", colour: "#dff0fa",
    sound: "Grrr-huff!", say: "Grrrr! Huff huff!", pitch: 0.6, rate: 0.8,
    sfx: "a polar bear growling and huffing",
    answer: "Yes!", fact: "Polar bears dig a bed in the snow and cover their nose with a paw to stay warm. Mum polar bears stay in a snow den all winter while their babies are born!" },
  { id: "camel", name: "Camel", plural: "camels", emoji: "🐫", colour: "#f3dcb2",
    sound: "Grumble groan!", say: "Grrrumble! Groooan!", pitch: 0.6, rate: 0.8,
    sfx: "a camel groaning and grumbling",
    answer: "Yes!", fact: "Camels fold their legs underneath them and sleep sitting down on the sand." },
  { id: "peacock", name: "Peacock", plural: "peacocks", emoji: "🦚", colour: "#c7e8e0",
    sound: "Ay-AW!", say: "Ay-aw! Ay-aw!", pitch: 1.4,
    sfx: "a peacock's loud call",
    answer: "Yes!", fact: "Peacocks fly up into tall trees to sleep at night, where they're safe from foxes and tigers." },
  { id: "eagle", name: "Eagle", plural: "eagles", emoji: "🦅", colour: "#e6dccd",
    sound: "Screech!", say: "Screeeech!", pitch: 1.6,
    sfx: "an eagle screeching call",
    answer: "Yes!", fact: "Eagles sleep sitting up on a high branch or in their huge nest. They fluff up their feathers to stay warm." },
  { id: "butterfly", name: "Butterfly", plural: "butterflies", emoji: "🦋", colour: "#d6e4ff", silent: true,
    sound: "Shhh... no sound!", say: "Butterflies don't make any sound. Shhh!",
    sfx: "gentle garden ambience with soft birdsong",
    answer: "Yes, they rest!", fact: "Butterflies rest at night under a leaf with their wings folded shut. In the morning they wait for the sun to warm them up before they can fly!" },
  { id: "ladybird", name: "Ladybird", plural: "ladybirds", emoji: "🐞", colour: "#ffd6d0", silent: true,
    sound: "Shhh... no sound!", say: "Ladybirds are very quiet. Shhh!",
    sfx: "gentle garden ambience with soft birdsong",
    answer: "Yes, they rest!", fact: "Ladybirds rest at night. In winter, lots of ladybirds snuggle together in a big pile and sleep until spring!" },
  { id: "snail", name: "Snail", plural: "snails", emoji: "🐌", colour: "#e4efc8", silent: true,
    sound: "Shhh... very quiet!", say: "Snails don't make a sound. Shhh!",
    sfx: "gentle garden ambience after rain, soft drips",
    answer: "Yes!", fact: "Snails can nap for more than half the day. When it's very hot and dry, they close up their shell and can sleep for months!" },
  { id: "crab", name: "Crab", plural: "crabs", emoji: "🦀", colour: "#ffd2c4", silent: true,
    sound: "Click clack!", say: "Crabs are mostly quiet. Click clack!",
    sfx: "crab claws clicking on rocks at the beach, gentle waves",
    answer: "Yes, they rest!", fact: "Crabs rest hiding in the sand or under a rock, keeping very still. Scientists think they have a kind of sleep too!" },
  { id: "chick", name: "Chick", plural: "chicks", emoji: "🐤", colour: "#fff1a8",
    sound: "Peep peep!", say: "Peep! Peep peep!", pitch: 2, rate: 1.2,
    sfx: "a baby chick peeping",
    answer: "Yes!", fact: "Baby chicks take lots of tiny naps. Sometimes they fall asleep standing up! At night they snuggle under their mum's wings." },
  { id: "echidna", name: "Echidna", plural: "echidnas", svg: "echidna", colour: "#ead9c6", silent: true,
    sound: "Snuffle snuffle!", say: "Echidnas are very quiet. They just go snuffle snuffle!",
    sfx: "a small animal snuffling and sniffing in dry leaves",
    answer: "Yes!", fact: "Echidnas sleep in a burrow or a hollow log. In cold places, they hibernate for weeks in winter!" },
];

// Extra facts, one per button on each card. Full sentences, because the narrator reads them out.
//   eats = food, baby = what the baby is called, home = where it lives, fun = one wow fact
const MORE = {
  jellyfish: { eats: "Jellyfish eat tiny sea creatures called plankton.", baby: "Baby jellyfish start life as tiny blobs stuck to rocks, called polyps.", home: "Jellyfish live in oceans all over the world.", fun: "Jellyfish were around before the dinosaurs!" },
  owl: { eats: "Owls eat mice, bugs and other small animals.", baby: "A baby owl is called an owlet.", home: "Owls live in trees, barns and old tree holes, almost everywhere in the world.", fun: "Owls can turn their heads almost all the way around to look behind them!" },
  cow: { eats: "Cows eat grass and hay, and chew it again and again.", baby: "A baby cow is called a calf.", home: "Cows live on farms all over the world.", fun: "A cow's tummy has four parts!" },
  horse: { eats: "Horses eat grass and hay. They love apples and carrots too!", baby: "A baby horse is called a foal.", home: "Horses live on farms and in big open fields.", fun: "A baby horse can stand up and walk just a few hours after it's born!" },
  stingray: { eats: "Stingrays eat crabs, shrimp and clams they find in the sand.", baby: "A baby stingray is called a pup.", home: "Stingrays live on the sandy floor of the ocean. Some even live in rivers!", fun: "A stingray's eyes are on top of its body, but its mouth is underneath!" },
  turtle: { eats: "Sea turtles eat sea grass, jellyfish or crabs, depending on the kind of turtle.", baby: "A baby turtle is called a hatchling. It hatches from an egg buried in the sand!", home: "Sea turtles live in warm oceans. Mums crawl onto the beach to lay their eggs.", fun: "Some sea turtles swim all the way across the ocean!" },
  dog: { eats: "Dogs eat meat and crunchy dog food.", baby: "A baby dog is called a puppy.", home: "Dogs live with people all over the world.", fun: "Every dog's nose print is different, just like your fingerprint!" },
  lion: { eats: "Lions eat meat, like zebras and antelope.", baby: "A baby lion is called a cub.", home: "Lions live on the grassy plains of Africa.", fun: "A lion's roar can be heard 8 kilometres away!" },
  lemur: { eats: "Lemurs eat fruit, leaves and flowers.", baby: "A baby lemur rides around holding on to its mum's tummy or back.", home: "Lemurs only live on one island, called Madagascar.", fun: "Ring-tailed lemurs sunbathe sitting up with their arms out wide!" },
  springbok: { eats: "Springboks eat grass, leaves and flowers.", baby: "A baby springbok is called a lamb.", home: "Springboks live on dry grasslands in southern Africa.", fun: "Springboks bounce straight up into the air with stiff legs. That's called pronking!" },
  hippo: { eats: "Hippos eat grass. They come out of the water at night to munch.", baby: "A baby hippo is called a calf.", home: "Hippos live in rivers and lakes in Africa.", fun: "Hippos can't really swim. They walk and bounce along the bottom of the river!" },
  dolphin: { eats: "Dolphins eat fish and squid.", baby: "A baby dolphin is called a calf.", home: "Dolphins live in oceans all over the world.", fun: "Every dolphin has its own special whistle, like a name!" },
  giraffe: { eats: "Giraffes eat leaves from the tops of tall trees.", baby: "A baby giraffe is called a calf.", home: "Giraffes live on the grasslands of Africa.", fun: "A giraffe's tongue is dark purple and about as long as your arm!" },
  koala: { eats: "Koalas eat gum leaves, and almost nothing else.", baby: "A baby koala is called a joey. It lives in its mum's pouch.", home: "Koalas live in gum trees in eastern Australia.", fun: "Koalas have fingerprints, just like people!" },
  otter: { eats: "Sea otters eat sea urchins, crabs and clams.", baby: "A baby sea otter is called a pup. It naps on its mum's tummy!", home: "Sea otters live along cold ocean coasts in the north Pacific.", fun: "Sea otters use rocks as tools to crack open shells!" },
  bat: { eats: "Some bats eat bugs. Others eat fruit and flower nectar.", baby: "A baby bat is called a pup.", home: "Bats live in caves, trees and even roofs, almost everywhere in the world.", fun: "Some bats find their way in the dark by listening to echoes!" },
  fish: { eats: "Fish eat tiny plants, bugs and smaller fish.", baby: "Baby fish are called fry.", home: "Fish live in oceans, rivers, lakes and even fish tanks!", fun: "Fish breathe underwater using gills." },
  octopus: { eats: "Octopuses eat crabs, shrimp and fish.", baby: "Baby octopuses hatch from eggs. Some are as small as a grain of rice!", home: "Octopuses live in the ocean, hiding in rocky dens.", fun: "An octopus has three hearts and blue blood!" },
  cat: { eats: "Cats eat meat, fish and cat food.", baby: "A baby cat is called a kitten.", home: "Cats live with people all over the world.", fun: "Cats purr when they're happy, and also to calm themselves down." },
  pig: { eats: "Pigs eat almost anything, like vegetables, grains and scraps.", baby: "A baby pig is called a piglet.", home: "Pigs live on farms.", fun: "Pigs roll in mud to keep cool, because they can't sweat much." },
  sheep: { eats: "Sheep eat grass.", baby: "A baby sheep is called a lamb.", home: "Sheep live on farms and grassy hills.", fun: "Australia has more sheep than people!" },
  duck: { eats: "Ducks eat plants, seeds, bugs and little water creatures.", baby: "A baby duck is called a duckling.", home: "Ducks live on ponds, lakes and rivers.", fun: "Ducks have waterproof feathers, so they stay dry!" },
  rooster: { eats: "Roosters eat seeds, grain and bugs.", baby: "A baby chicken is called a chick.", home: "Roosters live on farms and in backyards.", fun: "Roosters crow to say 'this is my place!' and often start before the sun comes up." },
  elephant: { eats: "Elephants eat grass, leaves, bark and fruit. Lots of it!", baby: "A baby elephant is called a calf.", home: "Elephants live in Africa and Asia.", fun: "Elephants use their trunk to smell, drink, pick things up and even give hugs!" },
  monkey: { eats: "Monkeys eat fruit, leaves and bugs.", baby: "A baby monkey holds on tight to its mum as she climbs.", home: "Monkeys live in forests in warm parts of the world.", fun: "Howler monkeys are some of the loudest animals on land!" },
  frog: { eats: "Frogs eat bugs. They catch them with a long sticky tongue!", baby: "A baby frog is called a tadpole. It swims with a tail before it grows legs.", home: "Frogs live in ponds, swamps and rainforests.", fun: "Frogs drink water through their skin!" },
  wolf: { eats: "Wolves eat meat, like deer.", baby: "A baby wolf is called a pup.", home: "Wolves live in forests, mountains and snowy places in the north of the world.", fun: "Wolves live together in family groups called packs." },
  bee: { eats: "Bees eat nectar and pollen from flowers.", baby: "A baby bee is called a larva. It looks like a tiny white worm.", home: "Honey bees live together in a hive.", fun: "Bees do a wiggly dance to tell each other where the flowers are!" },
  kangaroo: { eats: "Kangaroos eat grass.", baby: "A baby kangaroo is called a joey. It lives in its mum's pouch.", home: "Kangaroos live all over Australia.", fun: "Kangaroos use their big strong tail like a fifth leg!" },
  kookaburra: { eats: "Kookaburras eat bugs, worms, lizards and even small snakes.", baby: "A baby kookaburra is called a chick.", home: "Kookaburras live in the bush in Australia.", fun: "Kookaburras laugh to tell other birds 'this is our home!'" },
  penguin: { eats: "Penguins eat fish and squid.", baby: "A baby penguin is called a chick.", home: "Penguins live in the south of the world. Little penguins live in Australia!", fun: "Penguins can't fly, but they're super fast swimmers!" },
  whale: { eats: "Humpback whales eat tiny shrimp called krill, and small fish.", baby: "A baby whale is called a calf.", home: "Whales live in oceans all over the world.", fun: "Humpback whales sing long songs underwater!" },
  bear: { eats: "Bears eat berries, nuts, fish and honey.", baby: "A baby bear is called a cub.", home: "Bears live in forests and mountains.", fun: "Bears have an amazing sense of smell, even better than a dog's!" },
  snake: { eats: "Snakes eat mice, eggs and frogs. They swallow their food whole!", baby: "A baby snake is called a hatchling.", home: "Snakes live almost everywhere, except very cold places.", fun: "Snakes smell with their tongue!" },
  tiger: { eats: "Tigers eat meat, like deer and wild pigs.", baby: "A baby tiger is called a cub.", home: "Tigers live in forests in Asia.", fun: "Every tiger has its own stripe pattern, and even its skin is stripy!" },
  zebra: { eats: "Zebras eat grass.", baby: "A baby zebra is called a foal.", home: "Zebras live on the grasslands of Africa.", fun: "No two zebras have the same stripes!" },
  gorilla: { eats: "Gorillas eat leaves, stems and fruit.", baby: "A baby gorilla rides on its mum's back.", home: "Gorillas live in forests in Africa.", fun: "A grown-up daddy gorilla is called a silverback, because of the silver hair on his back!" },
  rhino: { eats: "Rhinos eat grass and leaves.", baby: "A baby rhino is called a calf.", home: "Rhinos live in Africa and Asia.", fun: "A rhino's horn is made of the same stuff as your fingernails!" },
  crocodile: { eats: "Crocodiles eat fish, birds and other animals.", baby: "A baby crocodile is called a hatchling.", home: "Crocodiles live in rivers and swamps in warm places, like northern Australia.", fun: "Crocodile mums carry their babies gently in their mouth!" },
  parrot: { eats: "Parrots eat seeds, fruit and nuts.", baby: "A baby parrot is called a chick.", home: "Parrots live in forests in warm places. Lots live in Australia!", fun: "Some parrots can copy words that people say!" },
  flamingo: { eats: "Flamingos eat tiny shrimp, with their head upside down in the water!", baby: "A baby flamingo is called a chick. It's grey and fluffy!", home: "Flamingos live by salty lakes and lagoons.", fun: "Flamingos are pink because of the pink food they eat!" },
  seal: { eats: "Seals eat fish and squid.", baby: "A baby seal is called a pup.", home: "Seals live in the ocean and rest on beaches and ice.", fun: "Some seals can hold their breath for over an hour!" },
  shark: { eats: "Sharks eat fish, squid and seals.", baby: "A baby shark is called a pup.", home: "Sharks live in oceans all over the world.", fun: "Sharks lose teeth all the time and grow new ones!" },
  mouse: { eats: "Mice eat seeds, grains and fruit.", baby: "A baby mouse is called a pup.", home: "Mice live in fields, forests and sometimes in houses!", fun: "A mouse uses its whiskers to feel its way in the dark." },
  rabbit: { eats: "Rabbits eat grass, hay and vegetables.", baby: "A baby rabbit is called a kitten.", home: "Rabbits live in burrows under fields and meadows.", fun: "When rabbits are happy, they jump and twist in the air. That's called a binky!" },
  donkey: { eats: "Donkeys eat grass and hay.", baby: "A baby donkey is called a foal.", home: "Donkeys live on farms and in dry, hilly places.", fun: "Donkeys have huge ears that help them hear far away and keep cool." },
  panda: { eats: "Pandas eat bamboo, almost all day long!", baby: "A baby panda is called a cub.", home: "Pandas live in mountain forests in China.", fun: "A newborn panda is tiny, about as heavy as an apple!" },
  sloth: { eats: "Sloths eat leaves.", baby: "A baby sloth hangs on to its mum's tummy.", home: "Sloths live in rainforests in Central and South America.", fun: "Sloths only climb down from their tree about once a week, to do a poo!" },
  hedgehog: { eats: "Hedgehogs eat bugs, worms, beetles and slugs.", baby: "A baby hedgehog is called a hoglet.", home: "Hedgehogs live in gardens, hedges and fields.", fun: "A hedgehog has about 5,000 spikes!" },
  wombat: { eats: "Wombats eat grass and roots.", baby: "A baby wombat is called a joey.", home: "Wombats live in burrows in south-eastern Australia.", fun: "A wombat's pouch faces backwards, so dirt doesn't get in when it digs!" },
  platypus: { eats: "Platypuses eat worms, bugs and shrimp from the bottom of the river.", baby: "A baby platypus is called a puggle.", home: "Platypuses live in rivers and creeks in eastern Australia.", fun: "Platypuses are mammals that lay eggs!" },
  emu: { eats: "Emus eat plants, seeds, fruit and bugs.", baby: "A baby emu is called a chick. It has stripes!", home: "Emus live all over Australia.", fun: "Emu dads sit on the eggs and look after the chicks!" },
  goat: { eats: "Goats eat grass, leaves and weeds. They'll nibble almost anything!", baby: "A baby goat is called a kid.", home: "Goats live on farms and rocky mountains.", fun: "Goats are amazing climbers. Some even climb trees!" },
  fox: { eats: "Foxes eat mice, rabbits, bugs and berries.", baby: "A baby fox is called a kit.", home: "Foxes live in forests, fields and even cities.", fun: "Foxes can hear a mouse squeak from far away, then pounce on it!" },
  polarbear: { eats: "Polar bears eat seals.", baby: "A baby polar bear is called a cub.", home: "Polar bears live on the snow and ice near the North Pole.", fun: "A polar bear's fur looks white, but its skin is black!" },
  camel: { eats: "Camels eat plants, dry grass and even prickly bushes.", baby: "A baby camel is called a calf.", home: "Camels live in hot, dry deserts. Lots of wild camels live in the Australian outback!", fun: "A camel's hump is full of fat, not water!" },
  peacock: { eats: "Peacocks eat seeds, bugs and plants.", baby: "A baby peacock is called a peachick.", home: "Peacocks come from forests in India and Sri Lanka.", fun: "Only the boys have the big colourful tail. They open it up like a giant fan!" },
  eagle: { eats: "Eagles eat fish, rabbits and other small animals.", baby: "A baby eagle is called an eaglet.", home: "Eagles build big nests on cliffs and tall trees, all over the world.", fun: "Eagles can see about four times better than people!" },
  butterfly: { eats: "Butterflies drink nectar from flowers with a tongue like a straw.", baby: "A baby butterfly is called a caterpillar.", home: "Butterflies live almost anywhere there are flowers.", fun: "Butterflies taste with their feet!" },
  ladybird: { eats: "Ladybirds eat tiny bugs called aphids that munch on plants.", baby: "A baby ladybird is called a larva. It looks like a tiny spiky crocodile!", home: "Ladybirds live in gardens, fields and forests.", fun: "A ladybird's bright spots tell birds 'I taste yucky, don't eat me!'" },
  snail: { eats: "Snails eat leaves, plants and fruit.", baby: "Baby snails hatch from eggs with a tiny soft shell already on!", home: "Snails live in gardens and damp, shady places.", fun: "Snails make slime so they can slide along, even upside down!" },
  crab: { eats: "Crabs eat seaweed, worms and little sea creatures.", baby: "Baby crabs are so tiny when they hatch, they float in the sea like specks of dust!", home: "Crabs live on beaches, in rock pools and on the ocean floor.", fun: "Crabs walk sideways, and they can grow back a lost leg!" },
  chick: { babyQ: "What does a chick grow up to be?", eats: "Chicks eat seeds, grain and little bugs.", baby: "A chick grows up to be a hen or a rooster.", home: "Chicks live on farms and in backyard chicken coops.", fun: "Chicks start peeping to their mum while they're still inside the egg!" },
  echidna: { eats: "Echidnas eat ants and termites with a long sticky tongue.", baby: "A baby echidna is called a puggle.", home: "Echidnas live all over Australia.", fun: "Echidnas are mammals that lay eggs, just like platypuses!" },
};
ANIMALS.forEach(a => Object.assign(a, MORE[a.id]));

// Tags for the learning games. null = not clear-cut, so that animal is left out of that game.
//   home   = where it lives (see HABITATS)
//   awake  = "day" or "night"
//   diet   = "plants", "animals" (meat, fish or bugs) or "both"
//   size   = 1 (tiny bug) to 10 (whale). "Bigger or smaller" only compares animals 2+ apart
const TAGS = {
  //            home         awake    diet       size
  jellyfish:  ["ocean",     null,    "animals", null],
  owl:        ["forest",    "night", "animals", 3],
  cow:        ["farm",      "day",   "plants",  8],
  horse:      ["farm",      "day",   "plants",  8],
  stingray:   ["ocean",     null,    "animals", null],
  turtle:     ["ocean",     null,    null,      null],
  dog:        [null,        null,    null,      5],
  lion:       ["grassland", null,    "animals", 7],
  lemur:      ["forest",    "day",   "plants",  4],
  springbok:  ["grassland", "day",   "plants",  5],
  hippo:      ["river",     "night", "plants",  9],
  dolphin:    ["ocean",     null,    "animals", 7],
  giraffe:    ["grassland", "day",   "plants",  9],
  koala:      ["bush",      "night", "plants",  4],
  otter:      ["ocean",     null,    "animals", 5],
  bat:        [null,        "night", "both",    2],
  fish:       [null,        null,    null,      null],
  octopus:    ["ocean",     null,    "animals", null],
  cat:        [null,        null,    "animals", 4],
  pig:        ["farm",      "day",   "both",    6],
  sheep:      ["farm",      "day",   "plants",  5],
  duck:       [null,        null,    "both",    3],
  rooster:    ["farm",      "day",   "both",    3],
  elephant:   ["grassland", null,    "plants",  9],
  monkey:     ["forest",    "day",   "both",    4],
  frog:       ["river",     null,    "animals", 2],
  wolf:       ["forest",    null,    "animals", 6],
  bee:        ["garden",    "day",   "plants",  1],
  kangaroo:   ["bush",      null,    "plants",  6],
  kookaburra: ["bush",      "day",   "animals", 3],
  penguin:    ["ocean",     null,    "animals", 3],
  whale:      ["ocean",     null,    "animals", 10],
  bear:       ["forest",    null,    "both",    7],
  snake:      [null,        null,    "animals", null],
  tiger:      ["forest",    null,    "animals", 7],
  zebra:      ["grassland", "day",   "plants",  8],
  gorilla:    ["forest",    "day",   "plants",  7],
  rhino:      ["grassland", null,    "plants",  9],
  crocodile:  ["river",     null,    "animals", 7],
  parrot:     [null,        "day",   "plants",  3],
  flamingo:   ["river",     "day",   "animals", 4],
  seal:       ["ocean",     null,    "animals", 6],
  shark:      ["ocean",     null,    "animals", null],
  mouse:      [null,        "night", "plants",  2],
  rabbit:     [null,        null,    "plants",  3],
  donkey:     ["farm",      "day",   "plants",  7],
  panda:      ["forest",    null,    "plants",  7],
  sloth:      ["forest",    null,    "plants",  4],
  hedgehog:   ["garden",    "night", "animals", 3],
  wombat:     ["bush",      "night", "plants",  5],
  platypus:   [null,        "night", "animals", 3],
  emu:        ["bush",      "day",   "both",    6],
  goat:       ["farm",      "day",   "plants",  5],
  fox:        [null,        "night", "both",    4],
  polarbear:  ["snow",      null,    "animals", 8],
  camel:      ["desert",    "day",   "plants",  8],
  peacock:    [null,        "day",   "both",    4],
  eagle:      [null,        "day",   "animals", 4],
  butterfly:  ["garden",    "day",   "plants",  1],
  ladybird:   ["garden",    "day",   "animals", 1],
  snail:      ["garden",    "night", "plants",  1],
  crab:       ["ocean",     null,    "both",    2],
  chick:      ["farm",      "day",   "both",    2],
  echidna:    ["bush",      null,    "animals", 3],
};
ANIMALS.forEach(a => { const t = TAGS[a.id] || []; Object.assign(a, { habitat: t[0], awake: t[1], diet: t[2], size: t[3] }); });

// Habitats for "Where do I live?" and "Odd one out". `near` = too alike to use as wrong answers for each other
const HABITATS = {
  ocean:     { ic: "🌊", where: "in the ocean",            near: ["river"] },
  river:     { ic: "🏞️", where: "in rivers and lakes",     near: ["ocean"] },
  farm:      { ic: "🚜", where: "on a farm",               near: ["garden"] },
  garden:    { ic: "🌼", where: "in the garden",           near: ["farm"] },
  forest:    { ic: "🌳", where: "in the forest",           near: ["bush"] },
  bush:      { ic: "🦘", where: "in the Aussie bush",      near: ["forest", "desert"] },
  grassland: { ic: "🌾", where: "on the grasslands",       near: [] },
  snow:      { ic: "❄️", where: "in the snow",             near: [] },
  desert:    { ic: "🏜️", where: "in the desert",           near: ["bush"] },
};

// What the narrator says after the animal sound (used for ElevenLabs voice files and the device voice)
function narration(a) {
  return (a.silent ? a.say + " " : "") + `Do ${a.plural} sleep? ${a.answer} ${a.fact}`;
}

// Fact buttons other than sleep. Like sleep, each one asks its question first, then answers.
// Read out on its own: voice/<id>-<key>.mp3
const FACT_KEYS = ["eats", "baby", "home", "fun"];
function factQuestion(a, key) {
  const one = a.name.toLowerCase();
  if (key === "eats") return `What do ${a.plural} eat?`;
  if (key === "home") return `Where do ${a.plural} live?`;
  if (key === "fun") return `Here's a wow fact about ${a.plural}!`;
  if (a.babyQ) return a.babyQ;
  return /called/.test(a.baby) ? `What is a baby ${one} called?` : `What are baby ${a.plural} like?`;
}
const factNarration = (a, key) => `${factQuestion(a, key)} ${a[key]}`;

// Sound game lines. "It's a koala!": voice/game-<id>.mp3. Shared prompts: voice/game-<key>.mp3
const article = name => (/^[aeiou]/i.test(name) ? "an " : "a ") + name.toLowerCase();
const gameNarration = a => `It's ${article(a.name)}!`;

// What the games say about the animal that was tapped, after "Yes!" or "No!". voice/<file>.mp3
const SIZE_WORDS = { 1: "tiny", 2: "small", 3: "small", 4: "medium-sized", 5: "medium-sized",
                     6: "big", 7: "big", 8: "very big", 9: "huge", 10: "enormous" };
const cap = t => t[0].toUpperCase() + t.slice(1);
function gameSayings(a) {
  const out = [
    { file: `game-${a.id}`, text: gameNarration(a) },
    { file: `${a.id}-eats-a`, text: a.eats },
    { file: `${a.id}-home-a`, text: a.home },
    { file: `${a.id}-baby-a`, text: a.baby },
    { file: `${a.id}-letter`, text: `${a.name} starts with ${a.name[0].toUpperCase()}.` }
  ];
  if (a.awake) out.push({ file: `${a.id}-awake`, text: `${cap(a.plural)} are awake ${a.awake === "night" ? "at night" : "in the daytime"}.` });
  if (a.size) out.push({ file: `${a.id}-size`, text: `${cap(a.plural)} are ${SIZE_WORDS[a.size]}.` });
  return out;
}
const GAME_LINES = {
  ask: "Who makes that sound?",
  again: "Now listen again!",
  done: "Wow, well done! You got them all!",
  tryagain: "Try again!",
  yes: "Yes!",
  no: "No!",
  countwrong: "Let's count them together.",
  findnum: "Now find that number!",
  welldone: "Well done!",
  night: "Who is awake at night?",
  day: "Who is awake in the daytime?",
  plants: "Who eats plants?",
  animals: "Who eats other animals?",
  bigger: "Who is bigger?",
  smaller: "Who is smaller?",
  count: "How many can you count?",
  odd: "Which one doesn't belong?",
  memory: "Find the pairs! Tap two cards.",
  pair: "You found a pair!",
  "go-explore": "Animal Explorer!",
  "go-games": "Game time!"
};
["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"].forEach((w, i) => {
  GAME_LINES[`num-${i + 1}`] = w[0].toUpperCase() + w.slice(1) + "!";
});
// Adding game: every a + b up to 10
const NUM_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
GAME_LINES.countall = "Let's count them all together.";
for (let x = 1; x < 10; x++) for (let y = 1; x + y <= 10; y++) {
  GAME_LINES[`plus-${x}-${y}`] = `What is ${NUM_WORDS[x]} plus ${NUM_WORDS[y]}?`;
  GAME_LINES[`sum-${x}-${y}`] = `${cap(NUM_WORDS[x])} plus ${NUM_WORDS[y]} is ${NUM_WORDS[x + y]}!`;
}
// ---- Data for the word, number and thinking games ----
for (let n = 11; n <= 20; n++) NUM_WORDS[n] = ["eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"][n - 11];
for (let n = 11; n <= 20; n++) GAME_LINES[`num-${n}`] = cap(NUM_WORDS[n]) + "!";
for (let n = 1; n <= 20; n++) {
  GAME_LINES[`find-${n}`] = `Find the number ${NUM_WORDS[n]}!`;
  GAME_LINES[`isnum-${n}`] = `That's ${NUM_WORDS[n]}.`;
}
// Take away: x take away y, x up to 10
for (let x = 2; x <= 10; x++) for (let y = 1; y < x; y++) {
  GAME_LINES[`take-${x}-${y}`] = `${cap(NUM_WORDS[x])} take away ${NUM_WORDS[y]}. How many are left?`;
  GAME_LINES[`takesum-${x}-${y}`] = `${cap(NUM_WORDS[x])} take away ${NUM_WORDS[y]} is ${NUM_WORDS[x - y]}!`;
}
// More or less
for (let x = 2; x <= 10; x++) for (let y = 1; y < x; y++) {
  GAME_LINES[`cmp-more-${x}-${y}`] = `${cap(NUM_WORDS[x])} is more than ${NUM_WORDS[y]}!`;
  GAME_LINES[`cmp-less-${y}-${x}`] = `${cap(NUM_WORDS[y])} is less than ${NUM_WORDS[x]}!`;
}
Object.assign(GAME_LINES, {
  countleft: "Let's count the ones that are left.",
  more: "Which side has more?",
  less: "Which side has less?",
  next: "What comes next?",
  lookpattern: "Look at the pattern.",
  shadow: "Whose shadow is this?",
  "lc-first": "What comes first?",
  "lc-next": "What comes next?",
  messy: "Oops! Try to stay on the letter.",
  "group-words": "Words!", "group-numbers": "Numbers!", "group-animals": "Animals!", "group-thinking": "Thinking!"
});

// Rhyme time: animal -> a word that rhymes, with its picture
const RHYMES = [
  ["cat", "hat", "🎩"], ["bee", "tree", "🌳"], ["frog", "log", "🪵"], ["goat", "boat", "⛵"],
  ["fox", "box", "📦"], ["duck", "truck", "🚚"], ["bear", "pear", "🍐"], ["mouse", "house", "🏠"],
  ["snake", "cake", "🎂"], ["sheep", "jeep", "🚙"], ["seal", "wheel", "🛞"], ["snail", "mail", "📬"]
];
for (const [id, word] of RHYMES) {
  const a = ANIMALS.find(x => x.id === id);
  GAME_LINES[`rhyme-${id}`] = `What rhymes with ${a.name.toLowerCase()}?`;
  GAME_LINES[`rhymes-${id}`] = `${a.name} and ${word} rhyme!`;
  GAME_LINES[`obj-${word}`] = `That's ${article(word)}.`;
}

// Spell it: short animal names. Letter names are written how they sound, so the voice says them right
const SPELL_WORDS = ["cat", "dog", "pig", "cow", "bee", "fox", "owl", "bat", "emu"];
const LETTER_SAYS = { a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "jee", h: "aitch", i: "eye", j: "jay",
  k: "kay", l: "el", m: "em", n: "en", o: "oh", p: "pee", q: "cue", r: "ar", s: "ess", t: "tee", u: "you", v: "vee",
  w: "double you", x: "ex", y: "why", z: "zed" };
for (const L of "abcdefghijklmnopqrstuvwxyz") {
  GAME_LINES[`say-${L}`] = cap(LETTER_SAYS[L]) + ".";
  GAME_LINES[`findletter-${L}`] = `Find the letter ${LETTER_SAYS[L]}.`;
}
for (const w of SPELL_WORDS) {
  GAME_LINES[`spell-${w}`] = `Let's spell ${w}!`;
  GAME_LINES[`spelt-${w}`] = `${[...w].map(L => cap(LETTER_SAYS[L])).join(", ")}. That spells ${w}!`;
}

// Trace the letter: one animal per capital letter, for "B is for bear!"
const TRACE_LETTERS = { B: "bear", C: "cat", D: "dog", E: "elephant", F: "frog", G: "giraffe", H: "horse", J: "jellyfish",
  K: "koala", L: "lion", M: "mouse", O: "owl", P: "pig", R: "rabbit", S: "snake", T: "tiger", W: "whale", Z: "zebra" };
for (const [L, id] of Object.entries(TRACE_LETTERS)) {
  const a = ANIMALS.find(x => x.id === id);
  GAME_LINES[`trace-${L}`] = `Trace the letter ${LETTER_SAYS[L.toLowerCase()]} with your finger!`;
  GAME_LINES[`traced-${L}`] = `Well done! ${cap(LETTER_SAYS[L.toLowerCase()])} is for ${a.name.toLowerCase()}!`;
}

// Find the colour (matches the Apple emoji the iPad shows)
const COLOURS = {
  red:   ["crab", "ladybird"],
  orange: ["fox", "tiger"],
  yellow: ["chick"],
  green: ["frog", "crocodile", "turtle", "snake"],
  blue:  ["whale", "dolphin", "butterfly"],
  pink:  ["flamingo", "pig"],
  brown: ["bear", "horse", "monkey", "kangaroo", "camel", "owl"],
  grey:  ["elephant", "rhino", "koala"],
  white: ["sheep", "polarbear"],
  "black and white": ["zebra", "panda", "penguin"]
};
const COLOUR_SWATCH = { red: "#e5383b", orange: "#f48c06", yellow: "#ffd60a", green: "#52b752", blue: "#3a86ff",
  pink: "#ff8fab", brown: "#8d5b3a", grey: "#9aa0a6", white: "#ffffff", "black and white": "repeating-linear-gradient(90deg,#111 0 14px,#fff 14px 28px)" };
for (const [c, ids] of Object.entries(COLOURS)) {
  const key = c.replace(/ /g, "-");
  GAME_LINES[`colour-${key}`] = `Find the ${c} animal!`;
  for (const id of ids) {
    const a = ANIMALS.find(x => x.id === id);
    a.colourName = c;
    GAME_LINES[`col-${id}`] = `${cap(a.plural)} are ${c}.`;
  }
}

// Whose baby? Baby names that belong to just a few animals ("calf" has many, so is only used with non-calves)
const SKIP_BABY = ["hatchling", "larva", "chick", "polyps"];
for (const a of ANIMALS) {
  const m = (a.baby.match(/called an? ([a-z]+)/) || [])[1];
  if (m && !SKIP_BABY.includes(m)) a.babyName = m;
}
for (const term of new Set(ANIMALS.map(a => a.babyName).filter(Boolean))) GAME_LINES[`whose-${term}`] = `Whose baby is called ${article(term)}?`;

// Life cycles: put the pictures in order
const LIFE_CYCLES = [
  { id: "chicken", name: "the chicken", stages: [["🥚", "An egg."], ["🐣", "The chick hatches."], ["🐤", "A fluffy chick."], ["🐔", "A grown-up hen."]],
    done: "The egg hatches, the chick grows, and it becomes a hen!" },
  { id: "butterfly", name: "the butterfly", stages: [["🥚", "A tiny egg."], ["🐛", "A caterpillar."], ["svg:chrysalis", "A chrysalis."], ["🦋", "A butterfly!"]],
    done: "A caterpillar hatches from the egg, makes a chrysalis, and turns into a butterfly!" },
  { id: "frog", name: "the frog", stages: [["svg:frogspawn", "Frog eggs."], ["svg:tadpole", "A tadpole."], ["svg:froglet", "A froglet, with legs!"], ["🐸", "A frog."]],
    done: "Frog eggs hatch into tadpoles. Tadpoles grow legs and become frogs!" },
  { id: "tree", name: "the tree", stages: [["🌰", "A seed."], ["🌱", "A little sprout."], ["🪴", "A small plant."], ["🌳", "A big tree."]],
    done: "A seed sprouts, grows bigger and bigger, and becomes a tree!" },
  { id: "person", name: "a person", stages: [["👶", "A baby."], ["🧒", "A kid."], ["🧑", "A grown-up."], ["🧓", "A grandparent."]],
    done: "A baby grows into a kid, then a grown-up, then a grandparent!" }
];
for (const c of LIFE_CYCLES) {
  GAME_LINES[`lc-${c.id}`] = `Can you put ${c.name} in order? What comes first?`;
  GAME_LINES[`lcdone-${c.id}`] = c.done;
  c.stages.forEach(([, words], i) => { GAME_LINES[`lc-${c.id}-${i}`] = words; });
}

for (const [k, h] of Object.entries(HABITATS)) {
  GAME_LINES[`home-${k}`] = `Who lives ${h.where}?`;
  GAME_LINES[`odd-${k}`] = `The others all live ${h.where}!`;
}
for (const L of new Set(ANIMALS.map(a => a.name[0].toUpperCase()))) GAME_LINES[`letter-${L}`] = `Which animal starts with ${L}?`;

if (typeof module !== "undefined") module.exports = { ANIMALS, HABITATS, narration, FACT_KEYS, factQuestion, factNarration, gameNarration, gameSayings, GAME_LINES, RHYMES, SPELL_WORDS, TRACE_LETTERS, COLOURS, LIFE_CYCLES };
